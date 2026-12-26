# Genuine seven- and eight-prime fibers requiring two adaptive relative-position reads

Follow the [six-prime adaptive query result](https://github.com/eliottcassidy2000/each-problem/commit/4a266d8cb18b0dd94ae0c789da7e0bfadf608da5). The observation before queries is the ordered endpoint half-gaps, gap multiset, absolute-jump multiset, full parity tape (equivalently full binary triangle), and start modulo 15015. A query returns one **relative** site offset, not the absolute prime. The task is to report the literal integer apex of the half-gap word.

For eight sites with half-gap cap six the sharp worst-case depth is two:
- Start 149249899, offsets (0,10,12,18,28,30,40,42), apex 2.
- Start 30829, offsets (0,10,12,22,24,30,40,42), apex 2.
- Start 22373149, offsets (0,10,12,22,28,30,40,42), apex 0.

All have phase 799. Relative site four has values (18,22,22) and site five (28,24,28), with all other sites constant. Each named read leaves an opposite-apex pair. The two marked sites suffice.

For seven sites with half-gap cap seven the sharp worst-case depth is also two:
- Start 174126373, offsets (0,4,10,24,28,40,46), apex 2.
- Start 47429803, offsets (0,4,18,24,28,40,46), apex 0.
- Start 18721123, offsets (0,4,18,24,36,40,46), apex 2.

All have phase 12433. Here sites three and five play the same role. Trial division over each entire interval independently verifies these are actual consecutive primes.

For seven sites with half-gap cap **six**, one read always suffices on slabs above 13 when the named phase is available. The last potential two-read survivor disappears already after imposing the residue mod 7 jointly with mods 3 and 5. For the upper bounds, enumerate half-gap words and retain separated branches of the actual named wheel report. Tests at primes 3,5,7,11,13 use only necessity for physical blocks; no use of sufficiency or of a finite prime search is made. Refining a fiber cannot increase query depth, so fibers with depth below two may be skipped at any stage. Minimize depth exactly by asking each nonconstant relative position in turn and minimizing one plus the largest residual depth. The same replay also proves a two-query upper bound at eight sites with cap seven, hence the cap-six lower bound still makes that case sharp. These are small-packet observer results, not Gilbreath's red-boundary assertion.

```js
const ptest=[3,5,7,11,13];
function apex(w){for(w=w.slice();w.length>1;w.pop())for(let i=0;i+1<w.length;i++)w[i]=Math.abs(w[i+1]-w[i]);return w[0];}
function key(w){return [w[0],w.at(-1),w.map(x=>x%2).join(""),w.slice().sort().join(","),w.slice(1).map((x,i)=>Math.abs(x-w[i])).sort().join(",")].join("|");}
function depth(a){
 if(new Set(a.map(x=>x.z)).size<=1)return 0;
 let best=Infinity;
 for(let j=1;j<a[0].p.length;j++){
  let d=new Map();
  for(let x of a){let s=d.get(x.p[j])??[];s.push(x);d.set(x.p[j],s);}
  if(d.size>1)best=Math.min(best,1+Math.max(...[...d.values()].map(depth)));
 }
 return best;
}
function bank(n,cap){
 let fibers=new Map();
 function run(w){
  if(w.length<n){for(let x=1;x<=cap;x++)run([...w,x]);return;}
  const p=[0];for(let x of w)p.push(p.at(-1)+2*x);
  // For real slabs beyond 13, every candidate must pass these primes individually.
  if(ptest.some(q=>new Set(p.map(x=>x%q)).size===q))return;
  let k=key(w),a=fibers.get(k)??[];a.push({w,p,z:apex(w)});fibers.set(k,a);
 }
 run([]);
 let max=0,cnt=0,bad=[],pcounts={};
 for(let a of fibers.values()){
  if(depth(a)<2)continue;
  let v=[a];
  for(let q of ptest){
   const next=new Map();
   for(let b of v)for(let r=0;r<q;r++){
    let c=b.filter(x=>x.p.every(t=>(t+r)%q!==0));
    if(depth(c)>=2)next.set(c.map(x=>x.w.join(",")).join("|"),c);
   }
   v=[...next.values()];pcounts[q]=(pcounts[q]??0)+v.length;
  }
  if(v.length)cnt++;
  for(let b of v){let d=depth(b);max=Math.max(max,d);if(d>2)bad.push(b);}
 }
 return {n,cap,cnt,max:Math.max(1,max),pcounts,bad};
}
for(const [n,cap] of [[6,6],[7,6],[6,7],[7,7]])console.log(bank(n,cap));
const prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;};
for(const ids of [[149249899,30829,22373149],[174126373,47429803,18721123]]){
 const span=ids[0]===149249899?42:46, a=[];
 for(let start of ids){
  const p=Array.from({length:span+1},(_,i)=>i).filter(i=>prime(start+i));
  const w=p.slice(1).map((x,i)=>(x-p[i])/2);
  a.push({start,p,w,z:apex(w),phase:start%15015});
 }
 if(new Set(a.map(x=>key(x.w))).size!==1||new Set(a.map(x=>x.phase)).size!==1||depth(a)!==2)throw Error("invalid witness");
 console.log(a);
}
```

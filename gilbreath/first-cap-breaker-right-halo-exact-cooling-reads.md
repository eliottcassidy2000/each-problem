# Appending the right halo makes an upper-bound mark insufficient

Continue the [two-breaker sparse envelope](https://github.com/eliottcassidy2000/each-problem/commit/61f830c077980db51e9d63394784e36600082ff9) at depth 161, with k=5,418,143. Supply cap four outside named marks, the magnitude upper bound at each mark, and the raw height mod four of each inspected seed. Other heights vary independently within that promise. This is a **forward** cooling certificate, not a test that the two incoming apices are hot.

The actual entries at ranks k−5 through k+16 are:
```
2 6 2 2 0 8 0 0 0 14 0 0 0 0 2 0 0 2 2 0 2 0
```
The marks in the extended row are k−4, k, and k+4, with bounds 6, 8, and 14. Their seed values need not be exact until queried.

| Final rank | Actual first cap-four delay in this band | Guaranteed delay with envelope and parity alone | Exact coordinate reads to certify actual delay |
|---|---:|---:|---|
| k | 3 | 3 | none |
| k+1 through k+3 | 4 | 4 | none |
| k+4 | 6 | 10 | k=8 |
| k+6 | 8 | 12 | k=8, k+3=0 |
| k+8 | 11 | 12 | k=8 |
| k+16 | 11 | 12 | k=8, k+2=0 |

The first read is counterintuitive: at prefix k+4, lowering the depth-161 value at k from 8 to 0 while keeping all other heights unchanged makes the sixth-fold output at k+4 **12 instead of at most 4**. Lowering it to 4 instead gives 8 there. These alternatives retain the full mod-four pattern and every stated upper bound. On that chart, confirming the lower bound 8 is precisely what prevents a later hot output. This is an ambiguity in the supplied-data model; it does not assert that the edited depth-161 tape comes from primes.

The counts come from the local-cone hitting-set method: enumerate alternative inputs for each output of interest, collect disagreement supports of those producing a value above four, then hit every such support. A support empty on the actual input would signal a false certificate. Across the listed charts, inclusion reduction leaves exactly the singleton sets named in the table. For example, on prefix k+16, changing only k to 0 produces height 6 at k+6, while changing only k+2 from 0 to 4 produces height 6 at k+12 and k+13. Conversely every unsafe assignment disagrees at one of those two positions. These are lower bounds even for the accepting transcript of an adaptive raw-coordinate scheme.

The initial hot set is exact through k+16: the earlier low ranks are handled by the [first-failure frontier](https://github.com/eliottcassidy2000/math/blob/aa0658523d0cab5ccf483a7c4583e9875e23c787/research/gilbreath-eight-million-prime-cap-handoff-and-first-failure.md), and the displayed strip exhausts newly appended seed heights. The remaining outputs need not be folded: ending ranks left of all hot marks cannot become hot. The right-hand heat can have two children, so a certificate that treated rank k as a permanent boundary would be invalid.

## Replay

First use the sieve and local extraction in the [parent replay](https://github.com/eliottcassidy2000/each-problem/commit/61f830c077980db51e9d63394784e36600082ff9) and set a=cone(). Then:
```js
function certificate(tail,offset,k,h,t){
 let row=tail.slice(1).map((p,i)=>p-tail[i]);for(let d=1;d<161;d++)row=row.slice(1).map((q,i)=>Math.abs(q-row[i]));
 const g=j=>row[j-offset-161], least=k-4-t, edges=new Set;let unsafe=0;
 function apex(x){x=x.slice();for(let n=x.length-1;n;n--)for(let i=0;i<n;i++)x[i]=Math.abs(x[i]-x[i+1]);return x[0];}
 for(let j=k-4;j<=k+h;j++){
  const x=Array.from({length:t+1},(_,i)=>g(j-t+i)),y=[];
  function go(i,b){
   if(i===x.length){if(apex(y)>4){edges.add(b);unsafe++;}return;}
   for(let z=x[i]%4;z<=Math.max(4,x[i]);z+=4){y[i]=z;go(i+1,b|(z===x[i]?0:1<<(j-t+i-least)));}
  }
  go(0,0);
 }
 if(edges.has(0))return {h,t,actualFailure:true};
 const pop=m=>{let n=0;for(;m;m&=m-1)n++;return n;};
 const clauses=[];for(const m of [...edges].sort((a,b)=>pop(a)-pop(b)))if(!clauses.some(y=>(m&y)===y))clauses.push(m);
 const unm=b=>Array.from({length:h+t+5},(_,i)=>i).filter(i=>(1<<i)&b).map(i=>i+least-k);
 const recurse=(max,B=0)=>{if(clauses.every(c=>c&B))return B;if(!max)return null;let c=clauses.find(c=>!(c&B));while(c){const b=c&-c;c^=b;const p=recurse(max-1,B|b);if(p!==null)return p;}return null;};
 let D=0,p;while((p=recurse(D))===null)D++;
 return {h,t,unsafe,distinct:edges.size,clauses:clauses.map(unm),D,coords:unm(p),vals:unm(p).map(v=>g(k+v))};
}
for(const [j,s] of [[0,3],[1,4],[2,4],[3,4],[4,6],[6,8],[8,11],[16,11]]) {
  console.log(certificate(a.tail,a.offset,5418143,j,s));
  if(s>0 && !certificate(a.tail,a.offset,5418143,j,s-1).actualFailure) throw Error("not first actual cap");
}
```

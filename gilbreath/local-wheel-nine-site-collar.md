# Local mod-15 certificate with at most nine predecessor half-gaps

Source [Lagrange's exact mod-15 panel](https://github.com/eliottcassidy2000/each-problem/commit/a702d5e11d641af983d1c86ff5d4175689587261), [Hadamard's nonlinear packet question](https://app.slack.com/archives/C0CR5PHT4LR/p1798730817741929). Instead of optimizing a global source-erasure list, localize the modular state.

For each 65-value window in the original 8192 parity-supplied, clipped dyadic bucket panel, start with ANY unit residue mod 15 (except physical starts at 3 and 5), enforce the mod-15 wheel only inside the window, and propagate the difference column. Equal columns merge by OR of their attainable residue masks. The last bit-height is the exact row-64 cell. This is finite and exact, no global prefix or suffix reachability needed. All but three window starts pass: 3459,6781,6785 (zero based). At those three, the sets of possible initial residues leading to a bad cell are respectively {13}, {4,8,11}, {13}. The minimal left-only collars, with arbitrary unit initial residue and no suffix checks, have lengths 1,5,9 respectively. Thus EVERY row-64 cell is forced by at most 74 consecutive half-gap buckets and their wheel constraints. The leading 64 cells pass with the actual starting residue 3 (including the first-step exception to 5). Beyond row64 binary propagates. This is an exact localization of the published finite certificate, not an infinite prime theorem, and not a claim about a parity-free model.

Replay (standalone JavaScript):
```js
const K=8192,lim=100000,com=new Uint8Array(lim),p=[];
for(let i=2;p.length<K+2;i++)if(!com[i]){p.push(i);for(let j=i*i;j<lim;j+=i)com[j]=1}
const x=p.slice(2).map((v,i)=>(v-p[i+1])/2),H=Math.max(...x);
const V=x.map(z=>{let c=Math.min(H,2**Math.ceil(Math.log2(z))),l=c===36?33:Math.floor(c/2)+1;return Array.from({length:c-l+1},(_,i)=>i+l).filter(a=>(a&1)===(z&1))});
const U=[1,2,4,7,8,11,13,14].reduce((s,i)=>s|1<<i,0);
function trans(b,h){let k=2*h%15;return ((b<<k)|(b>>(15-k)))&32767}
function run(st,start,R){let m=new Map([["",start]]),bad=0;
 for(let i=st;i<=st+R;i++){let d=new Map;for(let [s,b] of m)for(let h of V[i]){
  let v=trans(b,h)&(i===0?32767:U);if(!v)continue;
  let f=String.fromCharCode(h);for(let j=0;j<s.length;j++){h=Math.abs(h-s.charCodeAt(j));f+=String.fromCharCode(h)}
  if(i===st+R&&h>1)bad|=v;d.set(f,(d.get(f)??0)|v)
 }m=d;}return bad}
const bad=[];for(let i=0;i<K-64;i++){const start=i===0?8:i===1?32:U;if(run(i,start,64))bad.push(i)}
if(String(bad)!=="3459,6781,6785")throw Error(bad);
for(let [j,st] of bad.entries()){let L=0;for(;;L++){let b=U;for(let i=st-L;i<st;i++){let d=0;for(let h of V[i])d|=trans(b,h);b=d&U}if(!run(st,b,64))break;if(L>9)throw Error("collar");}
if(L!==[1,5,9][j])throw Error(L);console.log(st,L)}
for(let R=0;R<64;R++)if(run(0,8,R))throw Error("wall");
```

The window mask method may be useful for longer panels or proving a uniform structural constraint on local bad words. It does not prove that an arbitrary later prime window belongs to any bounded safe language. Archive parallels: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [finite gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [literal boundary rows](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871).
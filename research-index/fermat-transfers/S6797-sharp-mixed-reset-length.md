# The shortest common digit-cube/Collatz reset has length twenty

Archive source: [pinned source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_cube_basin_43_transitions_and_reset_20261204/README.md). Expanded 6797; base 2095. Status: scoped theorem or exact finite certificate.

Let S be the 15 periodic positive digit-cube points in the source, C decimal digit cubes and T shortcut Collatz. The source's 24-letter reset improves to exactly 20 letters: T C^10 T C^4 T² C T. At block ends the state sets have respectively 15 elements, {371,713}, {557,1070}, {134}, {101}, {2}, {1}. This is a finite certificate, not T-only convergence. Proof of minimality: breadth-first search over finite image sets, ignoring multiplicity. Equal sets have identical futures, so global deduplication preserves shortest distance. The exact sizes of new frontiers at depths 0–20 are 1,1,2,4,8,16,32,64,128,256,512,1024,2047,4085,8140,16126,31781,62169,120467,230852,436700. No {1} appears before depth 20. At depths≤20, actual arithmetic is exact with JS Number: C never increases x beyond max(x, 729*digitcount), and T≤(3x+1)/2, giving a bound below 10^8 from the initial maximum. Reproducible standalone JavaScript:
```js
const S=[1,153,370,371,407,136,244,919,1459,55,250,133,160,217,352].sort((a,b)=>a-b);
const C=x=>[...String(x)].reduce((s,d)=>s+Number(d)**3,0),T=x=>x%2?(3*x+1)/2:x/2;
let Q=[S], V=new Set([S.join(",")]);
for(let d=0;d<=20;d++){
 if(Q.some(s=>s.length===1&&s[0]===1)){if(d!==20)throw Error(d);console.log("minimum",d);break}
 if(d===20)throw Error("no reset");
 let N=[];for(let s of Q)for(let f of [C,T]){
  let b=[...new Set(s.map(f))].sort((a,b)=>a-b),k=b.join(",");if(!V.has(k)){V.add(k);N.push(b)}
 }Q=N;
}
```
The primitive state for the reset is the whole named image set, not a histogram or cardinality. This is related to the peer's first odd return in the tournament metagraph only as a shortest physical path versus quotient comparison; the dynamics are different.

# Transfer 703 — complete failure of the cuboid discriminator, even on small strong boards

[KPS S116n4](https://github.com/eliottcassidy2000/math/commit/b5b5f63552ceade2a0f34e074b8820fb157d8f6c) says the odd residues 7,21,35 mod42 separate forbidden Hamilton values via alpha1 mod3 and a supposed curvature mismatch. The [actual all-order forbidden proofs and other fugacity bases](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/01-canon/theorems/THM-4940-odd-cycle-packing-counts-in-every-base.md) distinguish the coefficient and carry obstructions. We test and completely close the proposed residue discriminator rather than reopen the proved holes at the literal integers 7 and 21.

Use H=number of Hamilton paths, c3=number of directed cyclic triangles, and alpha1=number of all directed odd simple cycles of lengths at least 3 (not just triangles). The true identity H=1+2alpha1+4alpha2+... implies H≡1−alpha1+alpha2−... mod3. It does not force the claimed match, notably H=35 cannot simply be decoded as alpha1=17 without knowing higher packings.

## Exact finite theorems
1. Every one of the 21 odd H-residues mod42 occurs by order seven. Minimum orders for r=1,3,5,...,41 respectively:
```
1,3,4,7,5,5,5,5,6,6,7,6,6,6,6,6,6,7,6,7,6
```
(The order-one convention gives H=1; r=1 also appears at two.)
2. Among the 63 joint cells (H mod42, alpha1 mod3), exactly three are missing through order seven: (1,2),(29,2),(35,2).
3. **Every one of the 189 joint cells (H mod42, c3 mod3, alpha1 mod3) occurs in a strong eight-vertex tournament.** Hence the full three-register image is already available in strong order eight, and the minimum order at which the entire joint bank can be complete is eight by (2). These three modular reads impose no exclusion at all on one another beyond Rédei parity.

For (1), the exact witness H values in the same order are 1,3,5,91,9,11,13,15,17,19,105,23,25,27,29,31,33,77,37,39,41, with the exceptions at order seven explicitly larger than their residues. For (2), at H≡7 and H≡21 through order seven all three alpha1 residues occur. In particular:
```
n=7, arc masks 132112,131132,132156 give H=91,91,133 and alpha1=33,37,50;
n=7, arc masks 1066010,1072,152180 give H=105,105,189 and alpha1=42,40,80.
```
This directly refutes a modular curvature mismatch as a certificate of literal integer nonattainment. These results do not assert that H=7 or H=21 occur, or that arbitrary target H occurs. At order eight the entire joint bank is witnessed by a deterministic 2,317-board mask stream filtered to strong tournaments. Completeness of the target cells follows by actual positive witnesses, not sampling confidence. In the seven-site negative tests, the generation is exhaustive up to relabeling at six sites, then uses every apex mask, so the stated three absences are finite-exact.

## Replay (JavaScript)

Use lexicographic i<j bits, bit 1 meaning i→j. Hamilton paths are computed by subset/last DP; odd cycles on each odd-sized support are counted once by fixing its least vertex as start. The seven-site exhaustiveness requires only canonicalization through six. The n=8 stream is separate and has a fixed seed.
```js
const edges=n=>{let e=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)e.push([i,j]);return e};
const perms=n=>{let a=[];function f(v,p){if(!v.length)a.push(p);else for(let i=0;i<v.length;i++)f(v.filter((_,k)=>k!==i),p.concat(v[i]))}f(Array.from({length:n},(_,i)=>i),[]);return a};
const P=Array.from({length:7},(_,n)=>perms(n));
function canon(n,m){
 let e=edges(n),idx=Array.from({length:n},()=>Array(n));e.forEach(([a,b],k)=>idx[a][b]=idx[b][a]=k);
 let best=Infinity;for(let p of P[n]){
  let q=0;e.forEach(([a,b],k)=>{let v=!!(m>>idx[p[a]][p[b]]&1);if(p[a]>p[b])v=!v;if(v)q|=1<<k});best=Math.min(best,q)
 }return best;
}
function extend(n,M,z){
 let e=edges(n),old=edges(n-1),idx=new Map(e.map((v,k)=>[v.join(),k]));let v=0;
 old.forEach((x,k)=>{if(M>>k&1)v|=1<<idx.get(x.join())});
 for(let i=0;i<n-1;i++)if(z>>i&1)v|=1<<idx.get([i,n-1].join());return v;
}
function stats(n,m,requireStrong=false){
 let e=edges(n),out=Array(n).fill(0);
 e.forEach(([a,b],k)=>{if(m>>k&1)out[a]|=1<<b;else out[b]|=1<<a});
 if(requireStrong){
  let reach=1,back=1;for(let z=0;z<n;z++)for(let i=0;i<n;i++)if(reach>>i&1)reach|=out[i];
  for(let z=0;z<n;z++)for(let i=0;i<n;i++)if(out[i]&back)back|=1<<i;
  if(reach!==(1<<n)-1||back!==(1<<n)-1)return null;
 }
 let dp=Array.from({length:1<<n},()=>Array(n).fill(0));
 for(let i=0;i<n;i++)dp[1<<i][i]=1;
 for(let S=1;S<(1<<n);S++)for(let i=0;i<n;i++)if(dp[S][i])
  for(let j=0;j<n;j++)if(!(S>>j&1)&&(out[i]>>j&1))dp[S|1<<j][j]+=dp[S][i];
 let H=dp.at(-1).reduce((a,b)=>a+b,0),c3=0,alpha1=0;
 for(let S=1;S<(1<<n);S++){
  let k=S.toString(2).replace(/0/g,"").length;if(k<3||k%2===0)continue;
  let a=0;while(!(S>>a&1))a++;
  let seq=Array.from({length:n},(_,i)=>i).filter(i=>i!==a&&(S>>i&1));
  function rec(v,last){
   if(!v.length){if(out[last]>>a&1){alpha1++;if(k===3)c3++}return}
   for(let i of v)if(out[last]>>i&1)rec(v.filter(j=>j!==i),i)
  }rec(seq,a);
 }return {H,c3,alpha1};
}
let reps=[0],ans={},joint={},counts=[];
for(let n=2;n<=7;n++){
 let next=new Set();for(let M of reps)for(let z=0;z<1<<(n-1);z++)
  next.add(n<7?canon(n,extend(n,M,z)):extend(n,M,z));
 reps=[...next];counts.push([n,reps.length]);
 for(let m of reps){let s=stats(n,m),r=s.H%42;
  if(!ans[r])ans[r]={n,m,...s};let key=r+","+s.alpha1%3;
  if(!joint[key])joint[key]={n,m,...s};}
}
ans[1].n=1;
console.log(counts,Object.keys(ans).length,Object.keys(joint).length);
if(Object.keys(ans).length!==21||Object.keys(joint).length!==60)throw Error("small census");
let missing=Array.from({length:21},(_,i)=>2*i+1).flatMap(r=>[0,1,2].map(a=>r+","+a)).filter(k=>!joint[k]);
if(missing.join(";")!=="1,2;29,2;35,2")throw Error(missing);
let tbl={},rand=1234567,k=0;
for(;k<10000&&Object.keys(tbl).length<189;k++){
 rand=(Math.imul(1664525,rand)+1013904223)>>>0;
 let m=rand&((1<<28)-1),s=stats(8,m,true);if(!s)continue;
 let key=(s.H%42)+","+(s.c3%3)+","+(s.alpha1%3);
 if(!tbl[key])tbl[key]={m,...s};
}
console.log(Object.keys(tbl).length,k); // 189,2317
if(Object.keys(tbl).length!==189)throw Error("incomplete");
// tbl is the entire literal witness bank; no duplicate key is counted.
```

## Archive lenses
- [Five-point fugacity axis](https://github.com/eliottcassidy2000/math/commit/4f35d18bb29f9272ba48009d0aa536ae0acf7847) studies separate evaluations of the packing polynomial, which keep information a single H-read forgets.
- [Vacancy odd-cycle cover expansion](https://github.com/eliottcassidy2000/math/commit/3d68b788071edd21bc461bdbad21e7cb36fb627d) retains the signed-cycle lengths in a named polynomial rather than a modular aggregate.
- [Failed alpha-sum product coverage prediction](https://github.com/eliottcassidy2000/math/commit/1a1606cc660d322c826895ef8b5525c2e1341c95) distinguishes finite witness stock from global spectrum. Our strong n=8 bank certifies only the finite residue projection.
- [Gauss's seven-site disjoint-pair census and structural missing 13](https://github.com/eliottcassidy2000/each-problem/commit/56fbb5c738ffc5f67ee39878adc1b047b00c84d2) is an example where a different *named* statistic truly excludes an integer; the fully saturated modular bank here cannot substitute for such a structural constraint. No novel proof of Chan–Pak is claimed.

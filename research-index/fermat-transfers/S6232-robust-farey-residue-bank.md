# S6232 — exact four-read robust residue bank for the Farey absolute flip

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_absolute_cycle_packing_zeta_20261128/README.md). Its odd-m residue test is L≡g(m)−(2a−m+2)² mod29, g(m)=m²+m+28. For each fixed sum center c=g(m), the accessible height residues are the translate c−Q of the fifteen quadratic residues including zero. The absolute count difference −1−3m names the sum residue. There are 15 distinct centers, not 29 independent translates: g(m)=g(−1−m), with exceptional singleton center 6.

A bank of distinct centers covering ALL 29 heights needs exactly four centers; every minimum bank and every robust bank with one to six erased centers is counted below. The scan choice m is taken from a specified center's preimage fixed in advance; for each height choose a residue a by the square test. Oddness of m can be imposed by CRT as in the source. This guarantees compatible residue requests, not exact heights.

| required minimum cover multiplicity d | minimum bank | number of minimum banks | example centers |
|---|---:|---:|---|
|1|4|266|0,1,2,6|
|2|6|287|0,1,2,7,10,12|
|3|8|338|0,1,2,5,10,11,12,13|
|4|10|280|0,1,2,5,6,7,10,11,12,15|
|5|12|119|0,1,2,5,7,10,11,12,13,15,19,22|
|6|13|14|0,1,2,5,7,10,11,12,13,15,19,22,26|
|7|14|1|all except 6|

Proof of domain and maximum: completing the square gives centers 6+Q; since −1 is a square mod29, intersection |(6+Q)∩(r+Q)| equals 15 if r=6 and 7 or 8 otherwise. Indeed for nonzero t the ordered solutions x²−y²=t correspond to the 28 nonzero choices of x−y; 4 per pair of nonzero squares, 2 when exactly one is zero. The latter occur twice as positions iff t is a square (−1 square). This yields 8 when t square and 7 otherwise. Removing center 6 leaves exactly seven compatible centers for each r≠6 and 14 for r=6, so d=8 impossible and the 14-bank works. The finite exact minimum/count table is obtained by the following exhaustive replay of all 32,768 subsets (no approximation or actual large host enumeration):
```js
let p=29,Q=new Set(Array.from({length:p},(_,i)=>i*i%p));
let C=[...new Set(Array.from({length:p},(_,m)=>(m*m+m+28)%p))].sort((a,b)=>a-b);
let best=Array(16).fill(99),cnt=Array(16).fill(0);
for(let mask=1;mask<1<<C.length;mask++){
 let v=Array(p).fill(0),k=0;
 for(let i=0;i<C.length;i++)if(mask>>i&1){
  k++;for(let r=0;r<p;r++)if(Q.has((C[i]-r+p)%p))v[r]++;
 }
 for(let d=1;d<=Math.min(...v);d++){
  if(k<best[d]){best[d]=k;cnt[d]=1}
  else if(k===best[d])cnt[d]++;
 }
}
console.log(best.slice(1,9),cnt.slice(1,9));
```
A center multiplicity is physical redundancy only if different center identities survive; this is not a budget for banks allowing repeated centers or different m at the same center. The original critical shell exceptional estimates apply separately to each compatible request; finite union preserves exponent when switching among these fixed banks.

Archive lenses: [literal square shell](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_literal_square_shells_20261128/README.md), [critical shell decoder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_critical_shell_density_20261128/README.md), [marked readouts](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_uniform_and_rooted_readout_equivalences_20261126/README.md). Compare [Klein's 57 first-entry anchors](https://github.com/eliottcassidy2000/each-problem/commit/8e631977de42b8546b322c1ea1c244fe3e4cd53e): finite named coverage differs from universal exact height or time realization. Neither Chan–Pak nor LRC is proved.

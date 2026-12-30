# S291: exact scalar phase observation tariff modulo 13

Source [paired-port proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session291_cluster_ports_20261113/ports/PROOF.md) and [literal difference matrix receipt](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session291_cluster_ports_20261113/ports/receipt.json). The source establishes that all 4096 binary paired-port choices are distinguished by the eight coefficient reads modulo13. Here we price only scalar clock reads. All values are formal aggregates of marked slopes, not sums realized by one tournament.

Since all eight exponential bases are nonzero mod13, time is periodic modulo12. Remove phase 1 (identically blind), and subtract the known all-zero choice's scalar at each phase. The actual 12×12 coefficient bank C (phase rows 0..11, choice columns 0..11) is:
```
4,6,0,10,0,1,6,7,0,0,0,0
0,0,0,0,0,0,0,0,0,0,0,0
11,7,8,8,12,0,8,4,0,0,0,7
9,12,5,1,3,12,5,0,5,5,10,7
3,10,2,7,11,2,1,11,1,4,12,1
3,1,12,1,7,5,9,1,9,6,2,7
8,9,10,9,6,5,3,2,10,2,5,2
6,3,8,6,9,6,4,6,12,2,1,3
11,8,4,3,11,5,4,8,2,6,8,1
2,10,7,6,9,7,12,12,7,11,9,5
12,8,1,3,7,1,8,7,6,5,4,11
3,9,6,0,2,4,11,7,12,12,3,3
```
This is literally C[m,i]=Σ_b D[b,i] b^m mod13 extracted from the receipt. A query reads the dot product C[m]·ε. No repeated phase is allowed.

**Exact theorem.** A fixed, nonadaptive read bank requires FIVE phases to identify every choice, although the information bound is four. There are exactly 225 successful five-phase banks. An adaptive noiseless bank requires just FOUR phases in the worst case (the information bound is tight). With one arbitrary erroneous symbol and no repeat, the optimal FIXED bank needs EIGHT phases; with two arbitrary erroneous symbols it needs all ELEVEN nonblind phases. Here the phrase "one error" means one changed residue symbol, not one binary port choice.

For independent verification, the best attainable minimum Hamming distances at k distinct nonblind phases for k=0,...,11 are
 0,0,0,0,0,1,2,2,3,4,4,5.
Counts of banks attaining the best at each k are
 1,11,55,165,330,225,8,264,65,4,11,1.
Example five-phase distinguishing bank {0,2,3,4,6}; eight-phase one-error bank {0,2,3,4,6,7,8,9}. All eleven phases give distance 5. The distance criterion for correcting t arbitrary changed symbols is d_min≥2t+1.

Proof/replay (JavaScript; C is given above as a nested integer array). For a difference δ∈{-1,0,1}^12\{0}, every such vector is a difference of two valid binary choices. Enumerate its zero-phase mask. There are exactly 758 distinct masks, none all-zero difference signal across all phases. Then the minimum distance for bank S is min over masks Z of |S\Z|. Enumerating all 2048 banks gives the displayed exact table; no heuristic or random queries. Adaptive upper bound is independently verified by the exhaustive recursive feasibility test below. Lower bound 13^3<4096 excludes three adaptive queries even with unrestricted choices of scalar phases.

```js
let masks=new Set(), v=new Int16Array(12);
function dif(i,nz) {
  if(i===12) { if(!nz)return; let z=0;
    for(let j=0;j<12;j++)if(v[j]%13===0)z|=1<<j;
    masks.add(z); return;
  }
  dif(i+1,nz);
  for(let j=0;j<12;j++)v[j]+=C[j][i];
  dif(i+1,true);
  for(let j=0;j<12;j++)v[j]-=2*C[j][i];
  dif(i+1,true);
  for(let j=0;j<12;j++)v[j]+=C[j][i];
}
dif(0,false);
const pop=x=>{let n=0;while(x){n++;x&=x-1}return n};
let best=Array(12).fill(-1), count=Array(12).fill(0);
for(let S=0;S<4096;S++)if(!(S&2)){
  let k=pop(S), d=12; for(let Z of masks)d=Math.min(d,pop(S&~Z));
  if(d>best[k]){best[k]=d;count[k]=1}else if(d===best[k])count[k]++;
}
console.log(masks.size,best,count);
const rows=Array.from({length:4096},(_,s)=>C.map(r=>
 r.reduce((a,b,i)=>a+((s>>i&1)?b:0),0)%13));
function solve(ids,mask,d){
 if(ids.length<=1)return true;
 if(d===0||ids.length>13**d)return false;
 let cand=[];
 for(let j=0;j<12;j++)if(j!==1&&!(mask>>j&1)){
   let groups=Array.from({length:13},()=>[]);
   for(let i of ids)groups[rows[i][j]].push(i);
   let mx=Math.max(...groups.map(g=>g.length));
   if(mx>13**(d-1)||mx===ids.length)continue;
   cand.push({j,groups,mx});
 }
 cand.sort((a,b)=>a.mx-b.mx);
 for(let x of cand)
   if(x.groups.sort((a,b)=>b.length-a.length)
        .every(g=>solve(g,mask|1<<x.j,d-1)))return true;
 return false;
}
console.log(solve(rows.map((_,i)=>i),0,4)); // true
```

This is a concrete pigeonhole-versus-feedback phenomenon, not a generic code construction: the row bank is physically inherited and all 4096 choices retained. It complements the source's canonical [24,12,2] paired repetition code; this length-11 nonlinear 13-ary observer code has minimum distance 5, not binary Golay structure. Three archive lenses: [paired doubling and glue](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-480-skew-tower-row-code-is-dplus.md), [score lattice cusp](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4752-tournament-scores-in-ii-25-1-backward-length-and-the-a24-deep-hole.md), and [finite observer gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The peer's [physical two-read collision](https://github.com/eliottcassidy2000/each-problem/commit/205c3397fa70fe14a4308cd612a470faef25688f) is a parallel distinction: two numerical reads may forget a genuine named register. Here the fixed/adaptive resource gap is sharp. No Chan–Pak proof or intrinsic Leech construction.

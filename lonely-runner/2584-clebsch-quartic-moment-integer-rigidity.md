# Transfer 2584 — Four factorial moments completely recover the Clebsch count histogram

S132 [actual script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_farey_graph_pz_carriers_codex_s132.py), [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_farey_graph_pz_carriers_codex_s132.out), [reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc14-farey-graph-pz-carrier-synthesis-codex-s132.md). The source's Clebsch 2-(16,6,2) neighborhood model and its independent-six-sector PZ toy calibration are distinct. The result below makes the proposed fourth-moment upgrade exact **inside the Clebsch binary-mask carrier**, not for arbitrary physical phases.

## Four moments suffice, and three do not

Let B be the symmetric closed-neighborhood incidence matrix of the Clebsch graph, with B²=4I+2J and BJ=6J. This frame identity and its Smith read were already established in [transfer 2512](https://github.com/eliottcassidy2000/each-problem/commit/477d6d1ba45cd7eae59a5dcd169ecfde0c0ac8f0). For a binary indicator f of s marked labels, y=Bf has entries 0,…,6. Put h_j=number of y entries equal j. The universal moment identities are
    Σ h_j=16,  Σ j h_j=6s,  Σ binom(j,2) h_j=s(s−1).
Indeed the first two incidence moments follow by counting block-point and block-pair occurrences. Define F_r=Σ binom(j,r) h_j. We prove that (F_1,F_2,F_3,F_4) determines the *entire histogram* h, including h0, on the integer moment region above. Thus this is stronger than a check on the 65,536 actual masks.

Suppose h,h' have equal first four factorial moments. The difference polynomial Σ(h_j−h'_j) z^j has a root of multiplicity≥5 at z=1, and degree≤6. Its coefficient vector is
    δ=a(1,−5,10,−10,5,−1,0)+b(0,1,−5,10,−10,5,−1)
for integers a,b (the end coefficients determine them). The positive mass is ≤16. If ab≤0 the two summands' signs agree wherever they overlap, so the positive mass is 16(|a|+|b|). If a≥b≥0, the entries 0,2 and the positive part at 5 already give mass≥a+10a−5b+max(0,−a+5b)≥10a. By swapping a,b and reversing signs, the same bound holds for same-sign coefficients with larger |b|. Hence up to sign the only nonzero candidates are (a,b)=(1,0),(0,1),(1,1).

- The first two have positive mass 16 and first moments 40 and 56 respectively. There is no shared remainder; neither first moment is divisible by 6. Impossible.
- For (1,1), the difference is (1,−4,5,0,−5,4,−1); the positive part has mass 10, first moment 30 and second factorial moment 45. The common remainder has six entries counted with multiplicity. Its average is t=s−5, and its second factorial moment would be s(s−1)−45=t²+9t−25. By convexity of j(j−1)/2, six entries of mean t have second factorial moment at least 3t(t−1). Yet the difference is −2(t−3)²−7<0. Impossible.

Thus δ=0. A bounded exact decoder tries h5,h6≥0 with h5+h6≤16 (153 trials), subtracts their contributions to F0,…,F4, then solves for h4,h3,…,h0 in reverse order using triangular binomial coefficients. At most one residual nonnegative integral solution satisfies the constraints. No higher moments are needed for the union mass 16−h0.

Sharpness on actual masks: use F2^4 vertices 0,…,15 with generators {1,2,4,8,15}. The six-mark masks 63 and 854 (binary bit masks) give h=(0,4,6,4,2,0,0) and h'=(1,0,12,0,3,0,0). F1,F2,F3 tie at (36,30,12); F4=2 versus 3; the union sizes are 16 versus 15. Degree three genuinely fails even at support six. Full histogram still loses named geometry: masks 5763 and 287 have the same h=(0,3,8,4,0,1,0), but induce 2 versus 6 Clebsch edges. Those are concrete nonisomorphic masks, even with every moment identical.

## PZ loss on the actual finite design

For s>0 uniform choice of closed-neighborhood site makes the count N have mean 6s/16 and second moment (2s²+4s)/16. PZ gives integer union size ≥ceil(18s/(s+2)). The true minimum values are:
- s=0: min 0, max 0, PZ floor 0
- s=1: min 6, max 6, PZ floor 6
- s=2: min 10, max 10, PZ floor 9
- s=3: min 12, max 13, PZ floor 11
- s=4: min 12, max 16, PZ floor 12
- s=5: min 14, max 16, PZ floor 13
- s=6: min 14, max 16, PZ floor 14
- s=7: min 15, max 16, PZ floor 14
- s=8: min 15, max 16, PZ floor 15
- s=9: min 15, max 16, PZ floor 15
- s=10: min 15, max 16, PZ floor 15
- s=11: min 16, max 16, PZ floor 16
- s=12: min 16, max 16, PZ floor 16
- s=13: min 16, max 16, PZ floor 16
- s=14: min 16, max 16, PZ floor 16
- s=15: min 16, max 16, PZ floor 16
- s=16: min 16, max 16, PZ floor 16

The minimum has a direct proof. At s=1,2,3 use the block size, pair intersection 2, and inclusion-exclusion (for s=3, union≥12). At s=4 PZ gives ≥12. Explicit masks 25 and 60 attain the s=3,4 minima. For s=5,6, three empty neighborhoods would have union≥12 by inclusion-exclusion of their pair intersections, leaving at most four marked labels. Thus at most two empties; choose s in the six-point complement of the union of any two blocks to attain two. For s=7,…,10 two empties would leave at most six possible marked labels, and the complement of a single block attains one empty. For s≥11 no empty is possible. This gives the exact PZ correction without assuming independent sector events.

## Exhaustive replay and moment-region check

All 65,536 binary masks have 63 distinct histograms (counted by s). Independent enumeration of all 74,613 compositions of 16 into seven nonnegative counts finds 113 histograms satisfying the two design moment equations; the first four moments distinguish all 113. Not every syntactically feasible histogram comes from a mask, so these counts make the incompleteness of the moment-region read explicit. The following exact JS tests both sets and literal counterexamples:

```js
const pc=new Uint8Array(65536);for(let x=1;x<pc.length;x++)pc[x]=pc[x>>1]+(x&1);
const B=Array.from({length:16},(_,x)=>[0,1,2,4,8,15].reduce((s,d)=>s|(1<<(x^d)),0));
const C=(n,k)=>{let a=1;for(let i=0;i<k;i++)a=a*(n-i)/(i+1);return a};
function hist(m){let h=Array(7).fill(0);for(let b of B)h[pc[b&m]]++;return h}
const mom=(h,k)=>h.reduce((a,z,j)=>a+z*C(j,k),0);
let maps=Array.from({length:17},()=>new Map),U=Array.from({length:17},()=>[16,0]);
for(let m=0;m<65536;m++){let s=pc[m],h=hist(m),key=[1,2,3,4].map(k=>mom(h,k)).join(",");
 if(mom(h,1)!==6*s||mom(h,2)!==s*(s-1))throw Error("design");
 let old=maps[s].get(key);if(old&&old.join()!=h.join())throw Error("quartic collision");maps[s].set(key,h);
 U[s][0]=Math.min(U[s][0],16-h[0]);U[s][1]=Math.max(U[s][1],16-h[0]);
}
if(JSON.stringify(maps.map(m=>m.size))!==JSON.stringify([1,1,1,2,4,5,7,7,7,7,7,5,4,2,1,1,1]))throw Error("histograms");
if(JSON.stringify(U)!==JSON.stringify([[0,0],[6,6],[10,10],[12,13],[12,16],[14,16],[14,16],[15,16],[15,16],[15,16],[15,16],[16,16],[16,16],[16,16],[16,16],[16,16],[16,16]]))throw Error("union");
let all=0,tested=0,formal=new Map;
function f(i,r,h){if(i===6){h=[...h,r];all++;let m1=mom(h,1);if(m1%6)return;let s=m1/6;if(s>16||mom(h,2)!==s*(s-1))return;tested++;
 let key=[1,2,3,4].map(k=>mom(h,k)).join(","),old=formal.get(key);
 if(old&&old.join()!=h.join())throw Error("formal collision");formal.set(key,h);return}
 for(let t=0;t<=r;t++)f(i+1,r-t,[...h,t]);
}
f(0,16,[]);if(all!==74613||tested!==113||formal.size!==113)throw Error("region");
const e=m=>{let z=0;for(let i=0;i<16;i++)if(m>>i&1)for(let j=i+1;j<16;j++)if(m>>j&1&&[1,2,4,8,15].includes(i^j))z++;return z};
if([1,2,3].some(k=>mom(hist(63),k)!==mom(hist(854),k))||hist(63)[0]===hist(854)[0])throw Error("cubic");
if(hist(5763).join()!=hist(287).join()||e(5763)!==2||e(287)!==6)throw Error("labels");
console.log({histograms:maps.map(m=>m.size),U,all,tested});
```

Archive lenses: [separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [named boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). Here the integer difference nullspace plus the positive moment constraints kill the two free coefficients; that is exactly why a quartic register succeeds in a finite carrier when a generic moment bound cannot. The graph's six-site support is not automatically the LRC14 missing-sector distribution. Neither this nor S132's PZ toy model proves the physical HYP-2823 inequality or LRC14.

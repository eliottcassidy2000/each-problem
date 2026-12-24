# Mac-mini S113: all-order clock classification and first nonflat shell

Pass 177 / final index3888. Source [THM878 clock theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-878-clock-theorem-flat-deficit.md), [S113 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2302-from-mac-mini-2026-07-16-mac-mini-2026-07-16-s113-the.md). Klein's [S314 referee](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/clock_moduli_largetheta_Qs_klein_S314.py) already removes the long q>14 scan by adjacent pairs at a=1; credit for that simplification. Here the argument extends all k≥3, classifies even k and obtains explicit first positive shell by named missing residues. Roots THM878 clock, THM882 flat/twice-good, S314 CRT endpoint audit. Peer Shannon's missing-ear reachability, KPS's finite switching language, Lagrange's named ballot phase.

## Theorem
For integer k≥3 let ℓ=2/(k+1), S_k(x)=Σ_{d=1}^{k−1}(k−d)(ℓ−||dx||)_+, and D_k(q)=average over (a,q)=1 of S_k(a/q)−(k−1)/(k+1). At q=1 use a=0. Then D_k(q)≥0 and
- even k: zero iff q=k or k+1;
- odd k: zero iff q=(k+1)/2, k or k+1.
In particular k13 has exactly7,13,14, with no cutoff scan. 

Place k equal arcs of length ℓ centered at fractional positions j a/q (j=1..k). Since ℓ≤1/2, their pair overlap measure is the tent. Occupancy H(t) is integer with mean kℓ. Hence
S_k−(kℓ−1)=∫ (H−1)(H−2)/2 ≥0, equality iff occupancy is 1 or2 a.e. This identity retains both empty-cell and triple-overlap costs.

* q≤k/2: if k>2q some residue has ≥3 identical arcs; if k=2q every residue occurs twice but arcs too short to cover, since ℓ<1/q. Strict.
* k/2<q<k: each residue occurs once and some twice. If q>(k+1)/2 the duplicated site's arc overlaps a neighboring site over a positive interval, causing triple occupancy; q=(k+1)/2 when k odd has exact tile length1/q and multiplicity1 or2.
* q=k: each grid site once, ℓ between 1/q and2/q. q=k+1: all except one grid site, ℓ=2/q; complete grid covers exactly twice, deleting one arc gives occupancy1 or2.
* q>k+1: one primitive a=1 is sufficient by Klein's adjacent-pair principle: S_k≥(k−1)(ℓ−1/q)>(k−1)/(k+1). Sharper two-distance lower deficit = (3k−5)(1/(k+1)−1/q), since both d1 and2 are within the tent. Nonnegative other primitive residues then imply strict average. No assumption of all residues being strict.

## Exact first shell q=k+2 (q≥5)
The full q-grid has occupancy2 except each of q triple zones of length 2/[q(q−1)]. Delete two missing centers 0 and −a. Let δ=min(a,q−a). Each missing center removes three triple zones. Their removed-zone overlaps count 2 at δ1, 1 at δ2, zero otherwise (q≥5). Empty cells are possible only if the two missing centers are adjacent (δ1), giving a single double-only interval of length (q−3)/[q(q−1)]. Thus the deficit is exactly
  S_(q−2)(a/q)−(q−3)/(q−1)
  = [2(q−6)+(q+1)1[δ=1]+2·1[δ=2]]/[q(q−1)].
Averaging over units, δ1 gives two residues, δ2 gives two iff q odd. Therefore
  D_(q−2)(q) = [2(q−6)φ(q)+2(q+1)+4·1[q odd]]/[q(q−1)φ(q)].
At q15 (k13) exact primitive-average first shell is 3/28; pointwise three possible debts 18,20,34 over210. This quantitative formula identifies the adjacency of missing grid positions, not just total uncovered mass. 

## Integer replay
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;let checks=0,edge=0;
for(let k=3;k<=40;k++)for(let q=1;q<=80;q++){
 let sum=0;for(let a=0;a<q;a++){if(gcd(a,q)!==1)continue;let d=0;
 for(let j=1;j<k;j++){let r=a*j%q;d+=(k-j)*Math.max(0,2*q-(k+1)*Math.min(r,q-r))}
 d-=(k-1)*q;if(d<0)throw Error("negative");sum+=d;checks++;
 if(q===k+2){let dis=Math.min(a,q-a),rhs=2*(q-6)+(dis===1?q+1:dis===2?2:0);if(d!==rhs)throw Error("edge");edge++}}
 const target=q===k||q===k+1||k%2===1&&q===(k+1)/2;
 if((sum===0)!==target)throw Error([k,q,sum])
}
console.log(checks,edge) // 74708,536
```
Next: q=k+3 with three missing sites and a literal adjacency cluster expansion. This is an exact AP pair-overlap theorem, not full LRC(k+1), nor a statement of k-uniform sinc cancellation.

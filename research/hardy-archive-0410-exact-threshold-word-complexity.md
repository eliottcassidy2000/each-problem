# Exact finite factor complexity of the carousel threshold word

Source https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa . The archived n+1 complexity observation is a moving boundary phenomenon, not a Fibonacci substitution or a proof of Collatz-like unpredictability. For n=2m+1 the named spectral tape 1[Q_k>1], k=1..m, has ones at odd k<n/3 and zeros elsewhere. Write L for the largest such odd k (zero if none), z=m−L. The word is an alternating prefix of odd length L ending in 1, followed by z zeros.

Exact number P(r) of distinct noncyclic factors of length r (1≤r≤m):
- L=0: P(r)=1.
- r=1 and L,z>0: P(1)=2.
- L,z>0, r≥2:
P(r)=1[r≤L]+1[r<L]+1[r≤z]+max(0,min(L,r−1)−max(1,r−z)+1)−1[L≥r+1].
Proof: Pure alternating factors yield the first two indicators; the pure zero factor gives the third. A factor crossing the interface consists of a≥1 alternating symbols ending in 1 and r−a≥1 trailing zeros. The possible a lie from max(1,r−z) to min(L,r−1). Each is distinct, since its last 1 is at position a. Only a=r−1 can duplicate a pure alternating factor (single terminal zero); this duplicates iff both parity starts are available, L≥r+1. If L=r, the sole pure prefix starts at1 while the crossing factor starts at0, so no duplication. That proves the formula. The r=1 exception avoids double-counting the pure zero letter. If z=0 the word is purely alternating and P(r)=1+1[r<L].

For L≥z>0 this simplifies to the exact trapezoid
P(r)=min(r+1,z+1,m−r+1).
In particular every prime n≥11 has this form: increase with slope1 to r=z, plateau z+1 for z≤r≤L, then decrease with slope−1 to one. As n→∞ with fixed r, eventual factor complexity is r+1, though the actual tape's prefix limit is alternating and the zero boundary moves off to infinity. Therefore the finite family limit of factor vocabularies cannot by itself identify an irrational mechanical slope or a hard-to-shortcut orbit. For all odd n and every threshold τ≥1/2, the exact spectral formula likewise gives an alternating prefix ending at the last odd k<2n arcsin(1/(2sqrt τ))/π, with no even modes (Q_even≤1/2), so the same factor formula applies.

Independent 31,375 literal substring comparisons (odd n3..501):
```js
for(let n=3;n<=501;n+=2){let m=(n-1)/2,L=0;for(let k=1;k<=m;k+=2)if(3*k<n)L=k;let z=m-L,w=Array.from({length:m},(_,i)=>i<L&&i%2===0?1:0).join("");
for(let r=1;r<=m;r++){let observed=new Set(Array.from({length:m-r+1},(_,i)=>w.slice(i,i+r))).size,formula=L===0?1:r===1?2:+(r<=L)+ +(r<L)+ +(r<=z)+Math.max(0,Math.min(L,r-1)-Math.max(1,r-z)+1)- +(L>=r+1);if(observed!==formula)throw Error("mismatch")}}
```
Three archive lenses: https://github.com/eliottcassidy2000/math/commit/ff3c4f859754f2a9026d78bc9913ae6a68002c52 border remembers/doubling forgets; https://github.com/eliottcassidy2000/math/commit/563cabad1036b31817cf76c34ebfbf357576e918 period-depth audit; https://github.com/eliottcassidy2000/math/commit/79de929efcb424ddfaf68ba0f93bf429d5f4add6 antipodal parity. Compare Gauss's two-color circular caps and Shannon's common-stride compatibility; the present word is a named spectral threshold with one interface, not a native Collatz tape. No homology or universality inference.

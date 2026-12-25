# A fractional-startup schedule for odd-power rail energy

2026-12-25. With the same definition of E_k and the same two good base classes as [the four-row bound](https://github.com/eliottcassidy2000/math/commit/ed8a77a9af6b952d4b605f23de4058340f80825e), the delayed-window method gives **E_k=O((91/20)^k)**. This refines [the nine-layer schedule](https://app.slack.com/archives/C0CR5PHT4LR/p1798208517702269) and [the geometric schedule](https://app.slack.com/archives/C0CR5PHT4LR/p1798208562371589). The argument uses the published digit/linearization bounds, not a new independence assumption or a pointwise Collatz result.

For first separation j≥1, the common prefix has at most 2^j choices. Fix the split digit too at an absolute cost and take j as the nominal current depth (the actual depth is then at least j). A lift of length l≤current depth costs at most A_t^(j-r) A_(t+1)^r, l=tj+r, where A_t=F_t(0), A_0=1, and F_t is the delayed max-state recurrence from the four-row proof. The reverse summation works at any fixed finite t because every last factor depends only on its predecessor and earlier source digits. The input prefixes and residues select the initial offsets; none of the maxima require them to be independent. The j=0 case has no delay, and can be counted directly: at valuation v₂(u−1)=1 the corresponding first-place row has at most six formal choices, but since the coefficient ratio reduces to ±3 mod8, the single-place signed difference matching has weight at most four. Indeed, for shift zero the only reachable pair has d=d'=0, of weight four; a nonzero shift admits at most two pairs, and their total weight is at most four (a pair with both zero would require shift zero). Thus the no-delay cross energy is bounded by 4 per digit. All-equal prefixes are O(2^k).

Set m=32. At q units of j/m store the minimum formal cost D_q^(j/m), initializing D_m=2^m. The incoming step h is legal iff 2h≤q. If h=tm+r, its multiplier in D is A_t^(m-r) A_(t+1)^r. Evaluate q=m,…,32m. With B=909/200 the replay proves D_q<B^q and 6D_q<B^(q+1). Between consecutive grid points a leftover fraction x∈[0,1] of one grid unit is charged at 6, so D_q 6^x≤B^(q+x) by log interpolation between those two inequalities.

Rounding the fixed grid schedule costs only a constant: replace all nominal depths q_i j/m by ceilings. A legal step stays legal since ceil(2x)≤2ceil(x). Every window length changes by at most one and the bank is finite, so the cost changes by an absolute factor across the bounded number of windows, independent of j,k. For a requested integer depth K on [j,32j], take q=floor(mK/j); the rounded endpoint is at most K. Pay elementary six-way cost for the leftover. The split digit can be prepaid with an absolute multiplier and omitted from K.

For arbitrary K≥32j, remove whole 16j blocks until the remainder depth is in [16j,32j). Schedule that depth first, then append the removed blocks. All are legal by construction and A_16<B^16, so their cost is bounded by B raised to their combined length. Each j therefore contributes O(B^k); summing gives O(k B^k)=O((91/20)^k). No Sidon-scale estimate or forward descent follows.

## Exact replay (JavaScript; replace text by console.log locally)

```js
const w = [2n,1n,0n,0n,0n,0n,0n,1n], digits = [7,0,1];
let F = w.map((_,D)=>digits.reduce((s,d)=>s+w[d]*w[(d+D)%8],0n));
const A = [1n,F[0]];
while (A.length <= 17) {
  F = F.map((_,D)=>w.reduce((best,_,z)=>{
    let cost=digits.reduce((s,d)=>s+w[d]*w[(d+D)%8]*F[(z+2*d)%8],0n);
    return cost>best?cost:best;
  },0n));
  if (F.some(x=>x>F[0])) throw Error("row max");
  A.push(F[0]);
}
const m=32,N=32*m,D=Array(N+1).fill(null);
const C=Array.from({length:N/2+1},(_,h)=>{
  let r=h%m,t=(h-r)/m;
  return A[t]**BigInt(m-r)*A[t+1]**BigInt(r);
});
D[m]=2n**BigInt(m);
for(let q=m;q<=N;q++) {
  if(q>m) for(let h=1;2*h<=q;h++) if(D[q-h]!==null) {
    let c=D[q-h]*C[h];
    if(D[q]===null || c<D[q]) D[q]=c;
  }
  if(D[q]*200n**BigInt(q)>=909n**BigInt(q) ||
     6n*D[q]*200n**BigInt(q+1)>=909n**BigInt(q+1)) throw Error(q);
}
if(A[16]*200n**16n>=909n**16n) throw Error("terminal");
text({checks:2*(N-m+1)+1, A16:String(A[16])});
```

Archive comparisons (structural analogies, not lemmas used):
- [Tight-locus phase folding](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L8172-L8184): a sparse physical tie set matters even when a wider local estimate is available.
- [Stable resonance bank under spread](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L22440-L22452): keeps a bounded certificate separate from the unbounded physical scale.
- [Fixed-round unit-spine scaffold](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57290-L57302): a finite bank needs an explicit bridge; here it is feasible ceiling rounding and whole-block continuation.

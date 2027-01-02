# S68: all-order extreme triangle-flip law, sharp gap and parity

Verified transfer 1005, actual source https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81 (kind-pasteur 2026-03-14 S68). Archived order5 coupling says when dc3=+3, dc5 is 1 or3 and |delta H|=10 impossible. This generalizes through the entire odd-cycle packing polynomial, not just through triangles and pentagons. The 27% information-channel fraction at small n cannot persist all order: H≤n! so its entropy ≤log2(n!)=O(n log n) versus binom(n,2) independent orientation bits. Converse reverses every arc and preserves H, hence each nonempty H-fiber indeed has full Hamming diameter.

## 1. Exact extreme flip

For a tournament of order n=r+2, flipping u→v to v→u changes c3 by at most r. Equality +r holds iff originally u→w→v for EVERY intermediate vertex w: originally u is the source, v the sink. This follows directly by checking each triple {u,v,w}. Let R=T−{u,v}. Before flip H=H(R). After flip every new simple directed odd cycle contains the flipped arc, hence these new cycles are mutually conflicting and at most one appears in an odd cycle pack.

For odd ℓ>=3, the exact increment of the simple cycle count at length ℓ is
 Δc_ℓ = Σ_(S⊂R, |S|=ℓ−2) H(R[S]).
Each new cycle uses the literal path u→S→v and then the single return v→u. No old cycle involved either extreme. More generally the Hamilton increment satisfies the two-color convolution
 ΔH = 2 Σ_(S⊂R, |S| odd) H(R[S]) H(R−S).

Use H=I(2), where I counts disjoint odd cycle packs. Fix a full pack P of j cycles of R using v(P) vertices. Each cycle chooses its own color class (all its vertices together) and each uncovered vertex chooses independently. The parity of |S| is the parity of the number of selected cycle-atoms plus singleton-atoms, because all cycles are odd. For r>=1 there is at least one atom. Exactly half the 2^(r−v(P)+j) assignments have odd |S|; packing weight is 2^j. Thus the entire exact increment is

 ΔH = Σ_(P odd-cycle pack of R) 4^|P| · 2^(r−v(P)).

This is the all-length coupling, a two-variable marked fugacity (cycles versus covered sites), importantly not just the scalar H(R).

## 2. Sharp first gap

The empty pack contributes 2^r. For transitive R this is the exact value, and only transitive R attains it. For every cyclic R a directed triangle contributes 4·2^(r−3)=2^(r−1), so ΔH≥3·2^(r−1). Equality iff there is exactly one odd cycle in R, necessarily a triangle, equivalently a single cyclic triangle SCC and all other SCCs singleton. Both bounds are attained at each r>=3. Thus the extreme flip has a gap of length 2^(r−1) immediately above the minimum. At r=3 the only choices are 8 or12, at r=4 the only choices are 16,24,32; the archived order5 exclusion follows, while other flip types at order6 are separate.

The source's integer parity observations have a global version. Every pack term is 2^(r−v(P)+2j), with v(P)≡j mod2. For odd r>=3, all terms except a single Hamilton cycle of length r are divisible by 8 (empty term included); hence ΔH≡4 c_r(R) mod8. For even r>=4 all terms except singleton cycles of length r−1 are divisible by16, hence ΔH≡8 c_(r−1)(R) mod16. The exceptional coefficients count individual oriented cycles. Reverse maximal flip gives the negative increments.

## 3. Uniform random intermediate board

For independent fair arcs, H(R[S]) and H(R−S) independent, with expected H on s>=1 vertices equal s!/2^(s−1). Empty board has H=1. In the two-color convolution each nonempty proper odd S contributes the same size-aggregated r!/2^(r−2) before the factor2. If r is odd the all-R endpoint contributes r!/2^(r−1) before factor2. Summing gives E[ΔH]=r·r!/2^(r−2) for every r>=1. This is a finite exact average, not a typical concentration or high-tail claim.

## 4. Replay

All labeled intermediate boards at r=1..5, and 1000 reproducible pseudorandom masks at r=6,7, were checked independently by (i) H subset DP before/after the extreme flip, (ii) actual named partition convolution, and (iii) odd-cycle pack recurrence with singleton vertex factor2 and each cycle factor4. For every odd subset the cycle multiplicity is computed by DFS rooted at its least vertex. Packed recurrence chooses the least remaining vertex, either singleton or one containing cycle. All three exact integers agree. Parity checked separately. Census:
[
  {
    "r": 1,
    "total": 1,
    "min": 2,
    "mincyc": null,
    "mean": 2,
    "divfails": 0
  },
  {
    "r": 2,
    "total": 2,
    "min": 4,
    "mincyc": null,
    "mean": 4,
    "divfails": 0
  },
  {
    "r": 3,
    "total": 8,
    "min": 8,
    "mincyc": 12,
    "mean": 9,
    "divfails": 0
  },
  {
    "r": 4,
    "total": 64,
    "min": 16,
    "mincyc": 24,
    "mean": 24,
    "divfails": 0
  },
  {
    "r": 5,
    "total": 1024,
    "min": 32,
    "mincyc": 48,
    "mean": 75,
    "divfails": 0
  },
  {
    "r": 6,
    "total": 1000,
    "min": 64,
    "mincyc": 96,
    "mean": 268.496,
    "divfails": 0
  },
  {
    "r": 7,
    "total": 1000,
    "min": 128,
    "mincyc": 192,
    "mean": 1130.568,
    "divfails": 0
  }
]

Three archive lenses: https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05 (hidden cycle lifts), https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0 (overlap weight), https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64 (shifted independence). Gauss's global-return bouquet decoder uses the same pre/post color split; the formula here is unrestricted in the intermediate board and keeps actual covered support. General Chan–Pak remains open.

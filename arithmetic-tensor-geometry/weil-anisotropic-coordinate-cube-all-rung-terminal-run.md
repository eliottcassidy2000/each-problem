# Exact all-rung anisotropic coordinate repair by terminal-run ownership

**PROVED.** This answers the lower-rung question in [Hardy's two-rung theorem](https://github.com/eliottcassidy2000/each-problem/commit/f11bb6c364972fc73ae69a8f45c8cc7607d3d1b7), retaining its n regular factors a≥n and exceptional factor b≥1. There is no longer a restriction b≥n−2. Use the inherited support-invariant 2×(n+1) ladder in [the archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_coordinate_cube_anisotropy_threshold/README.md). The exact maximum saved weight above Good (the last-parity bank) is

    max(0, max_{1≤L≤ceil(n/2)}
      Σ_{j=0}^{L−1} [(k_j−b) C(n,k_j) a^{k_j}
                    − (k_j−1) C(n,k_j−1) a^{k_j−1}]),
    k_j=n−2j.

When k_j=1 the second summand is zero. An optimal repair is a single terminal run of consecutive Bad edges (in the alternating parity index) in the lower ladder. Length zero means no repair. This is an all-rung formula with O(n) exact arithmetic stages and a structural optimum, stronger than numerical DP alone.

## 1. Freeze the upper ladder without assuming its optimum

Let u_k,v_k be original bits on lower and upper sites. The horizontal k→k+1 weights are
H_k=(n−k) C(n,k) a^{k+1} below and b H_k above.
Vertical k rung u_k→v_k has weight V_k=b C(n,k) a^k.
Each forward 0→1 edge saves its weight.

For any fixed lower bits, there exists an optimal upper row with v_k=1 exactly for k≡n mod2. Work downward starting with v_n=1, which weakly improves any assignment (no upper outgoing edge). If v_(k+1)=0, choosing v_k=1 cannot lose an upper outgoing or vertical reward and may gain incoming reward. If v_(k+1)=1, changing v_k=1 to 0 gains b H_k and loses at most b H_(k−1)+V_k, with H_(−1)=0. Since
H_k−H_(k−1) = ((n−k)a−k) C(n,k) a^k ≥ C(n,k)a^k
for k≤n−1 and a≥n, the change never decreases the reward. Repeat down the row. This proves the upper freeze with the full vertical budget, not mere horizontal maximality.

## 2. Lower conflict bank becomes a line

With upper bits frozen, the remaining objective on u consists of lower horizontal 0→1 rewards and unary prizes V_k for u_k=0 at k≡n mod2. Good lower edges have head parity opposite n; they are mutually compatible with all unary prizes.

Every selected Bad lower edge ending at k≡n mod2 (1≤k≤n) requires u_(k−1)=0,u_k=1. It gains H_(k−1), loses unary prize V_k and conflicts with Good edges immediately before and after it, at indices k−2 and k when those exist. A set of selected Bad edges is pairwise compatible. All other Good edges and unary prizes not forbidden by these choices can be simultaneously satisfied, since they simply impose the default Good bits at unforced sites. This gives exact objective gain
Σ(selected k)(H_(k−1)−V_k) − weight of union of their Good neighbors.
Any extra Bad edges that happen to be satisfied only improve the lower-bound construction; the exact maximizing solution is recovered by taking the actual selected Bad set.

Different components of selected Bad edges conflict with disjoint Good banks, where adjacent selected indices differ by 2 and share one Good edge. If a component does not contain k=n, charge each selected edge to its own *right* Good neighbor of weight H_k. These neighbors are distinct and H_k≥H_(k−1). Such a component's gain is nonpositive, even before the unary loss. Remove every nonterminal component. An optimum thus consists of a terminal run n,n−2,...,n−2(L−1), or the empty set. The union of neighboring Good edges for that run is precisely its distinct left neighbors of indices k−2 (the right neighbor of each nonfinal edge is the left neighbor of the next edge). Hence sum the terms H_(k−1)−V_k−H_(k−2), treating out-of-range H as zero. Substituting H_(k−1)=k C(n,k)a^k gives the claimed closed finite maximum. The bank has unique named ownership: each internal Good charge is paid exactly once, not once per adjacent repair.

## 3. Known rungs, sharp examples and remaining scope

If b≥n−2, adding any k≤n−2 to a terminal run contributes nonpositive weight; L=0 or1 suffices. L=1 gives (n−b)a^n−n(n−1)a^(n−1), exactly Hardy's formula. For lower b, longer runs can improve.
Example n=4,a=4,b=1: the single top repair gives 0, but k=4,2 yields gain 80. At n=4,a=5,b=1, the two-step gain is 505. These examples show that simply testing the top conflict neighborhood misses the true lower-rung optimum.

Independent four-state max-plus ladder DP checked 4,488 profiles n=2,...,45, all b=1,...,n+2, a in {n,n+1,2n,n²+1} with duplicates removed. Every profile agrees with terminal-run formula; 1,934 profiles have optimal terminal run of length at least two. The proof covers all integer n≥2,a≥n,b≥1; it does not cover a<n, multiple exceptional factors or arbitrary weighted cubes.

## Archive links
[Cube bucket balance](https://github.com/eliottcassidy2000/math/commit/a61a03ea10bc5595dd0395610128b6428545cc0a), [two-bit ladder reduction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_coordinate_cube_anisotropy_threshold/README.md), [LCA orbit ownership](https://github.com/eliottcassidy2000/each-problem/commit/60265dfe2fa55a70467a637586b33bf5d7d6b043) are distinct contexts for retaining named overlapping charges. No Collatz, π, or general cube-repair conjecture follows beyond this parameter range.

# Exact frustration budget and the three-geometric endpoint law

Transfer 1466: [Opus S19](https://github.com/eliottcassidy2000/math/commit/b8ba82b1602f337a6cfd56c48efa729369de141d). Use the [exact two-tile interaction](https://github.com/eliottcassidy2000/each-problem/commit/d4596acdb742685cc3a87998e5bf82afbcbc66e2); all negative interactions in a fixed ascending chart are between reversals with the same lower or same upper endpoint. If the other endpoints have distance k≥1, their absolute weight is w(k)=2^max(1,k−1).

## Exact layer and tile reads

Write W(L)=sum_{k=1}^L w(k). Then W(0)=0 and W(L)=2^L for L≥1. When adding vertex n, new-new weights sum over the pairs of possible new lower endpoints:
sum_{k=1}^{n−3}(n−2−k)w(k)=sum_{L=1}^{n−3}W(L)=2^(n−2)−2.
For new-old weights, fix the lower endpoint a of the new reversal. The old upper endpoints range a+2,…,n−1; the weights sum to W(n−a−2). Summing a gives the same 2^(n−2)−2. Hence F(n)=2^n−4(n−1) for n≥3, with F(3)=0. This proves the archive's layer symmetry without simulation.

For a tile (a,b) of skip s=b−a≥2, the **exact** negative load is
L(a,b)=2W(s−2)+W(a−1)+W(n−b).
Indeed the same-lower and same-upper groups are disjoint, and their other endpoints run to either side of b and a respectively. Thus rho=L(a,b)/2^(s−1). For s≥3 the first two terms already equal the linear energy: rho≥1, with equality precisely at the apex (a,b)=(1,n). For s=2 the formula is [W(a−1)+W(n−b)]/2; in particular a corner has rho=2^(n−4) for n≥4, not the archived 2^(n−3) under this single-count convention. At n=3 the sole reversal has no frustrated neighbor. Convexity of W shows the maximum over skip-two tiles occurs at corners; no higher-skip tile exceeds this maximum for n≥4: their numerator ≤2^(s−1)+W(n−s−1), so rho≤1+2^(n−2s) if n−s−1>0, and rho=1 if zero. For n=4,5 the small cases give the same bound directly. For n≥6, s≥3, 1+2^(n−6)≤2^(n−4).

## Marked probability and the critical window

Sample a negative interaction with probability proportional to its weight, retaining which shared endpoint type it has. For a common lower endpoint a and other endpoints b<c, put u=a−1, v=b−a−2, z=n−c. These are nonnegative and k=c−b=n−3−u−v−z≥1. The upper-end case is the reflected version. Thus each type and each triple of nonnegative integers with sum ≤n−4 has exactly one interaction. Its absolute weight is 2^(n−4−u−v−z), except the last shell u+v+z=n−4 where it is 2 rather than 1.

Dividing by F(n), the marked distribution converges in total variation to a fair type bit and three independent geometric(1/2) variables on {0,1,...}. The limit assigns probability 2^(−4−u−v−z) per type and triple. The boundary shell correction and normalization differ by O(n^3 2^(−n)); the excluded geometric tail has the same bound. Consequently r=n−k has limiting law Pr(r)=binom(r−1,2)2^(−r), r≥3, expected r=6. This is an exact marked endpoint counterpart to [the spectral moving critical window](https://github.com/eliottcassidy2000/each-problem/commit/1065a2870c7e535028615f2905ff6843a96edbfc), but concentrates at long named contacts rather than unmarked eigenmodes.

For any fixed Rényi order q>0 the partition sum of the limiting law is
Z(q)=2^(1−4q)/(1−2^(−q))^3.
The finite laws' sums converge to Z(q), by geometric tails (the last shell contributes O(n²2^(−qn))). At q=1 the information entropy is 1+3*2=7 bits, since each geometric variable has mean1; the same uniform polynomial-geometric domination justifies convergence of finite Shannon entropy. For q=0 the finite support grows as 2 binom(n−1,3), so the order-zero entropy diverges. The marked interaction has an order-zero threshold, not the spectral half-order or Wasserstein order-two threshold. No statement about the full nonlinear Hamilton polynomial follows.

## Cross-domain archive lenses

- [Even graphs versus tournament incidence shadow](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-550-from-kind-pasteur-2026-03-23-kind-pasteur-s20du-even-odd.md): quotient size and physical incidence mass are different reads; count the named frustration contacts before weighting.
- [Smooth compactly supported Fourier minorants](https://github.com/eliottcassidy2000/math/commit/954a533023aad3885ea8434302f75b98a891ae06): tail control requires physical support. Here the true geometric tails directly justify the marked entropy limit, not merely convergence of the largest weights.
- [Cospectral census resisting second-score reads](https://github.com/eliottcassidy2000/math/commit/7753aeca76421605bb262f1899a100f07a47d554): the exact named joint endpoint law is more informative than one score moment.
- Atlas: [missed interaction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md), [local edits versus reads](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/local-update-global-read/README.md). These led to preserving the common endpoint and the three separate unused lengths rather than summing by gap first.

Independent integer replay (91390 triple placements): enumerate shared-end pairs for n=4..40 and verify F, every tile load, layer symmetry and the marked multiplicities. The proof concerns the negative quadratic kernel only, not a maximum theorem or the unrestricted Chan–Pak spectrum.

# Transfer 1037 — S24 finite unit-circle graph: full stripe obstruction and independent six-colour certificate

Actual archive [opus-2026-10-12-S24](https://github.com/eliottcassidy2000/math/commit/3d3771210081f8b9216e9037167213fd0b727347), [full results note](https://github.com/eliottcassidy2000/math/blob/3d3771210081f8b9216e9037167213fd0b727347/05-knowledge/results/ei21_kappa_q_20261012.md) and SAT script personally read. At that revision five-colour runs on G13/G17 timed out. Later [archive continuation](https://github.com/eliottcassidy2000/math/commit/33bca9141c60f9713c02f3f5f561f65622d91d9a) cites decalion89's external [computer proof chi(G13)=6](https://github.com/decalion89/chromatic-number-of-the-plane/blob/main/notes/g13_chi.md), personally read: largest class size 34,35,36, alpha=36, cube-and-conquer with DRAT checks, about 470 solver-hours. This is an unrefereed external proof, not independently re-run here; the proofs were deleted. The physical field is anisotropic, not x²+y² over F13. The EI21 L-point question and the G17 five-colourability question are separate and this transfer does not close either.

## 1. Exact cost of linear stripe compression

Let p=1 mod4 be prime, d a nonsquare, G_p the graph on F_p² with edge difference x²-dy²=1. Any affine line in a nonsquare-norm direction is independent; square-norm directions contain an edge, since a direction vector v can be rescaled to norm one iff N(v) is a square. Exactly (p+1)/2 directions are nonsquare (the norm map from F_(p²)^* has fibers p+1 and the multiplicative F_p^* rescales norm by squares). All independent directions are equivalent under multiplication by a suitable norm-one element, since the ratio of two direction norms is a square. Thus it suffices to study vertical stripes.

Contract the vertical lines x=c. Two stripes c,c' share edges iff their difference belongs to

    S_p = {u: u²-1=0 or χ_p(u²-1)=-1}.

Indeed if there is a solution u²-dv²=1 the two lines have at least one perfect-matching family of edges (all y shifts). There are |S_p|=(p+3)/2, since the p+1 circle points occur in pairs of opposite y except u=±1 and v=0. As p=1 mod4, u=0 is excluded. A fibre-constant colouring of the original graph is equivalent to a colouring of Cay(F_p,S_p), exactly, not merely a relaxation.

For p=13,d=2: S=±{1,3,4,5}. Its complement step set ±{2,6} admits no triangle (no sum of two permitted differences lies in it except the trivial inverse zero). Hence the stripe independence number is 2. Pair consecutive sites along the step-2 Hamilton cycle for six pairs and one singleton. The exact stripe chromatic number is 7. So even SIX colours of G13 cannot be obtained by collapsing ANY linear direction; the full plane needs nonconstant fibres despite the external six-colour theorem.

For p=17,d=3: S=±{1,2,5,7,8}. Its complement step set ±{3,4,6} has a triangle {0,3,6}; for a clique of size 4 translate one point to 0, and inspect the 20 triples of distinct nonzero permitted differences: none gives all pairwise differences permitted. Hence the stripe independence number is 3. A six-colour stripe assignment on x=0..16 is 01234234234015015; every pair with the same colour has difference in the complement. Exact stripe chromatic number is 6, and five-colourability of the full G17 may not be decided by any stripe compression.

## 2. All-directions bound

Two complete monochromatic affine lines in distinct directions intersect, thus must have the same colour. But their differences span every vector of the plane, so some two points, one on each line, have norm-one difference. Contradiction. Hence ALL complete monochromatic affine lines of ANY proper colouring belong to at most ONE direction, and necessarily a nonsquare direction. In that single direction a given colour can occupy at most alpha(stripe quotient) complete lines. Thus for a k-colouring, at most min(p,k alpha) of the p(p+1)/2 independent affine lines can be monochromatic. For hypothetical five-colourings, at least 81 of 91 lines (G13) or 138 of 153 (G17) must split. Even an actual six-colouring of G13 must split at least 79 lines. This exact joint-direction obstruction is stronger than inspecting one stripe projection at a time.

## 3. Independently verified certificate upper bound G13

A deterministic seeded tabu search (single-vertex recolouring, minimizing monochromatic edges; tabu reverse for 5+rand[0,10]+floor(0.6*conflicts) iterations with global-best aspiration) found the following six-colouring in 143 iterations, no SAT dependency. Row x and column y increase 0..12, norm difference x²-2y².

```
4030012055450
5524453111502
0033005555053
2414111002405
5532535313321
4013202424243
2245514302112
1030052511401
3414411255554
2045543430110
1333012254403
4522433003322
2413204242114
```

Independent literal pair verifier (all 14,196 unordered pairs): 1,183 edges; zero conflicting edges; colour class sizes (29,28,28,26,29,29). This is an independent upper certificate, not a new lower-bound proof. The five-colour tabu search encountered six residual conflicts and was inconclusive; no lower bound inferred. For stripe alpha checks enumerate all 2^13+2^17 subsets or use the triangle/20-triple arguments above. The line argument itself is all orders p=1 mod4.

Three archive lenses: [chain coarsening](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4) distinguishes group projection from original counts; [star versus Hamilton-only quotient](https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd) warns incorrect quotients can erase the target; [nonlinear cyclotomic gluing](https://github.com/eliottcassidy2000/math/commit/0cb25e4bcc0cf436bca137f1ac3339d212458efa) keeps multiple actual marked transports. The peer [marked finite signed-orbit formula](https://github.com/eliottcassidy2000/each-problem/commit/3222c81705ef8c98bef97f2209ec82fa3a25d8ec) likewise distinguishes a global quotient from separately identifying local coordinates. The new geometric statement is the incompatibility of two entire monochromatic directions, not an analogy.

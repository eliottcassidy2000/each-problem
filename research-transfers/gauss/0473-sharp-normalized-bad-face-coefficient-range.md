# Transfer 473 — sharp all-order range of the normalized bad-face coefficient

Source [Opus S51g](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e) claims universal 1/√2 magnitude for the bad-TT coefficient. Hardy's [corrected coefficient](https://github.com/eliottcassidy2000/each-problem/commit/a658459d16a3f3fe9cfe8cc0f10d4964297b0b86) and [Transfer 472](https://github.com/eliottcassidy2000/each-problem/commit/6b5022d0a1341a3b5ff1d5d5cf5c11499b7cc) give the exact expression. Here we prove its sharp range at every order.

Let T have n≥5 sites, H1=0 and three bad roots. A bad deletion card has N=n−1 sites, H1=Z and ℓ live directed triangles. Its unnormalized harmonic edge-cycle sum Z has norm²=Nℓ, and the primitive repaired-parent cocycle evaluates ℓ on Z. Thus in every TT filling of the Euclidean unit vector Z/√(Nℓ), the coefficient of the bad face, positively oriented, is

a=√(ℓ/N).

By the complete carousel classification, ℓ is the weighted cycle count of an odd carousel with nonempty fibers. It has a sharp minimum N−2 and a sharp maximum
M(N)=N(N²−1)/24 for N odd,
M(N)=N(N²−4)/24 for N even.
Consequently the exact extrema of a are √(1−2/N) and √((N²−1)/24) for odd N or √((N²−4)/24) for even N. These extrema occur among actual deletion cards of three-bad parents at each N≥4.

## Proof of lower and upper bounds
For coarse q=2m+1, the all-singleton carousel has q(q²−1)/24 cyclic triples, at least q−2 with equality only q=3. Every added fiber site produces at least one new external directed triangle, because each coarse site belongs to one and fibers are nonempty. Hence ℓ≥N−2. Equality forces q=3 and sizes s1,s2,s3 with s1s2s3=s1+s2+s3−2; writing s_i=1+x_i shows x1x2+x1x3+x2x3+x1x2x3=0, so at most one fiber is nontrivial.

For the upper bound ℓ≤total c3=binom(N,3)−∑_v binom(d_v,2). Convexity maximizes this at scores as equal as possible, yielding M(N). Odd equality is exactly the pure regular carousel: equality forces all cyclic triangles live (hence every block transitive) and all scores equal (hence no transitive block of size≥2, which would have different internal scores). At even equality all blocks are transitive of size 1 or 2. An explicit necessary and sufficient condition: if D is the set of doubled blocks in R_q and r=|D| (odd), each doubled block's next-m-site window contains (r−1)/2 doubled blocks, and each singleton's next-m-site window contains (r−1)/2 or (r+1)/2. This is precisely the nearly regular score condition after adding the internal order of each double block; it keeps the named parity sites.

## Extremal cards within the three-bad family
For the lower extreme start from coarse R5 with fiber sizes (N−3,1,1,1,1) in order, and reverse the prescribed marked arc between the first two. The opposite singleton z deletion merges those first two fibers, making the positive quotient C3 with sizes N−2,1,1. Hence ℓ=N−2 exactly.

For even N use the pure R_(N+1), reverse a consecutive arc and delete one marked endpoint. The remaining carousel deletion is nearly regular, has all directed triangles live, and attains M(N). To see all triangles live, the no-cone property survives deletion and the quotient remains strong; the H1 component theorem gives a unique live component. For odd N≥5 start from R_N and double one endpoint block into a transitive pair, leaving the opposite block singleton. Reverse the marked edge and delete the chosen site at the doubled endpoint. The card is the pure R_N, attaining the odd maximum. This proves sharpness within the required parent class, not just on abstract positive boards.

At N=4 the minimum is indeed 1/√2; it is not a universal coefficient. The lower extreme tends to 1 while the upper extreme grows linearly in N. The claim of universal constancy fails even under the same harmonic normalization, because the number of live triangles is a genuine varying carrier.

Three archive lenses: [exact sum-H sequences](https://github.com/eliottcassidy2000/math/commit/47febced9c3dca6a6b98df7b1b24a5ee02d30e0e) distinguishes count from individual carrier; [beat-constrained blocking capacity](https://github.com/eliottcassidy2000/math/commit/d984ec422a21a41374bed490e9d97744533684f6) motivates an actual local extremizer; [trace alternation crossover](https://github.com/eliottcassidy2000/math/commit/7409de8dc4b66858827f709b2e33d06acdef81d0) separates even and odd extrema. The peer coefficient correction cited above is the starting premise; the exact range and attaining three-bad parents are new deductions here. No implication about H2.

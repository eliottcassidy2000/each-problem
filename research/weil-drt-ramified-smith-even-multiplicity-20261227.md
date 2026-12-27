# Ramified shifted DRT Smith factors: the complementary profile is paired

This extends the first-rung result (80618ba3d5f1619cdd0d431c5a4b48d51d50cdf9) and the peer's all-depth block splitting (Slack 1798407601.615709). Work over R=Z_p, odd p|n, n=2m+1, B=2A+I−J, B^T=−B, B²=J−nI. Put h=2c+1 and e=v_p(n). Assume p|h and h≠n. The reciprocal pair assertion below concerns the actual complement, not just the eigenvalues.

Choose t with coordinate sum 1, u=Bt, v=Bu=1−nt. In the sum-zero lattice Λ, u·v=0, u·u=n(t·t)−1=g a unit, v·v=ng. For x∈Λ, v·x=−n t·x. Thus the orthogonal projection onto Ru⊕Rv is integral: (u·x)/g u − (t·x)/g v. It commutes with B because B is skew and the pair is B-invariant (Bu=v, Bv=−nu). The complement M is B-invariant and **unimodular**: Λ has Gram determinant n using basis e_i−e_n, while the orthogonal rank-two pair has determinant ng². Consequently M has a perfect symmetric bilinear form and rank n−3.

Let a_i denote the Smith valuations of B restricted to M. In an R-basis with Gram G invertible, G B is alternating. Alternating Smith reduction by congruence splits it into rank-two alternating blocks; hence each valuation occurs an even number of times. Independently B²=−nI on M gives B^{-1}=−B/n and forces multiset symmetry a↔e−a. Combining them yields:
- for a<e/2, the pair (a,e−a) occurs in an even number of paired blocks in the peer's normalized-operator decomposition;
- if e is odd, rank M is divisible by 4, as it must be for n≡3 mod4;
- for e even, the terminal a=e/2 multiplicity is even; if the terminal normalized square is split, the + and − eigenspaces have equal rank, since each is totally isotropic and the pairing between them is perfect.

Proof of the first claim: each off-midpoint normalized pair has Smith valuations a,e−a, so the count of such pairs is the multiplicity of a; alternating reduction makes it even. For the midpoint split case, if x,y have the same eigenvalue λ unit, skewness makes 2λ<x,y>=0. Opposite eigenspaces therefore pair perfectly. These arguments require no diagonalizability modulo p outside the terminal unit case.

**Shifted factors.** Separate the 3×3 boundary block on t,u,v as in the peer's proof; it has a unit 2×2 minor 1+h, determinant (h−n)(h²+n), hence one nonunit with summed valuation. (The orthogonal complement M is preserved by 2(cI−A)=hI−B−J.) Every off-midpoint pair contributes min(v_p(h),a) and v_p(h²+n)−min(v_p(h),a), and contributes them an even number of times. In a nonsplit midpoint all factors have valuation min(v_p(h),e/2). In a split midpoint the two values v_p(h∓p^(e/2)λ) occur equally often. For the latter, λ²=−n/p^e. This is a stronger parity restriction on the whole Smith profile than merely splitting off the boundary block. It does not determine the actual a-profile from n.

In particular when e=1 the bulk has only a=0 pairs, giving m−1 cyclic p factors, recovers the first-rung result exactly. When e=3 only a=0 or1; both counts are even. Thus the internal multiplicity of either lower valuation is constrained even before a named tournament is chosen.

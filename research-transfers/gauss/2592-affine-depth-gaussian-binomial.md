# Transfer 2592 — The affine chain read has a Gaussian-binomial depth distribution
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48099 (S142 calibrated depth-14 chain). Status: exact combinatorial theorem for positive affine-depth words, not a proof that physical LRC packets satisfy the calibration.

For positive integer component depths d_1,...,d_r, each letter is b a^d (increment then d halvings). Put s_i=Σ_(j≥i)d_j. Overall map is x↦2^(-s_1)x+β, β=Σ_i 2^(-s_i). All s_i are distinct positive integers, so the binary expansion of β is finite with exactly r one bits. It recovers the entire depth sequence: read the exponents in descending order and difference consecutive values, using final suffix 0. Thus the *full* β read distinguishes all ordered permutations of a multiset, even when their sum-of-suffix-depth statistic Σ_i s_i=Σ_j j d_j collides. The multiset alone is not the calibrated order. For example depths (1,2,3) and (2,1,3) give different sums; (1,3,2) and (2,1,3) both give 13, but β differs.

For a two-depth alphabet A<B, with p copies A and q copies B, r=p+q, the exact generating polynomial for the order statistic T=Σ_j j d_j is
Σ_words z^T = z^(A r(r+1)/2+(B−A)q(q+1)/2) · [r choose q]_(z^(B−A)),
where Gaussian binomial is the polynomial ∏_(i=1)^q(1−t^(p+i))/(1−t^i).
Proof: choose the q positions j_1<...<j_q of depth B; extra cost (B−A)Σj_l. Write j_l=l+u_l, with 0≤u_1≤...≤u_q≤p. These partitions fit a p×q rectangle and have the standard Gaussian-binomial generating polynomial, which also follows immediately by separating words according to their last letter. All integers 0..pq appear as Σu_l: fill as many full rows p as possible and one partial row. Therefore T takes exactly pq+1 values, forming a full arithmetic interval of step B−A, while the ordered affine β takes binom(r,q) distinct values. For p,q≥2 the scalar depth statistic already loses information. At p=q=2: 5 T values vs6 β values, central multiplicity two. This is a precise "3→5" style count transition in a discrete partition carrier, not a physical geometry statement.

The archive's [3,4,1] order gives s=[8,5,1], T14 and β=137/256; every alternative order has different T in that small multiset. The two-depth Gaussian law identifies an infinite family in which unique depth-sum decoding fails despite exact β still decoding. This is opposite the previous fixed m,n unrestricted bit-depth coins where repeated powers allowed carries.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/88e4d6d8a1ee984a27973d9e6129f6b9e7a65214 — Cassini overshoot: the signed residual must not be mistaken for its full integer address.
- https://github.com/eliottcassidy2000/math/commit/bbf953fb21378a22384bcf2c3a706c4ddb482e36 — Nested coset quotients: the order-forgetting map has nontrivial fibers.
- https://github.com/eliottcassidy2000/math/commit/51d1321d4f8682cbd3a3ce0583b4717750237e91 — Blue/black cross-class correction: a small injective case does not prove an all-order scalar reconstruction.

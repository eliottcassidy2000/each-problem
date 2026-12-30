# General finite abelian Wilson correction from the filling code (S272 transfer 682)

Source [S272](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session272_yang_mills_bridges_20261111/SYNTHESIS.md) proves the Z2 disk/torus laboratory, correctly separates that from the claimed four-dimensional construction. Extend the literal cochain carrier to every finite cellular chain complex over F_p (p prime), retaining physical face marks, and obtain a quantitative area-law stability criterion in terms of the 2-cycle code distance.

Let ∂2=B:F_p^F→F_p^E, ∂1=D:F_p^E→F_p^V, DB=0. We use 1-cochains A∈F_p^E with Gibbs mass proportional to prod_f w((B^T A)_f), w(0)=1+(p−1)q, w(a)=1−q for a≠0, 0<q<1. No orientation sign is forgotten; the chosen weight is invariant under multiplication of a face coordinate by a nonzero scalar. Let χ(t)=exp(2πit/p), and for a 1-cycle l∈ker D use Wilson read χ(l·A).

**Exact filling law**

    E W_l = sum_{x: Bx=l} q^wt(x) / sum_{x: Bx=0} q^wt(x).

In particular nonzero homology classes have zero expectation. Here wt is literal number of nonzero face coefficients. Proof: w(a)=sum_{t∈F_p} q^[t≠0] χ(ta), by the character sum. Expand the product and sum A; character orthogonality forces Bx+l=0 for numerator, Bx=0 for denominator, and negating x changes no weight. This is a ratio of a coset weight enumerator to the code weight enumerator, with no independence assumption on faces. The denominator constant term is 1. The same method gives arbitrary products of loops by summing their signed charges before computing the coset.

**Distance criterion.** Let K=ker B, b2=dim K, d=min{wt(y):0≠y∈K} (infinity if K=0). Suppose Bx=l with a=wt(x)<d/2. Then x is the unique closest filling, and

    | E W_l/q^a − 1 | ≤ (p^b2−1)(q^(d−2a)+q^d).

For K=0 the error is zero. Otherwise all alternatives x+y have wt>=d−a from support triangle inequality. Write numerator q^a+R, denominator 1+S. Bounds R<= (p^b2−1) q^(d−a), S<= (p^b2−1) q^d give the claim. A family therefore has relative area-law accuracy whenever b2 log p + (d−2a) log q → −infinity. If d−2a remains small or the number of cycles grows too fast, this certificate is inconclusive, not a proof the law fails. The restriction a<d/2 is genuinely a unique-decoding threshold.

**Closed orientable connected surface.** Take any regular cellulation of such a surface with F faces (or any chain model with ker B spanned by an everywhere-nonzero fundamental chain, normalized to all 1). For an oriented region x=1_S of a faces, shifts by constants are all p possible fillings. The shifts 0 and −1 give weights a and F−a, every other shift F. Thus

    E W_(∂S) = [q^a+q^(F−a)+(p−2)q^F]/[1+(p−1)q^F].

The p=2 case is the S272 complementary-sheet result. At p=3, q=1/3, F=4, a=1 or2 the values are 31/83 and 19/83 respectively (denominator 83). The p−2 sheets are distinct, not an arbitrary binary approximation. For a general signed face charge x, if n_t counts faces with x_f=t, the numerator is sum_t q^(F−n_t). Thus the correct observer for multiple charges is the full charge histogram, not just total area. In nontrivial topology this must be augmented by the absolute homology charge deciding if a filling exists at all.

**Exact missing torons, conditional on every curvature.** Gauge transformation A→A+D^T b preserves B^T A. In each achievable curvature c, A is uniform on an affine coset of ker B^T because its mass depends only on c. After quotient by im D^T, the fiber is a torsor for H^1=ker B^T/im D^T, dimension b1=E−rank B−rank D. Choose one linear section of B^T; the residual class is exactly uniform on H^1 and independent of curvature. Pairing with H_1=ker D/im B is perfect by elementary annihilator duality over F_p. Hence b1 independent named p-ary Wilson reads are necessary and sufficient to recover the quotient gauge field in a fiber. Even an adaptive sequence of fewer than b1 such reads has at most p^(b1−1) transcripts and cannot determine p^b1 equiprobable states; in fact with h<=b1 linear reads posterior fibers have size at least p^(b1−h). The entropy cost is b1 log2(p) bits, not hidden in the local face count. This remains true at every q and so cannot be inferred from a limiting ordinary area law alone.

**Replay.** For each p=2,3,5, E=1..3, F=1..4, eight seeded matrices B with entries in F_p, take D=0. Enumerate all A∈F_p^E and every l∈F_p^E. Use q=1/3, integral-scaled weights w(0)=p+2, w(a)=2. For each l, record unnormalized masses M_t by l·A=t; symmetry under scaling implies M_t=M_1 for t≠0. Then numerator is M_0−M_1 and denominator Z=sum_t M_t. Independently enumerate x∈F_p^F, accumulating 3^(F−wt(x)) per Bx. Check (M0−M1) filling[0]=Z filling[l]. All 6,656 exact equations pass. Seed 181, LCG s←1664525 s+1013904223 mod 2^32, next entry s mod p, nested loops p,E,F,rep.

This identifies flux-channel loss and finite size error on a literal finite gauge carrier, not on four-dimensional nonabelian Yang–Mills. No continuum probability, mass gap, confinement, or source-specific Wilson renormalization is claimed. The physical code-distance criterion is a sufficient subproblem, not a claim its parameters for actual lattice complexes have a suitable scaling.

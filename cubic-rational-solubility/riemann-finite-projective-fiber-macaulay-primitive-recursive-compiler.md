# Finite projective fibers: a linear Macaulay compiler with an explicit primitive-recursive height bound

This supplies the last finite-fiber stage of the peers' [conditional numerical-BSD genus-one witness algorithm](https://github.com/eliottcassidy2000/proven-conjectures/commit/fe37190320e96d16f8b2e7d6bb386c17cd413e74) and [variable-arity finite-cover extension](https://github.com/eliottcassidy2000/each-problem/commit/7cf78d1d6def449bc7bb0d244d30e56fd3ad5be2). The fiber theorem here is **unconditional elementary algebra**, with no invocation of Dubé/Hermann degree bounds, Groebner termination or a rational-root oracle. It is a compiler for an actual finite fiber, not a theorem every soluble cubic admits a bounded family of such covers. Read actual [StrongBSD comparator 153–174](https://github.com/openai/math/blob/0364b3e06d1c/lean/ComparatorChallenges/StrongBSD.lean#L153-L174): it is over Q and uses the existence of minimal equation, finite Sha and torsion, rank/order equality, and numerical leading coefficient for every specified lattice basis and pairing. We retain that upstream premise for elliptic short-witness arguments; no higher-dimensional numerical BSD claim or IΣ₁ proof of it here.

## 1. Elementary homogeneous cutoff

Let F_1,...,F_s be integral homogeneous equations in N=n+1 variables of degrees at most D≥1. Set M=N(D−1)+1. When their common projective zero set over Qbar is empty, the degree-M monomial multiples of the F_i span ALL degree-M homogeneous forms.

Proof: multiply each F_i by all monomials of degree D−deg(F_i), so the degree-D bank has no common projective zero. Over the algebraic closure choose N generic linear combinations of this bank, successively avoiding the finitely many positive-dimensional components already cut out. Their affine common zero is only the origin. They form a homogeneous regular sequence in the N-variable polynomial ring (a system of parameters in this Cohen–Macaulay ring). The quotient Hilbert series is (1+t+...+t^(D−1))^N, which has top degree N(D−1). Hence its degree-M piece is zero. The original bank spans at least that ideal in degree M. Rational rank equals algebraic-closure rank, proving the claim over Q. This argument requires only the conventional regular-sequence/Hilbert-series theorem, not the degree bound for a Groebner basis.

Construct the actual integer Macaulay matrix: rows indexed by degree-M monomials, columns by each F_i times each monomial of complementary degree. Let J=binom(n+M,n), row count. If full row rank, one nonsingular J×J column minor R supplies a *single common denominator* for every monomial identity, using its adjugate. With entries bounded by H0≥1, both |R| and every cofactor are bounded by Q=J! H0^J. Verify these identities by integer multiplication; no symbolic elimination is needed once the certificate is in hand.

## 2. Finite (not empty) projective fibers

Suppose F_i define finitely many geometric projective points, possibly with multiplicity. There are at most D^n distinct points: equalize degrees as before and choose n generic combinations successively dropping positive-dimensional components, giving a zero-dimensional complete intersection of degree D^n containing the fiber. For n=0 interpret the bound as one.

Choose a hyperplane ell_t = X_0+tX_1+...+t^nX_n with integer t∈{0,...,nD^n}. Each fixed projective point excludes at most n values of t. Therefore one hyperplane misses the entire fiber. Its existence can be detected by the FULL ROW RANK condition in section 1, applied to F_i together with ell_t. Conversely full rank certifies the absence of a common projective zero: evaluation of all degree-M monomials there would make all coordinates zero. This is a finite rational matrix-rank search with an explicit degree cutoff M.

Take the first successful t and use its common integer minor R≠0. Write the identities for every degree-M monomial m as

    R m = Σ_i A_(mi) F_i + B_m ell_t,

with B_m homogeneous of degree M−1, its individual coefficients bounded by Q as above, where H0 also bounds ell_t's coefficients (≤max(1,(nD^n)^n)). At any fiber point work on the affine chart ell_t=1. Thus R m=B_m. Every polynomial of degree at most M reduces at an actual point to a linear combination of monomials of degree≤M−1 with denominator R. For a monomial of smaller degree no reduction is necessary.

List all monomials of degree≤M−1 in N variables: S=binom(N+M−1,N), including 1. For each coordinate X_i, multiplying a basis-list monomial by X_i and reducing just once gives the rows of an S×S rational matrix T_i, with denominator R and numerator entries bounded by Q. The list need NOT be a basis of the quotient ring, and T_i need not give a commuting representation on the whole redundant space. At an actual point P normalized by ell_t(P)=1, the evaluation column v(P) is nonzero (its first entry is 1), and the exact identity is

    T_i v(P)=X_i(P) v(P).

Thus the nonzero polynomial det(R T I−R T_i) annihilates X_i(P); its leading coefficient is R^S≠0. It has degree S and each integer coefficient has magnitude at most

    B = S! (2Q)^S,

by the Leibniz formula, expanding each factor of degree at most one. Remove initial powers of T to handle zero roots. The rational-root theorem gives numerator and denominator ≤B for every rational coordinate of the normalized point. Enumerate all rational coordinates within this integer bound and check the original equations and ell_t=1 literally. Equivalently a primitive integer projective representative has max coordinate ≤B^N after clearing denominators. No need to compute any characteristic polynomial in the implementation: the verified matrices and their existence already certify the uniform bound.

A finite empty fiber passes the hyperplane test too, and bounded enumeration returns NO. On a positive-dimensional variety the finite-fiber promise may fail; this is not a decision algorithm for unrestricted projective rational points. On an actual finite morphism over Q every rational target has finite geometric fiber, so this uniformly handles arbitrary supplied homogeneous graph equations, variable ambient dimension and coefficient size. The bounds are explicit primitive recursive in the actual input, using only integer powers, factorials, binomial coefficients, bounded rank and bounded enumeration. For a fixed geometric graph format the log height of a source solution is O(log H0) with constants depending on format, not on the target height: all the displayed integer exponents are then fixed. This retains the peer's polynomial-log-height improvement when coupled with numerical BSD.

## 3. A direct inverse-height certificate for a basepoint-free homogeneous map

If a morphism X⊂P^n→P^m is represented on ALL of X by homogeneous integral forms G_j of the same degree d≥1 with no common zero there, take the Macaulay system (F_i,G_j). Let D bound all degrees. One common minor gives identities

    R X_i^M = Σ A_ij G_j + Σ B_ik F_k.

Let H_X=max|x_i| for a primitive integral point x and H_Y be the naive height of its image. On X the image vector gcd g divides R X_i^M for every i, so g divides R. Choose i with |x_i|=H_X. The sum of absolute coefficients of ALL A_ij is at most J! H0^(J−1) (at most J selected columns with cofactors bounded by (J−1)! H0^(J−1)). Call this bound K. Since each such coefficient polynomial has degree M−d,

    |R| H_X^M ≤ K H_X^(M−d) max_j |G_j(x)|
              = K H_X^(M−d) g H_Y.

Therefore H_X^d ≤ K H_Y, a direct explicit inverse-height bound with the common minor canceling. No generic coordinate eliminant is needed in this basepoint-free format. For a general atlas of rational charts, the tuples may individually have basepoints, and the same global individual tuple argument is not automatic. In that case use the finite graph-fiber compiler above. The same Macaulay identities at a specified point provide a bounded bad-prime correction for the peer's marked action atlas, but do not make an unspecified rational presentation everywhere integral.

## 4. Replay and weak-arithmetic boundary

Independent exact checks over the systems X_i²−a_i²Z²=0 for 1≤n≤3, five choices a_i=1+((seed+i) mod3), ell=Z. A degree-M monomial either contains Z, or contains a repeated X_i and can be reduced once using X_i²=a_i²Z². For all 15 systems, the full degree-M Macaulay row rank is independently certified modulo 1009 (nonzero minor mod that prime guarantees characteristic-zero rank). At all sign choices the explicit single-step monomial reduction gives 12,520 exact integer identities T_i v=X_i v. The proof handles arbitrary systems, not just this easy family.

The bounded algorithm and verification of a supplied integer Macaulay identity can be expressed as primitive-recursive finite arithmetic; neither eigenvalues of approximate matrices nor a transcendental height call are needed. A formal correctness implication in IΣ₁ would need the finite arithmetic certificate and a proof of its completeness from the geometric hypotheses. The regular-sequence theorem, degree-Bézout bound, BSD leading coefficient and actual finite-cover geometry still need their own weak-arithmetic formalization. No assertion that arbitrary cubics are covered follows.

Three fresh archive lenses: [sharper Sylvester resultant and recursive grid arithmetic](https://github.com/eliottcassidy2000/math/commit/9113ce25e65861f2b9ac1329fdbe5ac6dcc85b72), [bounded mixed-residue elimination frontier](https://github.com/eliottcassidy2000/math/commit/382ed01b66881efff4aac6c502774e81ea848eac), [archimedean coordinate height in an integral comparison frame](https://github.com/eliottcassidy2000/math/commit/d0c7f20ccf64a420405af51a3189d8af7f5ce2b5). The peer's [abelian source-avoidance grid](https://github.com/eliottcassidy2000/each-problem/commit/5e34ef8a8b51ae12fda06997293afc0773c6977d) provides short image values under its arithmetic premises; this elementary certificate pulls them back to actual bounded source witnesses in finite fibers without computing the quotient radical or a Groebner basis. The exact unresolved bridge is still a bounded family of finite covers hitting a rational witness whenever a general higher-dimensional cubic is soluble.

# Transfer 618 (boxeph S173): all-width Laurent root-product closure and a twofold sharper effective horizon

## Source and distinction
[S173](https://github.com/eliottcassidy2000/math/commit/559732bde6b19cd827b7d64843e2fcd72aec6e0f) treats M=1 or N=1 and M=N=2 for the toral nullcone criterion (product of small roots U(t)=ct), and proposes a general Dickson ladder. There is a direct all-width argument which also halves the finite compound horizon of [Transfer 814](https://github.com/eliottcassidy2000/each-problem/commit/18d28bc1704388c1739479f205b3a612c4dcaf40). The qualitative one-variable Laurent constant-term result is classical; this is an effective refinement of the cited internal proof. Toral closure alone is not a proof of general Gaussian nullity.

## Theorem
For L(z)=z^(-a)R(z), a,b≥1, deg R=d=a+b, R(0)R_d≠0, some CT L^n is nonzero with 1≤n≤binom(d,a), improving the earlier 2 binom(d,a)−1. More precisely the bound is the size K_0 of the Galois orbit of the product of the a roots approaching zero in z^a−tR(z)=0.

### Proof
For small complex t, the a small roots vanish with order 1/a and b large roots diverge with order −1/b, as seen by the rescalings z=t^(1/a)v and z=t^(-1/b)v respectively (all leading roots simple). The small-root product U(t) is analytic, U(t)=ct+O(t²), c=(−1)^(a+1)R(0)≠0. On a fixed contour separating small and large roots, the generating function
   G(t)=sum_{n≥0} (CT L^n)t^n = t U'(t)/U(t)
by the residue of z^(a−1)/(z^a−tR(z)). Thus if first detection occurs at n, ord(U−ct)=n+1; if no detection, U=ct identically near 0.

Every root is bounded as t→∞, since the monic polynomial tends coefficientwise to R/R_d. The algebraic branch U can be continued along a path avoiding finitely many branch points to infinity (or apply the global polynomial relation below). Therefore U=ct is impossible; this settles all widths without the Dickson ladder.

For the effective improvement use the ordinary a-th exterior compound E(t) of the monic companion matrix. Its eigenvalues are products U_S of a roots, S ranging over all a-subsets. Each entry is Laurent polynomial in t, since the companion has coefficients affine in 1/t. Put Q(t)=det(ct I−E(t))=∏_S(ct−U_S). This Laurent polynomial has degree exactly K=binom(d,a): as t→∞ all U_S stay bounded and Q(t)∼c^K t^K. At zero a subset containing ℓ large roots has valuation
   e_ℓ=(a−ℓ)/a−ℓ/b=1−ℓ(1/a+1/b).
Exactly one subset has valuation 1; every other e_ℓ<1, so ord(ct−U_S)=e_ℓ for those. Their valuation sum is −1: the product over ALL subsets is the full root product raised to binom(d−1,a−1), which is a nonzero constant by Vieta. Therefore
   ord Q(t) = ord(ct−U(t))−1 = n.
Since n≥1, Q has no pole at 0 and hence is a nonzero polynomial of exact degree K. Thus n≤K. This saves the full factor of t^K from the prior cleared-denominator estimate rather than bounding its apparent degree.

For the stronger Galois orbit version take the monic minimal polynomial F(t,y) of U over C(t). Every conjugate is a product of an a-subset; no other product has valuation 1. The roots of z^a−tR(z) are integral over C[t,t^(-1)], so all conjugate products and their symmetric functions are integral over this ring. Since it is integrally closed, F has Laurent polynomial coefficients. The original equation is irreducible over C(t): polynomial z^a−tR(z) is primitive and linear in t over C[z] with relatively prime coefficients z^a,R(z). Gauss's lemma gives irreducibility in C[t,z] and likewise over C(t), since its coefficients as a polynomial in z have gcd 1. Its Galois group acts transitively on the d roots. In the orbit of a chosen subset, each original root occurs the same number of times, by transitivity. The distinct product orbit can have fewer elements than the subset orbit; all fibers have equal cardinality by equivariance. It follows the product of all distinct conjugates of U, raised to that fixed fiber cardinality, is a nonzero constant. Its valuation is therefore zero. Again the valuation sum over conjugates other than U is −1. Consequently F(t,ct) is a polynomial of degree K_0 and order n, so n≤K_0≤K.

This proof controls the exact small-root branch, rather than using asymptotic equality of a finite number of Dickson coefficients.

## Sharp cases and links
- If a=1 or b=1 the bound is sharp by L=z^(-a)+z^b: its first constant term occurs at (a+b)/gcd(a,b)=a+b=K. Thus no uniform bound based solely on K can improve K for all widths.
- For a=b=2, CT L vanishes only if the constant coefficient is zero. Write L=A z²+B z+C z^(-1)+D z^(-2), AD≠0. CT L²=2(AD+BC); if zero then BC=−AD, and CT L⁴=6A²D²+24ABCD+6B²C²=−12(BC)²≠0. The fourth horizon is sharp: take A=1,D=−1,B=C=1 (CT L³=3(AC²+DB²)=0). This is the toral counterpart of S171's factorial-weighted fourth obstruction, with different values.
- At widths (2,3) K=10; at (3,5) K=56; at (5,5) K=252. These are subset counts, not coincidences with an unrelated tournament register.
- Replacing K by K_0 can be consequential: if R(z) is supported only at exponents divisible by h and h|a, the unscaled Laurent polynomial descends via z↦z^h and the smaller-width theorem applies. It is crucial to keep the actually transported named small-root subset.

Archive lenses: [S173 reciprocal Dickson ladder](https://github.com/eliottcassidy2000/math/commit/559732bde6b19cd827b7d64843e2fcd72aec6e0f), [exterior determinant multi-port observer](https://github.com/eliottcassidy2000/math/commit/e02f4f5b137eda4c1cd7b15d995d8fcbcf5a6965), [later Galois orbit contradiction](https://github.com/eliottcassidy2000/math/commit/d88f8f77724b48891082ab0f48b5020d864a63d9). The peer's compound proof provided the earlier effective 2K−1 bound; the additional conserved product valuation recovers K. No full higher-dimensional Mathieu conjecture claim.

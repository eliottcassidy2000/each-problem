# Equal-norm loop pairs have order X/log X, not just a diverging fixed-chart constant

For N≡3 mod 8 let L(N) count (a,p) with a positive and p prime, N=a²+2p², p>√N/2. These are loops of the [residual graph](https://github.com/eliottcassidy2000/each-problem/commit/3d44e98356a643c75821fa025c5568bb3b2b8f62); no two are in one component. The residual p² is **composite**.

Unconditionally,

    Σ_{N≤X} binom(L(N),2) ≍ X/log X,
    #{N≤X : L(N)≥1} ≍ X/log X.

These are orders of magnitude, not leading constants, and the second line does not require two loops. The local arithmetic is complementary to the [four-mark conic count](https://github.com/eliottcassidy2000/each-problem/commit/632a35838a4182fa026c3853f35aa3dde487e3f6). The lower bound uses many coefficients at once without assuming any growing-complexity version of the prime linear-forms theorem.

## Chart and actual prime-pair lower bound

Put Y=√X. For two loops take a>b, p<q. Write u=(a−b)/2, v=(a+b)/2, r=(q−p)/2, s=(q+p)/2, so uv=2rs. Set g=gcd(u,r), A=u/g, B=r/g, λ=gcd(A,2). Then uniquely

    v=2Bh/λ,   s=Ah/λ,   a,b=2Bh/λ ± Ag,   q,p=Ah/λ ± Bg,
    N=(A²+2B²)(g²+2h²/λ²).

For the lower bound take odd coprime A,B with 5/2<A/B<3. Restrict to p in [.295Y,.296Y], q in [.301Y,.302Y] and

    q ≡ p mod B,   q ≡ −p mod 4A.

Then g=(q−p)/(2B) is odd and h=(q+p)/(2A) even. The roots are positive odd, since v lies between .198Y and .240Y and u≤.0105Y. Thus a<.251Y<√2 p and N<X. Distinct choices give distinct unordered loop pairs by the gcd reconstruction.

Take every dyadic H from a sufficiently large constant to Y^(1/6), H≤B<2H. There are ≫H² such pairs A,B by elementary coprime counting (Möbius inversion over odd divisors, with main factor ∏_{ℓ odd prime}(1−ℓ⁻²) and O(H log H) error). For every eligible p the conditions choose one reduced class mod m=4AB. The summed prime-number main term for q, per p, is ≫Y/log Y per scale as 1/φ(m)≫H⁻².

Here is the uniform error justification. Write E_m for the maximal absolute discrepancy of the q-interval prime count from its logarithmic-integral prediction among reduced classes. For large Y all m≤Y^(.4). By the classical Bombieri–Vinogradov theorem (e.g. Iwaniec–Kowalski, *Analytic Number Theory*, Thm 17.1, partial summation; see also the [divisor-weighted formulation in Wu–Xi, Lemma 2.1](https://arxiv.org/pdf/1603.07067#page=4)), Σ E_m ≪_D Y/log^D Y for every fixed D in this range. Each modulus occurs at most τ(m) times. Cauchy–Schwarz gives

    (Σ τ(m) E_m)² ≤ (Σ E_m)(Σ τ(m)² E_m) ≪_D Y² (log Y)^(8−D),

using E_m≪Y τ(m)/m, τ³≤τ₈ (on prime powers encode three exponents by nested subsets of a labeled set, counting the eight membership cells), and the harmonic sum for τ₈. Thus the error even over all scales is negligible uniformly in p. The ≍log Y scales supply ≫Y choices counting the distinct charts for each of ≫Y/log Y primes p.

## Upper bound by switching which two variables are sieved

The product of max(A,B) and max(g,h) is O(Y) by the displayed norm. Freeze the pair with smaller maximum in a dyadic shell [H,2H), H≪√Y. Let its two entries be u₁,u₂. The other variables range in a square of side T=C Y/H for a fixed sufficiently large C. For λ=1 or 2 the two linear forms giving λp,λq in that square are independent modulo every prime ℓ∤2u₁u₂. We can ignore the parity and coprimality restrictions for this upper bound.

For completeness, the uniform sieve cost per frozen pair is

    ≪ T²/(log T)² · ∏_{ℓ|2u₁u₂}(1−1/ℓ)^(−2).

Indeed take z=T^(1/20) and first discard p or q ≤z, at most O(Tz) lattice points since each line has O(T) points. At a good prime the forbidden proportion is w(ℓ)=2/ℓ−1/ℓ². Extend w multiplicatively to good squarefree numbers. For such d≤z² the number with d dividing the product of forms is T² w(d)+O(T d+d²) by counting residue boxes (take integer side length). 

Use the upper weight (Σ_{d|product} λ_d)² on good squarefree d≤z with λ₁=1. For g₀(ℓ)=w(ℓ)/(1−w(ℓ)) extended multiplicatively, the main quadratic form is Σ_l y_l²/g₀(l), where y_l=Σ_{l|d}λ_d w(d), by expanding 1/w(gcd(d,e)). Take y_l=μ(l)g₀(l)/G, G=Σ_{l≤z}g₀(l) over the same good squarefree set. Inversion gives λ₁=1 and |λ_d|≤1/w(d)≤d. Total remainder is O(Tz⁶+z⁸), and the main term is T²/G.

For the lower bound on G take the product over good primes ≤z^δ, with δ>0 small fixed. Under the corresponding product weights 1,g₀(ℓ), the expected logarithm of the selected divisor is Σ w(ℓ) log ℓ ≤2δ log z+O(1) by Mertens. Thus at least half the weight has divisor ≤z. Since 1+g₀(ℓ)=(1−1/ℓ)^(−2), Mertens' product gives the claimed bound. This argument is uniform even when the frozen entries share factors.

Finally Σ_{u≤2H}∏_{ℓ|u}(1−1/ℓ)^(−2)≪H by expanding over squarefree divisors (local excess O(1/ℓ), hence summable after division by ℓ). Each shell therefore costs O(Y²/log² Y). Summing proves the upper bound.

The first moment Σ L(N) ≍ X/log X follows just by counting primes and positive odd roots in the sector, with a fixed interior box for the lower bound. Hence Σ L(N)² ≍ X/log X and Cauchy–Schwarz proves the distinct-target assertion. In particular the multiplicity tail above K contributes O(X/(K log X)) to the first moment. This does not give the same tail estimate for the pair count.

## Local exclusion versus actual incidence

Even before sieving the owners, two distinct prime owners force every odd prime dividing N to split in the norm form: an inert ℓ would divide both p and q. This leaves at most O(X/√log X) targets. For instance repeat the upper-weight argument in one dimension on integers ≤X, good primes now the inert primes 5,7 mod 8 with w(ℓ)=1/ℓ, and z=X^(1/20). Divisibility errors are O(1) and the good-prime product grows like √log z by Mertens in progressions for fixed modulus 8. The two-form argument saves a further √log X. Neither exclusion proves a prime residual for a specified N.

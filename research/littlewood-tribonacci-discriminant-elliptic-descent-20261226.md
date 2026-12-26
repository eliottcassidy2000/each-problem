# S90g transfer: the discriminant elliptic curve rules out every rational cyclic cubic specialization

Pass 678, index 414/raw 415. [Archived S90g](https://github.com/eliottcassidy2000/math/commit/7acb473cbe8baa84ccf2e1f9317c61a77660b9c8) obtains Δ(x)=4x(x²−11x−1) and observes the golden branch product and 11,19 factors. Here we prove a global rational arithmetic obstruction, not merely a scan of real discriminant signs, and extend the previous Smith observer uniformly in the parameter.

## Exact rational discriminant theorem

Let f_x(λ)=λ³−λ²−xλ−x for x∈Q. Its discriminant is Δ(x)=4x(x²−11x−1). 

**Theorem.** Δ(x) is a rational square iff x=0. Consequently every irreducible nonzero rational specialization has Galois group S3; no cyclic cubic specialization exists. Moreover x=λ²(λ−1)/(λ+1) is injective on rational λ≠−1, except the two preimages 0,1 of x=0. In particular, for nonzero integer x the *only* reducible cases are x=12,18.

Proof. The square-discriminant curve is exactly

    E: Y²=X³−11X²−X,

with X=x, Y=√Δ(x)/2. The 2-isogenous curve is E': Y²=X³+22X²+125X. For y²=x³+a x²+b x, use the standard two-isogeny descent square-class map α(O)=1, α((0,0))=[b], α((x,y))=[x] otherwise. Its possible classes are squarefree divisors of b (including signs), and rank r satisfies 2^(r+2)=|α(E(Q))|·|α'(E'(Q))|. See the two-isogeny descent setup in [Dixit–Murty–Pathak](https://www.imsc.res.in/~anupdixit/rankproblem.pdf). This formula uses actual rational images, not just local solubility. For E the entire possible bank is {1,−1}, and the 2-torsion point realizes −1. For E' the bank is {±1,±5}; but x²+22x+125=(x+11)²+4 is strictly positive, so x>0 for a nonzero point and only {1,5} survive, both realized by O and (0,0). Thus r=0 unconditionally. This is the literal 11²+4=125 mechanism from the branch discriminant; it makes descent close instead of requiring unknown rational points on quartics.

At the good primes 3,7 the group orders are both 6 (exact direct counts). Reduction injectivity on the prime-to-p part implies E(Q)_tors has order dividing 6. A nonzero rational 3-torsion point would have x a rational root of the division polynomial 3x⁴−44x³−6x²−1. The only rational candidates are ±1,±1/3; only −1/3 is a root, with y²=−25/27, impossible over Q. Thus E(Q)={O,(0,0)}. The discriminant claim follows. A separable cubic with two rational roots splits and has square discriminant, so the rational-root parametrization is injective away from the exceptional x=0. For integer x a rational root λ must be an integer; integrality of λ²(λ−1)/(λ+1) requires λ+1 dividing 2, and λ=−1 is never a root. The candidates λ=0,1,−2,−3 give x=0,0,12,18. The exceptional factors are (λ+2)(λ²−3λ−6) and (λ+3)(λ²−4λ−6), with nonsquare quadratic discriminants. All other nonzero rational specializations which are irreducible have Galois group S3, regardless of whether the three complex roots happen to be real.

## A transferable prime-power rank fence

For any integer a, the curve E_a:Y²=X³+aX²−X and its 2-isogenous partner with coefficients −2a,a²+4 obey

    rank E_a(Q) ≤ ω(a²+4)−1,

where ω counts distinct prime factors. Exactly as above α(E_a)={1,−1}, while E'_a has x²−2ax+a²+4=(x−a)²+4>0 and its positive square-class bank has ≤2^ω elements. Hence a²+4 prime power always forces rank zero. This is not a claim about how often a²+4 is prime or prime power.

The torsion also admits an explicit uniform test for a≠0. The rational 2-torsion is unique (a²+4 is not an integer square except a=0), and it cannot be doubled since the numerator of the duplication x-coordinate is (x²+1)². At p=3 all these curves have good reduction, with cardinalities 4,6,2 for a≡0,1,2 mod 3 respectively. The prime-to-three torsion therefore has only order 2. A possible 3-torsion point has x=±1 or ±1/3 by the rational root test on 3x⁴+4ax³−6x²−1. Substitution gives a=1,−1,11,−11 respectively (for x=1,−1,1/3,−1/3); y² is 1,−1,25/27,−25/27 respectively. Only a=1 is possible. At a=1 reduction mod7 has order6, so the full torsion is order6 there, and it is order2 for every other nonzero integer a. For a=0 the curve has the four rational 2-torsion points and no 3-torsion; the same mod3 count bounds the rest. Thus the prime-power rank-zero fence completely determines the rational points on all these curves. Here 125 is the particular odd prime power giving the archived −11 case. If a=2^(2^(n−1)+1), then a²+4=4F_n (n≥1), so hypothetical primality of F_n yields rank≤1 for that family, **not** a converse and not a Fermat prime cutoff.

## Parameter-uniform integer clock and repair

M(x)=[[1,2x,0],[0,0,1],[1,x,0]] has characteristic polynomial f_x and det x. The companion basis e₁,Me₁,M²e₁ is unimodular for every integer x (same three vectors as at x=1). The trace moments through degree four are

    T₀=3,T₁=1,T₂=1+2x,T₃=1+6x,T₄=1+8x+2x².

The discriminant Gram G=(T_(i+j)) for i,j=0,1,2 has Smith factors

    (1, 2g, |2x(x²−11x−1)|/g),   g=5 if x≡3 mod 5, otherwise 1,

including x=0 with last factor 0. The determinant is Δ(x) by Vandermonde, or direct multiplication. The entry gcd is 1. Two minors are 2(1+3x),2(1+8x), whose gcd is 2g, and every minor is even. When x≡3 mod5, f_x=(λ−2)³ mod5, so T_i=3·2^i there and the entire Gram has rank one. Thus all minors divisible by 5 in that case, proving equality. This strengthens [pass675's x=1 ramified clock](https://github.com/eliottcassidy2000/each-problem/commit/3d559378d9888239904f09d43ca8b9751351718b): the extra 5-loss occurs exactly at a triple-root specialization, with the golden 125 appearing independently in the discriminant double-root polynomial. As before the directional mark X↦X₂₁ has a three-read matrix [[0,0,1],[0,1,1],[1,1,1+x]] of determinant −1, hence perfect at every parameter and modulus. For x=0 this recovers the full algebra state, not an invertible clock.

For nonzero rational x, all forward trace powers are integral iff x∈Z: T₂ first forces 2x∈Z, and T₄ rules out an odd half-integer. The inverse trace sequence is from t³+t²+(1/x)t−1/x. With q=1/x its first powers have traces −1,1−2q,−1+6q,1−8q+2q². Thus all inverse moments are integral iff 1/x∈Z (the same half-integral obstruction). Both entire trace directions integral iff x=±1. The archive's reverse recurrence must use these opposite signs and q, not the same positive tribonacci recurrence.

Finally at x=(p−1)/2 for odd prime p, Δ(x)≡−19/2 mod p; the only such p appearing in its *own* discriminant is 19. At x=1 its factor 11 and at x=2 its factor 19 are legitimate, but no universal Paley-prime sequence follows. Also the D4 orbit of τ₃ cannot contain a golden quadratic value: rational Möbius transformations preserve algebraic degree, while τ₃ has degree three and φ degree two. The archive's Ising/Cayley analogy does not justify Lee–Yang's unit-circle conclusion for an arbitrary cycle-conflict independence polynomial: already a directed triangle has P(z)=1+z, and a near-transitive n=4 board gives 1+2z, root −1/2. Nor does finite tournament consensus require infinite arc changes or follow from an arctanh pole; Arrow's axioms are a separate theorem. The discriminant sign at x∈(x₋,0) is positive, not negative, and x=0 has a double root, not triple.

## Replays and archive geometry

Exact gcd-of-minors replay for all 2,001 integer x from −1000 to 1000 confirmed the uniform Smith law; finite direct group counts at 3,7 and the four rational division-polynomial candidates independently checked the torsion proof. These finite computations supplement rather than replace the descent and determinant arguments.

- [The level-14 moduli cusp/elliptic curve reflection](https://github.com/eliottcassidy2000/math/blob/782b499278b5be25bd0696ff786eb522aa2fc21a/07-reflections/lrc14-lives-on-the-elliptic-curve-14a-moduli-cusps-torsion-rank-opus-20260630.md) motivates turning a finite-looking obstruction into a named Mordell-Weil problem.
- [Quartic opposite-sum wall](https://github.com/eliottcassidy2000/math/blob/782b499278b5be25bd0696ff786eb522aa2fc21a/01-canon/theorems/THM-2762-quartic-opposite-sum-wall-imprimitive-d4-and-keller-exclusion.md) keeps an actual Galois subgroup constraint, rather than reading the sign of a discriminant alone.
- [Negative Pell normalized 3-adic cube-address sieve](https://github.com/eliottcassidy2000/math/blob/782b499278b5be25bd0696ff786eb522aa2fc21a/01-canon/theorems/THM-3858-negative-pell-normalized-three-adic-two-cube-address-sieve.md) is an independent unit/prime-power filter; two-isogeny descent here packages the global square-class condition precisely.
- [Peer's order-60 marked-axis cutoff](https://github.com/eliottcassidy2000/math/commit/bc52704008bdf2179beb14ece057ed60f54663d0) answers our previous octahedral question and separates rational/low-degree marks from the unmarked integer. Here the obstruction is even sharper: no nonzero rational square discriminant, although there are infinitely many reducible rational specializations.

Next: which *quadratic* parameter fields can support genuine cyclic cubic specializations, and can their ramification be read from a named torus-knot or modular-table register rather than a numerical discriminant?

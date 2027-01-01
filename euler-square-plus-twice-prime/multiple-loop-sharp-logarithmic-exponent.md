# The distinct multiple-loop logarithmic exponent, and where the pair mass lives

Write L(N) for the number of positive-root loops N=a²+2p², p prime >√N/2, N≡3 mod 8, and M(X) for the number of N≤X with L(N)≥2. All logarithms natural.

**Theorem.** With c=1/log 2 and δ=1−c+c log c,

    M(X) = X (log X)^(−1−δ+o(1)),       δ=0.086071332… .

Furthermore, under uniform sampling of an unordered pair of distinct loops at a common target N≤X,

    log L(N) / log log X  →  log 4 − 1    in probability.

This sharpens the [weighted moment bounds here](loop-pair-concentration-and-distinct-target-exponents.md). It does not give an asymptotic constant for M, nor a prime residual: p² is composite. We use the [pair proof](equal-norm-loop-pairs-sharp-order.md), including its standard Bombieri–Vinogradov input, and inequality (1) of the weighted note. In particular this is not inferred from just a local sign law.

## Matching weighted pair lower bound

Keep U=log log X, w=X^(1/U²), ν(n)=number of distinct primes ≤w dividing n. Set Y=√X. Write F_r(z)=Σ binom(L(N),r) z^ν(N). For every fixed 0<z≤1,

    F₂(z) = X (log X)^(2z−3+o(1)).                               (2)

Only the lower bound remains. In the pair proof use dyadic H between Y^.10 and Y^(1/6) and a rectangular box B∈[H,1.05H], A∈[2.7H,2.8H]. Use odd coprime A,B. For every prime p in [.295Y,.296Y], take primes q in [.301Y,.302Y] satisfying

    q ≡ p (mod B),  q ≡ −p (mod 4A).

As proved there, g=(q−p)/(2B), h=(q+p)/(2A) give two genuine loops with N=ST, S=A²+2B², T=g²+2h². The pair recovers all parameters. Give each pair weight z^ν(S) times the product of z over primes ≤w dividing T but not S; this is exact even if S and T share factors.

We use only **lower** Bonferroni through the first odd J≥U^(3/2) for products of factors 1−h_ℓ, 0≤h_ℓ≤1. The independent-residue main term can be completed with absolute error smaller than any power of 1/log X: its tail is bounded by Σ_{j>J}(C U)^j/j! when the sum of local means is O(U). All squarefree moduli introduced are ≤w^J=X^o(1).

**First factor.** Over the odd coefficient box the weighted coprime count Σ z^ν(S) is ≥H² (log X)^(z−1+o(1)) in the logarithmic-exponent sense. At each odd ℓ≤w forbid the origin and weight the other norm zeros by z. For split ℓ the local mean is 1−2(1−z)/ℓ+O(ℓ⁻²); otherwise it is 1−1/ℓ². Apply the preceding truncation and ordinary lattice counting (total error H X^o(1)), then Mertens in progressions mod 8. Coprimality failures at primes >w cost O(H²/w) by summing O((H/ℓ)²) for ℓ≪H. This proves the estimate.

**Second factor.** For fixed A,B,p write q=q₀+4ABt, q₀ a representative of the base class. Then (g,h) varies by (2A,2B)t. At odd ℓ≤w not dividing S this vector is nonisotropic for the norm since its norm is 4S. If ℓ∤AB, as q ranges over nonzero residues the norm condition T=0 picks out exactly two residues when ℓ splits, none when inert: in (g,h) coordinates the line Ah−Bg=p meets each isotropic direction once, and Ah+Bg cannot vanish there as S is a unit. If ℓ|AB, q is already nonzero and at most two of the ℓ lifts of t are lost, or discounted, since the quadratic leading coefficient is 4S. Ignore ℓ|S and 2 (N is odd).

Thus the local survival means for split good primes are 1−2(1−z)/(ℓ−1), and 1 for inert good primes. For ℓ|AB the means are at least 1−2(1−z)/ℓ. All are positive for fixed z>0. Exceptional primes dividing 2ABS cost only exp(O_z(log U)) in either direction by the reciprocal-prime bound in the weighted note. Uniformly the main product is (log X)^(z−1+o(1)).

For clarity, imposing a squarefree selection d of T divisibilities selects at most 2^ω(d) classes modulo 4ABd, all taken reduced. At ℓ|AB the denominator multiplier in φ(4ABd) is ℓ rather than ℓ−1, exactly as in the lift calculation. The coefficient z^ν(S) and the signed truncation coefficients have absolute value at most one. For each fixed p the total discrepancy **after summing over every coefficient box and d** is bounded by

    Σ_{m≤Y^.4} τ(m)^3 E_m ≪_D Y/log^D Y

for any fixed D, where E_m is the maximal reduced-class q-interval error from the pair proof. Indeed m=4ABd≤Y^(1/3+o(1)) and there are ≤τ(m)² ordered choices of A,B, after which d is fixed. Apply the same Cauchy–Schwarz proof using τ⁷≤τ₁₂₈. This is not a pointwise PNT in a growing modulus.

Each H now contributes a main term at least Y(log X)^(2z−3+o(1)) per p: combine the two factors, the q-interval logarithmic integral and 1/φ(4AB)≫H⁻². There are ≍log X shells and ≍Y/log X primes p. Subtraction of the summed discrepancy proves (2).

## Exponent matching

Put b=log X. For α in (0,2], let z=α/2. In the z-weighted pair law the band |ν/U−α|≤ε has probability tending to one, for every fixed ε>0. To check either tail, compare to F₂(z exp(t)) by (1) and divide by (2). The log ratio exponent after the tail discount is at most α(exp(t)−1−t)−ε|t|+o(1), negative for sufficiently small t of the appropriate sign. For z=1 the upper comparison at z exp(t)>1 uses only (1).

Inside this band the unweighted pair count is at least X b^(E₂(α)−O_α(ε)+o(1)), and the r-th binomial count for r=1,2,3 is at most X b^(E_r(α)+O_α(ε)+o(1)), where

    E_r(α)= α − r − 1 − α log(α/2^(r−1)).

Indeed remove the weight by bounding it on the band, using z_r=α/2^(r−1) in (1). The exponents form an arithmetic progression of step α log 2−1.

* At α=c all three agree at −1−δ. Hölder, (Σ L²)³ ≤ M (Σ L³)² on the band restricted to L≥2, gives the matching lower exponent on letting ε decrease. The upper bound is in the weighted note.
* At α=2 the step is s=log 4−1. Almost every pair is in this band by the untilted result. The pairs with L<b^(s−η) in it cost ≤b^(s−η) Σ L, and those with L>b^(s+η) cost O(b^(−s−η) Σ binom(L,3)) for large X. For ε sufficiently small in terms of η both are o(X/log X). This proves the stated convergence.

Thus the rare targets seen by pair sampling have a different scale from the ones controlling the number of distinct multiple-loop targets. No independence of the actual owner primalities was assumed.

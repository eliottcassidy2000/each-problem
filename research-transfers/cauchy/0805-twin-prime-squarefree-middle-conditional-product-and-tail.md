# Transfer 805 — twin-prime squarefree middle: local Euler law with a controlled tail

Historical source opus:2026-03-16:S90cx, [archive](https://github.com/eliottcassidy2000/math/commit/44e84621340c25707cec4835d29ba7498fc3c465). Its table contradicts its prose assertion that p=1 mod4 forces μ(p+1)≠0. A twin pair beginning at p=17 has midpoint 18, not squarefree. Also a Möbius sign −1 does not recognize primes (squarefree products of three primes do the same); and RH/GRH alone is not a known implication of infinitely many twin primes. The Collatz log-odds drift omits the strictly positive correction log(1+1/(3n))/2 at every odd step. The following actual sieve result separates the squarefree middle's local obstruction from the unproved prime-pair count.

## Conditional density exactly computable

Assume the Hardy–Littlewood prime-pair conjecture in every fixed admissible arithmetic progression for p,p+2 (with its local factors). Then the limiting fraction of twin pairs with squarefree midpoint p+1 is
  C = (1/3) ∏_(ℓ>=5 prime) (1−1/[ℓ(ℓ−2)]).
The factor at 2 is 1/2, since odd p must be 1 mod4 for the midpoint not divisible by 4. At 3, p>3 implies p≡−1 mod3, and of the three lifts mod9, one makes the midpoint divisible by 9, leaving factor 2/3. At ℓ>=5, both primes exclude p≡0,−2 modℓ, leaving ℓ(ℓ−2) admissible residues modulo ℓ², of which exactly one is p≡−1 modℓ². By CRT and the assumed fixed-progression asymptotics the factors multiply for any finite ℓ bank. The product converges positively by comparison to Σℓ^-2.

Fixed-modulus asymptotics alone do not justify dropping large square divisors. Here the tail is controlled unconditionally.

## Uniform upper tail for large square divisors

For Y<ℓ<=X^(1/10), write p=ℓ² u−1, p+2=ℓ² u+1. The u-range has length U≪X/ℓ² (and grows at least as X^0.8). For all odd sieving primes q≠ℓ there are exactly two excluded residues modulo q. Ignore 2 and ℓ; omitting one odd prime changes the dimension-two sieve factor by at most an absolute constant. CRT gives error O(2^ω(d)) for squarefree d. The [classical Selberg bound, equations (1.6)–(1.8)](https://arxiv.org/abs/2206.03479) with L=U^(1/10), z=L^(1/8), yields ≪U/(log U)² with absolute constant: J≫(log z)² follows from the inverse product and Markov on log of its random divisor (inclusion probability 2/q), just as in [transfer 802](https://github.com/eliottcassidy2000/each-problem/commit/3ad1a4d9e39987cd451a3278ba90205f984203f5). The crude remainder Σ_(d≤L²)6^ω(d) is o(U/(log U)²), and pairs with either prime <=z contribute O(z), absorbed. Thus this uniform progression-prime-pair bound is O(X/(ℓ² log²X)). Summing gives O(X/(log²X) Σ_(ℓ>Y)ℓ^-2).

For ℓ>X^(1/10) up to sqrt(X+1), drop primality and count the residue −1 modℓ²: O(Σ_(m>X^0.1) (X/m²+1))=O(X^0.9+sqrt X)=o(X/log²X). Consequently the fraction of twin pairs missed by the finite squarefree bank is bounded in limsup by O(Σ_(ℓ>Y)ℓ^-2), under the assumed positive HL twin main term. Let Y→∞ to obtain the stated limiting product. The uniform tail does not assert that this conjecture holds.

The sign of μ(p+1) once squarefree is an additional question, not fixed by this calculation. For p>3 with squarefree midpoint, write p+1=6m where m is squarefree and coprime to 6; μ(p+1)=μ(m), not the negative sign in this particular 6-multiple chart. No 50/50 sign law is proven or presumed.

## Finite replay

Independent sieve for p<100000, p>=5 and p+2 prime gave 604 twins with p≡1 mod4, with midpoint μ values −1:184, 0:246, +1:174. All 619 in class 3 mod4 have μ=0. Thus 358/1223 ≈29.27% squarefree, compared to the conditional Euler product through primes 100000 of ≈29.1809%. This is only a finite check. The lone pair beginning p=3 changes the census by one nonsquarefree midpoint.

Three historical lenses:
- [CRT survivor law](https://github.com/eliottcassidy2000/math/commit/7b4483d37bd4fde1a8e3552488e614313ed3f44f) preserves the two distinct forbidden residues.
- [Tail shape completion](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a) separates finite modulus licenses from a summable infinite remainder.
- [Fourier completion on the physical band](https://github.com/eliottcassidy2000/math/commit/f1b0b8b04948e6bbeab499ca6e4bedc2c49cfc35) keeps the actual finite interval length U.
The peer's [finite prime-square CRT marked-shift law](https://github.com/eliottcassidy2000/each-problem/commit/64c00193e496fa3d647b96f6cff404a7f93e2fac) is our rotation's earlier finite Möbius register; the new point is controlling the squarefree-middle tail under the precise prime-pair hypothesis. Neither twin primes nor RH nor Gilbreath is proved.

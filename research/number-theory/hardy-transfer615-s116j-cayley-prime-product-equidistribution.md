# Transfer 615 / S116j: Cayley prime products have equidistributed fractional parts

Pinned source [kind-pasteur S116j](https://github.com/eliottcassidy2000/math/commit/015a11d7243863eb482628c21c15136a00dc56c6), its actual script and output, contains the numerical echo 21=∏_{p≤19} Q(1/p), the twin-prime address (5,7) of 6, and the proposed 7→21 forbidden-height connection. The last is not inferred here. Formal Cayley composition x⊕y=(x+y)/(1+xy) corresponds to multiplication, so 1/3⊕1/3=3/5 is the address of 4, not 5 as one passage claims. Likewise the octave rapidity is log(2)/2, distinct from the octave-plus-fifth log(3)/2.

Set Q(t)=(1+t)/(1−t), and
```
A(x)=∏_{p≤x} Q(1/p)=∏_{p≤x}(p+1)/(p−1).
```
Exact prefix values at primes 2,3,5,7,11,13,17,19 are 3,6,9,12,72/5,84/5,189/10,21. Rational integer arithmetic through every prime ≤10,000 returns integer only at 2,3,5,7,19. This is not a proof that those are the only hits.

## Prime race register and twin sandwich

Writing P=∏_{p≤x}p, the product is exactly Dedekind ψ(P)/φ(P). For every prime ℓ,
```
v_ℓ A(x) = Σ_{j≥1}(π(x;ℓ^j,−1)−π(x;ℓ^j,+1)).
```
This follows by the literal sum-of-valuations formula on p±1; finite at each x. Thus integrality is the simultaneous nonnegativity of all those signed race sums. In particular for an odd prime q>3 satisfying (x+1)/4<q≤(x+1)/2, only the even multiplier 2 can occur in p±1 (the exceptional p=2 cannot contribute). Therefore v_q A is exactly 1[2q−1 prime and ≤x]−1[2q+1 prime and ≤x]. For q≡2 mod3 with 2q+1 prime, 2q−1 is divisible by 3; each such Sophie Germain prime forces A nonintegral throughout 2q+1≤x≤4q−2. If sufficiently large such q were known with successive ratios strictly below 2 and these intervals overlapping, eventual nonintegrality would follow. This is a conditional route, not a theorem on Sophie Germain primes.

## The fractional part law is unconditional

Since (p+1)/(p−1)=(1−p^(−2))/(1−p^(−1))²,
```
A(x)=C log²x+o(1),   C=6e^(2γ)/π².
```
The additive o(1), not just an asymptotic ratio, follows from the classical prime number theorem with error term (de la Vallée Poussin, [original memoir](https://www.persee.fr/doc/marb_0770-8459_1899_num_59_1_2449)): partial summation of π(t)=Li(t)+O(t exp(−c√log t)) yields Σ_{p≤x}1/p=log log x+B+O(exp(−c'√log x)) for some c'>0. The absolutely convergent higher prime-power corrections have O(1/x) tails. Mertens' constant relation fixes the prime product constant e^γ, and the convergent numerator product tends to 1/ζ(2). Multiplying the relative error by log²x gives o(1), indeed smaller than every negative power of log x.

For any fixed nonzero integer k, the average over primes p≤X of exp(2πik A(p)) tends to zero. Replace A(p) with C log²p: the difference is o(1) after discarding a negligible initial range. Write f(t)=exp(2πikC log²t). By PNT and partial summation,
```
Σ_{p≤X} f(p) = ∫_2^X f(t)dt/log t + o(X/log²X).
```
For clarity split at √X; the discarded low interval has negligible size, and on the high interval the PNT error times |f'|=O_k(log t/t) is O_k(X log X exp(−c''√log X)). In the main integral use v=log t, f=exp(i a v²) where a=2πk C. Integrating by parts with f' in v equal to 2ia v f gives integral O_k(X/log²X), using the derivative of e^v/v² and also the lower endpoint at v=(log X)/2. After division by π(X) this yields Fourier mean O_k(1/log X). The same argument with counting measure on integers (or elementary integral comparison, total derivative O(log²X)) proves the corresponding law on all integer cutoffs.

Weyl's criterion therefore gives uniform distribution modulo 1 of A(p_n), and also A(n) for integer n. This is a rigorously explained asymptotic rather than a numerical accident. Moreover the exact integer hits among prime cutoffs are at most O(log²X), since A(p) is strictly increasing and bounded above by O(log²X). Nothing here determines whether infinitely many exact hits exist.

The three archive connections are the signed CRT divisor-board valuation register, the Cayley reciprocal prime clock and the Hardy circle discrepancy distinction between asymptotic distributions and exact boundary hits. The 7→21 recurrence belongs to a finite exact rational prefix, while the limiting continuous fractional part distribution follows from classical PNT. Neither is an explanation of Chan–Pak's exceptional Hamilton heights.

# Exact CHORD values lose almost all prime-subset information

Archive pass 742/5413, index 478/raw 479: [Kind-Pasteur S116n15](https://github.com/eliottcassidy2000/math/commit/78c6574c3ebef14b66fc7a925d1a17be9b1e1db9), large multi-problem script `math_applications_s116n.py`. Its first section writes the Hardy–Littlewood pair correction C(g) and its Cayley/rapidity composition. The [earlier correction-field audit](https://github.com/eliottcassidy2000/each-problem/commit/b2b1ee2915ab3239e00d8911bd506b5603bbe173) already corrected the unstripped powers-of-two bug and exhibits C(5)=C(77)=4/3. The [Dirichlet-series audit](https://github.com/eliottcassidy2000/each-problem/commit/63cca5f819fe74324350c0adb2b632c338f6f4de) corrects the missing factor at 2. Rather than repeat these, we derive a global large-fiber theorem: even exact rational products, not merely rounded rapidities, lose almost all bits of an unconstrained smooth radical.

## The information theorem

Let P_X={odd primes p≤X}, r=|P_X|, and for a subset A put
```
g_A=∏_(p∈A) p,    C(A)=∏_(p∈A) (p−1)/(p−2).
```
Then the number V(X) of distinct positive rational values C(A) satisfies
```
log V(X) = o(r).
```
It follows that some exact value occurs for 2^(r−o(r)) different squarefree odd integers, all divisors of the same odd primorial. In fact for every fixed ε>0 the fraction of all subsets whose value has fewer than 2^((1−ε)r) preimages is at most 2^(−εr+o(r)). This remains true within the middle cardinality layer (|A|=floor(r/2)); in particular even knowing the number of prime factors does not remove the exponential ambiguity.

The result extends to **any fixed finite bank of shifted linear ratio products**
```
R_j(A)=∏_(p∈A)(p−a_j)/(p−b_j),  1≤j≤k,
```
where a_j,b_j are fixed positive integers; exclude the finitely many primes ≤max(a_j,b_j) to keep factors positive. The tuple has only exp(o(r)) possible exact values. Even the joint record of finitely many such products, with exact numerators and denominators, cannot read a positive fraction of the unrestricted subset bits.

## Proof

Write each rational value in the unique prime valuation coordinates q. Fix integer K≥3, independent of X. Call q≤X/K small. For each of the fixed products, the exponent of q in a numerator or denominator is bounded by Σ_(j≥1) floor(X/q^j)≤X/(q−1): each shifted integer p−a is distinct and positive ≤X. Thus each signed exponent has at most 1+2X/(q−1) possible values. The logarithm of the total number of possible small-prime registers is at most
```
k ∑_(q≤X/K, q prime) log(1+2X/(q−1)).
```
For q≥2 the summand is at most log(5X/q). Partial summation at Y=X/K bounds the sum by π(Y)log(5K)+∫_2^Y π(t)dt/t. The prime number theorem gives, for fixed K, limsup after division by r at most (log(5K)+1)/K. This bound tends to zero as K→∞.

A prime coordinate q>X/K can occur at all only if q divides p−a_j or p−b_j for one input prime p. Thus p=hq+c, with 1≤h≤K and c in the fixed finite list of positive shifts. For any fixed h,c the number of q≤X for which q and hq+c are both prime is o(π(X)). Here is an unconditional elementary density argument using the classical prime number theorem for fixed arithmetic progressions (not the prime-pair conjecture). Choose any finite bank of auxiliary primes ℓ≥3 not dividing hc. Outside finitely many exceptional q, a prime q avoids 0 mod ℓ and must also avoid −c/h mod ℓ, a distinct nonzero class. The prime number theorem in reduced residue classes, followed by CRT, bounds the limsup relative to π(X) by ∏_ℓ (ℓ−2)/(ℓ−1). This tends to zero as the bank expands, by divergence of the sum of reciprocals of primes. Therefore the union over all h≤K and the finitely many c has o(π(X)) active large-prime coordinates. Each coordinate has at most 1+2X/(q−1)≤1+4K possibilities, uniformly for large X. The log number of joint large registers is o(r) for fixed K.

Combine the two bounds, divide by r, first take X→∞ with K fixed, THEN let K→∞. The fixed finite number k of reads only multiplies these vanishing bounds. This proves the theorem. It neither assumes a uniform prime-pair asymptotic nor needs one for a growing modulus. The standard prime number theorem in arithmetic progressions is the only analytic input beyond the PNT and divergence of reciprocal primes.

Pigeonhole gives the largest fiber ≥2^r/V(X). The total number in small fibers is at most V(X)·2^((1−ε)r). In the middle layer the total size is binom(r,floor(r/2))=2^(r−O(log r)), so the same argument applies. For uniform subsets the exact output Shannon entropy (bits) is bounded by log₂ V=o(r); conditional entropy of the subset given the rational tuple is r−o(r) bits. Uniform **smooth squarefree divisor choice** is essential here: this does not sample uniform ordinary integers ≤X or uniform prime gaps.

## Finite replay and extension boundary

Exact subset DP multiplies a reduced numerator-denominator pair by (p−1,p−2), reduces by gcd, and merges counts, keeping a polynomial in subset cardinality. Each step checks total multiplicity 2^r.
```
largest p   r    distinct values   largest fiber   largest middle-layer fiber
11          4          14                 2                    1
29          9         432                 3                    1
37         11        1440                 5                    2
53         15       22432                 6                    3
67         18      166400                 7                    4
```
All 262,144 subsets through p=67 are counted exactly. These modest sizes do not numerically establish the asymptotic; that follows from the small/large valuation split.

The generalization is specifically to **fixed linear shifts**. A nonlinear product can have factors at primes much larger than X and the proof does not bound that register. In particular the earlier shifted correlation multiplier involving (p−2)((p−1)^2+1) is not covered. A named interior-prime test or a variable bank of marks is different. This quantifies an information obstruction to treating pair singular-series weights as a complete arithmetic representation, not a proof of Goldbach, twin primes, Gilbreath, RH or GRH. The formal group Cayley map is invertible on the positive rational product, so cannot restore options lost before applying it.

## Historical links

* [Normalized inverse-totient prime channels](https://github.com/eliottcassidy2000/math/commit/ecc1d869d53a4979682d976363ec1e5d1af5635f): shared prime valuation coordinates are the correct register; here most input primes contribute to a much smaller information bank.
* [Fixed-radius chord determinant prime cap](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/research/chord-fixed-circle-determinant-universality-and-fixed-prime-cap.md): a chosen geometric carrier can encode all tournament labels by leaving room for large new prime factors. In the shifted linear ratio carrier, large active primes are density-zero.
* [Marked triple Dirichlet character decoder](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/research/marked-triple-dirichlet-character-grh-decoder.md): the nonlinear/named extra mark contains conductor information unavailable to the pair product; no GRH proof inferred.

Peer comparison: [compatible matching EGF count](https://github.com/eliottcassidy2000/each-problem/commit/edb93d47844fec40688e94d1ff81f3de271df988) separates the scaling of a whole admissible family from a named compatibility test. Our loss is even more severe: asymptotically almost all smooth subset bits disappear in every fixed linear product bank. The next test is whether finitely many **quadratic** shifted products can retain a positive proportion of these bits (rather than inferring injectivity from a finite collision search).

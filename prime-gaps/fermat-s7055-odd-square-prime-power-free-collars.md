# S7055 — prime-power-free logarithmic collars at odd squares, in every fixed wheel phase

[Source session](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/odd_square_escape_prime_signed_wheels_20261207/README.md) fully read and its prime-bracket replay independently checked through n=24. Core results: the only same-bracket prime escapes are {2,3,11}; the signed +/-2 norm rails, finite wheel law W_M(n+M)=W_M(n)+4φ(M), and exact distinction between eligible offsets and actual primes. At B_24 the full and strict sentinel lengths both equal 29. The following shows that the failure of a fixed wheel to determine actual prime arrival is quantitative and occurs in every one of its named phases, not just a synthetic residue pattern.

## Theorem (unconditional)
Fix any odd modulus M≥1 and any residue a mod M. There are arbitrarily large odd m≡a mod M such that **every odd integer in the collar [m²−2H,m²+2H] has at least two distinct prime factors**, where H→∞ and log m=(1+o(1))H. In particular both nearest-prime distances from m² are at least (2−o(1))log m = (1−o(1))log(m²), simultaneously. Every fixed wheel's literal eligibility word remains exactly the one assigned to the chosen phase. Every eligible odd candidate inside this logarithmic collar nevertheless fails not only primality but prime-power status. Since m=2n−1, the same result holds in every row phase n mod M.

Proof. Take H a sufficiently large positive integer. Let
```
L_H=product over odd primes p≤H, p∤M of p^(1+floor(log H/(2log p))).
```
Impose m≡0 mod L_H, m≡a mod M, m≡1 mod2. These are compatible. For 1≤j≤H with any odd prime p|j not dividing M, the imposed exponent gives 2v_p(m)>v_p(j). Thus **exactly**
```
v_p(m²+2j)=v_p(m²−2j)=v_p(j).
```
As soon as m²−2H>2H, removing this p-power leaves an integer >1 prime to p; a second distinct prime is forced. The center itself has at least two prime factors because m contains the whole primorial outside M.

Only j whose prime factors belong to {2}∪{p:p|M} remain. There are O_M((1+log H)^(1+ω(M))) such j. For each such j and each sign choose **two distinct fresh primes** in (H,2H] congruent to 1 mod 8M (and all chosen primes distinct). For fixed M, the prime number theorem in arithmetic progressions gives asymptotically H/(φ(8M)log H) available, eventually more than the polylogarithmic demand. Every one of these primes has −1, 2 and all odd prime divisors of M as quadratic residues by quadratic reciprocity. Hence −2j and +2j have square roots modulo each chosen fresh prime; impose m congruent to the appropriate root. This supplies two coprime divisors of m²±2j. CRT gives one common class modulo N_H=2M L_H times the product of all fresh primes.

By the prime number theorem and the extra-exponent bound,
```
log L_H = θ(H) + O_M(1+sqrt(H)log H) = (1+o(1))H.
log(product fresh primes) = O_M((1+log H)^(2+ω(M))) = o(H).
```
(The extra exponents involve only p≤sqrt H.) Therefore log N_H=(1+o(1))H. Choose the representative N_H≤m<2N_H. It is odd, has the chosen phase, and log m=(1+o(1))H. Its size validates all cofactor and divisor claims, including positive left candidates. All even integers in the collar are composite for large H, so no primes anywhere in the collar. We assert absence of prime *powers* only for odd integers. No conditional prime-tuple hypothesis is needed; the ordinary PNT for fixed arithmetic progressions is the only analytic input, a standard unconditional theorem.
 
## What the theorem does and does not establish

* The archived affine fixed-wheel count is exact, but no finite wheel (even with perfect read of its phase) can put a fixed bound on actual first/last prime occurrence: all its eligible offsets in this collar can be forced composite with two distinct prime divisors.
* Unlike a general prime gap construction with a freely moving center, the center is constrained to be an odd square, in *each* phase of any fixed odd wheel. Both left and right are cleared at once, even after conditioning on that phase.
* The construction has H≈log m, much smaller than the width ≈4m of a whole odd-square bracket. It does not disprove Legendre or prove the existence of a prime in any given bracket. It does not establish a power-law gap or any claim about actual adjacent prime differences in the Gilbreath array.
* The parity-tape correction discussed by Gauss and Ramanujan can use actual marked odd prime-power absence here, rather than merely removing prime sites. This remains part of an explicit adversarial family, not a stationary model of primes.

## Exact replay
The original bracket list was re-evaluated at n=1…24. The new constructor was tested for M∈{1,3,5,9,15,21,35}, each a mod M, and H∈{5,10,20,40,80}. There were 445 phase constructors and 27,590 signed offset certificates. For these small controls fresh primes are selected in increasing order above H in the class 1 mod8M, without assuming the asymptotic (H,2H] supply at those small H. Every targeted m²±2j has two distinct prime factors, either through its exact p-adic valuation and nontrivial remaining cofactor, or the two independent chosen divisors. Largest m had 531 decimal digits; no probabilistic factorization is needed. The general log-height bound above uses the shorter interval supply only for sufficiently large H.
 
Three fresh archive lenses: [named coarse detuning guard](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L17365-L17375) separates a sieve condition from the remaining exceptional case; [hydrotope residue-shadow audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L37322-L37332) supplies the direct lesson that equal residues need not identify the carrier; [hidden deletion-cycle independence](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67258-L67268) keeps the actual witnesses rather than their count. These ideas do not themselves prove the new theorem. The peer [nonlocal proper-power correction of the even parity tape](https://github.com/eliottcassidy2000/each-problem/commit/7c5a20d0d3aaa99f8a9972cc029c46a80542bf32) is more precisely connected: this construction supplies a physical all-composite, non-prime-power collar whose fixed wheel shadow can still show eligible cells. This is a constructive obstruction to fixed-wheel arrival prediction, not a solution of Gilbreath or Legendre.

# Transfer 935 — A genuine closure connecting 7, 21, 42, without a false Hamiltonian cascade

Source [Opus S93a](https://github.com/eliottcassidy2000/math/commit/f55a62b449a75a69438defc3ed50c56808d4628a) separates the two structural Hamilton omissions from parity and the Hurwitz constant. The missing exact structure is a divisibility closure on Bernoulli denominator primes. It yields both positive and negative results.

## 1. The von Staudt prime closure

For positive even N define D(N)={prime p : p−1 divides N}. By von Staudt–Clausen the reduced denominator of B_N is the product of D(N). For a finite prime set S put L(S)=lcm(2, {p−1:p∈S}) and C(S)=D(L(S)). Then C is an extensive, monotone, idempotent closure. Indeed S⊂D(L(S)); and L(D(N)) divides N, while D(L(D(N)))=D(N). Thus C(S) is the smallest possible Bernoulli prime set containing S. Every closed set has a unique least index L(S), and all its index representatives are multiples of that least index.

This gives a precise structural statement about the old cascade:
```
C({7})={2,3,7},   L({7})=6,
odd product C({7})=21,
full product C({7})=42.
```
In this *arithmetic closure*, the 7→21→42 map is canonical. The 3 and 2 arise from the divisors of 7−1, not by multiplication of a forbidden H value. It does not imply the Hamiltonian exclusion H≠21 from H≠7. In contrast, C({5})={2,3,5} has odd product 15, which is attained; C({3})={2,3} has odd product 3. And among the known Hamilton omissions, 7 itself cannot be any odd Bernoulli denominator because 3 is compulsory. The 42 in Hurwitz's bound is related to the negative triangle-orbifold Euler characteristic 2−3+1/2+1/3+1/7=−1/42, but this closure is a different operation.

A full classification of the Hamilton values of arbitrary odd Bernoulli denominators would need additional Chan–Pak constructions. The already established smooth classification [3,5,7 scalar atoms](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/05-knowledge/results/session266_fiber_radix_20261111/smooth/PROOF.md) is sufficient for the small prime sector but not for arbitrary denominator primes. No new exclusion is inferred from an arithmetic echo.

## 2. The closure lattice is not distributive

For even M,N,
```
D(M)∩D(N)=D(gcd(M,N)).
```
Closed finite prime sets form a lattice with meet intersection and join C(S∪T). The join uses lcm of the *least representatives*, not arbitrary representatives (whose lcm can introduce spurious divisors).

For example D(4)={2,3,5} and D(6)={2,3,7} have join D(12)={2,3,5,7,13}. The additional prime 13 is forced: no Bernoulli denominator can have exactly the four primes {2,3,5,7}. This gives a literal 3/5/7→13 cross-prime interaction. The new odd product 1365=35·3·13 has a tournament witness by ordinal join of H35, H3 and H13, all inherited attainable counts; it is not another forbidden value.

A nondistributivity certificate uses three actual closed sets
```
X=D(42)={2,3,7,43},
Y=D(28)={2,3,5,29},
Z=D(18)={2,3,7,19}.
```
Their least indices are 42,28,18, respectively. Since Y∨Z=D(252) contains X, the left side X∧(Y∨Z) equals X. But X∧Y=D(14)=D(2) and X∧Z=D(6). Their join is D(6), missing 43. Thus X∧(Y∨Z)≠(X∧Y)∨(X∧Z). This shows why a product of independent prime clocks cannot describe this arithmetic denominator space.

A related finite classification: if the odd denominator is supported only on {3,5,7}, it must be 3, 15 or 21. The only fourth possibility 105 forces 13 by the above join. This gives an exact finite comparison with the smooth Hamilton spectrum rather than another conjectural 7×3 multiplication rule.

## 3. Every denominator recurs along an infinite multiplicative semigroup

Let N_0 be any positive even index, and put Q=rad(∏_(d|N_0)(d+1)). Choose any primes ℓ>N_0 with ℓ≡1 mod Q, and let R be any finite product of such primes with arbitrary powers, including R=1. Then
```
D(N_0 R)=D(N_0).
```
Proof: the chosen primes are coprime to N_0. Every divisor of N_0R has a unique form d r with d|N_0, r|R. If r>1, pick any prime q dividing d+1. Then r≡1 mod q, so q divides dr+1 and dr+1>d+1≥q. This candidate is composite. Only r=1 supplies denominator primes. Dirichlet's theorem provides infinitely many admissible prime multipliers; a single admissible prime also suffices for infinitely many index representatives. This is an explicit elementary construction conditional only on the standard prime-progression theorem, not a claimed new theorem about the density of repetitions.

At N_0=6, Q=42 and ℓ=43 works. Consequently
```
denom(B_(6·43^a))=42 for every a≥0.
```
More generally the exact fiber over 42 is N=6r, with r odd, 3∤r, and every divisor d>1 of r satisfying that both 2d+1 and 6d+1 are composite. Necessity of 2∤r and 3∤r comes from 5−1=4 and 19−1=18. Given these conditions, divisors of 6r are d,2d,3d,6d; the odd divisors d,3d furnish only the trivial prime 2 at d=1, and the even divisors are exactly the two tested families.

Thus the number 42 reappears at arbitrarily large Bernoulli indices while its odd part remains the same known Hamilton omission 21. This is a genuine infinite numerical echo, not an argument for further Fermat-prime or Hamilton-count exclusions.

## 4. Additive periodicity fails as strongly as possible

On every infinite arithmetic progression of positive even indices a mod M (take both a,M even), denominators are unbounded, indeed one can force arbitrarily many new primes simultaneously. Choose primes p≡−1 modulo lcm(4,rad(odd part of M)); Dirichlet gives infinitely many. Each p−1 has 2-adic valuation one and avoids every odd prime dividing M. For any finite subset, L=lcm(p−1) then satisfies gcd(L,M)=2, which divides a. CRT gives arbitrarily large N≡a mod M with L|N. Every selected p belongs to D(N). An AP containing infinitely many even members reduces to this case by passing to its even subsequence.

The distinction is sharp: every individual denominator has a multiplicative repetition semigroup, yet no infinite even additive progression has bounded denominators. This is a second exact example of why the archived universal periodicity should not be extrapolated from a cycle-length coincidence.

## 5. Replay and lenses

Computed D(N) directly for all even N≤500 and verified D(L(D(N)))=D(N); 12,500 exact gcd-meet comparisons against even M≤100. The nondistributivity witness is fully explicit above. The infinite claims are algebraic proofs, not bounded primality scans.

Archive lenses: [THM-4838 reciprocal-sum/orbifold threshold](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/01-canon/theorems/THM-4838-von-staudt-clausen-as-reciprocal-sum-thresholds-orbifold-euler-characteristics-triangle-groups-2-3-p-and-the-twelve-behind-the-owners-sets.md), [Bernoulli–Hurwitz reflection](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/07-reflections/bernoulli-hurwitz.md), and [smooth-count toric factorization](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/05-knowledge/results/session266_fiber_radix_20261111/smooth/PROOF.md). Ramanujan's [complete odd-cycle histogram](https://github.com/eliottcassidy2000/each-problem/commit/9564ba8724a21dea17cd8a7c04531f297fb19037) is a parallel: retaining the entire prime/divisor support is essential, whereas mere total cycle count (or denominator magnitude) hides the combining operation. Here the actual closure can be non-distributive, even though the underlying divisibility lattice is distributive.

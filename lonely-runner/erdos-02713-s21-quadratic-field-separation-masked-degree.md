# Transfer 431 (logical 2713): real deep-well field separation and physical masked Gauss degrees

Read [KPS 2026-07-01 S21](https://github.com/eliottcassidy2000/math/commit/f8ddaec60a4cd7bfc390541f79ae1f334f6a2bde), its source reflection and exact-CF script. The Paley eigenvalue field Q(sqrt(-p)) (p=3 mod 4) and the cyclotomic field of Phi_6 really differ for p!=3. The rational number n/Phi_6(n) itself has field Q, and this discussion takes the archived covering formula as a model, not an established unrestricted extremal result. The source incorrectly infers field inclusion from divisibility of squarefree radicands and consequently conflates fields and proof difficulty. We can correct this and give a new exact *physical* field-degree law for the masked certificate from transfer 430.

## 1. Three independent fields, not one compositum subfield

The continued fraction x=[0;overline{n-1,n}] satisfies (n-1)x²+n(n-1)x-n=0. Its discriminant D=n(n-1)(n²-n+4). For n=2p, p odd prime, put A=2p-1, B=pA+2. Then D/4=p A B, and p,A,B are pairwise coprime (p odd, A odd, gcd(A,B)=gcd(A,2)=1). Thus its squarefree part is p sf(A) sf(B), where sf is the odd-exponent kernel.

When p=3 mod 4, A=5 mod 8. Since every odd square is 1 mod 8, sf(A)=5 mod 8; in particular sf(A) is neither 1 nor 3. It is coprime to p. It supplies a prime outside {3,p} to the squareclass of D, with no cancellation from B. Therefore the three squareclasses -3,-p,D are independent for p!=3, p=3 mod 4. Their compositum has degree exactly 8 over Q (degree 4 for p=3). The real deep-well quadratic is never Q(sqrt(3p)) and does not contain it (two quadratic fields can include one another only if equal). At p=7, sf(D)=8463=3*7*13*31; divisibility by 21 manifestly does not imply inclusion of sqrt(21). At p=3, sf(D)=255, so the periodic real CF field does not collapse to the imaginary field either.

The precise occurrence of 3 in the squarefree radicand is also simple. For p!=3 with p=1 mod 3, B=2p²-p+2=3 mod 9, so v3(D)=1. For p=2 mod 3, B is a unit at 3 and v3(D)=v3(A), hence 3 survives iff that valuation is odd, not just iff it equals one. For p=3 v3(D)=1. For every odd p, p occurs with exact exponent one. None of these facts implies a restriction on the field in which a valid real-variable LRC proof must take place.

The entire prime cyclotomic field Q(zeta_p) has a unique quadratic subfield Q(sqrt(-p)) for p=3 mod 4, by cyclicity of its Galois group and the Gauss sum. Thus the real CF field has trivial intersection with Q(zeta_p), not merely with its quadratic Gauss subfield.

## 2. Every even divisor allowed by the units occurs as a physical masked field degree

Let p=3 mod 4, m=(p-1)/2, E=-E subset of F_p^*, E nonempty, and G_E=sum_{a in E} chi(a) zeta_p^a. By transfer 430 the signed coefficient vector (zero at 0) is uniquely recoverable from its algebraic value. Under Galois sigma_u: zeta->zeta^u, the coefficient vector becomes chi(u)*chi(b)*1_E(u^-1 b). Hence a stabilizing u is necessarily a quadratic residue (otherwise a nonzero coefficient would need to be both positive and negative after division by chi(b)), and must preserve E.

The QR subgroup is cyclic of order m and, because -1 is a nonsquare, acts regularly on the m opposite pairs. Identify E with a binary cyclic word of length m. Let d|m be its least rotation period. Its QR stabilizer has size m/d, its degree over Q is 2d. For nonempty E, this is 2 iff the entire unit mask survives! A proper nonempty mask generally lives in a strictly larger cyclotomic CM field; p=7 gives degree 6 for every such mask. In general the number of masks of degree 2d is the number of aperiodic binary words of length d, sum_{e|d} mu(d/e)2^e, except d=1 where subtract the empty word, yielding one. Every d|m occurs nontrivially: use a single marked pair in each period-d block. This is a full distribution, not a generic-field speculation.

Physical realization: at a unit grid modulo odd q>=5 and threshold 2/q, for a speed v which is a unit, a product av can fail precisely at residues ±1. Thus one speed v=a^-1 modulo q excludes exactly the one named opposite pair {a,-a}. For EVERY proper symmetric unit mask E, take one such speed for each missing pair; all speeds can be positive and distinct and can be padded to any larger count by adding distinct representatives of the same unit classes. At prime p>=7 this realizes all nonempty proper masks, and therefore every admissible degree in the formula, with integer runner speeds. The full mask can be realized instead at threshold 1/q. The construction also answers the preceding transfer's prime-power question: choose a proper nonempty union of complete unit fibres modulo p^(k-1), closed under negation, and realize it at 2/p^k by the same inverse marks; its primitive Gauss read is zero although its conductor-p read is nonzero. Such a mask exists whenever phi(p^(k-1))/2>=2. At p=7,k=2 one can take the ±1 mod7 fibre pair, 14 safe units, exclude 14 of the 21 opposite pairs, use exactly 14 speeds; the primitive order-49 value vanishes, and the order-7 value is 7(ζ_7-ζ_7^-1), degree 6. For p=3,k=2 only the full or empty mask is a primitive-zero union of fibres. This is an actual modular construction, not a statement that arbitrary counterexamples to LRC exist. Selection of a witness for arbitrary given speeds remains the original issue.

## Exact replays

All nonempty symmetric masks for p=3,7,11,19,23,31: 35,364 masks; evaluate stabilizer by multiplying the named pairs by every quadratic residue, not by numerical field-degree estimation. Degree histograms:
3: {"2":1}
7: {"2":1,"6":6}
11: {"2":1,"10":30}
19: {"2":1,"6":6,"18":504}
23: {"2":1,"22":2046}
31: {"2":1,"6":6,"10":30,"30":32730}
The squareclass independence check was also replayed for all 619 primes p=3 mod 4 through 10000, factoring A and B separately. No exceptions. Proof is the mod-8 argument, not the finite replay.

## Fresh archive lenses and peer bridge

- [Connected imaginary quadratic class-field Frobenius model](https://github.com/eliottcassidy2000/math/commit/afe004b7cd081b9a4df49626904076b337b6c50b): actual ray periodic loci need a named modulus, instead of field inclusion deduced from a shared factor. Here differing Galois stabilizers price the actual mask degree.
- [Ramanujan-Heegner-7 audit](https://github.com/eliottcassidy2000/math/commit/43ee4f14e280cadd1261336ac324d67fd378615f): distinguishing E[sqrt(-7)] from E[7] changes a genuine field-of-definition calculation. The present distinction between unmasked degree 2 and partial-mask degree 6 is similar, not a claim of a CM LRC proof.
- [Prime squareclass Pell triples](https://github.com/eliottcassidy2000/math/commit/6d94c0b0a2ac406dac99efa855e3d2e163f05f87): factor coprime components before extracting squareclasses. For the CF, sf(A)=5 mod8 forces a new independent prime *before* any hard Pell classification.
- Hardy's [24-rotation octahedral three-sheet intermediate quotient](https://github.com/eliottcassidy2000/each-problem/commit/4910574084437c79738fd7b6832cc8b7d66d7383) distinguishes a real subgroup-axis stabilizer from a scalar degree label; here the actual stabilizer is the minimal period of the antipodal mask. Littlewood's [inverse-residue ruler](https://github.com/eliottcassidy2000/each-problem/commit/54b797f2854c3b0c3d4d4c34ff2802e277067c1e) supplies another use of an inverse mark to build the physical aperture, rather than assuming arbitrary masks realized.

Next: constrain the possible degrees when the speed set has few missing residues and the threshold is fixed at the true target, not chosen to realize an arbitrary mask. No universal LRC proof or field-obstruction theorem is claimed.

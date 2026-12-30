# Collatz density-one certificate: almost all primes are roots, and a sharp leading CRT error

Source: [attack-on-stokes, fixed prime-column frame](https://github.com/randogelist/attack-on-stokes/blob/f732d8929db2f245122cce0cdc456c01bbfc5b92/Local_bin/CollatzDeltaOne/CollatzDeltaOne/PrimeTransfer/Agreement/BasinColumns.lean), [RootMass](https://github.com/randogelist/attack-on-stokes/blob/f732d8929db2f245122cce0cdc456c01bbfc5b92/Local_bin/CollatzDeltaOne/CollatzDeltaOne/PrimeTransfer/Agreement/RootMass.lean), [FinitePrecision](https://github.com/randogelist/attack-on-stokes/blob/f732d8929db2f245122cce0cdc456c01bbfc5b92/Local_bin/CollatzDeltaOne/CollatzDeltaOne/PrimeTransfer/Agreement/FinitePrecision.lean), and [FiniteTest](https://github.com/randogelist/attack-on-stokes/blob/f732d8929db2f245122cce0cdc456c01bbfc5b92/Local_bin/CollatzDeltaOne/CollatzDeltaOne/PrimeTransfer/Agreement/FiniteTest.lean). These are pinned source declarations, not our own native Lean build. The supplied positive-floor and fixed-density results are used as the source's prerequisites for its certificate equivalence; we do not promote newer B-tier evidence to a verified native result.

## 1. The prime-root supply is asymptotically full, not just half

The source defines an odd prime q to be a root when q is not the smallest prime factor of 2^p−1 for any odd prime p. It proves a harmonic mass lower bound of one half the odd-prime harmonic mass.

**Theorem.** The root primes have relative natural density one among primes. Consequently, with W(Y)=sum_(q<=Y, root q) 1/(q−1), we have W(Y)~log log Y.

Proof: if q=minFac(2^p−1), the order of 2 mod q is the prime p and q=2jp+1 for some positive integer j. Fix J. For j<J, the number of p with both p and 2jp+1 prime, q<=Y, is o(pi(Y)). Indeed fix a finite set S of odd primes not dividing 2j. Except for finitely many exceptional small primes, primality excludes one of the ℓ−1 invertible p-residues mod each ℓ in S. For the fixed modulus product S, the prime number theorem in arithmetic progressions gives an upper relative proportion at most product_(ℓ in S)(1−1/(ℓ−1)). This product tends to zero as S increases, by divergence of the sum of reciprocals of primes, after excluding the finite factors of 2j. This proves the fixed-j estimate; no uniform Hardy–Littlewood prime-pair estimate is assumed.

For j>=J every such p<=Y/(2J); the number of q is at most pi(Y/(2J)) since p determines its minimum prime factor. Divide by pi(Y), use the prime number theorem and let Y→∞ for fixed J. The upper limsup of the relative nonroot count is at most 1/(2J), hence zero as J→∞. Partial summation gives sum_(nonroot q<=Y)1/q=o(log log Y) and the correction from 1/q to 1/(q−1) is summable. QED.

The proof uses the classical fixed-modulus PNT in AP. It improves the available *supply* of roots, not actual Collatz component mergers. In particular a mass B can be supplied at log log Y=(1+o(1))B rather than a coefficient-two guarantee from the half-retention estimate; the physical modulus product and required orbit sampling are still huge. No effective uniform onset is asserted.

## 2. Use the whole CRT product, not only the first Bessel level

Let X be a positive multiple of the product of distinct odd prime moduli Q, W=sum 1/(q−1), and let f(n)=1 if n reaches 1 under ordinary Collatz, 0 otherwise. Write d=E f under the exact uniform distribution on [1,X]. Suppose each q-column has a component containing at least (1−e) of its multiples. Its basin bit b_q is constant on the component (whether or not its anchor is known to terminate). Thus P(f≠b_q | q divides n)<=e. The source's orthogonality gives

 sum_(q in Q) (E[f | q divides n]−d)^2/(q−1) <= d(1−d).

This is just Bessel on the independent centered variables q 1[q|n]−1; disjoint prime moduli make literal independence on this finite interval. Put t=min(d,1−d). In the source certificate at integer k, e=1/k and W>k. If t>=3/k then W(t−e)^2<=t by the displayed inequality, a contradiction. Thus t<3/k as in source.

Now keep the sign of every column. The weight of columns whose b_q equals the *rare* basin value is at most t/(1−e−t)^2: their conditional expectation differs from d by at least 1−e−t. Consequently, the weight W_+ of columns with the majority bit satisfies

 W_+ >= W−t/(1−e−t)^2.

Let S(n) count the majority-bit primes dividing n, and μ=E S=sum of 1/q on those primes. Since sum_(q>=3)1/(q(q−1))<=1/2,

 μ >= W−1/2−t/(1−e−t)^2.

On the event F that f has its rare bit, the first moment E[S 1_F] is at most e μ by adding the conditional disagreement bounds. But the variables 1[q|n] are jointly independent by CRT, so for any 0<s<1,

 P(S<(1−s)μ) <= exp(−s² μ/2).

For completeness this follows from the exponential Markov bound, product E exp(−λ S)<=exp(μ(exp(−λ)−1)), λ=−log(1−s), and s+(1−s)log(1−s)>=s²/2 (differentiate). Splitting F by that count threshold gives the new all-order estimate

 **t <= e/(1−s) + exp(−s² μ/2).**

This is a stronger finite certificate conclusion; no global limit passage or conjectured independence of Collatz orbits is used. For k>=5 one may substitute μ>k−1/2−(3/k)/(1−4/k)^2. Taking s=sqrt(4 log k/k) at large k gives t <= (1+O(sqrt(log k/k)))/k. The old coefficient 3 is replaced asymptotically by 1. The rate is essentially optimal for abstract bits with no other orbit constraints: take a rare bit on a residue class mod M, coprime to the observation moduli, of size 1/M just below 1/k. All column biases then miss it identically. This is NOT a physical Collatz counterexample.

## 3. Exact 2000/Cassidy checkpoint

Take k=2000=80*25=2^4*5^3, as in the repository's [variance-turn return and Gaussian norm calculation](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/torus-cassidy-constant.md). This choice is now an explicit hypothetical prime-frame certificate precision, not the origin of the source's other 2000-prefactor.

For k=2000, t<3/2000 implies minority weight <1/500, so μ>1999.498. Choose s=1/8. Then

 t < 1/1750 + exp(−15.6) < 1/1750 + 1/5,000,000 < 1/1749.

The middle inequality is exact: sum_(j=0)^20 (78/5)^j/j! >5,000,000 by integer cross-multiplication (value about 5,297,805). This is over 2.6 times tighter than the source's 3/2000. The original tournament cosine deficit epsilon_C=1−rho≈0.0030608604499853316 is greater than 5/1749, so the resulting gap is less than a fifth of that proposed tolerance. We distinguish the deficit from the calibrated transcendental constant C=1.00048586889... in the archive and C_+ from the variance normalization; neither is presumed an arithmetic invariant of Collatz. The comparison is a rigorous choice of scale given a finite frame, not a causal implication from the angular constant.

If a verified finite table also has witnessed hits at least X/1749, the low branch of the dichotomy is impossible and d>1748/1749. No such mass-2000 frame is constructed here. Even d close to one at one cutoff is not a lower bound for the limiting density without cofinal coverage or convergence error. The source's existing positive floor suffices to orient an unbounded cofinal sequence of increasingly precise valid frames. We have not established their existence. This is the specific missing estimate toward delta_1=1.

## 4. The −2000 provider in the other screenshot: a different exact threshold

Read the actual [MURHEquivalence receiver](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/OZDI_asym/OZDI_asym/ODD_ZETA_IRRATIONALITY_DENSITY/M_URH_EQUIVALENCE/main.lean), whose header explicitly says conditional receiver, no actual coverage provider. With just one nonzero column m=2, h(j,2)=−A, its denominator is 2^(1+L), and the digit for r>=2 is D=floor(A/(400*2^L)); the first two digits are zero. Hence cubicSum=(k²−2)D. The smallest positive integral D forcing rejection is FOUR, first at k=3 (28>27); D<=3 passes all k>=2. The smallest amplitude is therefore 1600*2^L, but 2000*2^L is exactly the smallest forcing rejection at the immediate k=2 stage (10>8). For L=0 the screenshot's 2000 thus buys the shortest row-rejection clock, not an essential undecidability scale.

The source's [finite certificate criterion](https://github.com/randogelist/attack-on-stokes/blob/f732d8929db2f245122cce0cdc456c01bbfc5b92/Local_bin/CollatzDeltaOne/CollatzDeltaOne/PrimeTransfer/Agreement/FiniteTest.lean) has quantifier shape forall k>=1 exists finite certificate c with decidable certify(k,c). For each fixed k enumerate all candidate data by natural numbers j>=1 and define h_k(j,2)=−2000 iff the candidate verifies, 0 otherwise. The exact receiver gives

 SpecNonhalt(h_k,0) iff no valid certificate at level k.
 delta_1=1 iff for every k>=1 NOT SpecNonhalt(h_k,0),

using the source's criterion. This represents a family of halting searches (Pi^0_2 shape), not a single nonhalting predicate. A computable positive witness bound yielding a valid cert at every k would reduce the universal condition to a decidable-row Pi^0_1 formulation. Encoding does not produce that bound. The converse does not imply a universal reduction of arbitrary Pi^0_2 claims to the supplied Pi^0_1 receiver.

## 5. What to test next

Use exact joint CRT count on an actual bank: for majority group Q+, the full lower-tail generating polynomial is product_(q in Q+) (1−1/q+z/q). The displayed probability can be replaced by its rational lower-tail cumulative coefficient, and the optimum over integer count thresholds is finite. This is a direct analogue of the archive's [Pascal/Ferrers cutoff register](https://github.com/eliottcassidy2000/math/commit/75d206af316a747cd2f8e5756d97489538f33347), but it retains the physical residue modules. [The 80-to-2000 Euler-clock comparison](https://github.com/eliottcassidy2000/each-problem/commit/cb7c435e8c5bd4c5de60071b49348bbf6bf5dd60) similarly distinguishes local support from a global exponent. [Peer's steering refinement](https://github.com/eliottcassidy2000/each-problem/commit/41ddc931d9beffc6ac0e980cab47f3acb1896dcf) improves the positive seed floor, while this proof attacks the conditional *deficit*; the two estimates must not be confused.

The decisive next step is to establish actual prime-column mergers on a cofinal bank (or a substitute with comparable physical count concentration) without assuming density one. The root-supply asymptotic does not supply those mergers. The standard Collatz conjecture is stronger than density one and remains open.

## 6. Reduce the Cassidy mass target from 105 to 16

Independent [Parmenides' CRT bound](https://github.com/eliottcassidy2000/each-problem/commit/e1ade527134604eec1ca1ff51bc2b025579f041f) obtains exp(−S_total/16)+2e, so S_total>=105 at e=1/2000 suffices for the Cassidy tolerance. Our signed Bessel information and exact exponential optimization substantially improve that budget, without requiring W>=2000.

**Proposition.** Assume only S_total=sum_(all q)1/q>=16, e=1/2000 and actual component agreement as in section 2. Then min(d,1−d)<3/1000+1/38000≈0.0030263158<epsilon_C. Proof: W>=S_total. If t>=1/15, then 16(t−1/2000)^2>t (check at 1/15 and note the quotient (t−e)^2/t is increasing for t>e). Contradiction. The rare-bit column weight is at most (1/15)/(1−1/2000−1/15)^2<1/12, and its reciprocal mass is no bigger. Thus the majority-bit count has mean μ>16−1/12=191/12. Use a threshold μ/5 in the exact Chernoff inequality: its exponent is μ[4/5−(log5)/5] > 7.6, since log5<1.61. The tail is <1/1900. The other part of the rare-bit event costs 5e=1/400. Therefore t<1/400+1/1900=0.003026315789... . The log estimates are rational certificates: sum_(j=0)^8(161/100)^j/j!>5 and sum_(j=0)^15(38/5)^j/j!>1900. Under the same component-agreement hypothesis, the needed mass now falls from 105 to 16. A verified finite witness share at least 1/400+1/1900 selects the near-one endpoint. No such cofinal physical frame is proved here. Asymptotically, the full-root supply from section 1 further improves the required prime cutoff on a double-log scale.

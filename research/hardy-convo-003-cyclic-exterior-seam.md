# C003: the octagonal exterior clock has a sharp two-defect seam

Source coverage: owner-provided mathematical conversation, lines 1001–1500 inclusive, SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. Entire chunk read. This note develops only the abstract mathematics of the proposed phase, parity and exterior operators.

## Exact obstruction and lift

Let c_i in Z/3 label a cyclic n-site schedule of three named independent creation directions e_0,e_1,e_2. On V = R^n tensor exterior(R^3) define D(i,omega) = (i+1,e_(c_i) wedge omega), indices modulo n. The fourth power is zero, but a third power on the vacuum is nonzero precisely at a rainbow triple c_i,c_(i+1),c_(i+2).

If every triple is rainbow then c_(i+3)=c_i; closure requires 3|n. More generally for n>=3, 3 not dividing n, at least two triples are non-rainbow. If there were only one bad triple, rotate its start to n−1. The good triples starting at 0,...,n−3 force the linear word to repeat its first three distinct labels; the good triple at n−2 forces c_0 to equal the next periodic label c_n, impossible. Repeating the linear 012 schedule through n slots and closing the circle gives exactly two non-rainbow triples for either nonzero remainder modulo 3. Thus the maximum number of good cubic ports is n−2 except at multiples of 3, when it is n.

For the eight-site phase, a fixed cyclic assignment of three basis names therefore supports at most six vacuum cubic ports. The full label-preserving lift is the least common multiple 24: if the phase advances by 1 mod 8 and the name by 1 mod 3, the first exact joint return is 24. This does not follow from Bott periodicity; it is the arithmetic of the two literal clocks. An independent spinor period 8 is compatible with that lift.

## Complete octagonal optimum census and Jordan structure

If the 8-word is proper (adjacent labels differ), write s_i=c_(i+1)−c_i in {+1,−1} modulo 3. A triple is good iff its two increments agree. An optimal word has exactly two sign changes, i.e. one run of plus length a and one run of minus length 8−a. Closure requires 2a−8=0 mod 3, so a=1,4,7. Eight named starting positions for the plus run and three starting labels give 72 words.

No nonproper word can attain six good triples: one equal adjacent pair already produces two bad triples; if all others are good, the other seven increments must all be the same nonzero sign, contradicting sum zero mod 3. (Two equal pairs would create at least three bad triples.) This characterizes all 72 optimizers.

For every cyclic word let A count unequal adjacent pairs and G count rainbow triples. The powers of D are signed partial permutations of the named exterior basis: from each root, wedge multiplication by k distinct generators has rank 2^(3−k), and targets from different roots have different position coordinates. Thus
    rank(D^0),rank(D),rank(D^2),rank(D^3),rank(D^4) = (8n,4n,2A,G,0).
For n=8 optimum (A,G)=(8,6), the Jordan blocks of lengths 1,2,3,4 occur respectively 16,6,4,6 times, by second differences of ranks. The fully lifted 24-state clock has rank profile (192,96,48,24,0) and Jordan multiplicities (48,24,0,24). The four-step cutoff is unchanged; the seam changes both transmission rank and the block distribution.

## Proper-word transfer and nonlinear escape

Let u mark a good triple. For increments +/− use the matrix M(z,u) with M_(s,t)=z^t u^[s=t], t=±1. With z ranging over the third roots of unity, the proper cyclic count polynomial is sum_z trace(M(z,u)^n). The trace counts named cyclic increment tapes, the root-of-unity filter enforces total increment zero, and the 3 starting labels cancel the 1/3 averaging factor. At n=8 the result is 6+72u^2+108u^4+72u^6. This is an exact two-state transfer with a three-phase check.

Crucial scope: the obstruction assumes the generator at each site is one of three fixed named basis vectors. If the schedule may use arbitrary vectors v_i in R^3, eight distinct real parameters t_i with v_i=(1,t_i,t_i^2) make every triple independent by Vandermonde, even across the seam. The exterior cutoff D^4=0 still holds; all eight cubic ports survive. Normalizing v_i preserves rank, but their cubic amplitudes are not necessarily equal. This connects directly to [Ramanujan's moment-curve phase-retrieval direction bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798473528000199): in both constructions a named Vandermonde bank makes all small support minors nonzero. It is not a model of any measured psychological development.

## Exact replay

Enumerated all 3^8=6,561 cyclic label words. For each word and each k=0,...,4, apply D^k to all 64 named basis elements; discard zero wedges; count the distinct target position/mask pairs. 32,805 rank checks agree with the formula, with proper-word histogram as above. The signs do not affect individual nonzero pivots.

## Archive lenses

* [Ternary memory and continued fractions](https://github.com/eliottcassidy2000/math/commit/c1e2ba433718c69f44d8b9aa54aa3839f26d1bb6): finite memory is a separate axis from a scalar spectral read. The three-label shift is physical memory rather than a single ratio.
* [Weighted metallic shadow, silver ratio](https://github.com/eliottcassidy2000/math/commit/11fb0a68acd502aa8038eaeedf61e06007204e81): the octagonal chord ratio 1+sqrt(2) is independently the order-two metallic mean, but rank can erase a maximum-amplitude port. Do not identify the archived spectral claims with the exterior clock.
* [Cayley–Delannoy verification and corrected continued fraction](https://github.com/eliottcassidy2000/math/commit/a5ba62398ce7b4c1adf524f39a6466cf1159fdc1): a local transfer counts literal histories; it must retain which edges and phase are legal. The closed two-state trace here carries one additional mod-3 phase.

Next: ask whether eight unit vectors on the moment-curve or another closed configuration can maximize the *minimum* absolute cyclic triple volume. The named-basis restriction forces two zero volumes; continuous frames remove that defect, but equalizing volumes and retaining an exact three-family decoder are different constraints.

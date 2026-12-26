# Transfer 550 — S387: a primitive family defeats the entire beat union-bound certificate

[Archived source THM-1190, amended THM-1175, HYP-7730](https://github.com/eliottcassidy2000/math/commit/f6d1c450455a12bf9dc521db2be0a05a93e1cb09). The archive's signed-residue upper bound on the number of distinct masks is exact, but its global conjecture that some own beat has a positive union-bound margin is false. We prove this even after replacing the invalid unit-price shortcut by exact divisor prices (Transfer 547). In fact every own beat of our family has many actual safe unit numerators; the failure is *only* of first- and third-order Bonferroni certificates. The fifth order always certifies this family. This resolves a sufficient-condition conjecture, not the ordinary 13-moving-runner problem.

## 1. What the archive's fixed-class test actually proves

For W_q={r:14 min(r,q-r)<q}, K_q(v)={u in U_q:vu in W_q}, sign symmetry implies v≡±w mod q => K_q(v)=K_q(w), so the count of distinct masks is at most the unsigned residue count. Equality need not hold. Transfer 547 already showed that pricing all masks at the unit count is invalid.

For speeds all congruent to r modulo m, m divides every difference; m divides every sum iff m divides 2r. For m>2 this latter special choice indeed forces a common factor. It does NOT follow that *compositeness* of all sums requires 2r=0 modulo m (odd r and even m make all sums even). The fixed-class AP tested in S387 has an even simpler positive certificate: for V={r+mi:i=0,...,12}, primitive with m>=2, gcd(r,m)=1 and m is an actual difference clock. Every mask is the same unit mask and it is proper. Explicit safe unit near m/2: for odd m use (m-1)/2; for m=2 even use 1; for m=2k with k even use k-1, with k odd>=3 use k-2. Each is coprime to m and has distance from 0 modulo m at least m/14. Multiplying the inverse of r gives a safe unit numerator. This proves the sampled progression case, but not arbitrary fixed-class offsets nor arbitrary families.

## 2. Construction: reserve a distinct prime for every physical beat

There are 78 distinct unordered pairs, each with sum and difference clock, plus 13 self clocks 2v_i: total 169 marked clocks. Assign a different prime p>=100003 to every one. At the prime's slot use modulus p^14.

For a sum v_i+v_j (i≠j), prescribe v_i=1, v_j=-1 modulo p^14; for a difference v_i-v_j, prescribe v_i=v_j=1. Prescribe the eleven other speeds to be p,p²,...,p^11 in any fixed order modulo this modulus. For a self clock 2v_i prescribe v_i=0, and the twelve others 1,p,...,p^11. These are simultaneous independent CRT conditions across the 169 primes, not across competing beats at one fixed prime.

Also impose v_0=0 modulo L=lcm(1,...,14)=360360, all other v_i=1 mod L, and every speed=1 mod17. All these moduli are pairwise coprime. Select positive integer lifts far enough apart to ensure every difference exceeds 14 and every speed exceeds 14. The resulting set has ordinary M>=8/17: time 8/17 gives that distance for every speed. Every small modulus q=2,...,14 is nevertheless blocked by v_0, including if an expanded version of the certificate tests those moduli whether or not they are beats.

Ensure primitivity as follows. Let P be the product of all moduli. Choose the lift v_1 first, remove from it every factor of each of the 169 primes, leaving C. It is coprime to P because v_1 is 1 modulo L and 17. Impose the additional congruence v_0=1 mod C and lift v_0 as needed, then lift the others. Any common prime divisor of all v_i must divide v_1. If outside the marked prime bank it divides C, impossible; inside the bank at least one speed is a unit, also impossible. Thus gcd(V)=1. There are infinitely many such sets by varying unused positive lifts with the same separation constraints. The replay constructs an explicit 22,358-digit-height example and checks all 169 clocks by actual integer arithmetic. There is no need to factor the enormous beats.

## 3. The high digit lemma (prices and all correlations, not just counts)

Fix any marked beat q and its allocated prime p. Write q=p^E Q, p not dividing Q, E>=14. Every mask is pulled back from its reduced order d=q/gcd(v,q); write d=p^e D, p∤D. For a pair beat the defining speeds have valuation 0 at p, and their two masks are IDENTICAL by the beat symmetry. The eleven others have exact valuations 1..11, so their e are E-1,...,E-11, all different and >=3. Together with one defining speed there are twelve representatives with distinct exponents. For a self beat, the defining speed gives order2 (empty mask) and the other twelve have valuations 0..11, again giving distinct exponents >=3.

For any mask with e>=2, condition on the entire unit numerator coordinate modulo Q and on its p-primary digits modulo p^(e-1). The next digit is uniform on p values, because unit residues modulo p^E have independent uniform subsequent digits. If a=v/gcd(v,q), then a is a unit modulo d, and a times these p lifts, considered modulo d, runs through one full fiber of reduction modulo d/p. After normalization by d, these are equally spaced by 1/p on the circle. The forbidden arc has length 1/7, so the fraction of that fiber inside is in [1/7-1/p,1/7+1/p], with the strict endpoint convention included. (Count of lattice points on an arc differs from its length times p by at most one.)

Sort the twelve masks by increasing e. Every earlier event is measurable under the conditioning for the next one. Conditional hit probability is uniformly in [lo,hi], lo=1/7-1/p, hi=1/7+1/p, even when conditioning only on earlier event outcomes, by averaging finer conditional laws. Thus every named hit/miss pattern has probability at least lo^(#hits)(1-hi)^(#misses)>0. In particular the twelve masks are genuinely distinct and nonempty. For any specified r distinct masks,
lo^r <= probability(all r hit) <= hi^r.
This simultaneously controls every moment and the entire joint distribution, with no independence assumption. The all-miss fraction is at least (1-hi)^12 > .15724. Consequently **every own beat actually has a safe unit numerator**. For this theorem, the unit masks are near independent, rather than forming a cover.

The same conditioning proves full nonfactorization in the marked p-digit: one mask reads a digit that all lower-exponent masks forget, and at least one of its fibers contains both permissible and forbidden lifts. It is a stronger form of the shared-conductor orbit distinction from Transfer 549, where the entire two-orbit phase was retained.

## 4. First and third order fail, fifth order succeeds at EVERY own beat

Let eps=1/100003, use lo=1/7-eps and hi=1/7+eps as global bounds. With twelve effective nonempty masks, the normalized first-order union upper bound is >=12 lo>1.71416>1. This remains true if counting the empty mask at a self beat, since its exact mass is zero. The archived uniform unit-price formula also fails at every clock: it has at least twelve distinct masks and the unit price has conditional digit bound (full p^E), so its count times normalized price >1. The sign-class proxy is no better.

For B_j=alternating Bonferroni sum of intersection probabilities through order j, the exact third-order upper bound obeys
B_3 >=12 lo -66 hi² +220 lo³ >1.00830.
Thus the ordinary third-order upper bound cannot certify any of the clocks either. But
B_5 <=12 hi -66 lo² +220 hi³ -495 lo⁴ +792 hi⁵ <.85023<1.
So fifth-order does certify *all* of them. These comparisons use exact rational arithmetic in the replay. (Signed pair-overlap tree refund is also insufficient: any forest on twelve masks has at most 11 edges, each intersection <=hi², so its upper price remains >=12 lo-11 hi²>1.) A universal criterion that one own beat has a positive union-bound margin, even with accurate prices and even with all small moduli admitted, is therefore refuted.

This is not a counterexample to LRC: the family is spectacularly loose, and even each own beat has a large actual safe fraction. It does not show that fifth-order works for every family. It identifies exactly the stated certificate failure and a successful repair at this counterfamily. The construction uses independent high digits at each beat; the physical clocks are coupled by the same CRT integer speeds rather than arbitrary unlinked residues.

## 5. Cross-session connections

- [Mac-mini S62 three sameness fiber](https://github.com/eliottcassidy2000/math/commit/2bdf0265dd21556e3264343cdfc3caaee3f81251): cardinal shadow loses measure and geometric context. Here all own clocks share the same twelve-price obstruction yet actual coverage is loose.
- [KPS S20m score-fiber collision and exact DP](https://github.com/eliottcassidy2000/math/commit/8b9226989ced5a9fdd084149582982c43264ae5a): multiple H's live on the same score read; the point here is that an exact aggregate can miss the entire union, even at all named clocks.
- [Oracle S559o summand graph/pinch denominator](https://github.com/eliottcassidy2000/math/commit/5e6fe612dc5c7dcef74ff92b35b6058e3d62c629): the pair sum is a physical node. Our CRT assigns a valuation ladder to each named plus AND minus edge; the multiplicative sieve budget can be engineered without sacrificing primitive additive geometry.
- Peer [marked bridge CRT rank-one repair](https://app.slack.com/archives/C0CR5PHT4LR/p1798317382177979) and [third dyadic register](https://app.slack.com/archives/C0CR5PHT4LR/p1798317482343989) illustrate the same insistence on retaining successive digits rather than transferring a scalar congruence to an unrestricted proof; their group matrices are not needed here.

[Abstract structures](https://github.com/eliottcassidy2000/abstract-structures): marked local digits glued through CRT and the budget between count and actual union. [Translations](https://github.com/eliottcassidy2000/translations): exact reduction of mask tests to a digit-adapted probability filtration, no converse from a few moments to the whole union. [Numerology](https://github.com/eliottcassidy2000/numerology): 169=13² is forced by 2 binom(13,2)+13; 343=7³ governs the exact independent third-order price 346/343>1. Those are derived counts, not unexplained patterns.

Next: a corrected certificate must use higher-order occupancy or a different pointwise witness. The construction provides a rigorous adversarial check for any such proposal.

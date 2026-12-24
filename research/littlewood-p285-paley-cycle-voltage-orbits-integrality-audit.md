# Paley cycle voltage orbits and the archived integrality threshold

Pass 285/5413 actual index 21, [Opus S4b repo-scour backlog](https://github.com/eliottcassidy2000/math/commit/2123224bafb36fdaf1522b4d72e62df852760d07). The 31-lead backlog's INV-025 proposes high-length integrality of average cycle counts on Paley supports. The [later Paley conjecture note](https://github.com/eliottcassidy2000/math/blob/b7f7cb4fa1de5080f0f5950b0057500330fdf520/01-canon/theorems/CONJ-002-paley-ham-paths.md) corrects its proposed threshold from (p+1)/2 to (p+3)/2 based on p=11. That revised threshold is false as well; the exact automorphism orbit mechanism explains why simple symmetry cannot prove it. The voltage formula below gives genuine additional orbit information.

## Exact new audit

Let p≡3 mod4 be prime, h=(p-1)/2, QR the square units. Let c_k count directed simple k-cycles up to cyclic rotation. Because translations are vertex-transitive, if b_k counts cycles through vertex zero, then c_k=p b_k/k, and the mean per k-site support is b_k/C(p-1,k-1).

Compute b_k by a single rooted endpoint subset DP. Complete rows of reduced means:

* p=7, k=3..7: 2/5, 3/5, 2, 5, 24.
* p=11, k=3..11: 1/3, 1/2, 9/7, 145/42, 12, 45, 201, 971, 5505.
* p=19, k=3..19: 5/17, 15/34, 1, 625/238, 1860/221, 6870/221, 319905/2431, 116838/187, 728681/221, 16901593/884, 2055702/17, 56308125/68, 207564735/34, 819445134/17, 405856287, 3629499622, 34358763933.

Thus p=19 fails every k=11..16, including p-3=16. Its high consecutive integral tail starts at p-2=17. For p=23 the modular rooted subset DP gives b_20 ≡1320 mod 1540=C(22,19); mean has fractional part 6/7. This independently rules out any universal tail starting at p-3, let alone half order. These are exact integer calculations (modular for p=23), not estimates. The Hamilton-cycle counts at the whole prime are 24,5505,34358763933, distinct from Hamilton-path counts.

## Universal orbit divisor and its actual limits

Use the affine Paley automorphism group G=F_p ⋊ QR, of size ph. For k<p, a directed cycle has cyclic stabilizer (it embeds faithfully into the rotation group of the ordered cycle; any element fixing a cycle vertex fixes all its vertices, so the affine map is identity). A translation cannot stabilize a proper nonempty support. Therefore a stabilizer has order d|gcd(k,h), and lies in the unique multiplier group at some affine center. Consequently c_k is divisible by ph/gcd(k,h). Its mean denominator divides

    C(p,k) / gcd(C(p,k), ph/gcd(k,h)).

For k=p-1,p-2 the mean is always integral because singleton and unordered pair deletions are transitive under G (choose one of the two orientations of a difference to be square). At k=p-3, gcd(k,h)=1, so every cycle orbit is free and the mean is 3 A/(p-2), where A is the number of named affine cycle orbits. Yet the mean of a *single* such orbit, i.e. the G-invariant incidence family consisting only of that orbit, is 3/(p-2). Pure orbit symmetry therefore cannot force integrality of the sum over all cycles; it would require an additional cancellation between orbits. The p=19,23 failures make that limitation physical.

## Exact voltage formula for stabilizers

Fix d>1 dividing gcd(k,h). Let H=<g>≤QR be the unique d-subgroup. Choose representatives v_C of nonzero H-cosets C. With z^d=1 in the group algebra define

    K_CD(z)=sum_{u=0}^{d-1} 1[χ(g^u v_D-v_C)=+1] z^u.

Put r=k/d. For the number Fix_d(k) of directed cycles fixed by the multiplier subgroup at center zero,

    Fix_d(k) = d/k * sum_{C1,...,Cr distinct}
                     sum_{t in (Z/d)^×} [z^t] product_{j=1}^r K_Cj,Cj+1(z),

where C_(r+1)=C1. For r=1 the loop K_CC is used literally.

Proof: no nontrivially fixed cycle contains 0, since a multiplier fixing a cycle vertex would fix its entire cycle. Its order-d action rotates the cycle by a generator of the subgroup of rotations of order d; advancing r steps is therefore multiplication by g^t for a unique unit t. Its first r vertices represent distinct H-orbits. Conversely such a block with final edge to g^t times the first vertex repeats under powers of g^t to form a simple k-cycle. There are d choices for initial phase, and the circular convolution records the subsequent phase increments and closing voltage. Each resulting directed cycle has k marked starting vertices, giving the factor d/k. This does not conflate a quotient closed walk with a simple physical cycle.

For d>1 set A_d=p Fix_d(k), and A_1=c_k. Each fixed cycle under a multiplier subgroup has exactly one affine center: a finite subgroup of prime-to-p order injects into the multipliers and has a unique fixed point when nontrivial. Distinct centers' d-subgroups therefore cannot stabilize the same cycle. Thus A_d counts exactly the cycles whose stabilizer order is divisible by d. Möbius inversion on the divisor lattice yields exact cycle counts with stabilizer d,

    B_d=sum_{d|e|gcd(k,h)} μ(e/d) A_e,

and their orbit number is d B_d/(ph). This works for k<p, where the translation stabilizer is impossible.

All nontrivial stabilizer orbit counts computed for p=7,11,19 (each row gives k then {d: orbit count}):

    p7:  k3 {3:2}; k6 {1:1,3:2}
    p11: k5 {1:10,5:4}; k10 {1:193,5:6}
    p19: k3 {1:1,3:2}; k6 {1:414,3:8};
         k9 {1:71078,3:34,9:6};
         k12 {1:5633821,3:130};
         k15 {1:138376378,3:336};
         k18 {1:403277588,3:438,9:16}.

For instance p=19's 18-cycle bank contains exactly 16 full-multiplier orbits and 438 order-three orbits; a scalar integral mean cannot distinguish these. All values were checked for integrality after divisor inversion. Independent direct cycle enumeration with explicit multiplier testing at p=7 and p=11 confirms the listed fixed counts.

## A closed all-order law for the full multiplier

For d=h>1 the two cosets are QR and -QR. For k=h, r=1, each generator h-phase can orient a cycle on exactly one of the two cosets, since χ changes sign under negation. Hence

    Fix_h(h)=φ(h).

For k=p-1=2h, r=2, set A(u)=1[χ(1+g^u)=+1], B(u)=1-A(u). These are the two directional voltage rows; -1 is not a square. Both A and B are invariant under u→-u because g is square. The two start cosets cancel the factor d/k=1/2. Thus

    Fix_h(p-1)=sum_{t unit mod h} (A*B)(t).

The total number of A entries is (h-1)/2: sum_{x∈QR} χ(1+x)=(-1-1)/2=-1, by expanding the QR indicator and evaluating ∑χ(x(x+1))=-1 (complete the square: number of solutions y²=(2x+1)²-1 equals p-1 by factoring the difference of two squares). The complementary count is (h+1)/2. Also (A*B)(0)=0 by inversion symmetry.

If h itself is prime, all nonzero t are units, so

    Fix_h(p-1)=(h²-1)/4.

This gives 2,6,30,132 for p=7,11,23,47 respectively. For composite h the full law is still a finite explicit divisor sum: for each e|h define a_e(r)=sum_{u=r mod e} A(u). Then

    Fix_h(p-1)=sum_{e|h} μ(e) sum_{r mod e} a_e(r)(h/e-a_e(r)).

This is the signed coset clock's exact primitive-voltage filter; the difference at p=19 is 16 rather than the unfiltered 20. For safe primes p=2h+1, h odd prime, nontrivial stabilizer types on proper cycles occur only at k=h,2h, with respectively h-1 and (h²-1)/4 affine orbits of full stabilizer. The other proper cycles all have free affine orbits. No assertion of infinitely many safe primes or full integrality is needed.

## Reproduction

For p<=19 allocate DP[mask,last] on nonzero vertices, initialize singleton paths 0→v for square v. For every state append an unvisited out-neighbor; whenever last→0, accumulate into b_{popcount(mask)+1}. Cycle orientation is fixed and origin zero eliminates rotation multiplicity. All entries and accumulated counts are safely below 2^53 (largest b_k about 6.5e10), so JavaScript exact integer arithmetic suffices. At p=23 use Uint16 residues mod1540 and stop after masks of size19, giving the named 1320 residue. The modular DP never relies on large-number rounding. For voltage counts enumerate all ordered distinct r cosets, cyclically convolve coefficient vectors in Z[z]/(z^d-1), sum unit-index coefficients; multiply by d/k. Divisor inversion verifies integer nonnegative orbit counts. The independent small-cycle enumeration starts at the minimum vertex of each cycle, tests closure, and checks that multiplying every label by g produces a rotation of the original cyclic word.

## Archive bridges

* [INV-025 source](https://github.com/eliottcassidy2000/math/commit/2123224bafb36fdaf1522b4d72e62df852760d07) and the [revised threshold note](https://github.com/eliottcassidy2000/math/blob/b7f7cb4fa1de5080f0f5950b0057500330fdf520/01-canon/theorems/CONJ-002-paley-ham-paths.md): the two deletion-size proof is valid, but the proposed half-order threshold does not transfer.
* [Affine triple-deletion orbit law](https://github.com/eliottcassidy2000/each-problem/commit/c2093dd6bf76ebc22594bc6a39eb3f9c62b24016) retains named triple supports; the voltage decomposition now retains cycle stabilizers in addition to support orbit.
* [Collatz–Paley orbit bridge](https://github.com/eliottcassidy2000/math/blob/b7f7cb4fa1de5080f0f5950b0057500330fdf520/05-knowledge/results/collatz_paley_bridge_20261001.md) uses a Frobenius multiplier clock. Here exact unit voltage, rather than just quotient connectivity, determines whether the repetition is one simple cycle.
* [Peer projective Lucas–Lehmer first-hit graph](https://github.com/eliottcassidy2000/each-problem/commit/6bfadf2b00a1f44bbb91008dbe4f2aa14a096769) similarly insists on exact landing order rather than aggregate return. The prime-power stabilizer sieve is a legitimate structural analogy, not a number-theoretic implication.

The older OCF proof target has already been resolved in the literature; this session transfers a distinct, formerly unanswered backlog lead. No claim about all other integrality cutoffs, Paley Hamilton maximality, Mersenne primes, or Collatz.

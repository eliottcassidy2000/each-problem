# S54: exact divisibility-compensation profile classifier and insufficiency of the tight-kind battery

**Proved for every n>=3.** The full residue/divisor battery in S54 does not characterize global tightness: every admissible profile, including the 12 unit-action types satisfying all its cofinite and pair-count restrictions at n=14, has primitive representatives of arbitrarily high height whose global maximum approaches 1/2. The theorem characterizes feasibility of the stated local battery, not tightness of general Lonely Runner rows.

Historical [S54 mathematical close](https://github.com/eliottcassidy2000/math/commit/f42667ca9dc44a44a56eb09e353132b091277cd9), [receipt](https://github.com/eliottcassidy2000/math/commit/0e54f7bf4f89b117d198cb91193fa94215c5e9f0). HYP-2914 combines divisibility coverage, nonzero residues, unit coverage, a cofinite residue set and the antipodal pair count. We use [S53's two-sided unit-max criterion](https://github.com/eliottcassidy2000/each-problem/commit/69700a8f34581b29b6176a37e4d7afd50e04c947) for the noncovering sector. No proof of (global) noncovering is presumed, and cofinite restriction remains only a proposed necessary condition for global tightness.

## 1. Exact feasibility of all-divisor compensation

Fix n>=3 and a multiset B of n-1 nonzero residues modulo n containing all units. Ask whether there are distinct positive representatives with gcd one that collectively have a multiple of every integer d=2,...,n-1. This is possible **iff** for every prime p dividing n, B includes a nonzero multiple of n/p. Call the subgroup of these nonzero multiples G_p. For composite n the G_p are disjoint and disjoint from units; for prime n the one condition is automatic.

Necessity: when n/p>=2, d=n/p must have an owner; at n prime take any residue. Sufficiency: for each d let g=gcd(d,n), always a proper divisor of n. Some prime p dividing n has g|n/p. Assign d to a slot belonging to G_p (or assign coprime d to any slot other than the chosen residue-one slot). For a slot of residue r assigned d_1,...,d_l, put D=lcm(d_1,...,d_l). The CRT congruences v=r mod n and v=0 mod D have a solution because gcd(D,n)=lcm_i gcd(d_i,n) divides r. This equality is checked prime-adically; no assumption that the d_i are pairwise coprime. Choose distinct lifts for all slots from their CRT progressions. Leave one residue-one slot free (for prime n assign to another slot; n>=3) and take its base representative 1. All other base labels may be chosen greater than 1. Add a common large N divisible by n, every d and one nonzero base difference v-1. This preserves every residue and owner, with gcd(N+1,N+v)=gcd(N+1,v-1)=1. Hence the row is primitive. Its speeds all lie in [N+1,N+W] with W fixed; the time 1/(2(N+W)) gives margin at least (N+1)/(2(N+W))->1/2. Thus feasibility of the local conditions cannot force global tightness.

The disjoint subgroups G_p are the exact prime-atom owner register: two distinct maximal proper divisors n/p,n/q cannot share a nonzero residue owner because their lcm is n. All other divisor obligations are subordinate to these marked prime atoms.

## 2. Exact profile and unit-action counts

For composite n let K=n-1-φ(n), and p range over distinct prime divisors of n. Remove the mandatory unit occurrence in each residue. All remaining constraints say that at least one of p-1 residue bins in each disjoint G_p receives a token among K. Inclusion-exclusion gives

    A(n) = sum_(J subset primes(n)) (-1)^|J|
              binom(K+n-2-sum_(p in J)(p-1), K).

Equivalently use the S53 cycle generating function for each unit a plus inclusion-exclusion: in the deleted groups G_p, remove the factor (1-x^ord_p(a))^(- (p-1)/ord_p(a)), then take coefficient x^K and average over a. This counts only residue profiles that actually admit primitive/divisor-complete lifts, not apparent assignments with no CRT solution.

For n prime the unit requirement consumes every slot and A=1. At n=14, from 50,388 unit/local-peak profiles, impose at least one residue7 and at least one even residue. Exact labelled count is 17,640. At unit action orders 1,2,3,6, the fixed counts are 17,640,64,9,1. Average with multiplicities 1,1,2,2 gives **2,954** unit-action classes, not two.

## 3. Full cofinite and antipodal-count restriction

Add the source's further test: at most one missing nonzero residue, and exactly floor((n-1)/2) unordered distinct-index opposite-residue pairs. A full profile has count 1 in each nonzero residue and passes. Otherwise it has one missing m and exactly one doubled r≠m; the removed m cannot be a unit. If n even, m=n/2 fails the prime-atom p=2 condition. All other nonunit removals retain G_p for every p: an odd prime group has at least two distinct residues. Hence the eligible missing count is M=n-1-φ(n)-[n even].

Each missing nonself-opposite label loses one opposite pair. Doubling a label r restores exactly one pair unless r=-m; at the self-opposite residue n/2, doubling from one to two creates the one needed pair. Thus r may be any of the n-3 nonzero labels excluding m and -m. The exact labelled full-battery count is

    B(n) = 1 + (n-1-φ(n)-[2|n])(n-3).

For the unit a, the number F_a of fixed nonzero labels is gcd(a-1,n)-1. Its fixed eligible missing labels number F_a - φ(n)[a=1] - [2|n]. Both m and -m are fixed for any such missing label. Hence the number of unmarked unit-action classes is

    B_orb(n)=1+ (1/φ(n)) sum_(a unit) (F_a-φ(n)[a=1]-[2|n])(F_a-2).

The all-unit full profile is the initial 1. For n=14, m one of six nonzero even residues, r any of 11 remaining labels, excluding m,-m. The even missing-label orbit is free and transitive under U14, so 67 labelled profiles, **12 unit-action classes**. Every one has arbitrarily high primitive/divisor-complete globally slack lifts by section 1. A small explicit hostile to the supposed sufficient battery is {1,3,4,...,13,15}, missing residue2 and doubling residue1. It kills all required d (2 still covered by 4), survives14, contains all units, has six opposite pairs, and M=2/19 at 9/19 by exact pair-sum scan. Thus the proposed sufficiency is false already in one replacement; the genuine missing step must control actual integer heights or a strict witness outside the basic grid.

## 4. Archive joins and exact census

- [Gauss floor-reciprocity unimodular divisor board](https://github.com/eliottcassidy2000/math/blob/0d035060e38dcf8dbeadb7890a5613832c4947b1/research/gauss-floor-reciprocity-divisor-balance-unimodular-board.md) retains actual divisibility instead of scalar sums. In this carrier the maximal proper divisors are the disjoint prime-atom slots; the proof uses lcm compatibility rather than a determinant.
- [Weil cubic floor walls and optimal divisor readout](https://github.com/eliottcassidy2000/math/blob/0d035060e38dcf8dbeadb7890a5613832c4947b1/research/weil-cubic-floor-walls-and-optimal-divisor-readout.md) recovers the underlying inclusion poset. Here its maximal elements alone control feasibility but not the metric.
- [THM-2424 coprime common-root CRT and unit residue spectrum](https://github.com/eliottcassidy2000/math/blob/0d035060e38dcf8dbeadb7890a5613832c4947b1/01-canon/theorems/THM-2424-coprime-common-root-crt-and-unit-residue-spectrum.md) separates shared addresses from individual residue conditions. Our compatible lcm uses a single representative for *all* assigned divisors, not separate witnesses.
- Fermat's [61-smooth monoid holes and infinitesimal conductor square](https://github.com/eliottcassidy2000/each-problem/commit/dc68e6563f156293a704d46342ab2ae22eec96c9) provides a disciplined analogy: two carriers share ordinary points yet retain different hidden module information. Here residue points and full divisor feasibility do not recover the lost height/first-exit register, as the growing primitive lifts show.

Independent enumeration of all unit-preserving multiplicities for 3<=n<=16 verifies the labelled/cofinite orbit counts. Selected rows:
| n | all feasible labelled | all feasible orbits | cofinite+opposite labelled | cofinite+opposite orbits |
|---:|---:|---:|---:|---:|
|6|9|5|7|4|
|8|28|11|11|4|
|9|15|4|13|3|
|10|425|109|29|8|
|12|5005|1369|55|18|
|14|17640|2954|67|12|
|15|11467|1452|73|11|
|16|38760|5164|79|15|

No unrestricted LRC implication or global-tight classification is claimed.

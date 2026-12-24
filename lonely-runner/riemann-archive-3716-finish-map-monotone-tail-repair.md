# S284 finish-map audit: exact infinite nonmonotone carrier families and corrected tail law

Rotation 152/5047, index 3716, Klein 2026-07-13 S284. [Canonical finish map](https://github.com/eliottcassidy2000/math/blob/1dfdb97eaace3cb2a54d8222b010f0c829ee7748/00-navigation/LRC14-FINISH-MAP-2026-07-13.md). It treats THM-724/726 covering rigidity as proved while leaving the very same covering lower bound open. Read [724](https://github.com/eliottcassidy2000/math/blob/1dfdb97eaace3cb2a54d8222b010f0c829ee7748/01-canon/theorems/THM-724-single-killer-covering-min-rigidity.md) and [726](https://github.com/eliottcassidy2000/math/blob/1dfdb97eaace3cb2a54d8222b010f0c829ee7748/01-canon/theorems/THM-726-multi-killer-covering-min-rigidity.md), in particular 726 Step 1: replacing a far element by a larger covering multiple of its carried modulus purportedly does not decrease M. This is false even holding the complete individual divisor footprint and keeping the same small part.

## A certified counterexample and infinitely many descents

Define C={1,2,...,11,156}. Its exact maximum clearance is mu=13/157 at the unique time t0=13/157 in [0,1/2] (reflection gives the other optimum). The two binding speeds are 1 and156; locally decreasing time loses at rate1 and increasing time loses at rate156. For verification consider all fractions n/(a+b) in [0,1/2] with a,b in C, including a=b, and endpoints. Each maximum of the lower envelope of the triangular distance functions occurs at such an intersection of opposite slopes; the endpoints can be added for restricted intervals. The exact enumeration gives the stated maximum. Adding t0±1/2000, the best outside their interval is exactly mu−1/2000, at t0−1/2000. The following complete Python replay checks this, requiring no optimization tolerances:

```python
from fractions import Fraction as F
C=list(range(1,12))+[156]
mu=F(13,157); delta=F(1,2000)
def f(t,A=C):
    return min(min((a*t)%1,1-(a*t)%1) for a in A)
T={F(n,s) for s in {a+b for a in C for b in C}
   for n in range(1,s//2+1)}|{F(0),F(1,2),mu-delta,mu+delta}
assert max(map(f,T))==mu
assert {t for t in T if f(t)==mu}=={mu}
assert len(T)==1063
assert max(f(t) for t in T if abs(t-mu)>=delta)==mu-delta
for w in (14,168):
    assert f(mu,C+[w])==mu
    assert {q for q in range(2,15) if w%q==0} == {q for q in range(2,15) if w*157%q==0}
```

For w divisible by157 and w>=166, the left balancing point t0−mu/(w+1) is in the local interval (the nonbinding slopes are at most11 and their initial gap at least1/157), and w t0 is integral. It attains mu w/(w+1), which exceeds mu−delta. For every point in this local interval, the core is at most mu−|t−t0| and the new runner's distance is at most w|t−t0|. This proves the same upper bound there and the explicit outside gap proves it globally. Thus M(C∪{w})=mu w/(w+1) for all those resonant multipliers.

In contrast, w=14 or168 is safe at t0 and exactly attains mu. In particular:
- C∪{14}: M=13/157, increasing the *smallest possible 14-carrier* to 2198=14*157 (same full divisor footprint on 2,...,14) decreases it to 182/2199.
- C∪{168}: M=13/157, increasing the *largest* speed to26376=168*157, with identical divisor footprint, decreases it to168/2029.
Both pairs are primitive and covering: C contains 1,...,11, 156 carries12 and13, and the extra speed carries14. Every member has 13 distinct positive speeds and at least two speeds >=13. Moreover let w_j=168(1+j*157*lcm(1,...,14)). The extra factor is coprime to every small modulus, w_j has the same good phase and divisor footprint, and w_j*157 has the same footprint but strictly lower M. This gives an unbounded family of multiplicative monotonicity failures. In an adjacent 84-multiple scan, keeping C fixed, 1680 ->1764 also reduces M from13/157 to146/1765 (the latter is attained at146/1765). All examples remain strictly above1/13 and do not refute the actual covering floor.

## Correct exact eventual tail: periodic max of rational functions

For any fixed finite positive integer core C, its optimum set on a period is finite: the lower envelope consists of finitely many linear pieces with nonzero slopes. Let mu be the maximum, t_i the rational optimum times, Q the lcm of their reduced denominators, s_i^± the positive rates of decline immediately to either side. There exists W(C) such that for w>=W(C), the following holds.

If any ||w t_i||>=mu, M(C∪{w})=mu. Otherwise let theta_i be the signed nearest-integer remainder in (-mu,mu). Then
M(C∪{w}) = mu − min_(i, sigma=±1) [s_i^sigma (mu−sigma theta_i)/(w+s_i^sigma)].

Proof: choose nonoverlapping neighborhoods on which the core has exactly its two local linear slopes. Away from those neighborhoods it has a fixed positive gap below mu. In a chosen neighborhood the first crossing of the extra runner's distance and the descending core on side sigma is at displacement (mu−sigma theta_i)/(w+s_i^sigma); for sufficiently large w this is inside the neighborhood and the new runner climbs to the crossing without wrapping past the half-integer. On the side initially traveling toward zero, the descending new-runner part cannot reach the core because its slope magnitude w exceeds the fixed core slope. Later crossings cannot improve because core clearance decreases strictly with displacement. The finitely many first-crossing values tend to mu uniformly in phase as w grows, hence exceed the outside gap. Maximize over the marked optima and sides.

On each residue class w mod Q, each expression increases monotonically to mu, and so does their maximum; global monotonicity across residues is false. For an actual allowable arithmetic progression (e.g. lcm-carriers and CRT fingerprints), take the first sufficiently large physical w in each joint residue class modulo lcm(Q,carrier modulus,small divisibility clock) and check the finite prefix separately. This repairs a *fixed-core one-tail* minimization, not the uniform multi-tail problem. The cutoff depends on the actual core.

## Corrected S284 ledger

- THM-724's true one-speed >=13 stratum has forced core [1..12], and the single-killer interval balance is valid. Its original more general definition w>13 max(C) is not covered by this scoping fix.
- THM-726 Step 1 is refuted as stated; its finite check is furthermore restricted to interval cores of length 9,10,11 and height<=220, not arbitrary small parts. The claimed global covering minimum is therefore not established by the map. Stronger bound14/183 implies ordinary LRC14, not conversely without additional reasoning.
- THM-730's elementary positive-set Schur maximum and equality proof stands, but the resummation remains a genuine separate obstacle. Inclusion-exclusion over 13 events itself is finite; only Fourier expansions of its terms can have convergence issues.
- Route A's universal o(r²) endpoint energy target fails on the actual prime family in [S280](https://github.com/eliottcassidy2000/each-problem/commit/e3fd5c650afdc9b90afd59990e956cc4d0e71e74); [S283](https://github.com/eliottcassidy2000/each-problem/commit/138f8a70ca0372999b816dc47db31bc6ca76e949) proves the complete-clock average but not the needed short-range estimate. The map's description of A and B as the same type of correlated product integral is a heuristic structural analogy, not an equivalence of the two cancellation statements.
- Keep exact proved cases and target weaker, residue-sensitive physical certificate banks. No general conjecture proof claimed.

## Archive cross-connections

* [Cyclic Smith cross-place phase conflict](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-cyclic-smith-cross-place-phase-conflict-coloring.md): named optimal phase carries a congruence, and the CRT refinement, not the aggregate local floor, determines joint compatibility.
* [157 port-seven and Vieta carrier](https://github.com/eliottcassidy2000/numerology/blob/main/157/erdos-straus-port-seven-and-vieta-carrier.md): 157 is a Type-II-only anchor in the archived Erdős–Straus study and arises as 2×79−1 in a Vieta/aliquot ledger. Here it is the literal optimum clock 156+1; these are numeric echoes only.
* [Farey phase to unimodular lattice](https://github.com/eliottcassidy2000/translations/blob/main/euclid-farey-phase-to-lattice-translation.md): exact neighboring denominators retain a physical quotient and residue; our tail minimization similarly needs the marked denominator before optimization.
* Peer [Zeckendorf seam carry tariff](https://github.com/eliottcassidy2000/each-problem/commit/e258e762d0bfc12b89ab3d0633c70340f25b9f48): its exact added-bit frequency keeps named boundary indices before taking a limit. Here a single prime denominator aliases a literal optimum into either a preserved witness or a resonant obstruction, despite identical small modulus coverage.

Status: rigorous counterexample to monotone cutoff and corrected eventual fixed-core law, with one fully replayable exact infinite family; not a counterexample to LRC or to the proposed covering floor.

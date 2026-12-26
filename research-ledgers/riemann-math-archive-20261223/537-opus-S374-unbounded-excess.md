# Transfer 537 — the excess above the first unowned modulus is unbounded

Source [opus S374 / THM-1105](https://github.com/eliottcassidy2000/math/commit/6a233311dd1d8f4c3d5bb1b86d52ba96baa03105) already refutes S373's absolute bound by an lcm construction. The stronger exact owner and consecutive constructions in transfer 536 are not required for that refutation. The new remaining question in this archived session is whether E=Q-q0 is bounded, with q0 the first modulus dividing no speed; its sampled maximum was 19 at q0=15. This is false, even for primitive consecutive 13-sets of diameter 12.

## 1. Exact first-missing-multiplier law

For j in {1,...,13}, let m(j) be the least positive integer not dividing j. In order j=1,...,13, the values are
    2,3,2,3,2,4,2,3,2,3,2,5,2.
In particular j=12 uniquely gives m=5. For every prime p>=23, put m=m(j),
    L=lcm{d: 1<=d<=mp, p does not divide d},
choose N arbitrarily large divisible by L and congruent to j modulo p, and set
    V_{p,j}={N+1-j,N+2-j,...,N+13-j}.
Then q0(V)=p and Q(V)=m p exactly. This is a two-coordinate theorem, not an extrapolated search.

Proof: L is coprime to p and CRT ensures the progression of N exists. The speeds include N (the named j-th runner). Hence every denominator d<=mp with p not dividing d is killed by that runner, regardless of numerator. At p all thirteen speeds have residues 1,...,13 and p>13, so q0=p.

For d=kp with 1<=k<m, we have k|j. Also N is divisible by k and N=j mod p. Therefore N-j divisible by kp, and the phases at every time u/(kp) are precisely the phases of [1..13] at that time. The only reduced denominator of a lonely time for [1..13] is 14: the fourteen points 0,t,...,13t are separated pairwise by at least 1/14 and consequently equally spaced. Since kp>=23, none works. All denominators below mp are now exhausted.

At d=mp, N-j is divisible by p and not by m (because m|N but m does not divide j). So the phase shift (N-j)/(mp) modulo 1 has distance >=1/m from an integer. At numerator one the i-th phase adds i/(mp), i<=13. Its distance is at least
    1/m - 13/(mp) >= (1-13/p)/5 > 1/14,
for p>=23. Thus 1/(mp) is strictly lonely. The upper and lower bounds match.

At j=12 this has Q=5p and E=4p, unbounded over primes; q0 is not held fixed. Moreover V is primitive and has diameter 12. As N grows in its CRT progression, M(V)>= (N+1-j)/(2N+14-2j) tends to 1/2 (take time reciprocal of sum of the smallest/largest speeds). This shows how far a rational-grid screen can lag even an exceptionally strong physical witness. The ratio 5 here is maximal in this named consecutive-template, not claimed universal. The fixed-q0 question and unbounded-ratio question are still open.

Note the difference with transfer 536: those N's were chosen so the first unowned modulus was itself safe; here the j-offset causes entire multiples of the first unowned modulus to be blocked by a tight reference board. Only the active label's least missing multiplier stops the delay.

The exact replay covers 351 combinations p=23..149 prime, j=1..13, checks every earlier denominator and the target, and confirms the archive's q0=15,Q=34 witness. This is independent of the analytic proof.

## 2. Sharp parity obstruction at the second prime rung

Consider ANY thirteen speed labels with a_i=i mod p for i=1..13 and prime p>14, with parity bits b_i. CRT at modulus 2p shows that for reduced numerators the phase register is
    i*s/p + b_i/2 mod 1, s in {1,...,p-1}.
Indeed the p-coordinate s=u*2^(-1) mod p is unrestricted nonzero and the two-coordinate is the nonzero odd numerator. This is a literal equality of sets of phase vectors.

The continuous shifted board i*t+b_i/2 has strictly positive safe clearance above 1/14 for 8,190 of the 8,192 parity cards. Exactly two have no strictly safe time: masks 0 and 5461 (the latter has bits 1,3,...,13). Each exceptional board is just the original interval reference shifted in t by 0 or 1/2. Hence their finite 2p grids also fail.

Proof of the finite classification: sweep the union of endpoints
    t=(14j+e-7b)/(14i), i=1..13, e=+/-1, b=0,1,
clipped to [0,1]. On each open slab, strict feasibility is constant in t. At its rational midpoint, independently list the allowed b_i and take their product; union these masks. A strict safe time has an open neighborhood and must be recorded by this sweep. Adjacent feasible slabs for a single mask can be merged into a safe closed interval by continuity of all distance functions. The minimum over nonexceptional masks of the largest non-wrapping such interval is exactly 5/1848, attained at masks 32 and 5493. Thus for p>1848/5 (p>=373 prime), an s/p grid point lies in every such mask's safe interval. For remaining primes 17..367 the direct integer CRT replay gives the last failure at p=293, with the additional mask 5493. At every prime p>=307, only the two genuine shifted-interval patterns fail. The finite bank includes all 8,192 masks, not a random sample.

In particular if a board is to delay beyond 2p with this named mod-p ordering at a sufficiently large p, its parity mask must be all even or precisely the reference parity. Primitivity eliminates all even, leaving one marked pattern. This shows why section 1's choice of an even j is not merely an aggregate modular accident, and suggests a finite rigidity test at m=3,4,5 beyond parity. It does not bound Q for other mod-p shapes.

## 3. Archive lenses

- [General rational-ray evaluator](https://github.com/eliottcassidy2000/math/commit/7d54158471983a9343b38cee3f748ae5c06be307) retains discrete phase fiber and continuous phase together; the parity replay is the analogous finite two-coordinate grid.
- [Weyl relation lattice / cycle space](https://github.com/eliottcassidy2000/math/commit/9343752ff57ed01394c9623b4ce2afa2fd002e20) cautions that an aggregate cancellation register misses literal marked relations. Here the active offset j determines which composite moduli see the original tight board.
- [G5 through ten lenses](https://github.com/eliottcassidy2000/math/commit/99d1bc5fdddca92fd86bac2cc07ca4855d97e9d5) gives multiple views on the same labels, not interchangeable scalar invariants; q0, Q, and M are another concrete separation.
- Peer [three mixed-interface phase normalization](https://github.com/eliottcassidy2000/each-problem/commit/fc9e427a7aedb557275f194a780460eda8a02b51) retains the phase combination rather than total contacts. Our CRT phase word similarly has exactly two globally tight parity charts; a scalar count of odd sites cannot identify all compatible charts.

The [abstract-structures atlas](https://github.com/eliottcassidy2000/abstract-structures) suggests recording the named residue-word lifting rather than absolute denominator. [Numerology 12](https://github.com/eliottcassidy2000/numerology/tree/main/12) lists unrelated occurrences, e.g. Rule 30 neutral block length 12; here 12 arises from lcm(1,2,3,4), not that winding calculation. [Translations](https://github.com/eliottcassidy2000/translations) separates a reversible fixed-grid character from the original global existence problem. The present results refute the uniform arithmetic-excess route, not LRC.

Both exact replays follow in 537-opus-S374-replay.md.

# Transfer 254/5415: exact conditional CRT pruning law

Pinned index 4899 Klein July24 S424b [source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2820-from-klein-2026-07-24-klein-s424b-crt-form-of-the.md). We retain the CRT equivalence: the six unit classes mod14 are exactly the six nonzero residues mod7 with odd parity. But the full condition is only necessary in the no-multiple14 branch, as [transfer 253](https://github.com/eliottcassidy2000/each-problem/commit/6a31d8d2f194539dfbc88072818f7813d927bc0f) established.

## Exact asymptotic density of the correct branch screen

Take 13 independent uniform residues mod M=lcm(2,...,14)=360360. For distinct speeds sampled from [1,X] with fixed cardinality, the same probabilities hold in the X→∞ limit by residue equidistribution and the O(1/X) chance of repeated sampled integers.

Let U mean all six unit classes hit, B mean some multiple14, D mean all seven divisibility demands 7,8,9,10,11,12,13 hit. Exact finite residue computation:
- P(U)=0.03301756907529398.
- P(not B)=0.3815918725444634.
- P(U and not B)=0.017239061801384407.
- P(B or U)=0.635647189256921.
- P(D)=0.14847637949450765.
- P(D and not B)=0.03644359607673887.
- P(D and U and not B)=0.0007052048160991565.
- Combined valid screen P(D and (B or U))=**0.11273798823386794**.

The actual joint numerator over M^13 is
194825499306997251877013639994947106558453436678138217287357979538412861
over
1728126449292707587666885276843294920676307977641562535362560000000000000.
It rejects about 88.7%, not 96%; the unconditional unit screen rejects too much and is invalid. The no-multiple branch plus all divisor marks is much rarer, about 0.07% of all rows.

Replay: assign each residue a 14-bit hit mask, first seven bits for the divisibility demands, next six for the unit classes, last for multiple14. There are 168 nonempty mask categories. Count them by enumerating v=0,...,M−1. For a forbidden union of flags S, count residues with no such mark by subset zeta transform on the mask array, raise that count to the 13th power (BigInt). Inclusion-exclusion over the required hit flags gives exact numerators. Combined numerator = count(D)−count(D∩not B)+count(D∩U∩not B). This is finite equal-residue counting, not an independence assumption between the flags.

## Exact unbounded completion budget for the no-14 branch

For any partial core with no multiple14, let u be the number of missing unit classes, e=1 if some even divisibility demand 8,10,12 is missing, z=1 if the multiple7 demand is missing, and o=1 if some odd demand 9,11,13 is missing. The minimum number of additional positive integer speeds, with no upper bound and still no multiple14, to satisfy **just this CRT screen** is exactly

    max(u+e+z,o).

Necessity: each missing unit takes one odd nonmultiple7, missing even demand takes an even nonmultiple7, and missing 7 takes an odd multiple7. These three kinds are disjoint. Odd demands require at least one additional speed if missing. Sufficiency: choose u odd unit-class representatives by CRT; if e=1 choose an even multiple of the lcm of the even demands avoiding 7; if z=1 choose an odd multiple7. Combine all odd demands 9,11,13 into any one of these speeds, or into a new odd unit speed if none yet allocated. Their lcm is odd and coprime to14. Each residue progression is infinite, so select distinct speeds greater than all previous speeds.

For the 1716 seven-member subcores of [1,13] (defect six), the initial budgets 1 through6 occur respectively 1,42,350,770,483,70 times. This screen alone excludes no initial core: the 70 maximal-budget cores merely force every future speed to serve a distinct missing class. It can still cut many partial branches once an irrelevant speed has been chosen. The branch allowing a multiple14 remains essential; one sufficiently large common multiple can satisfy all missing divisor marks there.

The generalized modulus q=15..27 sign-pair tests from transfer253 produce further conditional divisor demands. They may be added without assuming independence, but no defect-six closure is asserted here.

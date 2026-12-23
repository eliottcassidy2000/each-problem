# S297 — scale-normal frontier audit and exact prime-power first-witness obstruction

Archive record 3770. [S297 frontier](https://github.com/eliottcassidy2000/math/blob/776fef48bf437311d35d6dd4a573f27907a2fbaa/00-navigation/LRC14-FRONTIER-2026-07-15.md) called the far branch finite-decidable and its small-denominator bank universal. The later [canonical THM-758 correction](https://github.com/eliottcassidy2000/math/blob/6b70cd6a2b352fdb1ab3a2a53693f5ba00c6f3d6/01-canon/theorems/THM-758-far-count-split-covering-reduction.md) explicitly retracts both: the capped-envelope bound is per core, and primitive coherent rays can have arbitrarily many far speeds and M=1/13. THM-762 already refutes the specific q<=25 claim. We strengthen this into an exactly prescribed first denominator and count its entire optimal witness packet.

## Theorem
For every prime p>=3 and exponent a>=1, put Q=p^a, choose any c>0 with lcm(1,...,Q-1)|c and v_p(c)=a-1, and define
```
S={c,2c,...,(p-1)c,pc+1}.
```
Such c exist (take the lcm itself, or multiply by any positive p-unit). This set is primitive since gcd(c,pc+1)=1. Its first rational witness at threshold 1/(p+1) has reduced denominator **exactly Q**. Its exact M is 1/p; the first rational maximizer also has reduced denominator Q.

Proof: every rational time m/d of denominator d<Q makes the first speed integral, so fails any positive safety threshold. At Q, any reduced numerator b (p∤b) induces all nonzero residues mod p across the first p-1 speeds, since c has valuation a-1. Their minimum circular distance is exactly 1/p. The last speed's distance is ||b/Q|| because pc is divisible by Q. Hence choose b in [Q/p,(p-1)Q/p] prime to p: e.g. b=1 for a=1, b=Q/p+1 for a>=2. This attains 1/p. For any real t the first p-1 speeds alone have clearance at most 1/p: among the p points 0,ct,...,(p-1)ct on the circle at least one adjacent gap <=1/p; its difference gives a speed kc with 1<=k<=p-1. Equality follows.

Moreover the full optimal numerator bank on the first denominator is **all** p-units in [Q/p,(p-1)Q/p]. Its cardinality is p-1 for a=1, and (p-2)(p-1)p^(a-2) for a>=2. For the weaker threshold 1/(p+1), put L=ceil(Q/(p+1)); the exact count is
```
Q-2L+1 - floor((Q-L)/p) + floor((L-1)/p).
```
These are literal rational denominator thresholds, not bounds inferred from random samples.

At p=13,a>=2, choose c=lcm(1,...,13^a-1). All 13 speeds exceed 14, c is divisible by every 2,...,14, and the first possible raw rational denominator is 169,2197,28561,... on the respective rungs. All these families have clearance exactly 1/13, below the original 0.097 loose margin but above 1/14. Thus even adding the exact primitive condition and an arbitrarily enlarged finite raw denominator bank cannot close the residual. The obstruction is a single coherent near-dilate, not a counterexample to LRC(14). The right dispatch has to normalize AP packets by c or adapt its denominator to actual residue structure. Normalizing by gcd(S)=1 does not help.

## Exact controls
[[3,1,3,2,2],[3,2,9,2,2],[3,3,27,6,10],[5,1,5,4,4],[5,2,25,12,12],[5,3,125,60,68],[7,1,7,6,6],[7,2,49,30,30],[7,3,343,210,222],[11,1,11,10,10],[11,2,121,90,90],[11,3,1331,990,1010],[13,1,13,12,12],[13,2,169,132,132],[13,3,2197,1716,1740],[17,1,17,16,16],[17,2,289,240,240],[17,3,4913,4080,4112],[19,1,19,18,18],[19,2,361,306,306],[19,3,6859,5814,5850]] are [p,a,Q,optimal count,weak count] for p=3,5,7,11,13,17,19 and a=1,2,3. 32,639 integer tests check every smaller divisor obstruction and every primitive numerator at Q; the largest Q=6859, c computed exactly as a BigInt lcm. No sampling of t needed for the upper bound.

## Structural translation
The roots are S285's single-outsider scaled-AP tooth rigidity, S307's dyadic residue orbit blocking and S13's moment-based false-reflection decoder. The prime-power denominator wall is an actual multiplicative-table zero row: a small denominator sees c mod d=0, while at Q the marked cell is a nonzero p-torsion element. It behaves like the named slot in peer S211's exact score-slice port decoder: the gate's dimensions do not guarantee that the chosen physical read sees a nonzero mark. Peer S5996's adaptive scale witness offers the appropriate strategy, though its own approximation budget is a different problem. The old S297 claim of a complete analytic assembly is not carried forward; the scale-normal residual classification remains open.

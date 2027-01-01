# Transfer 2414 — The full bounded witness floor, not just the consecutive worst-P slice

Source: [claude-sonnet June 22 S5](https://github.com/eliottcassidy2000/math/commit/942391a7f82165e70e3be272de50c96908426298), index 2150/raw2153. Its actual Python script computes every P only for consecutive E, then fixes the minimizer P for other E. The closing inference explicitly assumes the worst P does not change. We remove that assumption by an exact all-pairs scan.

## Theorem

Let 0∈E⊂{0,...,14}, gcd(E)=1, |E|=k∈{8,...,13}; P is ANY subset of {1,...,13} of size 13−k. Put G_P={x∈[0,1]: ||px||≥1/14 for every p∈P}, and W(P,E)=meas{x∈G_P: maxgap{ex mod1:e∈E}>1/7}.

The exact minimum W in each row is attained by consecutive E={0,...,k−1}. The minimum ratio W/meas(G_P) is also attained on that E, but the minimizing P may be different from the raw minimum P.

|k|number of E|number of P|minimum W|P attaining it on AP|minimum ratio W/meas(G_P)|
|---|---:|---:|---|---|---|
|8|3431|1287|8152/24255|1,4,5,9,11|2038/2401|
|9|3003|715|143/420|1,10,11,12|1573/2303|
|10|2002|286|19/49|1,11,12|58/91|
|11|1001|78|3193/8820|1,12|3193/6405|
|12|364|13|10358/24255|1|5179/10395|
|13|91|1|477/1078|empty|477/1078|

For the ratio minimum at k=10 the attaining P is {1,5,12}, NOT the raw-W minimum P. For other rows the displayed P attains both. No uniqueness assertion is made.

Every one of the 7,218,315 pairs exceeds the source's stated threshold m_P=14249/252252, and the global minimum is precisely 8152/24255 as conjectured in S5. The finite result does NOT imply that the same P minimizes W for every E. Indeed the number of E on which the chosen consecutive minimizer P is strictly suboptimal is respectively 3430,3000,1536,549,220,0 for k=8..13. A simple explicit k=8 example is E={0,1,2,3,4,5,6,8}: the old P={1,4,5,9,11} gives 196/495, while P={1,5,7,8,9} gives 2243/5880, strictly smaller. This demonstrates why the original logical gap was real even though its proposed global minimum was correct. At k=9, E={0,1,2,3,4,5,6,7,9}, fixed P gives 2837/6468, but P={1,9,10,11} gives 1415/3234.

## Proof and exact integer replay

Use one universal grid D=14 lcm(1,...,14)=5045040. Include endpoints j/(7d) for 1≤d≤14 and 1≤j<7d (phase wraps, collisions, and gap 1/7 thresholds); include (14j+1)/(14p),(14j+13)/(14p) for p=1,...,13, 0≤j<p. All endpoints are integer ticks on D. On each of the 552 open cells, all phase orderings are fixed, the truth of every possible small-part condition is fixed, and whether an E-gap exceeds 1/7 is fixed. Thus the midpoint is an exact length classifier. Individual endpoint sets of measure zero do not affect W.

At each cell record its length in ticks w and the 13-bit safe mask M containing precisely the speeds p for which ||px||≥1/14. There are only 63 distinct masks. Define G[M] as total cell length with that mask. For each fixed E similarly record F_E[M], the total cell length with that mask AND failing the strict gap witness. Then for every P,
D W(P,E) = Σ_{M⊇P}(G[M]−F_E[M]).
This is the literal superset zeta transform on the named small-speed labels. Compute the G-transform once with the thirteen-axis butterfly; for F_E use the sparse mask support, adding its tick weight to all P⊂M of the required cardinality. No repeated endpoint integration per P is necessary. The output is then read on every admissible P rather than guessing a minimizer from a different E.

The replay loops over all primitive E and every P in the specified size layer. It evaluates 5,460,384 exact midpoint classifications (=9892*552), then 7,218,315 exact integer pair reads with no fails. Every tick length, mask, phase numerator, and integer product used in comparisons is safely below 2^53 (for example D²<2^45); ratios are compared by integer cross multiplication. An independent literal per-pair rational endpoint implementation matches 90 deterministic controls and independently replays the changing-minimizer examples above. These computations are an executable exact finite certificate. They do not assume primitive P, impose a physical covering condition, or claim a result for unbounded E.

## Formal and global scope

The S5 Lean source introduces the concrete periodic maximum and leaves nearInt_continuous as sorry. Mathematically the Lipschitz argument requires no limit case at integers: nearInt(x)=|x−n_x| for n_x a nearest integer, so nearInt(x)≤|x−n_y|≤|x−y|+nearInt(y), and swap x,y. The finite infimum over integer speeds is consequently max|v_i|-Lipschitz; its period one and compact interval give attainment. We read the source, but did not run Lean or eliminate the sorry in the actual checked project.

The exact bounded witness minimum addresses the fixed-P sampling gap only. The previous [zero strict-rho doublet](https://github.com/eliottcassidy2000/each-problem/commit/f07a1d854b7aa9c6b55b7705d0c2b86e3cd8c33e) shows the two thresholds are genuinely different, even far out; the 1/7 witness is full G_P on that example. Additional far-clock families, a valid uniform conversion to actual lonely times, and the remaining general LRC conjecture are not resolved here. The Boolean superset transform is the reusable method: it retains all named P marks, rather than mixing them into an aggregate histogram.

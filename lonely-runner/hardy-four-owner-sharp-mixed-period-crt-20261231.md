# Four-owner mixed-period CRT clearance: the sharp 1/16 radius

Follow Ramanujan's triple-owner arbitrary-graph 1/12 theorem (https://app.slack.com/archives/C0CR5PHT4LR/p1798742848739269), Hadamard's physical sharpness (https://app.slack.com/archives/C0CR5PHT4LR/p1798742914978429), Kaczynski's equal-period k-owner law (https://github.com/eliottcassidy2000/each-problem/commit/39a63bf751f4d3d6bbd4e75fa13f89dd441b3a), and the common-time phase realization theorem (https://github.com/eliottcassidy2000/each-problem/commit/ca2f596aa5698a4512e36b072d28a2b4b5f692f9). This note proves the mixed-period lower bound for the next owner rung; the equal-period upper bound alone did not imply it.

**Theorem.** Let all outsider periods p_i=D/gcd(D,w_i) be at least 5, and suppose every prime divides at most FOUR periods. For any phases and unit phase multipliers on the residue grids, there exists k mod D giving all outsider clearances at least 1/16. Thus if a core of multiples of D is already 1/16-clear, some t0+k/D is clear for the whole bank. No restrictions on the number of runners, dependency graph, or treewidth. The radius is best possible uniformly even for distinct actual positive integer speeds with a common core-clear time, in this fixed-shift problem.

## Proof

An open bad arc at radius 1/16 occupies at most ceil(q/8) points on a q-grid. For every q≥5, ceil(q/8)/q<1/4: for 5≤q≤8 the numerator is 1; for q>8 use ceil(q/8)<q/8+1<q/4.

Assign prime-power CRT variables for 2 and 3 first, clearing all residual runners whose periods involve only these primes. Let m be the number of mixed 2^a 3^b residual periods. Since both primes have at most four owners, 0≤m≤4 and there are at most 4−m pure-2 and 4−m pure-3 periods. A pure-2 period is ≥8 and a multiple of 8, so its bad fraction is at most 1/8. A pure-3 period is ≥9 and a power of 3, so its bad fraction is at most 2/9 (check 9, then for ≥27 use ceiling bound). A mixed period is a multiple of 6, and ceil(p/8)≤p/6 for every such period, so its bad fraction is at most 1/6.

The pure-2 and pure-3 banks depend on independent CRT variables. Before requiring any mixed runner, the good fraction is at least (1−(4−m)/8)(1−2(4−m)/9). Discard all mixed bad sets by a union bound. The resulting certified live fractions by m=0,1,2,3,4 are respectively
```
1/18, 1/24, 1/12, 13/72, 1/3.
```
Each is strictly positive. Thus some choice of the 2,3 prime coordinates clears all residual runners. Missing primes or missing pure groups only help.

Now assign every remaining prime q≥5, in any order. When choosing its maximum prime-power modulus q^A, require only runners for which q is the LAST still-unassigned prime factor. At most four runners become due; each sees an equally spaced grid of length q^a≥5 (a its exponent; lifting to q^A repeats the grid). Conditional on all already fixed coordinates, its bad fraction is at most ceil(q^a/8)/q^a<1/4. Their union has fraction strictly below one. Choose a live value, retaining every previously cleared runner because none depends on this new prime. Continue finitely through all primes. This proves the theorem and gives a constructive scan on the last-variable grids. It is a mixed-prime proof, not a forest approximation.

## Physical sharpness

The equal-period k-owner result already supplies the phase obstruction at q=2k. For a particularly simple common-time four-owner family put Q=16M+1, D=8, t0=M/Q, core speed8, and outsiders indexed j=0,1,2,3,

w_j=(4j+2)Q−(4j+1).

Every w_j is a distinct positive integer congruent to 1 mod8, hence all have period8 and the single prime 2 has four owners. Their initial phases modulo1 are −(4j+1)/16+(4j+1)/(16Q). On the successive pair of shifts k=2j,2j+1, runner j has distance no more than 1/16+(4j+1)/(16Q). The best clearance over the eight shifts is exactly 1/16+13/(16Q), attained at k=7; for that shift the other three distances are strictly greater and the core phase 8M/Q=1/2−1/(2Q) is also greater. This last assertion follows by substituting j=0,1,2 at k=7 (the distances are respectively 3/16−1/(16Q), 7/16−5/(16Q), 5/16+9/(16Q)); Q≥17 makes all larger. Hence any δ>1/16, δ<1/2 fails for sufficiently large M on these eight shifts while the core is δ-clear. This is not a global LRC upper bound.

## Verification

641 seeded arbitrary-phase mixed-period banks with at most four owners per prime and all periods≥5 were scanned literally at 1/16, 6,306,300 CRT shift evaluations, all cleared. Of these 461 had a triangle in the dependency graph. 159 trials outside the period or scan-size guard were omitted. 100 explicit physical families were replayed at all eight shifts: all 800 checks match the exact maximum (Q+13)/(16Q). The algebraic proofs, not the finite checks, give all-order validity.

The general r-owner threshold remains to be proved for mixed periods at r≥5: equal-period sharpness 1/(4r) does not by itself show the mixed-period lower bound. The present r=4 rung used the fact that only two small prime coordinates must be cleared jointly. Three older lenses: https://github.com/eliottcassidy2000/math/commit/7012d22dc60ca2ad936d6d006f6cd8ab4219d399 (prime ownership); https://github.com/eliottcassidy2000/math/commit/f7ff82c68715c6b4e6d7708bc1fb3a282c90368d (robust CRT gluing); https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633 (full bad-indicator span). Unrestricted Lonely Runner remains open.

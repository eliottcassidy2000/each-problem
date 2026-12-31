# S666: full Boolean owner audit and exact all-height no-leak obstruction

Source: [actual S666 owner derivative code](https://github.com/eliottcassidy2000/math/blob/c939333ecd24757ea087a8e39f39f9e8fc0bf1d6/04-computation/lrc14_owner_derivative_repair_s666.py) with [S578 obligation definitions](https://github.com/eliottcassidy2000/math/blob/c939333ecd24757ea087a8e39f39f9e8fc0bf1d6/04-computation/lrc_n14_fixed_round_certificate_s578.py). The local audit suggests that paired owner cover counts and private flag serve as a no-leak observer in the small Boolean carry fiber. We extend its exact positive range, then refute its unrestricted extrapolation even when the entire incidence matrix is retained.

The obligation set is:
* D(q), q=2,...,13: q|v.
* U(a), a∈{1,2,4,5,7,8,10,11,13}: min(v mod27,27−v mod27)=a.
* N(j), j=1,...,7: min(vj mod14,14−vj mod14)≤1.

Write I(v) for the subset covered by speed v. A private flag is true exactly when some obligation of I(v) has no other owner. The paired observer records (v mod27, |I(v)|, private flag); the full observer can even retain (v mod27,I(v)) at every site.

## Boolean audit complete

Over AP={1,...,13}, V*={1,...,11,13,24}, and 2AP, independently choose +27 or zero at each of the thirteen sites. Exact rational strict interval intersections for all 3*8192=24,576 banks (no approximate maximin screening) find only the three zero-carry bases non-strict. Each has M=1/14 directly by safe time and empty strict set; all 24,573 nonzero banks strict. Independent replay reproduces every strict/non-strict result. On this **entire Boolean cube** the paired cover-count-only base key still leaks exactly the single carry at residue 11 for AP and V*, and none for 2AP. The private flag repairs these two and the entire Boolean cube: no other nonzero row has the base key; full incidence likewise separates.

This extends the archived radius-three positive result to all Hamming weights, but does not extend the allowed magnitude of an individual carry.

## A weight-one magnitude-two counterexample to private flags

For EACH of AP,V*,2AP replace 10 by 64=10+2·27. The visible residue labels are identical. The old owner obligations are {D2,D5,D10,U10,N7}, the new {D2,D4,D8,U10,N7}. Both have count five and private U10. Inspection of the other owners' private flags shows every paired entry unchanged. Here are the exact common (residue,count,flag) rows:

AP: (1,2,1),(2,3,1),(3,2,0),(4,4,1),(5,3,1),(6,4,0),(7,5,1),(8,5,1),(9,3,1),(10,5,1),(11,3,1),(12,6,1),(13,3,1).

V*: same except omit (12,6,1) and append (24,7,1).

2AP: (2,3,1),(4,4,1),(6,4,0),(8,5,1),(10,5,1),(12,6,0),(14,10,1),(16,5,1),(18,5,1),(20,6,1),(22,4,1),(24,7,0),(26,4,1).

The new banks are STRICT: t=1/10 gives min distance 1/10 for AP,V*; t=2/19 gives min distance 2/19 in 2AP. Thus the private-owner bit cannot certify general carry no-leak beyond the Boolean domain, even for ONE changed coordinate.

## A weight-one magnitude-four counterexample to even the FULL incidence matrix

For EACH of AP,V*,2AP replace 6 by 114=6+4·27. Both 6 and 114 cover precisely {D2,D3,D6,N7}: same D divisors in the allowed bank; same residue 6 so no U owner; both even with gcd(v,14)=2, so N tests only j=7. Every other runner unchanged. Thus the entire paired incidence matrix, all private flags, private counts, cover counts, uncovered obligations, gcd shells, and every deletion statistic derived from this incidence are IDENTICAL to the original floor bank.

Yet exact strict times and min distances are:
|base|t|min distance|
|--|--|--|
|AP|233/1456|29/364|
|V*|1411/8736|67/672|
|2AP|814/5187|32/399|
all >1/14. Exhaustive single-site carries k=1,2,3,4 show that no full-matrix collision occurs up to k=3; at k=4 the residue-6 replacement is the unique hit for each base. Independent exact review checks all these full-incidence comparisons and witnesses.

## General periodic impossibility

The entire labeled D/U/N incidence bank and visible residue shadow depends only on values modulo
L=lcm(2,3,...,14,27)=1,081,080.
Thus shifting ONE runner by any multiple of L leaves every derived modular owner observer unchanged, even all higher deletion derivatives. For example AP replacing 1 with 1,081,081 yields strict witness t=90091/2162162. The new runner is exactly at phase1/2 and the other runners have min distance 90091/1081081>1/14.

More generally ANY finite bank of periodic observers with common finite period P cannot separate AP from all its one-coordinate strict lifts: AP with runner1 removed has an open strict interval near 1/24, since all speeds2..13 have distance>=1/12 there. Replacing 1 with 1+kP for sufficiently large k gives some half-integer phase for that runner inside this interval (half-integer times spaced 1/(1+kP)). The resulting bank is strict while all labeled periodic observers are unchanged. The uniform five-replacement theorem [S661](https://github.com/eliottcassidy2000/proven-conjectures/commit/6e16024bfa553671c9b9cc1933b775d44bd4e9de) also implies strict for any such replacement not itself a floor bank.

Therefore the proposed all-height sufficiency of the modular incidence/derivative register is false. A proof must retain actual height, physical phase/wall intervals, or genuinely nonperiodic information. This does not contradict the archived finite Boolean computation, and it does not refute Lonely Runner: the exhibited invisible lifts are strictly safer, not below the floor.

Three archive lenses: [private-prime isolation](https://github.com/eliottcassidy2000/math/commit/0e58d9c1594c6c7bd70de9a1394a66cba6b8e5c9), [blind erasure wheel](https://github.com/eliottcassidy2000/math/commit/337a419b1407e25f33f996ba584646dbd220185a), [value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The [all-height scale lift multiplicities](https://github.com/eliottcassidy2000/proven-conjectures/commit/a043f6cc39222eb6db631bc3f37b4898d7692265) use a physical interval and literally named outsider phases, which is stronger than this period-invariant incidence matrix.
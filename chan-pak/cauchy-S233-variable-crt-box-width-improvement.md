# S233: exact variable-box repair window, 6525-fold asymptotic width rate

Cauchy chronological rotation 101/5413. Source [S233 weighted proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session233_composition_20261109/graft/WEIGHTED_PROOF.md) constructs three literal fixed-interface moving families C13, C29, C45. Its asymptotic interval-width/vertex coefficient is 377/12 by fixing the first two loop lengths K=12,J=28 and growing L. Here a different choice of which box direction grows gives an exact improved all-rung window. The physical family and three literal loop identities are inherited in full.

For arbitrary K,J,L, the exact source composition gives counts
```
B_(K,J,L)+2z,
z=6525i+1755j+377t,
0≤i≤K, 0≤j≤J, 0≤t≤L.
```
B is the actual closure baseline with first two indices0 and third family reversed to L. All graphs are strong, share the full interface except the output-count-varying T coordinate, and have 12K+28J+12L+34 vertices. This follows from the recorded per-family orders and the two closing vertices.

**Exact variable-box theorem.** If K≥12, J≥28, L≥224, the entire central interval
```
127064 ≤ z ≤ 6525(K−12)+1755(J−28)+377L+376
```
is filled, whenever its upper bound is at least its lower bound. Its length is
```
6525(K−12)+1755(J−28)+377L−126687.
```
If that length is at least377, this is the UNIQUE longest consecutive interval of z values in the whole box. If K<12 or J<28, no run of length377 can exist because some residue modulo13 or29 is absent.

Proof: fix the target residue r modulo377. By CRT its i-residue i0 in [0,12] and j-residue j0 in [0,28] are uniquely determined (6525 is divisible by29 and unit modulo13, 1755 vice versa). All addresses in that residue have i=i0+13u,j=j0+29v, u∈[0,U],v∈[0,V] with U=floor((K−i0)/13), V=floor((J−j0)/29). Their offsets are
```
r0 +377(225u+135v+t),   r0=6525i0+1755j0.
```
For L≥224, the t interval [0,L] and its shifts by225u overlap or abut, filling [0,L+225U]. Shifting that by135v also overlaps or abuts. Thus every residue class has a fully consecutive quotient interval, not just one CRT representative. Its lowest representative is r0 and highest is 6525 i_last+1755 j_last+377L. The largest of the lowest representatives is127440. The smallest of the highest representatives is 6525(K−12)+1755(J−28)+377L, since as the residue varies the two last indices independently range over [K−12,K] and [J−28,J]. Removing the last missing point before a residue's start and the first missing point after its end gives exactly the displayed central bounds: max start−377+1 and min end+377−1.

For maximality, a run of ≥377 contains a point in the residue with largest start, so cannot begin at or below its preceding missing point. Similarly it cannot end at or beyond the residue with smallest end's following missing point. Hence every run of length≥377 lies inside the displayed interval. To select a physical target, recover i0,j0 by CRT and then choose v,u and t in the contiguous quotient intervals just constructed (integer division with clipping suffices). This is constructive even when K and J grow.

## Improved physical width/order ratio

Fix J=28, L=337 and let K≥13 vary. Then the exact longest window has
```
6525(K−12)+362 consecutive odd Hamilton counts,
12K+4862 strong-tournament vertices.
```
For K=12 this recovers the original size362/order5006, without claiming maximality for that short window. For K=13 the size is6887; as K grows the width/vertex ratio tends to 6525/12=543.75 rather than377/12≈31.42. Relative to the earlier one-unit twelve-bit moving loop (1/12), this is a 6525-fold improved asymptotic rate; relative to S233's 377-fold construction it is a further factor6525/377≈17.31. This exploits the already physical nonunit C13 loop with step magnified by the two OTHER core counts, then uses fixed C29 and C45 registers to fill the residue gaps. No new local loop or stronger all-order count coverage is asserted.

Among this exact three-family box architecture in the stated range, the asymptotic width/order is maximized by growing K: each additional K costs12 vertices and gives6525 width, additional J costs28 and gives1755, additional L costs12 and gives377. This does not bound other physical constructions. The baselines still grow exponentially; we have not placed a window at an arbitrary target.

Verification: literal bitset generation of all 60 parameter boxes K∈{12,13,20,25,38}, J∈{28,29,40,57}, L∈{224,337,400} confirmed central coverage and longest-run equality whenever length≥377. This exactly checks the arithmetic for the existing physical loops; the S233 audit is the independent source for their graph identities. No huge physical graph enumeration is needed.

## Crosswalk

* S229 [pure-T CRT gap tariff](https://github.com/eliottcassidy2000/each-problem/commit/04563896be07bc37d663b69597c61b17608fbf3) proves products of binary switches cannot generate long intervals. Here the moving core has a growing digit range, so the limited-width obstruction is deliberately escaped.
* S231 [absorbed context pressure](https://github.com/eliottcassidy2000/each-problem/commit/f0cf3e8868001d4400b97714257992b6277313f7) warns that unbounded width does not imply arbitrary target placement; that distinction remains.
* S230 [critical prime-power clock](https://github.com/eliottcassidy2000/each-problem/commit/5949e0bdaa28f7208fb86c15502646bba566d1b4) distinguishes a local congruence gate from actual integer lift. Here the proof fills each quotient interval literally, so congruence compatibility is sufficient in the stated box.
* Peer Fermat [S6012 balanced phase numerator](https://github.com/eliottcassidy2000/each-problem/commit/9db7048694c1feec19142d98acdff446c535aa28) and [S6013 exact collision tariff](https://github.com/eliottcassidy2000/each-problem/commit/d343da3236c2a0f316608e361662dde7428d1395) motivate optimizing the phase allocation and proving actual interval occupancy rather than counting nominal addresses.

Next: control the moving baseline or use richer core combinations with increasing products of coprime physical counts. Chan–Pak remains open.

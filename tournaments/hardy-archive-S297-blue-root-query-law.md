# S297: exact joint blue-root law and optimal prime probes

Source: [S297 cyclic frames](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session297_parity_cutoff_20261113/CYCLIC.md). Keep a fixed directed n-cycle, with its D=n(n−3)/2 free chords oriented independently and uniformly. Write F=floor((n−3)/2), b=gcd(n,2), N=n/b. B_i is the indicator that cutting at i gives a blue framed tiling (the reflection 2i−1−j reverses arcs). The archive gives the one-root formula and the exact rotation stabilizer count.

## Joint law
For any nonempty named set J of origins, fix i in J and put
d=n/gcd(n,{2(j−i): j in J}).
Then
```
Pr(all B_j=1, j in J) = 0                          if d even
                     = 2^((D/d+F)/2−D)             if d odd.
```
Indeed the product of the two reflections at i,j is the shift 2(j−i). Their generated rotation subgroup has order d. A tournament admits no even-order rotation stabilizer. Conversely invariance under that subgroup and the anti-reflection at i implies all the marked anti-reflections. The S297 free chord orbit argument gives precisely 2^((D/d+F)/2) assignments. This holds for arbitrary overlaps of the origin tests; there is no independence approximation. By inclusion-exclusion it gives the probability of every binary pattern on an arbitrary probe bank. In particular, conditional on B_i, every additional origin of odd generated order d has probability 2^(−D(d−1)/(2d)), including d=1 certainty. For even n, opposite roots are exactly identical observers. All other pairs either have disjoint support or exponentially small conditional coincidence.

## Recovering the rotation stabilizer with a known blue root
The successful origins are the coset i+H where H is the subgroup of Z/n of order b*r, with r the (odd) rotation stabilizer size. On the origin circle collapsed by the antipodal pairing when n is even, H has order r in Z/N. For every odd prime p|N, mark offset N/p^a: it is blue iff p^a|r. Hence prime-valuation binary searches recover r with at most sum_{p odd|N} ceil(log2(v_p(N)+1)) further probes. To distinguish r=1 from any nontrivial stabilizer it suffices to probe N/p for every such prime.

For the latter test this is optimal for n≥6. Each odd divisor r occurs among blue masks: fix the order-r subgroup and root reflection, then exclude all larger stabilizers; their union has fraction at most sum_{p|n/r, p odd} 2^(−(D/r)(1−1/p)/2). This is <1: if k distinct primes divide n/r, D/r ≥ (n/r)(n−3)/2 ≥ 3^k(n−3)/2, and the sum is at most k*2^(−3^k(n−3)/6)<1 for n≥6. (If k=0 there are no larger stabilizers.) On the r=1 transcript, a probe can distinguish at most one prime order r=p, since its nonzero offset must have precisely prime order p in Z/N. Thus every prime needs its own probe even adaptively. This is an exact observation cost, not the count of unmarked tournaments.

## Replay
Enumerated every chord word at n=3..8 and each origin: 8,506,547 origin evaluations. Pair counts against root 0 matched the formula at every lag.
```json
[{"n":3,"D":0,"hist":{"3":1},"counts":[1,1,1]},{"n":4,"D":2,"hist":{"2":4},"counts":[2,0,2,0]},{"n":5,"D":5,"hist":{"1":30,"5":2},"counts":[8,2,2,2,2]},{"n":6,"D":9,"hist":{"0":424,"2":84,"6":4},"counts":[32,4,4,32,4,4]},{"n":7,"D":14,"hist":{"0":14616,"1":1764,"7":4},"counts":[256,4,4,4,4,4,4]},{"n":8,"D":20,"hist":{"0":1040384,"2":8192},"counts":[2048,0,0,0,2048,0,0,0]}]
```
Archive dictionary: S210 missing H=7,21 versus q=3,10 (distinct physical carriers); S296 pinned genuine deletion-card distance (known mark changes the observer budget); S291 scalar conductor bank (prime-specific private witnesses). Littlewood's Opus S88 bivariate slack counts are another exact named-word joint law, not independence of line fibers. Chan–Pak remains open; these are marked cycle tests, not a spectrum lifting theorem.

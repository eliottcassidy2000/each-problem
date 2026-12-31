# Gate endpoint Hall ledger: exact prime window cover and unrestricted obstruction

Actual [oracle S21](https://github.com/eliottcassidy2000/math/commit/d69f8dfac3933f61c2e93e0f280c1f581b6fd81f) computes local endpoint covers for n=14,15,16 using window 1..2n−1 and asks for a combined Hall certificate. The following is a complete local classification at prime n and an explicit reason a finite gate/denominator bank cannot be used as an unrestricted proof.

The n-gate endpoints form ± pairs; choose + rows x_m=(nm+1)/n², 0≤m<n. A speed v covers row m iff |v(nm+1)|_(n²)<n (least absolute residue). The other sign is automatically covered. For v∈[1,2n−1]\{n} put g=gcd(v,n). Solving the congruence gives:
- v<n, g=1: rows {0,−v⁻¹ mod n};
- v<n, g>1: rows m≡0 mod n/g (exactly g);
- v=n+u, g=1: rows {−u⁻¹,−2u⁻¹} mod n;
- v=n+u, g=2: rows (v/2)m≡−1 mod n/2 (exactly two);
- v=n+u, g≥3: no covered row.
Reason: the possible residues r are congruent to v modulo ng. In (−n,n) this gives v or v−n in the first case, v only in the second, v−n and v−2n in the third, v−2n in the fourth, and none in the fifth. Each r then fixes m modulo n/g. This is the physical reason low nonunit columns share one root and upper gcd-two columns act on paired rows.

## Prime n=p: doubling cycles with a shared root
All non-gate speeds in the window are units. The lower columns give one edge {0,a} to each a∈F_p*, upper columns give the edges {a,2a} on F_p*. Keep the upper columns named (for p=3, the two orientations of a two-cycle are distinct columns). The doubling cycles have common length L=ord_p(2) and number h=(p−1)/L. The local gate cover is an edge cover of this bank.

If L is odd, the minimum size is h(L+1)/2. Each cycle uses (L+1)/2 edges, either all upper (L possible covers) or one root edge and a perfect matching of the remaining path (L possible). At least one root edge is necessary globally. More than one root edge in a cycle would have insufficient capacity at minimum size. Hence #minimum=(2L)^h−L^h.

If L is even, the minimum is hL/2+1: one augmented cycle must cover the root and requires one extra edge, while all others are perfectly matched (two possibilities). In the augmented cycle exactly one or two root edges are possible. With one root edge, choose its vertex (L choices); the L/2 upper edges either perfectly match the whole cycle (two choices), or cover the remaining odd path by a minimum edge cover (L/2−1 choices). With two root edges their vertices must have opposite parity along the cycle, giving L²/4 pairs and a unique matching of the remaining even paths. Thus
#minimum = h·2^(h−1)·(3L²/4+L).
The convention also gives the exact five two-edge covers at p=3. Literal mask enumeration at p=3,5,7,11,13 gives (minimum,#covers)=(2,5),(3,16),(4,27),(6,85),(7,120). The prime31 formula predicts 18 edges and 984375 minima: the independent odd doubling cycles prevent the naive ceil(31/2) capacity bound from being sharp.

## Fundamental obstruction to an unrestricted fixed bank

For arbitrary positive speed heights, take *any finite bank* of owner speeds W and coarse denominators Q. Let b be a common multiple of {n w:w∈W}∪Q, chosen larger than all existing speeds. Every endpoint of every w∈W is (nm±1)/(nw); multiplication by b yields an integer, so this ONE speed covers the entire marked endpoint bank and all divisor rows. A further speed 1 gives primitivity. For the single n-gate W={n}, Q={2,...,n}, this already gives a primitive 3-speed partial board satisfying the entire old local invoice bank. It can be padded to n−1 distinct speeds for n≥4 with no loss of those constraints. It need not be a bad physical board: the new large speed introduces its OWN endpoints. A fixed bank lower bound based only on the original data cannot force a contradiction, while a recursively enlarged bank may. This is a structural counterexample to the proposed unrestricted column-capacity interpretation, not a counterexample to LRC.

Archive lenses: [composite gate fan](https://github.com/eliottcassidy2000/each-problem/commit/0267e81c2b3934d765e6dec79e52dfa3aab17b6a), [unique-channel correction](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2744-from-boxeph-2026-07-22-boxeph-s230-bypass-the-gmc2-d.md), [Jacobsthal path-versus-cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1). Gauss's signed height margin keeps the physical lift; the bounded window here is equally load-bearing. No unrestricted solution of n=14,15,16 is claimed.

# Transfer 1137 — three-leftover strip decoder saves two appended sites
Source [Kind-Pasteur S20q](https://github.com/eliottcassidy2000/math/commit/c6ffc9f53d4bcb2928aa6665f51bbe5545f7429b) constructs an 8×7 conditional H histogram at inner size4. It is a one-step response histogram, not an exact recursive transfer. Its eight rows give E H=79/8, total variance823/64 and between-row variance163/64, hence explained fraction 163/823≈19.81%, not the claimed ~60%. The pinned spine ensemble is not the uniform labeled tournament ensemble. Moreover identical response histograms need not imply identical responses to named same outer assignments.

We sharpen [the universal strip-state lower bound](https://github.com/eliottcassidy2000/each-problem/commit/e28e4b12b92ff8d5c749bf6c680f60ccf39668a6): for n≥6 it is enough to append **n−3** sites, not n−1, to recover all old named signs from exact legal Hamilton response functions. The key is an exact three-leftover cancellation and decoding of a signed row sum. A simpler two-leftover version suffices at n≥5 with n−2 appended sites. These are upper bounds on probe horizon, not minimality.

Fix the old marked spine 0→...→n−1 and an old vertex u. Choose any set B of three other old vertices. Append k=n−3 new vertices, total N=2n−3. Construct an alternating outer path F through the k new and k old vertices outside B, starting at a new w, ending at u. As before choose w different from the first appended vertex a0, and avoid the pinned old-last/a0 join. With k≥3 use a0 in an interior new slot away from old-last (if present, put old-last first unless it is u). All selected edges are free outer edges, and F has 2k−1 odd length. Let A_F be the exact signed average of the full H against the product of these outer signs, fixing old signs and all spine arcs.

By the [signed forest formula](https://github.com/eliottcassidy2000/each-problem/commit/1024e2868a9790450f09ec1d932838e39161a542), any surviving monomial containing F must extend its odd path by an odd number of edges to an even path. Every internal vertex of F is saturated. The start w cannot take an additional edge to B because these are unpinned outer variables and are averaged away; other external vertices are already saturated. The only available exit is u into B. It can extend by one or by three old edges; if it extends by one, the other two unoccupied vertices cannot support a nonempty even path. An entirely disjoint even path on B cannot repair the odd main component. Thus, with sigma_F the known canonical sign of the traversal of F,
`
2^(N−2) sigma_F A_F
 = 6 Σ_(a∈B) S_ua + Σ_(a,b,c permutation of B) S_ua S_ab S_bc.
`
The factor six is the factorial of the three contracted remaining objects when only one extension edge is used; a spanning path has factorial one. The formula counts only actual old arcs and does not flip them.

Let s=Σ_B S_ua∈{−3,−1,1,3}. If B is cyclic, both permutations beginning at each a have internal two-arc product +1. The right-hand side is therefore 8s. If B is transitive with middle vertex b, the two products beginning at its source or sink cancel, whereas the two beginning at b are both −1. The right side becomes 6s−2S_ub. Hence the possible distinct values, organized by s, are:
`
s=−3: −24 or −16
s=−1: −8 or −4
s=+1: +4 or +8
s=+3: +16 or +24.
`
All four sets are disjoint. The internal triangle type need not be known. The signed average recovers the sum s of the three named u-row entries exactly.

For every u, all named triple sums among the n−1 other vertices determine its signed row. To see this, choose distinct a,b and two additional names c,d; subtract the sums on {a,c,d} and {b,c,d} to get S_ua−S_ub. Then any one triple sum fixes the common additive constant. Thus the entire old tournament is recovered. The bound on state cardinality remains 2^binom(n−1,2) for arbitrary exact reusable strip transfer, now at the shorter horizon. The reconstruction may use exponential signed averaging; this does not imply polynomial querying complexity.

For n≥5 one may instead exclude exactly two old vertices v,r, append n−2 sites, and use the same alternating path ending at u. N=2n−2 is even, maximal nonzero Walsh degree N−2; the only extension is one old edge from u to v or r. The signed average multiplied by 2^(N−3) sigma_F equals S_uv+S_ur (factor2 from the remaining objects). Choose r a pinned spine neighbor of u, so its sign is known. This gives another direct read of any chord uv. The previous n−1 horizon remains available at n=3,4. All three statements assume exact named responses, not histogram responses.

Replay: direct enumeration of all 64 skew sign tables on the four named vertices u,a,b,c gives exactly the eight values above and never mixes the four possible sums. The underlying alternating path selection and fixed-pinned-join avoidance were established constructively. This is a shorter proof horizon than the prior one-leftover spanning path, not a lower proof that n−3 is necessary.

Three archive lenses: [signed triangle switch plus score decoder](https://github.com/eliottcassidy2000/each-problem/commit/188ec95611c14dfbf4380657f1064f3721b6d17f) keeps the oriented rather than unsigned triple; [height-three Smith hole](https://github.com/eliottcassidy2000/math/commit/51edfeacb7ce7f7fba284dc45e1e1bee7b084778) uses actual named triple sums rather than aggregate frequencies; [marked Walsh energy kernel](https://github.com/eliottcassidy2000/each-problem/commit/2fc531b86431365e92490cf44436b76043f1a618) keeps the surviving forest slots. The previous transfer supplies the alternating path probe; the new step is the exact cyclic/transitive three-leftover separation, which persists for arbitrary unknown old core.

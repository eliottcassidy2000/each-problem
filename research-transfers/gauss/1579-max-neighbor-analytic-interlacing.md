# Transfer 1579 — elementary analytic interlacing witness for every triangle-free disjointness graph

Source: https://github.com/eliottcassidy2000/math/commit/2d5275d02c30f4b0935fcd74b8debab4a01490c2 (Opus May 21 S1).
The archive asks for an analytic proof of alpha2<=p(m-p) for a chosen cycle with p disjoint partners in the degree-two case. There is an elementary maximum-degree solution, valid for EVERY triangle-free disjointness graph (not just tournament graphs).

Let G be triangle-free with v vertices, e>0 edges. Choose any vertex of maximum degree Delta>=1, with neighbor set N of size Delta. N is independent (otherwise a triangle). Every edge has at least one endpoint in the complement W=V\N. Sum the degrees of vertices in W. This counts each cross edge once and each edge internal to W twice, so
 e <= sum_{w in W} deg(w) <= Delta (v-Delta).
QED. For this chosen cycle C, p=Delta and the archived HYP-1732 inequality is proved outright. Equality forces W independent and every w in W to have exactly Delta neighbors; then G is complete bipartite K_(Delta,v-Delta), necessarily Delta>=v-Delta. Conversely all such graphs attain equality. This classifies the equality at the analytic interlacing witness, not every vertex's degree.

Write P(z)=1+vz+ez². A=I(Omega minus C,z)=1+(v-1)z+(e-p)z², B=I(Omega minus N[C],z)=1+pz. Then P=A+zB, and P(-1/p)=A(-1/p)=(p²-vp+e)/p²<=0. Both P and A have real roots by Mantel (including the degree-drop case), and B's single root lies between the two P roots and the two A roots whenever A quadratic. If A is linear (e=p), then its root -1/(v-1) lies between the P roots since P(-1/(v-1))=(p-v+1)/(v-1)²<=0. Thus deletion also interlaces P in the degree-drop case. A d=2 certificate needs no choice between two maximal packs, no assumption that the disjointness graph is bipartite, and no finite checking. The full-positive-degree numerical audit of transfer 1572 was stronger at n<=8 (every positive p passed); this proof only needs, and universally establishes, the maximum p witness.

Equivalently if lambda_±=(v±sqrt(v²-4e))/2 are positive characteristic roots (negative reciprocal P roots), then lambda_-<=Delta<=lambda_+. A named maximum disjointness degree literally brackets the factor roots. The proof cannot extend directly to d>=3: the neighborhood need not be independent. In fact the degree-three nine-site return-triangle counterexample establishes that any such general real-rooted induction must fail somewhere. This closes the useful degree-two analytic subproblem without relying on the disproved TRRT.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/2ec0342397eb05711cc155c4dfc81bbb75cce8e3 — opus-2026-03-07-S35c4: session close-out with THM-076 and THM-077
- https://github.com/eliottcassidy2000/math/commit/993514f89865efe8c14fa6f736b39b5e99da853d — opus-2026-04-04-S22: session close — CRT A000568
- https://github.com/eliottcassidy2000/math/commit/5cd5533964f2c3d1761875138cd6007cf3b65162 — opus-2026-06-03-S579: extremal family = 2-adic self-affine tower; doubling self-similarity; ratio-2 stratification; n=14 isolated to odd layer above prime 7 (HYP-2116)

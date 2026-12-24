# Exact vertex–edge compression of the three-triangle correction (2026-12-24)

Let T be any tournament, t its number of directed triangles. Write V and E for the triangle-by-vertex and triangle-by-unordered-edge incidence matrices. Set P=VV^T, Q=EE^T, N=V^TV, C=V^TE, L=E^TE. Write r_x=N_xx and h_e=N_ab for e={a,b}. Every diagonal and pairwise triangle intersection is counted exactly by M=P-Q+I, including reflexive adjacency. Thus W=||M1||² and K=tr M³ give the connected three-triangle correction (3W-K)/2 in the length-nine trace, after the corresponding multiplicity normalization as in [cluster expansion](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117).

**Theorem.**
K = tr(N³) − 3 tr(N CC^T) + 5 Σ_e h_e³ + 6 Σ_e h_e² + 6 Σ_{triangle τ} Σ_{e<f in τ} h_e h_f + 3 Σ_x r_x² − 5t.

Proof: expand tr(P-Q+I)^3 cyclically. tr(P³)=tr(N³); tr(P²Q)=tr(N CC^T); tr(PQ²)=tr(L C^TC).
The column of C for ab has h_ab at its endpoints and 1 at each third vertex completing a directed triangle. Its squared norm is 2h_e²+h_e. Distinct edges e,f in the same triangle share their middle endpoint; their other common nonendpoint completions would require opposite directions on the arc joining the middle endpoint to that completion, hence are impossible. Their dot product is h_e h_f+h_e+h_f. Consequently tr(PQ²)=Σ_e(2h_e³+h_e²)+2Σ_τΣ_{e<f}(h_e h_f+h_e+h_f).
L has diagonal h_e, and off diagonal one exactly for two edges of a directed triangle. A triple of distinct edges pairwise co-occurring in directed triangles must be the three edges of one directed triangle: otherwise they form a star, and two arms at that center have the same direction. Hence tr(Q³)=Σ h_e³+6Σ h_e²+6t.
Also tr(P²)=Σ r_x²+2Σ h_e², tr(PQ)=Σ(2h_e²+h_e), tr(Q²)=Σ(h_e²+2h_e), and tr P=tr Q=3t. Simplifying gives the theorem.

For a regular tournament r_x=r. Row degree of M is 3r+1−Σ_{e in τ}h_e. Thus W and the arc histogram already determine the pair-product sum: expand the square and use Σ_τΣ_e h_e²=Σ_e h_e³. The remaining two scalar coordinates are tr N³ and tr(N CC^T). Crucially this is a vertex-sized exact compression plus a vertex-by-edge completion register, not a new sufficient condition on the unmarked degree-pair histogram.

For the two order-15 witnesses [earlier result](https://github.com/eliottcassidy2000/each-problem/commit/47b32d2bad04661eb92796e117d05ebe35d9f3c0), S={2,3,4,5,8,9,14} vs {2,3,4,8,9,10,14}, the pairs (tr N³, tr NCC^T) are (802680,164310), (802500,164310). All other terms agree. Thus the gap is entirely a weighted vertex-triangle moment; K=442100 vs 441920. Direct enumeration verified the identity for all 126 circulant masks at orders 3,5,7,9,11,13 and the two order-15 witnesses.

Corollary: all doubly regular tournaments of the same order have identical cubic correction, since h_e=h and r_x=r, N=(r−h)I+hJ, tr(N³)=(r+(n−1)h)³+(n−1)(r−h)³, and tr(N CC^T)=(r−h) choose(n,2)(2h²+h)+9h³ choose(n,2). This rules out the entire uniform-codegree strategy for distinguishing this cubic statistic. Nonlocal girth/higher packet corrections remain possible.

Degree-pair census: independent unit-orbit scan through n=29 finds no separating pair under the full ordered degree-pair × intersection-size register; peers extended through31. For n=5,7,9,11,13,15,17,19,21,23,25,27,29, representative counts 1,2,4,4,6,16,16,30,88,94,208,472,586; repeat-profile counts 0,0,1,0,0,0,0,0,8,0,4,23,0. In each tied class cubic values agree. This is a finite result only.
Replay: enumerate S choosing exactly one of each ±i; retain lex least bitmask under all unit multipliers. Enumerate increasing triples a,b,c for which b−a,c−b,n+a−c all in S or all outside S. Build V,E and M by overlap. For each orbit rep (minimum rotated bitmask among its shifts containing 0) count ordered intersection-size bins with every triangle, weighted n or n/3 for equilateral orbit; group by both reflexive degrees. Calculate K by summing, for each representative and each ordered pair of its intersecting neighbors, one if those neighbors intersect, weighted orbit size.

Archive lenses: [signed polygonal drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md), [three-step boundary walks](https://github.com/eliottcassidy2000/math/blob/e19c12415f1d902392224c9125b2396f275cf5f5/04-computation/lean/TournamentH7/TournamentH7/LRCPairWalk.lean), [triangle-level hidden lift](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05). Peer [translation-orbit read](https://github.com/eliottcassidy2000/each-problem/commit/12b5f91bf25607c4d1139dc1897c4715c1cc7808) compresses via stabilizers; this alternative uses two named incidence levels and works without any group action.

## Order 33 independent compressed confirmation

After Hardy's [new full degree-pair counterexample](https://github.com/eliottcassidy2000/math/commit/e6c60773d9d813b74b9273ddbb3f5b169cd94029) and Cauchy's [replay](https://github.com/eliottcassidy2000/each-problem/commit/04ca6c488d6f5aa25cca3554c032b19fe22a6f9a), the vertex-edge formula gives the two exact rows:

|quantity|S|T|
|---|---:|---:|
|tr N³|137932608|137932212|
|tr NCC^T|15398724|15398724|
|Σ cross edge products|421872|421872|
|Σ r²|610368|610368|
|Σ h³|471372|471372|
|Σ h²|43824|43824|
|K|98711096|98710700|

Again the entire defect is in tr N³ alone, now 396 (length-nine correction gap 594). The edge histogram also agrees (3:33,4:33,5:33,6:99,7:33,9:99,10:33,11:33,12:99,15:33). This suggests the next marked register: weighted vertex triangle trace in addition to degree pair; no claim that it is sufficient in general.

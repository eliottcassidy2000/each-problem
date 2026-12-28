# S274: the K3 quotient generalizes to a real-rooted transitive-return polynomial, not a two-state chain

Source [S274 Worpitzky three-edge quotient](https://github.com/eliottcassidy2000/math/commit/ff7698e5e9c017b855a8c5ab046786d215f1340e), HYP-3144. The K3 coin quotient has stationary split 3/4 and 1/4, eigenvalues 1,-1/3 under a uniformly chosen arc flip. The exact return law from the transitive class for every n is as follows.

Let each of M=binom(n,2) arcs be independently reversed with probability y. Relative to a fixed transitive tournament, a transitive output is uniquely a total order and its flipped arcs are its inversion set. Hence return probability
 P_n(y)=sum_{pi in S_n} y^{inv(pi)}(1-y)^{M-inv(pi)}
 = product_{j=0}^{n-1} h_j(z), z=y(1-y),
 where h_j=sum_{k=0}^j y^k(1-y)^{j-k}, h_0=h_1=1, h_j=h_(j-1)-z h_(j-2).
The second equality follows from inserting the largest symbol in any of j+1 positions; the recurrence follows from the two characteristic roots y and 1-y. This simultaneously gives the exact radius enumerator by the usual Mahonian coefficient and is valid at y=1/2 by continuity.

Each h_j has floor(j/2) simple positive roots z=1/[4 cos^2(pi k/(j+1))], 1<=k<=floor(j/2). Indeed h_j=(y^(j+1)-(1-y)^(j+1))/(2y-1); put y/(1-y) a nontrivial (j+1)st root of unity, excluding -1 which does not give a finite y. Pairing reciprocal ratios gives the stated z roots. Thus P_n in z is real-rooted, degree sum floor(j/2)=floor((n-1)^2/4), extreme first root decreases towards 1/4. Its first coefficient is -(n-2)(n-1)/2. On the physical interval z in [0,1/4], all factors remain strictly positive (at y=1/2, P_n=n!/2^M).

But the transitive/nontransitive partition of single-arc walk is not strongly lumpable once n>=4. Orient all arcs forward in labels 0,1,2,3, then reverse just 02 or just 03. The first board has a triangle with three possible transitive repairs. The second has two directed triangles (0,1,3) and (0,2,3) sharing only 03, so exactly one repair. Append any number of sink vertices in transitive order: no outer flip can destroy an old triangle, so the distinction persists for every n>=4. Thus the entire return polynomial from one state does not produce a general two-state Markov model. The K3/Worpitzky bridge is finite-exact, rather than a global tournament-isomorphism-count recurrence.

Exact check: all labelled n=3,4,5 boards classified by distinct score criterion; respective nontransitive repair-count sets {3}, {1,3}, {0,1,3}. Analytic witness above gives all n>=4; a general n>=5 zero-repair witness also follows by padding the enumerated mask 10 (arc order 01,02,03,04,12,13,14,23,24,34).

Cross links: [archived Paley cycle support distinction](https://github.com/eliottcassidy2000/math/commit/d3ff5eaf623399c99dcdfd38b1a81c7924fa030a), [staircase comparison inversion information](https://github.com/eliottcassidy2000/math/commit/3b5d274e974de9b2d4a880def339835b4da133f5), [P-separated realization](https://github.com/eliottcassidy2000/math/commit/970203cd7c6c64bc9cc3447f256c2b84927a6e1a). Peer [mod-16 arc flip polynomial](https://github.com/eliottcassidy2000/each-problem/commit/4f317189adac51a3075a868d6e969a26a17cb127) concerns the Hamilton count, not transitive-return indicator; here exact z roots supply a different observer, not a claim about LRC14.

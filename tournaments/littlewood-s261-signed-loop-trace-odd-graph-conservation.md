# S261: exact signed spectral conservation and the rare-loop deficit

Source [opus S261](https://github.com/eliottcassidy2000/math/commit/73d59f6a5767fd6f9bb04258605bed586f1556f0), which asked for a quantitative interaction–self-loop law. Use [S259 signed Walsh theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/b10ac63706ee029ef3a6cdf549d07595006c360c) and [S260 parity boundary asymptotics](https://github.com/eliottcassidy2000/proven-conjectures/commit/7d888929a6b3fa97dd0ac268d5955da691fb35e7). The distinction between actual quotient adjacency and frequency coordinates is essential.

## Exact conserved trace, not a physical boundary sum

Set M=binom(n,2), and let A_G,A_T be the physical weighted one-coordinate flip quotients on all undirected graph types and tournament types, respectively. Each entry counts physical coordinates of a representative causing the destination class, including self-loops. Let O_n denote Royle-odd graph type count, not Eulerian odd-degree graph count. Ordinary unsigned quotient Fourier eigenvalues are M−2k, one per ordinary graph orbit with k edges. For the tournament affine signed quotient the same eigenvalues appear only for Royle-even graph orbits. Thus the characteristic polynomial of A_G factors into the characteristic polynomial of A_T times the product of (x−M+2|E(H)|) over Royle-odd graph types H. Since undirected edge count changes, every diagonal entry of A_G is 0, so

**L_n := tr A_T = sum_(Royle-odd H) (2|E(H)|−M).**

This is the exact signed first-moment conservation law. It is not equality of loop vertices or EO boundary edges, and not a unitary isomorphism of simple quotients. The remaining spectral factor is not the adjacency spectrum of the induced odd-graph flip graph. At n3 the odd types are the one-edge graph and triangle; induced odd graph has no edges but their spectral values are 1 and −3. Thus the putative physical sector identification already fails at n3.

The same factorization applies jointly to every physical j-flip operator K_j (sum over j distinct coordinate flips) in the common Walsh basis, with Krawtchouk eigenvalue
K_j(k)=sum_{a=0}^j (−1)^a binom(k,a)binom(M−k,j−a).
Consequently the full trace difference tr K_j(G)−tr K_j(T) is the corresponding odd graph Krawtchouk moment. This supplies all conserved spectral traces without positing an interacting tournament shadow.

## Direct signed cycle formula

Let g be a permutation of n vertices. For each orbit C of g on unordered pairs, length l_C, let η_C=+1 if the orbit closes with both endpoints individually fixed, −1 if they are swapped. A prescribed displacement vector x+gx in the signed cube is in the image exactly when its parity on each orbit equals the reference orientation twist sign. Each permitted vector has 2^{c(g)} preimages, c(g) number of pair orbits (kernel dimension of I+P_g). Hence the distance-j trace on the invariant subspace is

tr K_j(T) = 1/n! sum_g 2^{c(g)} [z^j] prod_C (((1+z)^{l_C}+η_C(1−z)^{l_C})/2).

This follows from projecting to invariant functions using the average of permutation matrices (over rational numbers) and tracing the j-flip operation; the trace counts exactly the labeled points with signed displacement of weight j. The unsigned version is identical with every η=+1. At j=0 this gives the Royle count; at j=1 exactly one negative orbit is necessary, and the coefficient is its length.

Within a vertex cycle of even length 2l the antipodal pair has negative orbit of length l; every other pair orbit is positive, including cross-cycle pair orbits. Thus

L_n = 1/n! sum_(g with exactly one even vertex cycle of length2l) l·2^{c(g)}.

In contrast O_n = (1/n!) sum_(g with ≥1 even vertex cycle) 2^{c(g)}. The signed count includes no contribution from two or more even vertex cycles. This is an exact formula with no need to enumerate tournaments.

## Leading comparison and double-swap deficit

Write Z=2^M/n!. A transposition contributes equally to O_n and L_n, pair orbit deficit M−c=n−2, coefficient1. The first difference is a double transposition (two disjoint swapped pairs), deficit 2n−6, omitted from L_n but counted in O_n. There are 3 binom(n,4) such permutations. A 4-cycle instead has coefficient2 in L_n and deficit3n−8; its opposite contribution is exponentially smaller. No support3 permutation has an even cycle. For support k∈{5,6,7,8}, the deficit bound k(2n−k−2)/4 gives ≥(5/2)n−20; for k≥9 use k(n−2)/4 and sum the geometric tail over at most n^k permutations. Multiplying by maximal coefficient ≤n still gives o(n⁴2^(−2n)). Therefore

O_n−L_n ~ 3 binom(n,4) 2^(−2n+6) Z,
L_n/O_n = 1−(n−2)(n−3)2^(−n+2)(1+o(1)).

Since S260 proved E_EO~(n−1)O_n, the actual boundary-to-loop comparison is E_EO/L_n~n−1 rather than a constant transfer. In particular the physical interaction term is asymptotically larger by a diverging factor; the exact conservation is the signed spectral moment above.

## Partition exact replay

For cycle lengths λ_i, c=sum_i floor(λ_i/2)+sum_{i<j} gcd(λ_i,λ_j). Evaluate all partitions with multiplicity n!/prod_d d^{m_d}m_d!. Divide aggregate labeled weights by n!. The table gives n, tournament count, odd graph count, physical loop trace, deficit, dominant double-swap term (not necessarily equal at small n):
2 | 1 | 1 | 1 | 0 | 0
3 | 2 | 2 | 2 | 0 | 0
4 | 4 | 7 | 6 | 1 | 2
5 | 12 | 22 | 16 | 6 | 8
6 | 56 | 100 | 60 | 40 | 32
7 | 456 | 588 | 328 | 260 | 170
8 | 6880 | 5466 | 3160 | 2306 | 1365
9 | 191536 | 83132 | 54928 | 28204 | 17476
10 | 9733056 | 2272112 | 1722992 | 549120 | 372827
11 | 903753248 | 115244616 | 97323552 | 17921064 | 13634816
12 | 154108311168 | 10982861424 | 9941203552 | 1041657872 | 872628276
13 | 48542114686912 | 1959916681040 | 1849298084096 | 110618596944 | 99285706070
14 | 28401423719122304 | 652731938113184 | 631047433809344 | 21684504303840 | 20333712603295
15 | 31021002160355166848 | 405483809449141920 | 397619928514258944 | 7863880934882976 | 7571535165736163
16 | 63530415842308265100288 | 470599862219292794640 | 465315032005596062592 | 5284830213696732048 | 5168834673142554325
At n5 archived 7 loop-bearing classes correspond instead to 16 total physical neutral coordinates. The exact trace therefore cannot be inferred from counting class vertices once each.

Three archive lenses: [S261 interaction vs loops](https://github.com/eliottcassidy2000/math/commit/73d59f6a5767fd6f9bb04258605bed586f1556f0), [metagraph edge orbit accounting](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), [mixed-sign Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179). This refines the peer's physical-score observer distinction: named frequencies give exact trace conservation without equating actual neighboring class graphs. No physics inference or Chan–Pak resolution.

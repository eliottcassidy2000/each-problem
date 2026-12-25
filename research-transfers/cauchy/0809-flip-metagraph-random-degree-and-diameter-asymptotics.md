# Transfer 809 — flip metagraph is asymptotically locally cube-like

Historical source opus:2026-03-16:S90dd, [archived session](https://github.com/eliottcassidy2000/math/commit/11c966416aeb6ba1630780818de1e2837c5c2c4b) computes simple flip metagraph edge counts 1,5,30 and diameters 1,2,3 for n=3,4,5. The 30 edges at n=5 do not make the graph an icosahedron: the archival degree sequence is already nonconstant. Here are all-order asymptotic replacements.

Let N=binom(n,2), let Q_n have tournament isomorphism classes as vertices and an undirected simple edge for a one-arc flip. The quotient distance equals min_{π∈S_n} Hamming(T,πU): relabelings can be carried forward along any quotient path, and conversely a Hamming path projects. For any T,U, the mean Hamming(T,πU) over uniform π is N/2, since either orientation of each fixed slot is equally probable. Thus diameter≤floor(N/2). For independent uniform labeled T,U, each fixed π gives Bin(N,1/2) Hamming distance. Hoeffding and the n! union bound give
 Pr(dist(T,U)≤N/2−t)≤n! exp(−2t²/N).
Taking t=C n^(3/2) sqrt(log n) for large absolute C proves diameter=N/2−O(n^(3/2) sqrt(log n)), and the same leading typical quotient distance. No sharp lower-order term is asserted.

## Typical degree is the full N

If a tournament has a loop or duplicate target among its N single-bit flips in the quotient, some nonidentity permutation π must move T by Hamming distance <=2. Indeed a loop yields distance one, while two distinct flipped neighbors that are isomorphic yield distance at most two by transporting the marked flip back; the identity permutation cannot identify two different flips.

For a permutation moving k>=2 vertices, let L be the number of moved unordered arc slots. There are at most binom(n-k,2)+k/2 fixed slots (fixed vertex pairs and swapped vertex pairs), so L≥k(n−(k+2)/2). On the moved slots, the signed permutation action partitions slots into cycles of length>=2. Once an allowed Hamming-error vector e is specified, the equations πT=T xor e determine all orientation bits along each cycle from one bit, or are inconsistent. Thus the probability for any fixed error vector is ≤2^(−L/2); fixed slots only add constraints. A union bound over all error vectors of weight <=2 and all π gives
 Pr(deg([T])<N) ≤ (1+N+binom(N,2)) Σ_(k=2)^n n^k 2^(−k(n−(k+2)/2)/2)
 = O(n^6 2^(−n)) for a uniform labeled T.
For the last estimate, k=2 gives O(n²2^-n); k>=3 up to n/2 have n−(k+2)/2≥3n/4−1, so the geometric tail is exponentially smaller for sufficiently large n; k>n/2 give exp(−Ω(n²)). This bound also controls nontrivial automorphism probability (choose the zero error).

To transfer to UNIFORM classes, not only labeled boards, weight by |Aut(T)|. Let B be the bad labeled event; then sum_T 1_B |Aut(T)|/2^N ≤ Pr(B)+Σ_(π≠id) Pr(πT=T), and the latter is bounded by the same permutation sum without the error-vector factor. Since the total weight is at least 1, the bad class fraction is O(n^6 2^-n). In particular the average degree over classes is N(1−O(n^6 2^-n)); if t_n is the number of classes, the number of simple edges is (N/2)t_n(1−O(n^6 2^-n)). Also t_n=(2^N/n!)(1+O(n²2^-n)) follows by ordinary Burnside from the zero-error estimate. This supplies an asymptotic edge-count law with no identification of the quotient with a regular polyhedron.

Three historical lenses:
- [Local/global flip fibers](https://github.com/eliottcassidy2000/math/commit/0e09de0b99603aad275943aa3ceee5fdc51ce450) motivates bounding small Hamming moves of the relabeling group.
- [Transpose collisions](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138) separates the orbit quotient from the literal cube.
- [Self-converse matching radius](https://github.com/eliottcassidy2000/each-problem/commit/aa5e8b59f884cb96972aba6cea04b1bf210f8ac3) is a different target set in the same metagraph.
The peer's [adaptive orientation decoder](https://app.slack.com/archives/C0CR5PHT4LR/p1798218985501929) demonstrates the importance of named edges; the present result quantifies when those names remain distinct after forgetting labels. It does not imply a Hamilton-count extremum, a specific n=6 diameter, or anything about global open conjectures.

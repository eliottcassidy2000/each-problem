# Transfer 1415 — even-graph reachability along Hamilton charts is asymptotically rare
Source [Opus S320](https://github.com/eliottcassidy2000/math/commit/249955fb0078043a6b67dd1b5291a2ad47f90f89). The n5 reachability failure is not a small-order defect. Distinguish vertex-even graphs from Royle orientation-even graph classes: the latter are connected to tournaments by the integral Fourier map of Transfer 1412, not by the following chart map.

For a strict Hamilton order indexed i=0,...,n−1, let G_A contain precisely arcs forward in that order as undirected edges. Then outdegree d_i(T)≡i+deg_A(i) mod2: count forward neighbors to the right plus backward neighbors to the left. Thus an even G_A requires a Hamilton path whose sequence of outdegree parities alternates even, odd, even, .... This already forces exactly floor(n/2) odd-score vertices; a scalar minimum score ordering cannot circumvent that requirement.

Allow the archive's four conventions A,B=complement A,C=path plus backward free pairs,D=complement C. The degree parity difference between A,C is the free graph degree parity vector: endpoints n−2, interiors n−3. A,B differ by n−1 at every site. Consequently:
* n=2m even: all four even-target patterns for d_i parity have exactly m ones (alternating or complement, with endpoint pair toggled in one convention).
* n=2m+1 odd: A/B demand m odd-score vertices, C/D demand m+2 (both endpoints are even-index and are toggled). These are necessary histogram conditions, not sufficient path results.
For odd n regular tournaments all scores have one common parity, so all four conventions are forbidden whenever n≥5. More sharply, every Hamilton chart in every regular tournament of order 4h+1 or 4h+3 has minimum number of odd graph vertices over the four conventions equal to 2h, independent of recharting. This exhibits a linear parity violation, rather than the archive's observed two-vertex defect.

## Vanishing class fraction
With uniform labeled tournaments the vector of outdegree parities is uniform on the affine hyperplane with sum mod2 equal to M=C(n,2) mod2. Fix one orientation; flipping edge ij adds e_i+e_j, these generate the entire even-weight subspace. Every fiber thus has the same number of labeled tournaments. The probability of satisfying the necessary count condition above is
n even: C(n,n/2)/2^{n−1};
n odd: [C(n,(n−1)/2)+C(n,(n−1)/2+2)]/2^{n−1}.
These are O(n^{-1/2}) by Stirling, with leading constants 2√(2/π) and 4√(2/π) respectively. Passing to uniform ordinary isomorphism classes changes any probability by exponentially small error, since the normalized odd-cycle Burnside correction V n!/2^M−1=O(n³2^{-2n}); equivalently the class-uniform versus orbit-size-weighted TV distance is bounded by a constant times that correction. Hence a vanishing O(n^−1/2) fraction of ordinary classes can produce an even graph by **any** Hamilton rechart and any of the four conventions. No asymptotic lower bound on the actual reachable fraction is needed; the necessary score-parity count is already decisive. This rules out the entire proposed path-based universal bijection for vertex-even graphs.

Exact ordinary class census n3..8, recording score-eligible count, minimum A parity-violation histogram, and best among all conventions:
[{"n":3,"K":2,"eligible":2,"hA":[1,0,1,0],"hAll":[2,0,0,0]},{"n":4,"K":4,"eligible":2,"hA":[1,0,2,0,1],"hAll":[2,0,2,0,0]},{"n":5,"K":12,"eligible":10,"hA":[3,0,9,0,0,0],"hAll":[5,0,7,0,0,0]},{"n":6,"K":56,"eligible":32,"hA":[13,0,36,0,6,0,1],"hAll":[27,0,29,0,0,0,0]},{"n":7,"K":456,"eligible":388,"hA":[130,0,310,0,16,0,0,0],"hAll":[248,0,206,0,2,0,0,0]},{"n":8,"K":6880,"eligible":3712,"hA":[1974,0,4582,0,313,0,10,0,1],"hAll":[3404,0,3346,0,130,0,0,0,0]}].
Although eligible and reachable fractions remain substantial at tiny n, their asymptotics cannot stay near one. At n8 3404/6880 classes have some all-even convention, whereas 3712 are score-eligible: a real Hamilton-word restriction remains after counting scores.

Archive:
- https://github.com/eliottcassidy2000/math/commit/7e95f7e7017bc6d7580b6d028b81832474510e4d — mac-mini-2026-06-30-S52: covering-min is a STERN-BROCOT semiconvergent [0;n-1,k] -- floor(k=1)/covering-min(k=a(n))/construction n/Phi_6(k=n) on ONE ray. a(n)=2,2,4,4,3 (n<=11 EXACT, irregular core; achievability non-mon
- https://github.com/eliottcassidy2000/math/commit/c0fe5d4bc8521d990a1d3b9888cb3ee8074f1f31 — codex-2026-06-03-S586: add LRC extremality order
- https://github.com/eliottcassidy2000/math/commit/a10010e631ecb4a7dff4a55017b56b5562a26882 — kind-pasteur-2026-06-14-S3: triangular number's two operations = n=4 metagraph - 2^{a,b} (a=+1, b=/2) iso to (G_4, H-grading {1,3,5}, complement=leg-swap a<->b); verified exact; special to n=4=2^2 (HYP-2515 extension ref
The Stern–Brocot and extremality order warnings distinguish a bound on actual realizations from positivity of a relaxed count; the small metagraph analogy does not survive unlimited orders.

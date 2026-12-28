# Transfer 316 / archive S7: exact first failures of perfectness and real-rootedness in tournament cycle overlap

The archived S7 [source](https://github.com/eliottcassidy2000/math/commit/f3a02a719c899c5d52ea60c684c5944133a95fee) established the first claw at 9 and a 5-hole at 8, but the full perfectness assertion at <=7 and the real-rootedness question were still open in that note. The exact cutoffs are:

- perfectness of the full odd-cycle intersection graph Omega(T) holds for every tournament only through order 6; it already fails at order 7 by an induced seven-antihole;
- real-rootedness of its independence (odd-cycle packing) polynomial holds for every tournament only through order 8; it first fails at order 9, even for a strong tournament.

These are independent phenomena. The weighted odd-cycle collection formula H(T)=Z_T(2) remains correct; neither perfectness nor real-rootedness is required.

## 1. First imperfect overlap graph is at order 7

Let Omega(T) have distinct directed odd cycles as vertices, edges for shared physical vertices. Its complement is the disjointness graph. For n<=6, the only possible disjoint cycles are two length-three triangles covering all six sites. Every directed triangle has at most one disjoint partner because its complementary three-site support admits at most one directed triangle. Thus the complement is a matching plus isolated vertices. In any induced subgraph on m cycle nodes with k matching edges, Omega has chromatic number and clique number m-k: pair the nonadjacent endpoints for a coloring, and take one from each pair plus all unmatched nodes for a clique. Therefore it is perfect without any external perfect-graph characterization.

At n=7 take the cyclic interval tournament on Z/7 with arcs i->i+d for d=1,2,3. The three-site set {0,1,4} is a directed triangle (steps 1,3,3). Its seven translates C_i have difference set {0,±1,±3}. Hence two distinct translates are disjoint exactly when their index difference is ±2. In the complement of Omega the seven named translates form a C7, and in Omega they form its complement. That antihole has clique number 3 (independent set of C7) and chromatic number 4 (each color class can contain at most two, and three adjacent pairs plus singleton suffice). Thus Omega is not perfect. The cyclic interval board is strong. Adding arbitrary singleton ordinal modules retains this induced subgraph at every larger order, so the universal cutoff is exact. This also explains why the old random C5 search at order 7 failed to detect imperfection: it looked for the wrong obstruction.

## 2. Real-rootedness through order 8 by an elementary bound

Let Z_T(z)=I(Omega(T),z)=sum_j c_j z^j, with c_j counting disjoint packs of j directed odd cycles; c_0=1. For n<=8 no three pairwise disjoint cycles exist, because each has at least three sites. Hence Z=1+c_1 z+c_2 z² and the cycle disjointness graph on c_1 nodes is triangle-free. Mantel's bound gives c_2<=c_1²/4. A short proof of this inequality: for each edge uv the two degrees sum to at most c_1, since triangle-freeness makes their neighbor sets disjoint; summing gives sum d_v²<=c_1 c_2, while Cauchy-Schwarz gives sum d_v²>=4c_2²/c_1. Thus the quadratic discriminant is nonnegative. Trivial constant and linear cases are real-rooted in the usual sense; with c_2>0 both roots are negative. This proof needs neither claw-free graph theory nor the full overlap adjacency data.

## 3. Strong order-nine nonreal example, exact physical replay

Use the following adjacency rows; row i column j equal to 1 means i->j, labels 0,...,8:

010111101
000000001
110101001
010001011
011101101
010000010
011101001
111010101
000001000

Every opposite off-diagonal pair sums to one. Direct reachability from every vertex confirms strong connectivity. Enumerate directed cycles modulo cyclic rotation by starting at their least site, then extending over distinct sites larger than it until closing an arc to the start. Counts by length:
length 3: 12;
length 5: 36;
length 7: 32;
length 9: 5.
The disjoint two-cycle packs consist of 12 pairs of lengths 3+3 and 12 of lengths 3+5. The disjoint three-cycle packs are precisely
{(0,4,2),(1,8,5),(3,7,6)} and {(0,6,2),(1,8,5),(3,7,4)},
with listed vertices in their directed cyclic order. The full unweighted pack polynomial is therefore

Z_T(z)=1+85z+24z²+2z³.

Its exact cubic discriminant is -733364 < 0, by b²c²-4ac³-4b³d-27a²d²+18abcd for coefficients (a,b,c,d)=(2,24,85,1). Consequently it has one real root and a conjugate pair of nonreal roots. The counts are exact integers, not an approximate numerical root classification. OCF gives Z_T(2)=283, independently confirmed by directed Hamilton path DFS on the literal rows. This is a witness to loss of real-rootedness at the first possible order, not a counterexample to OCF or Hamilton path parity. Its coefficients remain log-concave, so failure of real-rootedness does not automatically disprove log-concavity.

For every n>=9, add n-9 singleton sources in ordinal sum. No additional directed cycles occur, so the same nonreal polynomial is realized at every larger order (not necessarily strongly connected). The order-nine witness itself is strong.

## 4. Scope of the physical-carry and defect analogies

The [transfer-313 exact triangle-free overlap minimum](https://github.com/eliottcassidy2000/each-problem/commit/baa3736e4eb006956b29ca369b0e7bc29b4d4881) explains the first triangle-only induced C5 at order eight and the first claw at nine, but an induced antihole requires different clique contacts. This proof explicitly handles the true first imperfection and provides the full polynomial rather than merely a bad induced subgraph. Compare the [seven-site perfection toggle](https://github.com/eliottcassidy2000/each-problem/commit/e2a35156cef9d1cd823630400b7846fb579c3626): its geometry is compatible with the exact order-seven threshold above. The [weighted complement-defect law](https://github.com/eliottcassidy2000/each-problem/commit/acb1a3ba47b6ba01173c18d857392affb89dcfeb) is a separate algebraic reason why OCF survives the geometric failure.

Three archive lenses: [regular polygon/simplex carrier](https://github.com/eliottcassidy2000/math/commit/2d1bd1a9960cbae654610ba6c523cf7e76f4ba52) supplies physical cyclic site order; [fixed-quantum and aliquot ledger](https://github.com/eliottcassidy2000/math/commit/66ce8272bc8930f123b172f8eedf2651f62367cb) motivates distinguishing exact fixed spectral root from nearby defects; [per-component Watson lemma](https://github.com/eliottcassidy2000/math/commit/2472660ac7fe9e6dce3d37b810872b832c15dea0) illustrates that a componentwise analytic property may persist under some factor operations but fail in a single strong carrier. No unresolved log-concavity question or unrestricted Chan-Pak conclusion is settled.

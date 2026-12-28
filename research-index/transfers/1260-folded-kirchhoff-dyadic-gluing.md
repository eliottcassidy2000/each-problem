# Converse-folded spanning trees and the exact dyadic gluing defect

Transfer 1260/5413, chronological index 996/raw997, [Opus March 23 S219](https://github.com/eliottcassidy2000/math/commit/49f6a0f928b75e5b1342646091aa92647a4968e2). The archive uses the simple converse quotient for Tutte and chromatic experiments. Its order-seven 5-colour search timed out, which is not a proof of noncolourability. We instead give a spanning-tree and critical-group gluing law distinguishing the simple graph from the multiplicity-bearing fold.

## Arbitrary involution with a fixed site
Let G be a connected undirected simple graph with involution c and at least one fixed vertex. Write f fixed sites, p paired orbits, N=f+2p, q=f+p. Let Q be the Laplacian of the quotient multigraph with each edge joining distinct orbits assigned its actual multiplicity (number of edges in G). Edges within orbits are not used in Q. Let D be the diagonal matrix of orbit sizes 1 or 2. Choose a representative a_i of each pair, b_i=c(a_i). Let L be the ordinary Laplacian of G, and
  B_ij=L_(a_i,a_j)−L_(a_i,b_j).
This symmetric p by p integer matrix has diagonal deg(a_i)+[a_i adjacent b_i], off-diagonal sign difference. It is positive definite because it represents L on the antisymmetric space, which contains no constant vector.

The exact factorization is
  tau(G) = tau(Q) det(B) / 2^p.
Indeed the orthonormal symmetric orbit vectors turn L into D^(-1/2) Q D^(-1/2); the signed pair vectors (e_a−e_b)/sqrt2 give B. The symmetric block has kernel sqrt(D)1. Its pseudodeterminant is N tau(Q)/prod D, by comparing any principal cofactor to that normalized null vector. Kirchhoff then proves the identity. The simple quotient's tau is NOT tau(Q) in general; in particular the archive's 32159 at n5 is the simple value, whereas the correct weighted value here is 469536.

## Exact integral defect
Write Lambda={x integral: sum x=0}, Lambda+ and Lambda− its invariant and anti-invariant parts. Let K(G)=Lambda/L Z^N. In invariant coordinates y (one per orbit), L acts by D^(-1)Q, and Lambda+ is sum_i D_ii y_i=0. Thus define K+ as that lattice modulo D^(-1)Q Z^q; K−=Z^p/B Z^p. Both are finite. Since one fixed root has weight 1, eliminating it from the weighted zero-sum condition and putting the input root coordinate at zero gives |K+|=tau(Q)/2^p. The two orders multiply to |K(G)|.

The natural addition map
  K+ ⊕ K− -> K(G)
has kernel and cokernel elementary abelian 2-groups of EXACTLY the same rank
  delta = nullity over F2 of B mod 2.
For kernel: if x+y=Lz with x invariant and y anti, then 2x=L(z+cz), 2y=L(z−cz). Hence twice every kernel element is zero. For cokernel, the quotient of Lambda by Lambda+ + Lambda− reads the p pair-coordinate sums modulo 2. It is all F2^p: a fixed site adjusts the total-sum constraint. Its kernel is exactly the lattice sum, since same parity in each pair permits integral half-sum and half-difference. Adding L Z^N reduces the quotient by the image of B mod 2: a column at a fixed site contributes zero (each paired adjacency occurs twice); a column at a pair contributes the corresponding B column, because addition and subtraction agree mod 2. This proves the cokernel formula; equal group orders give the kernel rank. In particular at every odd prime the two natural integral sectors split canonically after localization, and K+ there is the ordinary weighted quotient critical group because D is invertible. At 2, the gluing is measured exactly, not guessed from the determinant.

## Signed forest interpretation
For each pair-to-pair adjacency orbit, add a column e_i−e_j for aligned matching, or e_i+e_j for crossed matching (if both appear, retain both). Each neighboring fixed vertex contributes one anchor column e_i, and an actual edge within an involution pair contributes an anchor of weight 2. These rank-one forms sum to B. Cauchy–Binet counts chosen spanning subgraphs with each component either a singly anchored tree or an unanchored signed unicyclic component with negative cycle product. An aligned/crossed double edge forms a legitimate negative two-cycle. A rooted tree has determinant magnitude 1; an unbalanced unicyclic component has determinant magnitude 2, by leaf elimination and closing the signed cycle. A balanced cycle contributes 0. Thus det B is a positive weighted sum with factor 4 per negative cycle and 2 for each chosen collapsed-edge anchor. This is the missing alternate sector of the fold, not another count of simple quotient trees.

## Exact tournament metagraph census
Here G is the ordinary simple arc-flip graph on tournament classes, c=converse. Exhaustively assign canonical labels by permutation orbits through n7. Compute ordinary adjacency by actual single edge flips, then build Q and B as defined. Bareiss determinants of Laplacian cofactors and B give:
| n | p | tau(simple quotient) | tau(Q) | det B | delta |
|---|---:|---:|---:|---:|---:|
|3|0|1|1|1|0|
|4|1|3|8|2|1|
|5|2|32159|469536|20|1|
|6|22|1842533057725243267210499481|3415906226699616896883859519279464448|4330546438609055406776|1|
|7|184|see exact integer below|see below|see below|26|

At n7 there is a sharp jump from one dyadic gluing bit to 26 despite the same converse operation. Binary elimination gives rank 158 of the 184 by 184 matrix B mod2. In the order-seven census the valuations of (tau(simple quotient),tau(Q),det B,tau(G)) are (1,218,29,63). Tau(G) was obtained by the exact factorization at n7, independently verified against the ordinary cofactor at all n<=6. Exact n7 integers:

tau(simple quotient) = 182517848568774442073617094894683648953645057802503260430254296334278558252628575720548671208407135882769302704046148832407346618865852963292130425946539753586780662982728070953129814238465202597975987885317513406331509431359760257168879069917289812195686699815661428750345291214754329035266188917202659716086

tau(Q) = 2395379632835790922363258171190017510959691314107205792028642779283322616413512440531485665732888509062813891241754480892784843750470233117290194807263381898500198758293268965693208788739760287971515569764630030310462568945589291213500509144301456428086631478710990456554353147409223669078810603647376412586154244821479533095709347559777516739863004123827268998100385212549990187008

det B = 517309030288511037071680587197843846083680425067012010190598223939887957011271993450888108907096507174745206058502397026820524527686785424787351689525564411662192837319536196178975438913101060005536171817739576408947212922388480

tau(G) = 50536505734911823025632272326995994231293283258699479808266539085392565635908193748629870645225632856824808304422593847309539726859756107643599287777566046646561462965620904624276656500563366507893315585039025383389980037927312400828049976464640297739538641631985792748809343834752156180025285859862504147008667374829126883355263107101934900106807428161753660566360818942581477085566707131995132868005988160954825770719018024042109339696777791719297788180370756398027704868629144954696283763044183819899784396263920642854307669034365146644351522428682240

Reproducibility: enumerate all binary orientations n<=7, find each class via S_n images, compute the simple adjacency using mask XOR on each free physical edge, pair each class with the canonical mask of its full converse. For each adjacent pair of distinct orbits add one weight to Q, then subtract aligned/crossed entries of L for B. Use exact fraction-free elimination for cofactors and binary Gaussian elimination for delta. This is no chromatic computation.

Three archive lenses: [Kirchhoff/Hodge marked currents](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/electric_metagraph_20261021_hodge_kirchhoff_determination_consecutive_ports.md) is another literal flux model; [signed divisor grounded cofactor](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/signed_divisor_frobenius_and_grounded_three_plus_one_20261209.md) supplies the rooted versus negative-loop distinction; [two-coordinate Smith gluing](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) separates genuine lattice summands from determinant equality. Parmenides' translation-character Smith law and Gauss's integral dyadic Walsh basis are related but different lattices. No general chromatic or Chan–Pak theorem follows.

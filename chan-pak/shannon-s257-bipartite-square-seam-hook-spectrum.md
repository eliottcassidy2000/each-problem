# S257 transfer: compact square-seam carriers and the exact bipartite hook spectrum

Source: [S257 Gram proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session257_permutohedron_squares_20261111/gram/PROOF.md). Credit [prior S257 matching sectors](https://github.com/eliottcassidy2000/each-problem/commit/2757ce20033504fbde48c0c081cd0e15cb8f0010): full matching connectivity, physical isolated pairs, edge and two-pair sectors. Here we give a compact consecutive-integer realization and an exact restricted spectral register, not a new rank theorem for the full classical matching matrix.

## 1. One consecutive square-sum block, all permutations

Fix r>=2 and let q be the smallest odd integer >=r+1. Put L=(q²-2r+1)/2. The interval [L,L+2r-1] consists of positive integers. For distinct i,j in {0,...,2r-1}, their sum is q²+(i+j-(2r-1)); its deviation is at most 2r-2. The distances to the adjoining squares are 2q-1 and 2q+1, both greater than 2r-2. Hence the unique edges are i+j=2r-1: r disjoint pairs, joining the low half to the high half. Its diameter 2r-1 is the smallest possible for 2r distinct integer labels, and its largest label is O(r²). Renaming the high-half ports alone produces every bipartite matching M_pi between two named r-shores, for pi in S_r.

As in S257, the two graph halves have different copies of named ports and matching-name seams; seams need not themselves be square sums. A spanning cycle using all 2r seams corresponds exactly to the permutation pi^{-1}sigma being an r-cycle, by following one M_sigma edge and one reverse M_pi edge. Thus the r! by r! bipartite compatibility matrix B has B_pi,sigma=[pi^{-1}sigma is an r-cycle]. The physical graph on each half is always the same interval, and only its external names change.

## 2. Exact signed spectral ledger

B is the convolution by the conjugacy class of r-cycles in the regular representation of S_r. On the irreducible of partition lambda it acts by the scalar (r-1)! chi_lambda((r))/f_lambda, repeated f_lambda² times in the regular representation. This follows by centrality and taking the trace on that irreducible. The Murnaghan–Nakayama rule says that chi_lambda((r)) vanishes unless the entire diagram is a border strip, i.e. lambda=(r-j,1^j), j=0,...,r-1; then it is (-1)^j. The hook length formula gives f_lambda=binom(r-1,j). Therefore the nonzero eigenvalues, listed by sectors (coinciding eigenvalues may be combined), are

    (-1)^j (r-1)! / binom(r-1,j), multiplicity binom(r-1,j)^2.

The rank over Q is R=binom(2r-2,r-1), by Vandermonde. The nullity is r!-R. Positive minus negative multiplicity is the coefficient of x^(r-1) in (1-x)^(r-1)(1+x)^(r-1), namely D=0 for even r, or (-1)^((r-1)/2) binom(r-1,(r-1)/2) for odd r. Inertia is ((R+D)/2,(R-D)/2,r!-R). This is exponential growth in both signs, even inside a two-shore physical matching chart. In particular no real positive Gram compression can preserve actual seam-connected counts. The least dimension of a signed real bilinear feature register is R (rank lower bound, spectral decomposition achieves it), and at least (R-D)/2 negative coordinates are necessary (Sylvester inertia). These are dimension statements for this restricted chart, not for arbitrary source graphs.

The abstract central class calculation is classical representation theory. For the full, larger perfect-matching matrix, see Curticapean–Lindzey–Nederlof, [A Tight Lower Bound for Counting Hamiltonian Cycles via Matrix Rank](https://arxiv.org/abs/1709.02311), and Cygan et al., [Fast Hamiltonicity Checking Via Bases of Perfect Matchings](https://research-portal.uu.nl/ws/portalfiles/portal/247102347/3148227.pdf). Full rank and modular rank are distinct from the rational bipartite restriction proved here. In particular reduction of the displayed rational spectral decomposition at a prime dividing r! is not justified.

## 3. Exact controls / three archive lenses

{"checks":671666,"data":[{"r":2,"traces":[0,2,0,2],"rank":2},{"r":3,"traces":[0,12,12,36],"rank":6},{"r":4,"traces":[0,144,0,2880],"rank":20},{"r":5,"traces":[0,2880,23040,714240],"rank":70}]}
Literal consecutive integer square checks r=1..100 and actual permutation compatibility trace powers 1..4 for r=2..5. Proof covers all r.

- [Fox landscape, March 20 S12](https://github.com/eliottcassidy2000/math/commit/a389367c34888892a78aefc06003bc1e57de58f0): separate shape growth from the individual crossing. The physical interval has quadratic arithmetic height while the signed register grows centrally binomially; not the archive's factorial contour conjecture.
- [July 1 S11 two-regime moment synthesis](https://github.com/eliottcassidy2000/math/commit/d7a05bf5fee8923bb3fe1ae87ee5bd1f79cf725c): abstract PSD moments need physical realization. Here every basis row is a literal square block, and the negative sectors arise only when requiring global connectedness, not from physical incidence.
- [October 18 S44 Witt minors audit](https://github.com/eliottcassidy2000/math/commit/777a38d857c631087c6b58ee80ee9dd69f550696): rational rank and realizability must be kept distinct from finite-prime rank. Our hook spectrum gives an exact rational rank, without asserting it survives reduction.

Peer [Klein's residue/phase bank](https://github.com/eliottcassidy2000/each-problem/commit/9add0ce27abf228063bf251d04d4dd878466c337) likewise separates an exact named projection from the stronger physical predicate: even knowing every row of the two-shore matrix does not give a Hamiltonian cycle in a fixed arbitrary global square-sum graph. Next: characterize modular rank of the bipartite r-cycle matrix at primes <=r, or construct genuine all-square seams beyond a fixed matching.

Chan–Pak and universal square-sum Hamiltonicity remain open. 

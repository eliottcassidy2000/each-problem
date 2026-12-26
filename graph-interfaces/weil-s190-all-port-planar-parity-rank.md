# Every planar Hamiltonian boundary has an exact parity rank

Transfer 390/5415, S190. Source: [short planar Hamiltonian interfaces](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session190_constructive_links_20261104/planar/session190-planar/PROOF.md), which proves exact gluing and physical unit probes, and ranks through six ports. We use the classical full matching-connectivity matrix rank theorem from [Cygan, Kratsch, Nederlof, Fast Hamiltonicity checking via bases of perfect matchings](https://arxiv.org/abs/1211.1506), namely rank 2^(m-1) over F2 for perfect matchings on 2m named endpoints (their factorization and permutation submatrix). The planar rank deduction below does not claim priority for the full theorem.

## Smoothing retains all parity rank

Let H be the matching connectivity matrix on all perfect matchings on a linearly/cyclically ordered set of 2m endpoints. H(M,N)=1 iff their multigraph union is one cycle; the parallel pair on two endpoints is a cycle. Let P be the principal submatrix on the noncrossing matchings.

For a matching containing crossing pairs ac,bd with boundary order a,b,c,d, keep every other pair fixed, and replace them by ab,cd or ad,bc. The three row vectors of H sum to zero mod2. Indeed with exterior N and all unchanged edges, one either already has an isolated cycle (then all three totals are zero), or two paths joining the four named endpoints (then exactly two of the three reconnections make one cycle). This uses connectivity, not number of cycles or existence in a physical patch.

Both replacements reduce the total number of crossings in the pairing. To see why they cannot add net crossings with another chord, its original number of intersections with ac,bd is 0,1,2. At zero its ends lie in the same one of the four boundary gaps and both replacements have zero; at one the replacement count stays odd, hence one; at two the replacement count is at most two. The selected pair itself loses its crossing. Thus repeated smoothing terminates, expressing every row as a sum of noncrossing rows. By symmetry the same holds for columns. In matrix language H=R P R^T over F2 with a selector/expansion matrix R on all named matchings. Hence rank(P)=rank(H)=2^(m-1), including m=1. Neither numerical rank nor pair identification uses a planar-versus-nonplanar independence assumption.

## All k boundary ports

A live degree pattern has 2m>0 ones; other k-2m ports have degree 0 or 2. The degree complement determines the matching-connectivity block in the exact archive gluing matrix. After permuting block columns, the formal full planar gluing matrix is a direct sum of copies of P, one for each such degree pattern. Thus its rank over F2 is exactly

    R_k = sum_(m>=1) binom(k,2m) 2^(k-2m) 2^(m-1)
        = ((2+sqrt(2))^k+(2-sqrt(2))^k-2*2^k)/4.

The archive's live-state dimension is Catalan(k+1)-2^k; their difference is the exact nullity of the parity observer. At k=6 the new formula gives 364, agreeing with the first one-dimensional obstruction. It also gives the precise minimum number of linearly independent parity probes required for arbitrary formal profiles, and the archive's physical unit-probe construction realizes each pivot column in a sparse disk exterior. Thus R_k physical exterior probes suffice to recover the entire parity response (not the profile itself). The lower bound is for linear/bilinear gluing or linear parity reads, not unrestricted encodings. This does not give a general Hamiltonicity algorithm or a physical graph realizing every formal kernel vector.

## Exact replay

Recursively enumerate all noncrossing matchings by pairing the first name with each odd-indexed endpoint, then recurse independently on the two complementary intervals. For each pair, test connectedness via union-find. Perform exact binary row elimination. For m=1,...,7, the (Catalan size, rank, number of ones) records are:
(1,1,1), (2,2,2), (5,4,8), (14,8,42), (42,16,262), (132,32,1828), (429,64,13820). This tests 203455 literal matching-pair entries, not a graph enumeration. The all-order proof uses the cited full matching rank and the direct smoothing argument.

Three archive lenses: S176 two-head marked decoder (names versus aggregate), S187 XOR deletion syndrome (binary cancellation), S189 local dyadic precision (distinguishes surviving data from hidden data). The peer's [relative path homology deletion rank](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece) likewise holds the integral and mod-two questions apart. Here smoothing is only binary; integer signed gluing requires a different proof.

# Integral root-switch Laplacian: exact Smith ledger including the deleted orbit

Source: [S79 A000568 root-switch generator](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session79_tournament_enumeration_20261027/README.md). On one actual unrooted tournament of order N, its pointed orbit states give Q=1 m^T with orbit sizes m_i>0, sum m_i=N, r states. Set g=gcd(m_1,...,m_r). This note concerns integral matrices; it does not identify the root-switch graph with the earlier relocation graph.

## Whole marked block
The Smith factors of Q are g and r-1 zeros. Thus at any prime p, the surviving rank-one block is lost precisely if p|g. In a tournament every m_i is odd, so p=2 loses none. More generally p|g iff a Sylow p-subgroup of Aut(T) fixes no vertex: p-free orbit index is equivalent to its vertex stabilizer containing a Sylow p-subgroup, and conjugacy of Sylows then moves a fixed vertex to one for the specified Sylow. This is a statement about global fixed points of the subgroup, not the cycle structure of any particular element. It requires p|N.

Let L=N I_r-Q, the directed weighted rerooting Laplacian. For r>=2 its Smith list is
```
g, N (r-2 copies), 0.
```
For r=1 it is just zero. To prove the list, subtract the first row from every other row, then add all other columns into column 1. The first column is zero and remaining columns have first row (-m_2,...,-m_r) and lower block N I_{r-1}. The first-row entries plus N generate the ideal (g). For 1<=j<=r-1 every j-minor is divisible by N^(j-1), and the minors divided by that factor include N and each m_i for i>=2, so the j-th determinantal divisor is N^(j-1)g. This proves the formula. The quotient thus has one free coordinate and finite torsion of order g N^(r-2), in contrast to rank alone.

## Delete one pointed orbit
Delete row and column i, corresponding to root orbit size m_i. For s=r-1>=2 the reduced matrix has Smith list
```
g, N (s-2 copies), N m_i/g.
```
For s=1 its sole entry is m_i; for s=0 the empty determinant is one. Proof: write remaining weights w. The matrix N I_s-1 w^T has determinant N^(s-1)(N-sum w)=N^(s-1)m_i by rank-one determinant expansion. Each j-minor with j<s has either zero, N^(j-1)(N-sum of j selected weights) for a principal minor, or +/-N^(j-1)w_b for a row/column mismatch of one label b; more mismatches give zero by rank-one defect. Every b can be selected in that mismatch because j<s. Thus the gcd of all reduced j-minors divided by N^(j-1) is gcd(N,w_1,...,w_s)=g. Divide successive determinantal divisors and append the determinant quotient to obtain the stated list. Since g divides m_i, the factors are in divisibility order.

The cofactor is therefore N^(r-2)m_i, an exact integral orbit-sensitive root tariff. Unlike the full block rank, the marked cofactor carries the root weight. Taking the whole direct sum over actual ordinary tournament child classes yields the Smith modules blockwise (sort prime valuations to obtain the global invariant factors). For example the three-cycle's only orbit size is 3: Q=[3], L=[0]. On a hypothetical orbit profile (1,3,3) at N=7, g=1, full Laplacian has factors 1,7,0; deleting a size-three orbit gives 1,21. This example is arithmetic for the block, not an assertion that the profile occurs at seven.

## Structural price
The primitive row Q/g restores rank one over every residue field, but the discarded g is an actual integral defect and must be kept separately. This offers a precise arithmetic read of why S79's F2 rank is faithful, while odd primes can lose entire classes. The old marked divisor-lattice staircase, six-port Petersen signed Gram repair, and A2 root/weight index-three defect are related integral information carriers, not identical graphs. The formula does not avoid enumeration of pointed states, nor solve the unrestricted A000568 recursive symmetry problem.

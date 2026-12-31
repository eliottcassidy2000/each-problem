# Transfer 879 (S35c7): first singular Hamilton transfer, with a linear-nullity family

The [actual archive S35c7](https://github.com/eliottcassidy2000/math/commit/0110a98c1321db9b5853129aceda7a37f58191b0) corrected the parity and multiplicity issues in THM-080 and asked whether det(M) is nonzero beyond the n=5 census. Answer: NO, first at n=6 (strong), and at every n>=6 including all odd n>=7. Here M includes the diagonal of [THM-053](https://github.com/eliottcassidy2000/math/blob/0110a98c1321db9b5853129aceda7a37f58191b0/01-canon/theorems/THM-053-diagonal-signed-position.md), and the off-diagonal omitted-seam definition of [THM-030](https://github.com/eliottcassidy2000/math/blob/0110a98c1321db9b5853129aceda7a37f58191b0/01-canon/theorems/THM-030-transfer-matrix-symmetry.md).

## Literal witness

Take the six-site board B with 0/1 directed adjacency matrix
```
0 0 1 1 0 1
1 0 0 0 1 1
0 1 0 1 1 0
0 1 0 0 0 1
1 0 0 1 0 0
0 0 1 0 1 0
```
Its two shores (0,1,2) and (3,4,5) each form a directed triangle, with cross arcs in both directions, proving strong connectivity. Direct Hamilton enumeration gives H=45, start vector b=(9,9,9,6,6,6) and end vector e=(6,6,6,9,9,9). The full transfer is
```
3 3 3  3  3  3
3 3 3  3  3  3
3 3 3  3  3  3
3 3 3 -3  3  3
3 3 3  3 -3  3
3 3 3  3  3 -3
```
The independent subset inclusion-exclusion calculation produces the same matrix. Thus its kernel consists exactly of vectors supported on 0,1,2 whose sum is zero. Rank 4 follows by restricting to representative site 0 and sites 3,4,5: subtract the first row from each later row to give diagonal pivots 3,-6,-6,-6, nonzero. Both b and e annihilate the kernel.

A source followed by B gives an odd-order 7-vertex example H=45, since every Hamilton path starts at the source. The common kernel persists because signs on the B block are negated and the source-B boundary is the vector b, which annihilates it. Appending any number of transitive singleton sinks likewise preserves the kernel using e. This establishes a counterexample at every n>=6; no assertion of strong odd-order singularity is made here.

## Exact finite census, minimality and unique first type

For every board on n=2..6, enumerate Hamilton paths with depth-first search. For each full path p, add (-1)^i to the diagonal at p_i; for its actual directed adjacent arc p_i->p_(i+1), add the same sign to both off-diagonal positions. The former is THM-053, the latter follows by the omitted-seam bijection in the actual arc direction and then symmetry THM-030. Thus the procedure computes exactly the original M, not the plain endpoint matrix. Compute rank by fraction-free elimination with row pivoting (integer pivots, exact divisions). These were the counts:
```
n  rank distribution      strong subset
2  2:2                    none
3  3:8                    3:2
4  4:64                   4:24
5  5:1024                 5:544
6  4:240, 6:32528         4:240, 6:22080
```
At n=1, M=[1]. The total 33,866 labeled boards are exactly the full search. At n=6 the 240 distinct relabelings of B (enumerate all 6! permutations; orbit size 240, automorphism order 3) all have rank 4. Since exactly 240 labeled boards are singular, this proves a unique first isomorphism type, including every singular strong board at that order. An independent nonexhaustive sample of 48,003 strong seven-site boards gave no singular matrices; this is not an all-board classification.

Replay pseudocode:
```text
for n in 2..6:
  for mask in 0..2^binom(n,2)-1:
    set A[i,j]=bit(mask,next lex i<j), A[j,i]=1-A[i,j]
    M=zero(n,n)
    DFS ordered distinct sites, extend only along A[last,new]=1
    each leaf p:
      for i=0..n-1:
        M[p[i],p[i]] += (-1)^i
        if i+1<n:
          M[p[i],p[i+1]] += (-1)^i
          M[p[i+1],p[i]] += (-1)^i
    count exact rank(M); count strong iff root reaches all in A and A^t
```

## Arbitrarily large exact nullity

In a transitive sum C_1 -> ... -> C_k, every Hamilton path is a concatenation, so the within-block M coefficient is the transfer of that block times the product of every other H and the sign of the total preceding order. The only off-block contributions are at consecutive block seams, and such a seam matrix is the corresponding end-vector times the next start-vector, with sign determined by the position of the last site of the earlier block and scalar product of the other H counts. This is an actual path identity.

For k ordered copies of B, all size six, the signed block factors are + within blocks and - between successive blocks. Therefore M, divided by 45^(k-1), has diagonal blocks M_B and upper off-diagonal blocks -e b^t/45, with lower transpose blocks and all more distant ones zero. Every copy of the two-dimensional kernel lies in the full kernel, giving nullity >=2k. In fact it equals 2k.

To see equality, restrict to the complementary four coordinate directions per block (choose 0,3,4,5), giving Q=3 times the 4x4 matrix with all entries 1 except the three bottom diagonal entries -1, b'=(9,6,6,6), e'=(6,9,9,9). Direct inversion yields b'^t Q^-1 b'=45/2, e'^t Q^-1 e'=15/2, b'^t Q^-1 e'=45/2. Block Gaussian elimination uses pivots Q-lambda b'b'^t, with initial lambda=0. Sherman-Morrison gives
lambda_next = (e'^t (Q-lambda b'b'^t)^-1 e')/45^2 = 1/270 + lambda/[4(1-45lambda/2)].
Writing u=45lambda/2, u_next=1/12+u/[4(1-u)]. The interval [0,1/6] is invariant (the right endpoint maps to 2/15<1/6). Hence 1-u is never zero, every pivot is invertible and the quotient has full rank 4k. Exact nullity is 2k on 6k physical vertices. Adding a transitive source or sink keeps at least this nullity. This is distinct from the peer [paired Pfaffian blindness and polarized Green register](https://github.com/eliottcassidy2000/each-problem/commit/b8ee1b82680ae8ab63b834600bc870f95612bd23): it concerns the Hamilton transfer itself, with rank loss from the actual signed path sum, not a determinant of the skew adjacency.

This disproves the general determinant conjecture from S35c7. It is not a disproof of Chan–Pak, odd-cycle factorization, or a global statement about strongly connected orders beyond six.

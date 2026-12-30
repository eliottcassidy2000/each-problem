# Complete finite-order Cayley tournament classification

Joint deduction: Erdős [odd/integral classification and exact order-eight exceptions](https://github.com/eliottcassidy2000/each-problem/commit/bed81466e26838efe64d39d7601cdd2e2f221397), Hadamard's independent Smith-core and delay argument (Slack archive thread posts 1798626157.918439 and 1798626197.340269), and this independent verification. This is a complete mathematical classification, not a claim about an unsolved LRC or Chan–Pak theorem.

For any tournament skew matrix S on n>=2 vertices let U=(I-S)(I+S)^(-1). Then U has finite order iff, up to permutation and diagonal sign switching, S is one of:

1. a transitive tournament (order n if n odd, 2n if n even);
2. a four-vertex skew conference tournament with four equal nonempty transitive fibers of length l (order 3l when l odd, 6l when l even);
3. the same four-vertex core with transitive fiber lengths a,a,2a,4a in any order (order 30a when a odd, 15a when a even).

The last two are nonintegral and their orders occur only at n divisible by 4. In particular there are no exceptional nonintegral finite Cayley matrices when n=2 mod 4, and the order-eight orders 12 and 30 are the first instances beyond order four.

## 1. The determinant gate and half-integral core

D=det(I+S) is a positive multiple of 2^(n-1) and at least 2^(n-1), by even principal Pfaffians (odd squares) and odd rows. If finite order, det(I+U)=2^n/D is an integer; hence D=2^(n-1) or 2^n. The minimum case is precisely the switching-transitive class as established in the previous note: switch one vertex to source and every size-four Pfaffian of magnitude 3 corresponds to a directed triangle in the remainder. Equality excludes all such triangles. Odd n also has one +1 eigenvalue, so in odd order only the minimum determinant is possible.

Suppose D=2^n. Apply the unimodular row operation R subtracting the first row from all other rows in A=I+S. Write RA=diag(1,2,...,2) C for integral C with det C=2. Then
    2U = 4 A^(-1)-2I
        = adj(C) diag(2,1,...,1) R -2I.
The Smith form of C has all but one invariant factor 1, the final one 2. Hence adj(C) mod2 has rank one. So 2U is integral and its mod2 rank is at most one, and nonzero (if U integral orthogonal it is a signed permutation, necessarily a single n-cycle because its inverse Cayley has no zero off-diagonal entries; det(I+U)=2 contradicts D=2^n). Orthogonality of U gives either a single ±1 entry in an integral row, or exactly four ±1/2 entries in any nonintegral row. All nonzero rows of 2U mod2 are identical, so their common support has four columns. By the same orthogonality argument on columns there are exactly four nonintegral rows and columns. This isolates one four-by-four Hadamard core; all other rows are signed units.

If n>4, take a unit column Ue_j=epsilon e_i. Here i!=j: the Cayley equation (I+S)epsilon e_i=(I-S)e_j would give epsilon=1 if i=j from coordinate i, and then S e_i=0, impossible for n>=2. Coordinate i gives epsilon=-s_ij. Outside i,j one has epsilon s_ki=-s_kj. Switch the two vertex signs so epsilon=-1. Then i->j and their external arcs agree exactly. They are adjacent twins. Contracting them yields D=2 D_contracted: in the I+S matrix their block is B=[[1,1],[-1,1]], their rows toward all other vertices equal r^t, and 1^t B^-1 1=1. Taking the Schur determinant gives exactly the one-vertex contracted matrix determinant times det B=2. Thus D/2^(n-1)=2 stays constant. Repeat until n=4; it cannot stop earlier because four nonintegral rows are required. The core is switching-equivalent to a source plus a directed triangle, the unique four-vertex class with |Pf(S)|=3, and its skew matrix is conference (S²=-3I). Reversing the contractions gives precisely transitive blowups of this core. Induction lifts each switching sign to a newly split twin pair, and replacing a vertex within a transitive fiber by adjacent twins preserves its transitivity. This proves the four-fiber classification for ALL matrices with determinant 2^n, without assuming finite order.

## 2. Four-port delay polynomial

Let lengths l_i>=1, i=1..4, n=sum l_i. For each transitive fiber let B_l=(z-1)I+(z+1)S_trans and w=(-z)^l. From the transitive signed-cycle Cayley matrix,
    det B_l=2^(l-1)(z^l+(-1)^l).
Also (z+1)1^t B_l^-1 1=(w-1)/(w+1). Indeed solving B_l x=1 and subtracting successive rows gives x_(j+1)=-z x_j; the first row reads (z+1)sum x_j-2x_1=1, yielding this displayed ratio. These rational identities extend as polynomial identities after clearing denominators.

The remaining off-diagonal blocks are (z+1)s_ij J. The determinant lemma reduces to the core determinant det(I+S_0 diag(t_i)), t_i=(w_i-1)/(w_i+1). Its principal minors are 1 for every pair and 9 for the full square, so it equals 1+sum_{i<j} t_i t_j+9 prod t_i. Write this as [prod(1+t_i)+prod(1-t_i)]/2+8prod t_i. Multiplying by prod(w_i+1), this becomes 8[prod w_i+1+prod(w_i-1)]. Including the product of the B determinants and dividing by D=2^n gives
    chi_U(z)=(-1)^n/2 [prod w_i+1+prod(w_i-1)].

## 3. Classify integrality via characteristic two

All eigenvalues already have absolute value one, since the matrix is orthogonal. Its rational monic characteristic polynomial is cyclotomic iff it has integer coefficients, by Kronecker's theorem. The delay polynomial is integral precisely when
    prod_i(1+z^l_i)=1+z^n  in F_2[z].
Write n=2^s m, l_i=2^s_i m_i with all odd parts odd. Every primitive m_i-th root in algebraic closure of F_2 is a root of the RHS, so m_i divides m. Multiplicity at z=1 is sum 2^s_i=2^s. At a primitive m-th root the multiplicity on the left is sum over i with m_i=m of 2^s_i, and on the right it is 2^s. Therefore ALL m_i=m (if m=1 this is automatic). Splitting a power of two into four positive powers of two has only the balanced leaf pattern (l,l,l,l) and the unbalanced pattern (a,a,2a,4a): combine the smallest pair repeatedly (they must have even multiplicity), reversing a binary splitting tree with four leaves. Both patterns give the required characteristic-two identity.

In the balanced case t=(-z)^l, delay polynomial is (t²-t+1)^2=Phi_6(t)^2. In the unbalanced case t=(-z)^a it is t⁸-t⁷+t⁵-t⁴+t³-t+1=Phi_15(t). (The displayed general formula directly expands to these polynomials.) Because U is diagonalizable, its order is the lcm of root orders. In the balanced case maximal root order is 3l for l odd (z^l a primitive cubic root) and 6l for l even. In the unbalanced case it is 30a for a odd and 15a for a even (primitive 15th roots with the sign dictated by a). In both cases a primitive root of the indicated maximal order is among the roots, proving exactness, not just an upper bound.

This independently verifies Hadamard's complete classification and explains the explicit order-eight census in the prior transfer. The argument uses only integral Smith rank, orthogonal support geometry, the determinant lemma, Pfaffians and dyadic multiplicities.

Archive links: [integral cyclic Smith lines](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9); [transitive-fiber chain contraction](https://github.com/eliottcassidy2000/each-problem/commit/e309e1bab53266bc799052720562a73fa5e9e798); [named four-tile contact](https://github.com/eliottcassidy2000/math/commit/ee2db660a0572426787cd9e4f82c640869a2784b). The separation is between the literal matrix and its unmarked spectrum, not a proof of a conjecture about runner phases.

## 4. Exact labelled census (all n)

Hadamard's further intrinsic-fiber argument (archive post 1798626222.689289) is also exact. Two vertices i,j are switch-twins when S_ki S_kj is constant for all outside k. In a conference blowup no pair from different core fibers qualifies: the two other core sites give opposite product signs since S_0^t S_0=3I. Within one fiber, adjacent vertices qualify; nonadjacent ones have a between-vertex of opposite product sign to an outside-fiber vertex. Thus the connected components of the switch-twin graph are precisely the four fibers (including singleton fibers); they are intrinsic under both relabeling and switching.

For fixed unordered sizes with length multiplicities m_r, the number of partitions of labels is n!/(prod_i l_i! prod_r m_r!). On the fixed four blocks there are 16 labeled conference boards (normalize one site to source, choose one of the two remaining directed triangles, and undo eight switches). Each fiber has l_i! transitive internal orders. There are 2^(n-1) global switches. Exactly eight representations produce the same final board, because a switch preserving cross-block constancy must be constant on each fiber, and such switches preserve the conference and all internal transitive orders. Therefore the total for a given unordered length multiset is
    2^n n! / prod_r m_r!.

Consequently the exact number of finite-order Cayley labeled tournaments is
    2^(n-1)(n-1)! + 1_(4|n) 2^n n!/24 + 1_(8|n) 2^(n-1) n!.
The uniform and unbalanced terms have distinct structural fibers and neither is switching-transitive. This recovers the 645120, 430080 and 5160960 counts separately at n=8. The proof was also independently audited by Ramanujan (archive post 1798626241.058299).

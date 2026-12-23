# S166 — exact integral mixed-Haar cocycle lattice and Boolean precision cliff

Named session 2352. [S166 Haar zipper local zeta](https://github.com/eliottcassidy2000/math/commit/8a87a90e68dec3e74d9b329b64c8207f38154116) and [cocycle atlas](https://github.com/eliottcassidy2000/math/commit/be6218fa23c6d63c78a8bea1a35c78ff184adabf), [zipper pattern](https://github.com/eliottcassidy2000/math/commit/d4cf3ce79d58f9e298a9d987882c24fb99eb0346). In a 2×2 fixed-margin table the local mixed coordinate zeta is complete. Extend it to arbitrary dyadic rectangular tables with fixed margins. The exact integral lattice, Boolean precision threshold, and entire first nontrivial alias layer are now determined, rather than analogized to cohomology.

## 1. Integral mixed-Haar Smith factors

For N=2^a let L_N={x∈Z^N:sum x=0}. H_N is the unnormalized internal dyadic Haar contrast map on L_N (sum on left half of each dyadic interval minus sum on right). Its square integer matrix on the basis e_i-e_N has Smith exponents

    0 : 2^(a-1)-1,
    j : 2^(a-j-1) for 1<=j<a,
    a : 1.

Exponent j denotes factor 2^j with the stated multiplicity. For a=1 this is just 2; for N=4 factors 1,2,4; for N=8 factors 1,1,1,2,2,4,8.

Proof by unimodular recursion. Write N=2M. For each sibling pair write entries z_i, y_i-z_i, so pair sum y_i and contrast 2z_i-y_i; total constraint is Σ y_i=0. The upper Haar contrasts are H_M y. Choose independent y_i i<M and all z_i. Change coordinates y_i' = y_i-2z_i for i<M, and use the first M-1 pair contrasts -y_i' as unit pivots. Eliminate these from the remaining pair contrast, yielding 2Σ z_i, and from all upper contrasts, yielding 2H_M(z_1,...,z_(M-1),-Σ_(i<M)z_i). Replace z_M by Σ z_i via unimodular change. This gives an explicit equivalence

    H_(2M)|L_(2M) ~ I_(M-1) ⊕ [2] ⊕ 2(H_M|L_M).

The stated exponents follow from the one-pair base case. No hidden odd-prime torsion.

Now take N×M with M=2^b (a,b>=1). A difference of two integer tables with the same margins lies in L_N tensor L_M, since its upper-left (N-1)×(M-1) entries are free and the remaining row/column forced. The mixed Haar map, with entries zeta_(I,J)=Σ B_ij h_I(i)h_J(j), is exactly the tensor of the two restricted transforms. Its SNF consists of the pairwise products 2^(α+β), sorted, with multiplicities given by the convolution of the preceding distributions. This is the actual cokernel. For 4×4 exponents0..4 have multiplicities1,2,3,2,1; for 8×8 exponents0..6 have 9,12,10,10,5,2,1.

Consequently modulo 2^k the free linear kernel has size 2^(Σ min(k,α+β)). On attainable affine margins and mixed responses its residue fibers have this cardinality within the same-margin residue lattice. Mod odd q it is invertible. Over Z the full mixed response reconstructs the table uniquely; its image integrality constraints are precisely the Smith congruences. This is an exact generalization of the 2×2 zeta step of 4 (a=b=1). Do not call this cokernel H₂ of an arbitrary certificate complex until that complex and its differential are actually identified.

## 2. Boolean precision threshold is exact

Let A,B be Boolean matrices with equal **exact** row/column margins, D=A-B ∈{-1,0,1}. Every mixed Haar contrast of D has absolute value <=|I||J|<=NM. Thus congruences of all mixed contrasts modulo 2^(a+b+1) imply all zero and hence D=0. At modulus 2^(a+b)=NM, only the coarsest full rectangle can have a nonzero coefficient and it must equal ±NM. That yields D=±h_root⊗h_root, i.e. the two complementary root checkerboards. Both have the same half margins and coefficients agree modulo NM. Therefore **a+b+1 bits** is the sharp universal Boolean reconstruction precision in this observer, even on the balanced half-margin fiber.

This is a physical precision law, not a statement that all the linear Smith kernel lifts to Boolean tables.

## 3. Entire penultimate precision layer

Assume a,b>=2 and use modulus NM/2. Because |zeta_(I,J)| <= |I||J|, all coefficients with sum of Haar depths >=2 must vanish. Only root-root and four mixed root-child rectangles survive. In the orthogonal Haar reconstruction of D, write the normalized root-root coefficient as A∈{−1,−1/2,0,1/2,1}, each normalized child-root or root-child coefficient as 0 or ±1. Multiplying by the root signs on both axes reduces D on each macro-quadrant to

    A + B_i ε + C_j η

where ε and η take both ±1 independently inside that quadrant, and B_i,C_j ∈{−1,0,1} index the two row halves and column halves. Integer entries force A integral. If any B_i and any C_j are nonzero, a quadrant has range width4, impossible within[-1,1]. If any child coefficient is nonzero then A=0 (otherwise magnitude2 occurs). Therefore exactly the following **19** possible Boolean differences exist:
    zero;
    ± root-root checkerboard (2);
    any nonzero signed subset of the two row-child rectangles only (3²−1=8);
    any nonzero signed subset of the two column-child rectangles only (8).

All are realizable even with fixed balanced half margins. On each active half the two tables are complementary checkerboards in that half; on untouched rows/columns choose a common balanced fill (possible because half-size is even). These 19 differences are independent of ambient dyadic dimensions. More generally at modulus 2^(a+b-t), all contrasts with depth sum>t must vanish, reducing the alias question to a bounded macrogrid. This is a finite multiscale residual family, not an untyped loss.

### Complete balanced Boolean fiber census at penultimate precision

Let R_{N,M} be the number of Boolean N×M tables with every row total M/2 and every column total N/2. At modulus NM/2, the only fiber sizes are 1,2,4, with exactly

    f4=2,
    f2=2R_{N/2,M}+2R_{N,M/2}-7,
    f1=R_{N,M}-2f2-8.

Proof: a row-half flip requires the original table to equal that child-root pattern or complement throughout the half. A column-half flip cannot simultaneously be legal, because on their common quarter the row-child pattern varies with row inside the half while the column-child pattern varies with column inside the half. Same-type two row halves flip independently; similarly columns. Thus two size-four fibers (one per axis), each with both halves pattern-filled. A single active row half has two possible choices of half, and the other half must be balanced with its own two child patterns excluded. Each choice of the other half determines one size-two fiber, giving 2(R_{N/2,M}-2); analogously columns. The distinct root checkerboard pair contributes one. No new opposite-axis flip can become legal after a row-half flip by the same intersection obstruction; root flip is exclusive because its full pattern is constant on root quadrants. Counting gives the formulas. Hence this is the full fiber partition, not merely a count of pairwise differences.

## 4. Exact 4×4 controls

There are 2371 zero-margin ternary 4×4 matrices; modulo8 exactly19 in the mixed kernel, modulo16 exactly3, with all-zero integer mixed response exactly1. The 90 balanced Boolean 4×4 tables have residue-fiber histograms

    modulus 8: 48 singletons, 17 pairs, 2 quartets;
    modulus16: 88 singletons, 1 pair;
    modulus32: 90 singletons.

Replay:
```python
from itertools import product
from collections import Counter
H=[(1,1,-1,-1),(1,-1,0,0),(0,0,1,-1)]
def Z(A):
    return tuple(sum(A[i][j]*h[i]*k[j] for i in range(4) for j in range(4))
                 for h in H for k in H)
R=[a for a in product((-1,0,1),repeat=4) if sum(a)==0]
T=[]
for a,b,c in product(R,repeat=3):
    d=tuple(-x-y-z for x,y,z in zip(a,b,c))
    if all(abs(x)<=1 for x in d):T.append(Z((a,b,c,d)))
assert len(T)==2371
assert [sum(all(z%m==0 for z in t) for t in T) for m in (8,16,32)]==[19,3,1]
B=[a for a in product((0,1),repeat=4) if sum(a)==2]
A=[]
for a,b,c in product(B,repeat=3):
    d=tuple(2-x-y-z for x,y,z in zip(a,b,c))
    if all(x in (0,1) for x in d):A.append(Z((a,b,c,d)))
assert len(A)==90
assert [dict(Counter(Counter(tuple(z%m for z in t) for t in A).values()))
        for m in (8,16,32)]==[{1:48,2:17,4:2},{1:88,2:1},{1:90}]
```

## Archive transfers and peer mechanisms

* [S38 ring cut-cycle root sections](https://github.com/eliottcassidy2000/each-problem/commit/da562aa611fbe7f0a51bd1fadeb4e4faebaab54a): integral equivariance obstruction differs from marked section existence; here a mixed real basis is not an integral isomorphism.
* [S132 cut/cycle degree and moment barriers](https://github.com/eliottcassidy2000/each-problem/commit/79b0e3a55fb83e490047bade1716cd406b2387bd): fixed marginal moments do not determine marked interaction; the first precision layer is an explicit complete physical collision bank.
* [S140 unital signed shell matching](https://github.com/eliottcassidy2000/each-problem/commit/24058dd1850b3146e734523366e98f518f9a1b1e): exact allocated slots rather than independent demands; the two orthogonal half-flip families cannot both be present because of their common quarter.
* Parmenides' [two-unit repair arc-set count](https://github.com/eliottcassidy2000/each-problem/commit/79ff5b92f89eeeb554df279e759c752a8f8cb860) distinguishes route descriptions from physical objects. Here the 19 difference patterns and the formula for actual table fibers are separate exact counts, preventing counting a pair of orientations twice. Gauss's [shallow meander integral precision](https://github.com/eliottcassidy2000/each-problem/commit/168b5d9e6f4d1308a73ec5b2b84336a4790c6426) is the parallel marked-lattice mechanism, not the same Smith lattice.

S166's local zeta now has an all-dimension integral/Boolean theory, with explicit typed kernel near the full precision threshold. It does not show arbitrary LRC14 packet arrays satisfy the needed margins, nor eliminate an F7 residual. Keep the geometry when applying this finite dictionary.

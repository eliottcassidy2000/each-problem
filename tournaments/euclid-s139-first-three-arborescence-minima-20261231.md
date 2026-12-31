# S139: the first three total out-arborescence counts at every order

Historical source [mac-mini S139, THM-1580](https://github.com/eliottcassidy2000/math/commit/e970b948dc72219df144bdde7fb7db9893613e76) left the transitive minimum as a finite-data conjecture. The [2025 paper by Bandekar, Csikvári, Mascuch, Tárkányi, Telekes, Tóthmérész, Theorems 1.4 and 1.7](https://arxiv.org/html/2409.17893v1#S1.SS1) already proves the minimum. Their theorem uses in-arborescences, with outdegree d_i; by conversing the tournament it gives our out-arborescence total A(T) at least
( prod_i (d_i+1) + prod_i d_i ) / n
for the indegrees d_i. Published source [EJC 32(4), P4.65](https://doi.org/10.37236/13517). We use this theorem as an external, credited input, not claim priority for it.

**Deduction.** For n>=4 the three smallest DISTINCT values of A(T) and their unique isomorphism types are
1. (n−1)! : TT_n;
2. (n−1)!+(n−3)! : TT_{n−3} ordinal-sum C3;
3. (n−1)!+(n−1)(n−4)! : TT_{n−4} ordinal-sum C3 ordinal-sum singleton.
For n=3 the two values 2 and3 agree with the first two formulas. The orientation convention matters: reversing arcs moves the source/sink position, whereas the published allarb counts in-arborescences. This is an independent deduction from the published theorem, not a claimed fresh proof of its entire inequality.

## Score-majorization gate

Sort indegrees d_1<=...<=d_n. Every ascending prefix obeys sum_{i<=j}d_i>=binom(j,2), because the internal arcs of that prefix contribute exactly binom(j,2) indegrees and all outside indegrees are nonnegative; total is binom(n,2). The vector (0,1,...,n−1) thus majorizes d, and strict concavity of log(1+x) gives prod(d_i+1)>=n!, uniquely equal only for that vector. Its tournament is transitive by peeling the indegree-zero vertex. This recovers the known minimum.

For a nontransitive score vector, let k be the FIRST index with d_k != k−1. Then d_k>=k and d_{k+1}>=k, so prefix excess above the transitive vector is >=1 at both k and k+1. Necessarily k<=n−2: if only two degrees remain, monotonicity and the fixed sum make the first excess impossible. Let B_k be the transitive vector with entries (k−1,k,k+1) replaced by (k,k,k). All its prefix sums agree with the transitive sums except a +1 at k and k+1. Thus B_k majorizes d and strict concavity gives
prod(d_i+1) >= n! * (k+1)^2/[k(k+2)]
= n! [1+1/(k(k+2))].
In particular A(T)>=(n−1)!+(n−1)!/[k(k+2)].

## Second level

If k<=n−3 and n>=4, the bound exceeds (n−1)!+(n−3)!, since
(n−1)!/[(n−3)(n−1)] = (n−2)(n−4)! > (n−3)!.
If k=n−2, peel the first n−3 vertices inductively by indegree zero. The last three form C3: the only remaining nontransitive 3-tournament. This uniquely gives TT_{n−3}⊕C3 in the out-arborescence convention.

For p=n−3>=1, the ordinal-sum determinant is (p−1)! det(pI+L_C3)=(p−1)![(p+1)^3−1]. Since (p+1)^3−1=p(p+1)(p+2)+p, its value equals (n−1)!+(n−3)!. The separate n=3 C3 has exactly three rooted trees.

## Third level

For k<=n−4, which only occurs at n>=5, the lower bound strictly exceeds the proposed third value, because
(n−1)!/[(n−4)(n−2)] = (n−1)(n−3)(n−5)! > (n−1)(n−4)!.
We already settled k=n−2. For k=n−3 peel the first n−4 vertices, leaving an indegree-positive four-tournament. The only such nontransitive class with min indegree1 is either C3⊕singleton or the unique strong C4 tournament. To see this without a full census: if there is a proper SCC, the source SCC has no indegree-zero vertex, so must be a directed triangle, leaving a sink singleton. If strong, every indegree lies in {1,2}, two of each; choosing any Hamilton directed 4-cycle, the two chords give the unique strong class up to rotation (the four chord choices are cyclic rotations). For p=n−4>=1 their shifted Laplacian determinants are respectively
p^4+6p^3+12p²+9p and p^4+6p^3+13p²+10p.
The latter is strictly larger (difference p²+p). These formulas follow directly for C3⊕singleton from block triangularity and for strong C4 using trace=6, e2=13 (no 2-cycles), zero determinant, e3=10 (sum of four rooted minors, or the literal triangular/chord matrix). On the standard C4 with cycle 0→1→2→3→0 and chords 0→2,1→3, the four rooted out-tree counts can be recomputed directly from the named indegree Laplacian; only their sum is used.

The first determinant yields
(p−1)! (p+3)[(p+1)^3−1]=(n−1)!+(n−1)(n−4)!.
At n4, p=0, directly compare the rooted totals 9 and10. Thus the third class is unique and the second-to-third gap is 2(n−4)!.

The odd-order maximum regularity question of Bandekar et al. also has a later primary preprint [Liu–Xu, arXiv:2610.25886](https://arxiv.org/abs/2610.25886); no reproof of its claim or general even maximum is asserted here. The source's separate [Rosetta shear receipt](https://github.com/eliottcassidy2000/math/commit/d3eaeef382ff9a1e951c44441f7097c30b1d12d0) is read with its explicit finite-data and OEIS limitations.

This connects the literal SCC-padding mechanisms of Nemenyi's recent fixed-H cut census to a different determinant invariant: the two first nontransitive positive gaps are adjacent positions of one directed triangle in a transitive ordinal tower, not a numerical prime split.

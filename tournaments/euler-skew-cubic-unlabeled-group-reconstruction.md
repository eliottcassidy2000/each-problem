# The unlabeled skew moment tensor recovers the odd abelian group

Let G be a finite abelian group of odd order n, S a uniform skew set, and X_a=|S∩(S+a)|−(n−3)/4. Direction indices are classes [a]={a,−a} with a≠0. The full centered third-moment tensor, given up to simultaneous permutation of these indices, determines G up to isomorphism. It does not identify a particular S.

The [all-directions covariance](https://github.com/eliottcassidy2000/each-problem/commit/897182082a3b574c053f7cd62dba1abd34bcc26c) supplies the Walsh representation. The [distinct-direction cubic](https://github.com/eliottcassidy2000/math/commit/233de5986b0eb340af1c3533d01b7287cbde0160) recognizes signed resonances. The [named d,2d cubic](https://github.com/eliottcassidy2000/each-problem/commit/81f1ec61f01a0cca8a6b19b2237e79e77a18a1a4) and [two-state transfer](https://github.com/eliottcassidy2000/math/commit/e8648f9e8b7d1f2e6d26e46a49ffe0006790ca60) take the doubled direction as input. The new piece below finds it with no such label.

## Find doubling without a label

For [a]≠[b], E[X_a² X_b]=(n−5)/8 if [b]=[2a], and −1/4 otherwise. A row with no hit means [2a]=[a].

Indeed each Walsh edge has signed coefficient ±1/2; only triangles of edges on distinct antipodal site classes survive in the third moment. Follow the two consecutive a-edges first. Choose a signed lift of their first site so that the first step is −a. The second step must also be −a, because the other choice would repeat the first site. The lifted sites are u,u−a,u−2a. The closing b-edge gives a positive triangle precisely when its step closes at u, requiring [b]=[2a]; a negative one closes at −u. These signs agree with the product of edge signs, by antisymmetry of the lifted site signs.

For [b]=[2a], there are n−5 allowed choices of u: exclude 0,a,2a,a/2,3a/2 for a zero site or an antipodal collision. The excluded sites are distinct because [2a]≠[a]. Traversing the a-edges in reverse and negating lifts pairs u with 2a−u, leaving (n−5)/2 triangles. In the negative case u=(2a±b)/2; the two choices are the same triangle by reversal and negation. They give a valid triangle except if [b]=[2a] (a zero endpoint), since every other zero or antipodal collision requires b=0 or [b]=[a]. Thus there is exactly one negative triangle in the non-hit case and none in the hit case. Each triangle is counted twice by choice of assignment of the two a-factors, giving the displayed values. For completeness, the diagonal value E[X_a³] is (n−3)/8 if 3a=0 and zero otherwise, by summing the repeated row against the fixed total Σ_b X_b=0.

## Recover the group type

Adjoin the index [0]. Recover the unordered two outputs {[a+b],[a−b]} for each pair of direction indices:
- For distinct nonzero inputs, a candidate c distinct from both appears exactly when E[X_a X_b X_c]=(n−7)/8, by the distinct-direction resonance theorem. The alternative value is −1/2.
- The candidate [a] appears exactly when [b]=[2a], read from the row with a repeated; the test for [b] exchanges the two inputs. The two outputs cannot coincide for nonzero inputs in odd order.
- For equal inputs read [0],[2a]; for a zero input return the other input twice.

Starting at [0],[a], repeatedly combine the current [ka] with [a] and remove the known preceding [(k−1)a] from the output multiset. This obtains [(k+1)a]. The first return to [0] is exactly the order of a. Each nonzero class represents two elements of that order. For every prime p and exponent j, the number of elements whose order divides p^j is |G[p^j]|. Its logarithm to base p is the sum of min(j,e) over the cyclic p-power factors C_(p^e). Consecutive differences give the numbers of factors with e≥j, reconstructing the abelian group type. The degenerate n=1 case is the empty tensor.

Degree three is sharp among full moment tensors: C₉ and C₃×C₃ have identical first and second moment arrays by the covariance law. Their double-direction maps differ: all four classes fix in C₃×C₃, but only one does in C₉.

The repeated-index calculation was verified by direct integer enumeration on 1,148 ordered repeated entries covering cyclic orders 3 through 25 and the products C₃×C₃, C₃³, C₃×C₉, C₅×C₅. No claim about path homology or the separate progression-free return problem follows.

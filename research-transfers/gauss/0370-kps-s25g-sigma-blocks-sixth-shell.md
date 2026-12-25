# Transfer 370 — KPS S25g: all-order named sigma patterns and next two coefficient shells

[Source S25g](https://github.com/eliottcassidy2000/math/commit/d8f3d98a2b1440b68565bbca07f06cdfa0918ecc) asks for an algebraic proof of the consecutive and separated four-edge patterns, gap independence and the general next coefficient. We give the full marked-pattern identity and both four- and six-skew-factor shells.

Use s=(A-A^T)/2 and W_U(r)=sum of products of (r+s) on Hamilton orders. Let g_U=W_U(0) for nonempty U. Fix any set J of selected consecutive-position edges among the n-1 positions in a path ordering. Define sigma_J=sum over all permutations of the product of s along these selected edges.

Each maximal run of selected edges gives a named block of consecutive vertices; all other sites are singleton blocks. If any run has odd edge length, reverse its ordered vertex block: an odd number of skew signs change, so sigma_J=0. Otherwise the nontrivial blocks have odd sizes l_1,...,l_b>=3 in their literal positional order. Put m=sum l_i. Then

  sigma_J=(n-m)! sum_(U_1,...,U_b pairwise disjoint, |U_i|=l_i) product_i g_(U_i).

Proof: choose the ordered supports, sum their respective internal path products independently, and permute the remaining n-m sites in the unmarked positions. Thus the value depends only on the ordered list of run sizes (indeed its multiset), not the gap lengths. This proves gap independence for every order, not only n=9. For an ordered run-length list with total 2j selected edges and b runs, the number of placements is binom(n-2j,b) (distribute the nonselected edges with an obligatory single gap between runs). This is the literal position-pattern version of the cut-block transform in Transfer 369.

## Four-skew-factor shell, n>=5

Write c_j for directed simple cycle counts and d33 for unordered vertex-disjoint triangle pairs. With C(n,k)=binom(n,k), interpreted as zero outside its range, the two surviving patterns are:
- one run of four edges: (n-5)! [C(n,5)-C(n-3,2)c3+2c5];
- two runs of two edges (any separation): (n-6)! [C(n,3)C(n-3,3)/4-2C(n-3,3)c3+8d33] when n>=6.

Summing or directly partitioning the unmarked blocks gives the exact coefficient
  w_(n-5)/(n-4)! =
 C(n,5)+C(n,3)C(n-3,3)/8
 -(C(n-3,2)+C(n-3,3))c3+2c5+4d33.
At n=7 this reproduces S25g's two sigma values and w2 exactly, while proving all-n independence.

## Six-skew-factor shell, n>=7

Let d35 count disjoint triangle/pentagon pairs, d333 unordered disjoint triple sets of triangles. The only block excess-six types are 7, 5+3, 3+3+3. Sum the local polynomials
 g3=-1/2+2c3,
 g5=1-c3+2c5,
 g7=-17/4+2c3-c5+2c7-2d33
 on disjoint supports. The resulting general coefficient is

  w_(n-7)/(n-6)! = V7+V53+V333,
  V7 = -17 C(n,7)/4 +2 C(n-3,4)c3 - C(n-5,2)c5
       +2c7-2 C(n-6,1)d33,
  V53 = -C(n,5)C(n-5,3)/2
        +[2C(n-3,5)+C(n-3,2)C(n-5,3)/2]c3
        -C(n-5,3)c5-4C(n-6,2)d33+4d35,
  V333 = -C(n,3)C(n-3,3)C(n-6,3)/48
         +C(n-3,3)C(n-6,3)c3/4
         -2C(n-6,3)d33+8d333.

Each coefficient counts unmarked supports containing the named cycles. For example the -4C(n-6,2)d33 term chooses which of two disjoint triangles is in the five-block and the two remaining vertices of that block. The other terms follow by the same disjoint support choices. No six-site overlap conjecture is needed.

At n=9 the result simplifies to the previously requested new shell:
  w2 = 6[-440+77c3-10c5+2c7-20d33+4d35+8d333].
The two general formulas were checked by direct skew-path polynomial subset DP and independent cycle/packing DP on 150 sampled tournaments, orders 7 through 11, 30 at each order. The proofs are symbolic; sampling is just replay.

Three archive lenses: [{2,4,8} Bott-period tile](https://github.com/eliottcassidy2000/math/commit/83abc11ca2776d2b77a125ff28c6454bea624a84) is a parity-grade analogy, not a Bott theorem for tournaments; [Schur triple versus additive-energy detector](https://github.com/eliottcassidy2000/math/commit/6ead4497ab9b91ff864cd1856f3bd937f056cefd) likewise distinguishes marked triple from pair aggregate; [covering-min dual obstruction](https://github.com/eliottcassidy2000/math/commit/68215b37e3fe54434bd7edd640a20c21096c54d1) insists on separating the mechanisms before adding them. The [five-site overlap coefficient](https://github.com/eliottcassidy2000/each-problem/commit/d0805dd044e54e71a1334292dc6168d4a971d1c1) likewise counts named physical supports, whereas the present shell reads only disjoint odd cycle packs at the specified excess. No extremal Hamilton theorem follows.

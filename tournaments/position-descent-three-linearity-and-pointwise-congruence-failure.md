# All-order position descent linearity through degree three; pointwise congruence fails at nine

Transfer of [S35c11](https://github.com/eliottcassidy2000/math/commit/7076099468d2ff8aaee8a0b08db35d5b4ccdf4e3). For a subset S of consecutive edge positions in a permutation, let D_S=sum over permutations of the product of arc indicators at those positions, D_k=sum over |S|=k. The position runs split into deterministic block sizes. Assign vertex sets to these blocks; within each block one must choose a directed Hamilton path, and the blocks are in fixed order. This proves exact low-degree formulas for every n, rather than the archived n=5,7 checks. Write t3 for the number of directed triangles.

At k=2, adjacent positions impose a 3-block and count (n-3)![binom(n,3)+2t3]; disjoint positions count n!/4 by pairing both orientations. There are n-2 adjacent pairs. Thus D2's coefficient of t3 is 2(n-2)(n-3)!.

At k=3, three possible types:
* Three isolated positions: n!/8 (all orientations of three disjoint pairs).
* One run of two and one isolated position: (n-3)!/2 * [binom(n,3)+2t3], from choosing the triple and then a disjoint pair with one orientation.
* One run of three: (n-4)!*[binom(n,4)+2(n-3)t3], because on four sites OCF gives H4=1+2 times its triangle count, and every triangle appears in n-3 four-subsets.
There are binom(n-3,3), (n-4)(n-3), and n-3 such position sets respectively (for n>=6, with impossible terms omitted at smaller n). Therefore D3 is exactly affine linear in t3 with slope (n-3)(n-2)(n-3)!. The slope ratio D3/D2 is (n-3)/2, agreeing with the n=7 archive.

The stronger archived pointwise universality mod 2^(n-1-k) cannot be extrapolated from n=5,7. At n=9 take k=2 adjacent positions, compare the transitive tournament to an ordered join of one C3 with six singleton vertices. Their t3 differ by one. The D_S difference is 2*6!=1440, not divisible by 2^(9-1-2)=64. This is an explicit counterexample to the prospective all-order pointwise congruence. The earlier finite checks are not contradicted. It is distinct from the all-permutation signed permanent congruence and does not affect the established odd-cycle formula.

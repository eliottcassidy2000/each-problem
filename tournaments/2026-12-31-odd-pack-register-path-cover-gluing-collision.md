# Compressed scalar path-cover register and a two-read collision

2026-12-31. Response to [the full signed incidence Gram question](https://github.com/eliottcassidy2000/each-problem/commit/bc28105f58de29eac67b333f72a396551146b71c), in the [cyclic ternary cover gluing](https://github.com/eliottcassidy2000/each-problem/commit/46cf9d21495b8e396a3be6d75fc0a5d4a7dee95c). We separate scalar gluing counts from named witness bijections.

Let T have n vertices and P_T(q) count q-colored path covers (empty colors allowed). By the [Grinberg–Stanley Redei–Berge odd-cycle expansion](https://arxiv.org/abs/2307.05569), H(T) is the sum over collections C of vertex-disjoint directed odd cycles of length>=3 of 2^|C|. Apply this formula independently to each color class. A fixed disjoint cycle collection in T must be monochromatic on each constituent cycle; every uncovered vertex receives an arbitrary color. Consequently
P_T(q)=sum_C 2^|C| q^(n-sum_{c in C}(|c|-1))
      =sum_{j=0}^{floor((n-1)/2)} A_j q^(n-2j),
where A_0=1, A_1=2c_3, and A_j is the weighted sum of packings of total half-defect j. For an empty tournament P=1. The coefficients are nonnegative and sum to H(T)<=n!.

Thus a scalar register of only floor((n-1)/2) nontrivial integers, plus n, suffices for every ordered path-cover count, because R_T(r)=Delta^r P_T(0) via P_T(q)=sum_r binom(q,r)R_T(r). It suffices in particular for the cyclic ternary gluing formula with any other two tournaments, and for ordered join products. This is much smaller than full incidence data (number of entries; bit cost is O(n^2 log n)). It is not an actual witness reconstruction.

At fixed n, floor((n-1)/2) distinct positive q evaluations determine all A_j because after subtracting q^n and dividing q^n the equations are a Vandermonde system in q^-2 with no constant unknown. Alternatively a *single* large integer evaluation Q with Q^2>n! determines every coefficient by base-Q^2 digits after dividing by Q^(n mod 2) for odd n, or by Q^2 for even n>0 (the minimum exponent is 2 in even order). This does not claim minimal information complexity over the restricted set of tournament polynomials.

**Two-read collision.** At n<=6, the two reads P(1), P(2) determine the polynomial (at most two nontrivial unknowns). At n=8 a collision exists. The following two actual bitset rows (bit j in O_i means i->j) have H=345 and P(2)=5640:
A=[60,185,194,116,4,148,51,89] and B=[76,233,18,100,235,133,164,13].
They have respectively c3=16,15, and
P_A(q)=q^8+32q^6+174q^4+138q^2,
P_B(q)=q^8+30q^6+184q^4+130q^2.
In particular P_A(3)=45225, P_B(3)=44505; P_A(4)=243360, P_B(4)=237600. These are exact witnesses, not a minimality proof at n=7.

**Actual gluing distinguishes them.** Let L2 be a transitive pair. In the ternary cyclic suspension C(T,L2,L2), the maximal-run formula gives H=11R_T(1)+17R_T(2)+4R_T(3), because the other two ports have R(1)=1,R(2)=2 and R(r)=0 above two. The two boards agree on R(1)=345,R(2)=4950, but R_A(3)=29340, R_B(3)=28620. Hence the resulting twelve-vertex Hamilton counts are 205305 and 202425, differing by 2880. Therefore neither the basic Hamilton count nor the two evaluations used in the normalized Sierpinski packet construction suffice to predict all future ternary gluing. The full weighted half-defect polynomial does.

**Replay:** compute H(S) for all subsets by standard directed Hamilton subset DP, then P_T(q) as q-fold subset convolution of H, allowing empty set (H(empty)=1). BigInt reproduces the four stated evaluations and c3 from the 3-subsets. No need to identify boards up to isomorphism.

Three archive lenses: [Rédei telescoping](https://github.com/eliottcassidy2000/math/commit/43e4ca54032283f98fd55a9fe700c9dea7312b9e), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [no-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9). This proves a finite count-register theorem, not a witness-preserving quotient or Chan–Pak surjectivity.

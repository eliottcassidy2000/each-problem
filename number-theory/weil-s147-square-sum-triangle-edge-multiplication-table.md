# S147: sharp triangle-edge sparsity in the square-sum graph

Chronological index 5164. Source [S147 triangle and factorization chart](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session147_square_sum_20261103/tripartitions/RESULTS.md), [edge growth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session147_square_sum_20261103/EDGE_FAMILIES.md). Let G_n be the simple graph on 1,...,n with x+y a positive square. Let B(n) count edges belonging to at least one triangle entirely inside G_n. Define
```
delta=1-(1+log log 2)/log 2,
L(n)=(log n)^delta (log log n)^(3/2).
```
**Theorem.** B(n) is of exact order n^(3/2)/L(n), whereas the total edge count is asymptotic to (2/3)(sqrt(2)-1)n^(3/2). Thus the fraction of locally triangle-bearing edges tends to zero at the multiplication-table rate. In the *infinite* positive graph, by contrast, asymptotically one quarter of the edges of G_n are triangle-free even after arbitrary further vertices are supplied. These are different observers.

The sharp order uses Kevin Ford's proved multiplication-table estimate [Integers with a divisor in (y,2y]](https://ford126.web.illinois.edu/wwwpapers/hxy2y.pdf), introductory corollary (also [Annals 2008](https://annals.math.princeton.edu/2008/168-2/p01)). For M(R)=#{ab:1<=a,b<=R}, it gives M(R) ≍ R^2/L(R). This number-theoretic input is cited, not re-proved.

## Upper bound
Fix an edge x<z in a triangle with third vertex y<=n. Its gap d=z-x has representation
```
d=(b-a)(b+a), a^2=x+y, b^2=z+y, 1<=a<b<=sqrt(2n).
```
So d belongs to the multiplication table of side R=floor(2 sqrt(2n)), with O(n/L(n)) distinct possibilities. For each fixed d, x+z=2x+d must be a square <=2n. Every such square determines x uniquely; there are O(sqrt(n)) choices. Thus B(n)=O(n^(3/2)/L(n)). This counts marked edges, not triangle incidences.

## Matching lower bound
Put N=floor(sqrt(n)/4). By Ford, choose a fixed eta>0 sufficiently small that, for all sufficiently large n, at least a constant fraction of the M(N) products are not in M(floor(eta N)). Indeed the ratio M(eta N)/M(N) is bounded above by a fixed constant times eta^2 times a factor tending to one. For each remaining distinct product select one representation ij with 1<=i<=j<=N and j>=eta N (select exactly one per product).

Define u=2i, v=4j, d=uv=8ij, and a=(v-u)/2=2j-i, b=(v+u)/2=2j+i. Then v<=sqrt(n), u<=v/2, a^2>=v^2/16>=constant*n, a^2<=v^2/4<=n/4, and d<=n/2. Both u,v are even; hence d is even. Choose every even positive square s^2 such that
```
d+a^2/2 <= s^2 <= d+a^2.
```
Here “even square” means s even. There are Ω(sqrt(n)) choices, uniformly in the selected product, since this interval has length ≥constant*n inside [0,2n], and the largest gap between successive even squares there is O(sqrt(n)). Set
```
x=(s^2-d)/2, z=x+d, y=a^2-x.
```
These are integers, x is between a^2/4 and a^2/2, z<=n/8+n/2<n, and y is between a^2/2 and 3a^2/4. They are positive and at most n. The required sums are x+z=s^2, x+y=a^2, z+y=b^2 (b^2-a^2=uv). At most two choices give an equality y=x or y=z, and can be discarded; x<z as d>0. Thus each distinct gap d gives Ω(sqrt(n)) different triangle-bearing edges. Different chosen products give different d, so none of these edges is counted twice across products. Since M(N)≍n/L(n), the lower bound follows.

## Global vs local
For an edge with two odd endpoints, x+z is an even square, the endpoints are 1 and 3 mod 4, and d=2 mod 4. No two integer squares differ by d, so these edges never belong to a triangle, even in the infinite graph. For every other edge, either d is odd, or d divisible by 4. In the former choose factors u=1,v=d; in the latter u=2,v=d/2. If d>=8 sqrt(n) and n is sufficiently large, the corresponding a=(v-u)/2 satisfies a^2>2n. Then y=a^2-x>z is a distinct positive common neighbor; it may substantially exceed n. There are only O(n) edges with d<8 sqrt(n): for each possible square sum <=2n there are O(sqrt(n)) possible gaps in that range. Thus the globally triangle-free edge count differs from the odd-odd edge count by O(n).

For an even square sum s^2, the number of odd smaller endpoints is half the total number of admissible smaller endpoints up to O(1). The square-sum pair count is a piecewise monotone triangular function of s^2, rising and falling with maximum O(n). Its sum over even s differs from half the full sum by O(n), by pairing consecutive root indices or summation by parts. Combining gives odd-odd count E(G_n)/4+O(n). Therefore the globally triangle-free count is E(G_n)/4+O(n) as claimed.

## Multiplicity consequence
The number T(n) of triangles in G_n is Θ(n^(3/2)): the root triple parameterization gives the upper bound from O(sqrt(n)) possible roots, and three disjoint fixed positive-length root intervals inside e.g. [0.5sqrt(n),0.6sqrt(n)] give the lower bound after enforcing root parity, since a^2+b^2>c^2 and all resulting vertices lie below n. (The archive and previous transfer give a sharper leading coefficient.) Thus the average number of triangles incident with a triangle-bearing edge is 3T(n)/B(n) ≍ L(n), which tends to infinity. More strongly, for every k(n)=o(L(n)), all but o(T(n)) triangles have ALL THREE edges incident with at least k(n) triangles: the exceptions are counted by at most k(n) B(n) edge-triangle incidences. So triangles concentrate into a vanishing fraction of edges, even though their total count is of the same order as the total edge count. This is a rigorous support-vs-multiplicity phenomenon caused by arithmetic divisor clustering.

## Finite controls
Direct graph enumeration and divisor tests give:
```
n       edges     local triangle edges     triangles    globally triangle-free edges in G_n
30      42        3                        1            34
100     271       48                       16           152
300     1424      311                      110          593
1000    8711      2173                     828          2939
3000    45343     11720                    4765         13571
10000   276100    71118                    30767        76330
```
The slow Ford logarithm explains why these modest prefixes do not show a dramatic collapse in local edge proportions. The proof, not extrapolation, supplies both asymptotic conclusions. Neither proves the Hamilton path/cycle conjecture on the square-sum graphs, nor an exact count of Fermat primes or Pollock's representation conjectures.

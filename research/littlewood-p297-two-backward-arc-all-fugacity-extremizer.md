# Exact all-fugacity two-backward-arc extremizer of a transitive tournament

Pass 297/5413, index 33, [Opus S13](https://github.com/eliottcassidy2000/math/commit/8d692e1ecebea8fc0e87d40cc35e0c9f36f2e278). Start with the transitive orientation i→j for i<j on 0,...,n−1. Reverse exactly two distinct arcs. We give the literal full odd-cycle packing polynomial, and prove its unique coefficientwise maximizing arc pair for n≥5 (relative to the original linear order).

Write O(k)=2^(k−1) for k≥1 and O(0)=0 (odd subsets), E(k)=2^(k−1) for k≥1 and E(0)=1 (even subsets). A single reversed arc on a<b creates O(b−a−1) odd cycles. In particular the archive's 1+2^(b−a−1) Hamilton formula needs the caveat b−a≥2: adjacent reversal remains transitive and H=1.

## Two distinct endpoint pairs

Write reversed pairs a<b and c<d with a<c. If b<c, their intervals are disjoint and the polynomial factors:
  I(x)=(1+O(b−a−1)x)(1+O(d−c−1)x).
If b>c and all endpoints distinct, define M=min(b,d)−c−1, L_1=c−a−1+max(b−d−1,0) and L_2=max(d−b−1,0), L=L_1+L_2. (The endpoint order is crossing a<c<b<d or nested a<c<d<b.) Let
  c_1=O(b−a−1)−1[b>d]O(L_1),
  c_2=O(d−c−1),
  c_{12}=(2^L 3^M−1[L=0](−1)^M)/2,
  D=(2^L 3^M−1[L_1=0]2^{L_2}−1[L_2=0]2^{L_1}+1[L=0](−1)^M)/4.
Then I(x)=1+(c_1+c_2+c_{12})x+D x².

Reason. Every directed cycle must use a reversed arc. A cycle using just one has an increasing return path selected by a subset in the corresponding interval. In the nested case an outer one-arc cycle must exclude the choices using c→d consecutively, which is actually reversed; those choices contain both marked sites and no interior ones between them, so O(L_1) are subtracted. A two-reversed-arc cycle has two increasing paths a→d and c→b. The L exclusive sites can be included or omitted; the M overlap sites can join either path or neither. Odd cycle length is equivalent to odd total chosen sites (the four named vertices already occur). Evaluating the parity filter gives c_{12}. Two disjoint cycles must each use exactly one reversed arc; both sets of endpoints are already reserved. At each overlap site choose neither/first/second, with *both* paths requiring odd counts. The two-variable filter on (1+u)^{L_1}(1+v)^{L_2}(1+u+v)^M gives D. No packing of three cycles is possible.

## Shared endpoints

All cycles then share that endpoint, so I(x)=1+C x. For a<b<c:
* reverse ab,ac: C=O(b−a−1)+O(c−a−1)−E(c−b−1);
* reverse ac,bc: C=O(c−b−1)+O(c−a−1)−E(b−a−1);
* reverse ab,bc: C=O(b−a−1)+O(c−b−1)+E(c−a−2).
The first two subtract paths trying to traverse the other reversed arc in the forward direction; the last includes cycles following the consecutive backward edges c→b→a and an increasing return path avoiding b. All counts are valid even when some gaps are 1.

## Unique maximum for n≥5, at every positive fugacity

Let K=n−4≥1. The nested outermost flips (0,n−1),(1,n−2) yield
  I_max(x)=1+[(5·2^K+3^K−(−1)^K)/2] x+[(3^K−2+(−1)^K)/4] x²,
  H_max=I_max(2)=2·3^K+5·2^K−1.
Both nonconstant coefficients are simultaneously maximized, and the linear coefficient has a unique maximizer.

Proof: the sum of the two unrepaired one-arc odd-cycle counts for distinct endpoints is ≤2^{n−3}+2^{n−5} (if one spans n−1 the other spans at most n−3; otherwise both span at most n−2). The equality configuration is exactly the displayed nested pair, for which no one-arc count is lost since O(L_1)=0. The two-arc count c_{12} is at most (3^K−(−1)^K)/2: if L=0 then M≤K, and the parity-filtered count increases in M; if L≥1 use 2^L3^M≤(2/3)3^K≤3^K−1. A disjoint pair instead has c_{12}=0. Thus the total single-cycle coefficient is maximized uniquely by the displayed pair. For shared endpoints C≤3·2^K, strictly less than the displayed single-cycle coefficient because 3^K−(−1)^K>2^K for K≥1.

For the quadratic coefficient, when K=1 there cannot be two disjoint odd cycles at all. When K≥2 and L≥1, D≤(2/3)3^K/4≤(3^K−3)/4. When L=0, D=(3^M−2+(−1)^M)/4 is nondecreasing for M≤K. In a disjoint interval pair, D=0 or D≤2^{n−6}=2^{K−2}≤(3^K−3)/4. Shared endpoints give D=0. Hence the displayed D is globally maximal in this two-flip family, not merely at x=2.

For n=4, maximum H=5, achieved at both crossing and nested extremes and some shared-endpoint pairs. At n=3 maximum H=3. For all n the degree≤2 packing polynomial has real roots: if D>0, D≤c_1 c_2≤(c_1+c_2+c_{12})²/4. This small-family theorem does not imply real-rootedness of unrestricted cycle conflict graphs.

## Replay and links

Independent subset endpoint DP agrees on all 2,376 two-reversal boards (1,386 disjoint-endpoint pairs and 990 shared-endpoint pairs) through n=10. The four-distinct-endpoint formulas were also swept through n=40; maximal H values n=4,...,16 are 5,15,37,93,241,645,1777,5013,14401,41925,123217,364533,1083361.

Three archive lenses: [S13 transitive flip and cone](https://github.com/eliottcassidy2000/math/commit/8d692e1ecebea8fc0e87d40cc35e0c9f36f2e278), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [flip-rank criticality](https://github.com/eliottcassidy2000/math/commit/2fb49f36b6b176316215a00c54f43a447d417e76). The [peer's six-site prefix minimizer](https://github.com/eliottcassidy2000/each-problem/commit/c25474383932d47c78ddd7cedf1b725224fbe7fd) also shows why an unmarked two-port budget is not enough: overlap sites are a ternary assignment alphabet, exclusive sites binary. This is an exact restricted extremizer, not a general Hamilton maximizer or Chan–Pak result.

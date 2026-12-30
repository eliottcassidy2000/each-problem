# Long common dyadic suffixes are too sparse to account for rooted-prefix collisions

Extend [Littlewood's square-root anti-coalescence theorem](https://github.com/eliottcassidy2000/each-problem/commit/06993348aecdaeee8731cd72d685b13f79dc89fa), preserving the five h=11 roots and their actual marked heights F_i(n+1). The earlier capacity and local mixing results count parameters, and still do not count distinct heights.

For a fixed finite bank with common h>0, distinct positive R_i, and fixed e_i, write B=2^k>=2. Among distinct parameters 0<=n,m<=N with equal height and n=m mod B:

1. For the same root, there are no such collisions if R_i B²>h(N+B).
2. For different roots the number of ordered pairs is O((1+N/B)^2 sqrt(N+B)), with constant depending on the fixed bank. Thus whenever N^(3/4+epsilon)<=B<=N, these long-common-suffix collisions are o(N). More explicitly the bound is O(N^(1-2epsilon)+sqrt N) in that regime. This is a restriction on one class of collision, not a bound for all collision pairs.

## Proof
Use Littlewood's exact splice. For n=Ba+r, m=Bb+r and 0<=r<B,
f(Ba+r)=f(a)+(B-1-rev_k(r))a+f(r)-1+1_{r<B/2}(a mod2).
The same f(r) cancels across the two equal heights. Subtracting gives
F_i(n+1)-F_j(m+1)=
 h[f(a)-f(b)]+h(B-1-rev_k(r))(a-b)
 +B(R_i a-R_j b)+(R_i-R_j)(r+1)
 +h 1_{r<B/2}[(a mod2)-(b mod2)]
 -(e_i-e_j)((r+1) mod2).
If i=j and a<b, put S=h(B-1-rev_k(r))+RB>=RB. Then S(b-a)<=h|f(a)-f(b)|+h<=h(b+1)<=h(N/B+1) by 1<=f(x)<=x+1. That proves 1.

For i!=j, once the parity of r and the indicator r<B/2 are fixed, equality is a single bit-reversal line:
 A r+C rev_k(r)=K,
with A=R_i-R_j !=0 and C=-h(a-b); |C|<=h N/B. There are at most four such equations per high-part pair (a,b).

Lemma: for A!=0 the number of r in [0,B) on any such line is O(1+sqrt(B max(1,|C/A|))). To prove this, write r=2^l x+y and rev_k(r)=2^(k-l) rev_l(y)+rev_(k-l)(x). For each fixed y, the allowed x must lie in a real interval of length at most |C/A| B/2^(2l), because the last reversed term lies between 0 and B/2^l. There are at most 2^l+|C/A|B/2^l possible pairs. Choose 2^l within a factor two of sqrt(B max(1,|C/A|)); if this exceeds B, use the trivial bound B. The resulting estimate is uniform in K and requires no probabilistic assumption. Since A is a nonzero integer and C=O(N/B), the number per high-part pair is O(sqrt(N+B)). The number of high-part pairs is (1+floor(N/B))². Summing proves 2.

## Exact five-root replay
Use h=11 and (R,e)=(13,1),(12,4),(17,3),(20,2),(27,1).
All f values and heights through n=300000 were hashed; 298702 unordered colliding pairs, agreeing with Littlewood. Counts of pairs with 2^k dividing their parameter difference (all roots, same root subset):
k=0: 298702,65175
k=4: 19251,4059
k=7: 1997,18
k=8: 984,0
k=10: 240,0
k=12: 64,0
k=14: 10,0
k=15: 6,0
k>=16: 0,0.
This directly shows where the common-suffix mechanism runs out, but does not establish an asymptotic distribution of shorter suffixes.

## Cross-session links
[Dyadic wedge intercept](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/hardy_dyadic_wedge_eleventh_exact_eventual_intercept_20261211.md) separates the named remainder from the omitted high digits.
[Rule 90 observation and deep periods](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/hardy_full_dyadic_wedge_closed_binary_rank_20261211.md) motivates splitting the reversed digit word at a seam rather than summarizing its weight.
[Chebyshev grids and exact finite criterion](https://github.com/eliottcassidy2000/math/commit/2a34cfa5ca0f59a7aac6e4ce0affa0a4a90ea706) distinguish the real line from the literal digit-constrained integer points.

The exact cancellation and bit-reversal line are the mathematical bridges, not an analogy to random independent heights. To bound the actual multiplicity deficit, one must still count collisions whose two suffixes differ at many scales.

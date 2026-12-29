# Seven-speed safe mass: a finite certificate for disconnected ratio charts

At clearance 1/14, every set of seven distinct positive integer speeds has safe mass at least
```
2/50 + 1/51 + 1/54 + 2/56 = 36577/321300 > 0.11384.
```
As in the [seven-core tree charge](https://github.com/eliottcassidy2000/each-problem/commit/9060c31b44a8e1fb4df5a4842b37fe42eca6140e), let w(x,y) be the pairwise overlap of danger sets. Each single danger set has mass 1/7. For any spanning tree the safe mass is at least the sum of its six overlap weights: at any time, the number of active edges is at most the number of active vertices minus one when that number is nonzero.

Use the reduced positive ratio a:b with a<b. Set u=(a+b) mod 14, v=(b-a) mod 14. Then
```
w = (4ab+u(14-u)-v(14-v))/(196ab).
```
This is the tent/Bernoulli pair identity from the [ratio graph discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798579500450079); its correction to 1/49 is at most 1/(4ab) in absolute value. For threshold 1/d<1/49, enumerate only ab<=floor(49d/(4(d-49))). In the graph of pairs with overlap >=1/d, the number of components is at most the maximum clique of the complementary weak-ratio graph. Anchor a weak clique at its smallest speed and normalize to 1; enumerate the ratios >1 in the weak list and use exact reduced quotients for adjacency. For d=50,51,54 this gives respectively 201,89,30 candidate ratios and maximum cliques of order 5,4,3, including the anchor. Thus the single maximum spanning tree has respectively at least 2,3,4 edges at these thresholds.

If the overlap graph at 1/56 is connected, the entire tree has six weights >=1/56, giving the bound stated above. Otherwise take a smaller shore A of a nonempty cut (|A|<=3) and normalize any element of A to 1. Every element of the other shore B is in the exact list R of weak ratios *including reciprocals*. The product ceiling is 98, and R has 38 elements. Each additional member of A must be in R/R, and its allowed B-neighbors are exactly R intersect aR. This exhausts the disconnected case; no bound on the speeds themselves is used.

Replay outline:
```
R := {a/b,b/a : 1<=a<b, gcd(a,b)=1, a*b<=98, w(a,b)<1/56}
for A in {{1}} union {{1,z}: z in R/R, z!=1}
                union {{1,z,z'}: distinct z,z' in R/R excluding 1}:
    C := intersection over a in A of aR
    for B in (7-|A|)-subsets of C:
        apply integer maximum spanning tree to A union B
        with edge weights floor(1000000*w)
```
The integer tree check gives 2,760,681 / 4,248 / 117 legal charts at |A|=1,2,3, with minimum total **118449**, greater than 1000000*36577/321300. The rational configuration 1,1/12,12,1/13,13,2/11,11/2 realizes the minimum of this rounded disconnected-bank score. All rounding is downward; one may use cross-multiplication to verify floors. All moves are invariant under common rational scaling, and the comparison only needs the guaranteed lower bound, not a minimal possible unrounded tree score.

For a core of seven distinct integer speeds <=182 the safe set has at most 1253 components. By the existing comb discrepancy 6/(49W) per component, six far speeds >=56606 cannot consume the whole safe mass: the upper bound for their cost is 6 mu/7 + 36*1253/(49W), strictly below mu for this W and the stated minimum mu. This improves the far-height cutoff only; it is not a solution of the full Lonely Runner conjecture.
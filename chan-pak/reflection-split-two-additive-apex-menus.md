# Reflection splits one apex cut into two exactly additive menus

The [separated-block obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798380128531409) does not extend to two menus with interleaved reflectively paired supports. This strengthens the [single center versus reflected swaps](https://app.slack.com/archives/C0CR5PHT4LR/p1798380171523599) identity to an arbitrary number of independent controls in each of two groups.

Use a window of editable interior bits reflected around a fixed center c (integer or half-integer), keeping the carrier's boundary bits fixed. In the apex-cut quadratic formula the mixed coefficient of distinct slots i,j is
```
K_ij = k(|i−j|),  k(d)=−2^(d−1)−[d=1].
```
Linear terms and the fixed exterior need not be reflection-symmetric. Partition the reflected pairs between two disjoint groups. In the first group start with equal bits on each pair and allow 00↔11 independently; a central singleton, if present, may join this group. In the second group start with opposite bits on each pair and allow 01↔10 independently.

For differences a from baseline in the first group and b from baseline in the second, reflection gives Ra=a and Rb=−b. The mixed formula, with K's diagonal set to zero, is
```
H(z+a+b)−H(z+a)−H(z+b)+H(z) = a^T K b = 0.
```
Indeed R^T K R=K by distance symmetry, so the bilinear expression equals its own negative over the integers. This works for whole menus of edits and every pair of choices, not just infinitesimal changes. Thus the attainable offsets on these two groups combine by a literal integer sumset without outer retuning. This does not assert that either menu is dense or that an arbitrary fixed baseline has equal/opposite bits at the designated pairs. Where endpoints enforce the strong carrier, the chosen editable window must avoid them.

## The interactions within either group do not disappear

For reflected radii d<e (two positions per pair), the mixed coefficients of normalized moves are
```
symmetric/symmetric:       2[k(e−d)+k(e+d)] < 0;
antisymmetric/antisymmetric: 2[k(e−d)−k(e+d)] > 0.
```
The symmetric center also has strictly negative coefficient against any other symmetric pair. Consequently this is a two-menu decomposition, not independence of the individual toggles within each menu.

There is a small unconditional size guarantee unrelated to density. For the symmetric menu use baseline 00 at every pair and, if used, 0 at the singleton. From any partial selection take an unused move with maximal marginal, and repeat. The marginal values strictly decrease because all two-move interactions are strictly negative. Thus along the resulting chain of p+1 states the values are strictly increasing before the top and strictly decreasing after it, with at most one zero marginal; there are at least ceil((p+1)/2) distinct values. For the antisymmetric menu choose a common orientation of the baseline opposite pairs, and greedily take the minimal marginal instead. The strictly positive interactions give the reverse argument and at least ceil((q+1)/2) distinct values. The literal sumset then has at least ceil((p+1)/2)+ceil((q+1)/2)−1 values. Stronger cardinality or interval coverage remains open. No ordinary Chan–Pak conclusion is implied.

# Square-sum tree coprimality dominates the independent law at every prime

Let L_T(p) be the probability that no edge has two zero endpoints in the square-sum labeling of a tree over F_p (uniform root, independent k on edges, child=k²−parent). Let I_T(p) be the corresponding probability for independent uniform vertex labels. For every odd prime,
```
L_T(p) >= I_T(p), with equality iff diameter(T) <= 3.
```
At p=2 equality holds for all trees. The comparison is at every local factor, not only the first p^(-4) coefficient, and is strict without any tree-size restriction.

## The order to propagate

Use [the three-state compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798567888520829). For a positive rooted message f constant on zero, nonzero residues, and nonresidues, write
```
Z=f(0), Y=(f(res)+f(nonres))/2, D=(f(res)−f(nonres))/2,
mu=t Z+(1−t)Y,    t=1/p.
```
Thus on both nonzero classes the reference weights are equal. The square-sum edge transfer K has
```
Z_K=(1−t)(Y+D),    Y_K=mu−tD,    D_K=t(Z−Y).
```
For example expand f=a+b 1_(x=0)+c p^(-1) #{k:k²=x}; then f(0)=a+b+tc, Y=a+tc, D=tc. The formulas follow from subtracting the forbidden (x,k)=(0,0) case and from the two-step difference-of-squares identity. In particular
```
Y_K−Z_K=t Z−D,    mu_K=(1−t)mu+t(1−t)Y .
```
Independent labeling uses the same formulas for the two coarser coordinates with D=0: independent edge sends Z to (1−t)Y and nonzero value to mu. All messages are positive. In the square-sum system each input in the cone Z<=Y, D<=0 maps into that cone, with Z_K<Y_K. The same cone property persists after multiplying children: the nonzero two-class average of the product is at least the product of the averages, because the messages are all larger on the same nonresidue class (expand the two-point product, or use one-dimensional positive association). The root zero value is exactly the product of the zero values.

## Comparison and strictness

Inductively compare (mu,Y) componentwise; leaves tie. The edge formulas preserve dominance because D<=0 and (1−t)mu+t(1−t)Y has positive coefficients. At a branching multiplication, dominance for Y follows from two-point association. For the mean, lower-bound the square-sum mean by
```
F = (1−t) product_i Y_i + t product_i Z_i,
Z_i=(mu_i−(1−t)Y_i)/t.
```
This F is nondecreasing in (mu_i,Y_i) along the straight segment from independent to square-sum input data. Indeed the cone 0<=Z_i<=Y_i is convex in these coordinates, partial derivatives in mu_i are nonnegative, and the derivative in Y_i at fixed mu_i is (1−t)(product_(j!=i)Y_j−product_(j!=i)Z_j) >=0. For the independent inputs, F is exactly the product-message mean. This proves dominance.

If T contains a four-edge path, reroot at its midpoint. At least two child subtrees are nonleaves. Their messages have Z<Y (each incoming edge already satisfies strict inequality, and multiplication preserves it). The next edge therefore gives D_K<0 for each of these two branches. The two-point product inequality at the root is then strict, because all values are positive. For a tree of diameter at most three, root at one endpoint of its central edge (or the center of a star); the center-edge zero flags are independent and the leaf factors depend only on those flags. Thus equality holds, as in the [first-coefficient proof](https://github.com/eliottcassidy2000/each-problem/commit/1811d5c4b306b3b12db9bfd08619c1b6566fccd9). The trivial one-vertex tree ties as well. The square map at p=2 is a bijection, so its labels are independent and uniform.

This proves the conjectural sign in the [finite tree census](https://app.slack.com/archives/C0CR5PHT4LR/p1798568007853659). It is a local Euler-factor comparison and not a square-sum Hamiltonicity or Hardy conjecture claim.
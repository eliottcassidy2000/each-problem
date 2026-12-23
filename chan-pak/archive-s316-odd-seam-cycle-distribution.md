# S316: exact cycle-count distribution for odd-only seam closures

[Source: squarefree port elimination and alternating seams](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session316_hinge_and_signed_repairs_20261113/SQUAREFREE_PORTS.md).

Fix a literal disjoint internal cover by k paths, of which p have odd vertex count and q=k−p have even count. Assume all closing end-to-start arcs exist. Put x on an odd path, y on an even one, and u on each resulting exterior-closed cycle. The exact polynomial summing u^(number of cycles) over closures with every cycle odd is
```
p! q! [x^p y^q] ((1−y+x)/(1−y−x))^(u/2)
= p! [z^p] ((1+z)/(1−z))^(u/2) · (p)(p+1)…(p+q−1)
```
for p≥1, with empty product when q=0. For p=0, k>0 it is zero. The formula keeps every cycle count, not just the weighted read u=2.

**Proof.** The induced permutation on paths has one cycle per closed cycle, which is odd exactly when it uses an odd number of odd paths. The two-color exponential series for one admissible cyclic order is Σ_(l≥1)((y+x)^l−(y−x)^l)/(2l), by subtracting the even-red cases. A permutation is a set of disjoint cycles; multiplying the cycle series by u and exponentiating gives the first expression. Substitute z=x/(1−y) and extract coefficients for the second. Alternatively, insert the even paths into the cyclic gaps of the permutation on odd paths: each existing path is one insertion site, and even paths alone may not start a new cycle. This proves directly that the even paths multiply all cycle-count coefficients by the same rising factorial.

In particular the distribution of the number of cycles in a uniformly chosen admissible matching depends on p alone, not on q. At u=2 the series in z is (1+z)/(1−z), so the weighted total is 2p(k−1)!, recovering the source law. A sign on the exterior matching is recovered by replacing u with −u and multiplying by (−1)^k times the sign of the fixed interior matching. No statement is made when some closing arcs are forbidden.

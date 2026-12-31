# Finite moment polynomial recovers disjoint repair partition

Following [Shannon's limiting moment decoder](https://github.com/eliottcassidy2000/each-problem/commit/1980c626a5d1b4747e7498e1ec5d3aacabfcf4e9), let r disjoint compulsory/choice factors of sizes l_1,...,l_r, with l=1 for a forced edge. Under Dirichlet-multinomial spectators of total h and total mass A=k+1/2, each aggregate extra N_i has alpha_i=l_i. The exact lift count is X=prod_i(l_i+N_i). For each integer t>=0, expand each factor in the falling basis:
(l+n)^t=sum_{d=0}^t c_{t,d}(l)(n)_d, c=Delta^d[(l+n)^t] at n=0 divided by d!.
Then
E X^t = sum_{d=0}^{rt}(h)_d/A^overline d · [z^d]prod_i(sum_{j=0}^t c_{t,j}(l_i)(l_i)^overline j z^j).
Thus it is exactly a polynomial in h of degree rt, with leading coefficient prod_i(l_i)^overline t / A^overline(rt). There is no limiting measurement requirement: take the rt-th finite difference at h=0 and divide by (rt)! to extract that coefficient exactly. For t=0,...,r these recover the same consecutive monic ratio polynomial in t and hence every length multiset. The largest spectator level needed is r², using exact moments at h=0..r². This concerns known k,r and exact mathematical expectations, not noisy empirical estimates or arbitrary overlapping optimal repair sets.

If desired interpolate on any rt+1 distinct h, not necessarily small, since the polynomial is intrinsic. The ratio decoder cannot distinguish a genuine frustrated 1-cycle from a forced singleton; these have the same physical factor and should be recorded as one category unless the coarse marks independently distinguish them.

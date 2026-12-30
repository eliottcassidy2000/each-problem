# AP-free extraction from arbitrary release subsets

Every h-element set J of distinct integers contains a 3-AP-free subset of size at least (7/32) r₃(h), independent of its diameter. This improves the quadratic independence budget in the multi-deletion version of the [mixed-role owner tariff](https://github.com/eliottcassidy2000/each-problem/commit/4607d53047e38a6365e51fea98ad9da6e03f6300).

Choose an extremal 3-AP-free B⊂[0,h), and put q=2h. On the circle take the disjoint half-open bins [b/q,b/q+1/(2q)) for b∈B. Send x∈J to αx+β mod 1, with (α,β) uniform on the two-torus. For any distinct x,y their images are independent uniform: the defining integer 2×2 map has determinant x−y≠0, hence is onto and preserves Haar pushforward. Keep one point per occupied bin. The expected number retained is at least the mean number of points landing in the bins minus the mean number of same-bin pairs. This is
```
h|B|/(2q) - binom(h,2)|B|/(4q²) = (7/32+1/(32h))|B|.
```
The retained set is 3-AP-free for every α,β. For an original AP, its three bin labels must satisfy b_x+b_z−2b_y=0 mod q: the total error after multiplying by q lies strictly between -1 and 1. As the labels lie in [0,h), it is an ordinary equality, so all three labels are equal by AP-freeness of B. Each retained bin has only one element, ruling out a nontrivial AP.

Let A be an interval maximum, delete d>=1 points, and let D be the R remaining points. On the s outside-A individually insertable candidates form the pair-conflict graph witnessed by D. Every independent J has no AP-free subset larger than d, or that subset improves A. Thus its independence number h satisfies r₃(h)≤32d/7. By [Behrend](https://pmc.ncbi.nlm.nih.gov/articles/PMC1078964/), h≤d exp(O(sqrt(log(d+2)))). Turán on the complement gives E≥s(s−h)/(2h). For s≥2h combine with the four-cycle owner bound to obtain
```
s <= O(h^(4/3) R exp(-c (log R)^(1/12))).
```
Otherwise s<2h. Compared with the elementary h≤d+3 binom(d,2), the leading d-prefactor improves from d^(8/3) to d^(4/3+o(1)). This is still an upper control on releases; the inexpensive-cover lower tail and the two signed power means are not proved.

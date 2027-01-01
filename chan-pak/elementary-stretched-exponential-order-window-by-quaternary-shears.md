# An elementary stretched-exponential modulus window at exact tournament order

For the [three safe blocks](https://github.com/eliottcassidy2000/each-problem/commit/af522d15f07bc5e40506d0dee4635f03a17f6197) of costs 3,5,6, one can exceed every polynomial modulus window **without** a congruence spectral gap theorem. This is an alternative to, not a strengthening of, the [Selberg-based exponential window](https://github.com/eliottcassidy2000/each-problem/commit/3da0dc2869f2f32ae1adc288083e3e14ce6d37aa).

For every odd $m\ge3$, put $h=n-3$ and $l=\log m$. Uniform positive words of total cost $h$ starting at the triangle have terminal pair distribution $\mu$ on the primitive residue vectors $V_m$. For all sufficiently large $h$,
$$\|\mu-\mathrm{Unif}(V_m)\|_{\ell^2(\mathrm{counting})}\le C l^2\exp(-c h/l^2).$$
Hence even the maximum pointwise **relative** error tends to zero for $m\le\exp(c_0 h^{1/3})$ for a sufficiently small absolute $c_0$. The proof concerns the ordinary integer Hamilton counts of the board and its last-anchor deletion. No random-tournament assumption.

### Signed comparison words of logarithmic length

The linear-cost approach of repeating unit shears misses an available dilatation. Write $A,B,J$ for the matrices in the cited theorem and $U,L$ for upper and lower shears. In their signed words set
$$X=B^{-1}J=2L(1/2),\quad Y=A^{-1}BJ^{-1}A=\tfrac12 U(1/4),\quad R=Y^{-6}X^2Y^{-16}A.$$
As in the cited comparison, $[R,X]=L(-1)$ and $[R,Y^2]=U(-1)$ where $[g,h]=ghg^{-1}h^{-1}$. Both words are balanced: each signed generator count is zero. Now use the **fixed** signed word
$$D=Y^8 X^{-1}Y^8Y^{-4} X^2Y^{-4}.$$
Up to an invertible scalar this is
$$U(2)L(-1/2)U(2)U(-1)L(1)U(-1)=\operatorname{diag}(2,1/2).$$
Conjugation by $D$ quadruples upper parameters, and by $D^{-1}$ quadruples lower ones. Starting with the identity, read a parameter in base 4 from the high end; conjugate the accumulated shear, then add the next digit by at most three unit shears. The previous word appears **once**, not twice. The resulting word remains balanced and has length $O(l)$.

Every special linear matrix modulo $m$ is a product of a bounded number of arbitrary shears. Make the first coordinate of its first column a unit by a row addition (avoid at most one residue at each prime using CRT), clear below it, and use $U(u)L(-1/u)U(u)$ to implement an antidiagonal and hence diagonal pairs. Thus every such matrix admits a balanced comparison word of length $O(l)$ independent of the vertex phases.

### Getting exact order

Act by permutations on $V_m$. In the group average of any mean-zero unit vector we get zero by transitivity. Consequently some group element moves the vector by at least 1. Even after assigning arbitrary unit phases to the three generators and inverse phases to their inverses, the balanced word for that element is unchanged. Telescoping forces at least one phased generator to move the vector by $\gg1/l$.

Use the [balanced comparison lemma](https://github.com/eliottcassidy2000/abstract-structures/commit/3613c3a51027eda0eaee2e88c0f7bea24d85a8e5) with this nonconstant displacement. Explicitly at the positive solution $r^3+r^5+r^6=1$, the real part of the quadratic form of $I-z^3 A-z^5 B-z^6 J$ on mean-zero unit vectors for $|z|=r$ is at least $c/l^2$, by half the weighted sum of squared displacements. This persists with half that lower bound up to radius $r+c'/l^2$ by a norm perturbation. Inside $r$ use a geometric series. The centered inverse therefore has norm $O(l^2)$ on the enlarged circle. Cauchy coefficient extraction and division by the total word count $\asymp r^{-h}$ give the estimate. Relative pointwise error multiplies by at most $m^2$.

The same argument yields a fully elementary weaker sieve: sieve both counts through $z=\exp(c_1 h^{1/3})$ with the block inclusion-exclusion of §4 of the Selberg-based proof. All supports have $d\le z^{D_0}$ for a fixed constant $D_0$, so the total error is $\ll z^{2D_0}\log^2(z^{D_0})\exp(-ch/\log^2(z^{D_0}))$, exponentially small in $h^{1/3}$ for small enough $c_1$. A fraction $\gg h^{-2/3}$ remains. A power of three of size $\asymp\exp(c_2h^{1/3})$ bounds each individual value's probability by $O(\exp(-c_2h^{1/3}))$. Thus at every sufficiently large order there are $\exp(\Omega(n^{1/3}))$ distinct heights with all prime factors of both counts $>\exp(c_1 h^{1/3})$. This alone gives $O(n^{2/3})$ prime factors with multiplicity, not the bounded number provided by Selberg expansion.

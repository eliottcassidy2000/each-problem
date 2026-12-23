# S311: Gaussian fluctuations of symmetry within a constant slot-profile family

[Pinned random-growth model](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session311_recursive_symmetry_20261113/RANDOM_GROWTH.md).

For independent fair binary leaf colors on the ternary tree of height d, let E_d be the exponent of three in the automorphism order, as in the archive. There exists σ>0 with Var(E_d)/3^d→σ², and (E_d−E[E_d])/√(3^d) converges in distribution to N(0,σ²). The probability model samples independently colored leaves rather than uniform isomorphism classes.

Write σ_d=√(Var(E_d)/3^d). The archive's decomposition E_(d+1)=E_d^(1)+E_d^(2)+E_d^(3)+J, with independent subtree exponents and top indicator J of mean s_d, gives
```
|σ_(d+1)−σ_d|≤√s_d / √(3^(d+1)).
```
This uses the triangle inequality for centered L² norms, not independence between J and the subtrees. The series converges, so σ_d has a limit. The limit is positive: σ₁=1/4, s₁=7/64, and √s_d≤a_d=3^((3^d−1)/2)/2^(3^d) by the archive. For d≥2 the ratio a_(d+1)/a_d=(3/4)^(3^d) is less than 1/10, and the d=2 term is a₂/√27=(81/512)/√27<0.031. Thus the total loss from σ₁ is less than 0.111+0.031/(1−0.1)<1/4.

For fixed j, retain only the disjoint height-j leaf subtrees. The centered sum of their independent E_j contributions, normalized by √(3^d), tends to N(0,σ_j²) by the ordinary iid central limit theorem. Its difference from the full normalized variable has L² norm at most Σ_(k≥j)√(s_k / 3^(k+1)): within each omitted height layer the indicators refer to disjoint leaf sets and are independent, and across layers the L² triangle inequality suffices. This upper bound tends to zero as j grows, uniformly in d. Comparing characteristic functions using |exp(ix)−exp(iy)|≤|x−y| then proves the asserted Gaussian limit.

The fluctuation is visible to the automorphism observer while every member still has the same full slot polynomial. It does not describe the probability law of uniform classes, arbitrary rooted attachments, or Hamilton-target selection.

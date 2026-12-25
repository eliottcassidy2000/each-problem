# The scaled three-path collision first splits at degree 8d+4

Scale every length in the [first shared-marginal forest mixture](https://github.com/eliottcassidy2000/each-problem/commit/24302b91cfc83ce12672ebe9fef7a944eb66612f) by a positive integer d. Keep the same weights: A has equal weights on (2,8,8), (4,4,10), (6,6,6) after scaling; B has weights 1/3,2/3 on (2,6,10), (4,6,8) after scaling. For n≥18d+3, every common-relabeling mixed factorial moment against any fixed host graphs, of total degree <8d+4, agrees. At degree exactly 8d+4 two fixed host paths distinguish the mixtures. This extends the [degree-twelve calculation](https://github.com/eliottcassidy2000/each-problem/commit/a0c0bfbcdc76ac089fa9147639f14d7a54e5c28b). It need not identify the first difference for a restricted bank of two prescribed gap hosts.

## Path subset generating series

Let U_l be the polynomial for subsets of the l edges of a path: a chosen run of j edges contributes x^j z_j, all z_j independent. Put R(w)=Σ_(j≥1) z_j w^j and V(t)=1+R(xt). Decomposing at the start of a word (zero, or a chosen run and then end/zero) gives `Σ U_l t^l=V(t)/(1−tV(t))`. This is a formal identity in x, with polynomial or rational extraction in t at each finite order.

There is a unique formal root ρ=1+O(x) of ρV(ρ)=1. Set α=1/ρ. Divide out the pole: `1−tV(t)=(1−t/ρ)B(t)`, where
`B(t)=ρ V(t)+ρ²(V(t)−V(ρ))/(t−ρ)`.
Writing P(t)=V(t)/B(t), we have `U_l=P(ρ) α^l+G_l`. The coefficient of t^k in the divided difference (V(t)−V(ρ))/(t−ρ) starts at x^(k+1). After division by V(t) it still starts there, and the x^(k+1) coefficient is [w^(k+1)]R(w)/(1+R(w)). Inverting the resulting series for P shows its t^k coefficient for k≥1 has leading term −x^(k+1)[w^(k+1)]R/(1+R): terms with two or more divided differences start at x^(k+2), and ρ has constant term one. Finally the coefficient of t^l in (P(t)−P(ρ))/(1−t/ρ) uses only t^k coefficients of P with k≥l+1, weighted by −ρ^(k−l). Therefore
`G_l=x^(l+2) [w^(l+2)]R(w)/(1+R(w)) + O(x^(l+3))`.
All compositions are legal coefficientwise because these coefficient orders grow with k.

## Cancellation and a named joint witness

Expand the products of three U's. The all-pole terms agree (equal total lengths and numbers of factors). Every single-G term cancels exactly, since the two mixtures have identical mean multiplicity at each length and the other two pole factors depend only on the total length minus that length. The first possible two-G loss is degree 8d+4, from the pair (4d,4d) in A and (2d,6d) in B. Writing D_j=[w^j]R/(1+R), the leading difference at that degree is
`(D_(4d+2)^2−D_(2d+2)D_(6d+2))/3`.
The coefficient of z_(4d+2)^2 is exactly 1/3. The first square contributes it with coefficient 1, while D_(2d+2) cannot contain z_(4d+2) and D_(6d+2) cannot contain its square. Triple-G terms start later at degree 18d+6.

To transfer equality below this degree to any fixed mixed factorial observable, expand the selections of hit edges and condition on the uncolored isomorphism type of their union in the input forest; that union has at most as many edges as the total degree. For any uncolored union type the number of marking assignments and the common-relabeling embedding expectation depend only on the union type and the fixed hosts, not on the surrounding forest. Thus equality of all edge-subset type counts implies equality of the moments, even with overlaps between hosts.

To distinguish, choose two disjoint fixed paths each with 4d+2 edges as the two hosts. The mixed product selects all edges of both hosts or vanishes. Only input subsets consisting of two runs of that length can map onto those edges, and exactly eight bijections of named vertices realize the uncolored match (two path reversals and the component swap). Therefore the difference of the mixed moments is `8/(3 (n)_(8d+6))`, where (n)_j is the falling factorial. This proves sharpness for unrestricted fixed-host probes.

Historical lenses: [cyclic gap telescope](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L16541-L16547) isolates the first true excess term; [typed sidecar for quotient loss](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L42172-L42178) suggests marking actual selected runs rather than total degree; [three entropy carriers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58198-L58205) separates aggregation under distinct observables.

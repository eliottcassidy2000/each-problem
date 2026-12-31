# Whole sibling-rail repair and sharp finite multiplicity tariff

The [peer deduplicated two-sibling tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798720912529219) improves the single repair on nonunit odd sources. Work with the odd accelerated Syracuse map T(u)=(3u+1)/2^v2(3u+1). Let F(u)=4u+1. Directly 3F(u)+1=4(3u+1), hence T(F^j u)=T(u) and the first-step valuation increases by 2j. At common positive odd depth d to a common target, with affine weight 2^(-total valuation) or any fixed common factor times it, F^j multiplies weight by 4^-j. Also F^j u congruent u+j mod 3; for 3|u, the unit siblings are exactly j not divisible by 3.

Let U,N be finite sets of unit and nonunit sources at this common depth and target. Repair every nonunit source by adjoining ALL its unit siblings F^j u, j>=1, 3∤j. Weight the union exactly (not a sum over possibly overlapping parents). The repaired source set may be infinite; all series below converge.

**Sharp multiplicity theorem.** Partition N into F-rails: u,v in same rail if one is an F-iterate of the other. If at most m nonunit sources lie in any one rail, then
```
W(repaired union) / [W(U)+W(N)] >= 5/(21−16·64^(-m)).
```
For finite U and N nonempty, inequality is strict; the constant is the sharp infimum (over banks with admissible common target and depth, allowing arbitrarily many existing unit sources). As m→infinity the bound decreases to 5/21, the earlier universal two-sibling constant. For m=1 it is 20/83, strictly better than 5/21.

Proof. In each rail choose the smallest nonunit source u_0. All others are F^(3i)(u_0) for distinct positive integers i, since F increments residue mod3. Distinct rails cannot share a sibling: the equality F^a u=F^b v implies one is an iterate of the other by injectivity. In a rail the entire unit repair set is exactly the unit siblings of u_0; every other nonunit source's siblings are already present there. Thus with w=W({u_0}),
```
R_rail=(1/4+1/16)/(1−1/64) w=20w/63,
N_rail <= [1+64^-1+...+64^(-(m−1))] w
        = 64(1−64^-m) w/63.
```
Summing gives R >= 20 W(N)/(64(1−64^-m)). The repaired union has weight at least max(W(U), R); minimizing max(a,R)/(a+b) at a=R for fixed b gives the claimed bound. Every repair rail is infinite with positive weights, so if N is nonempty and U finite, W(U∩repair)<R. Then either W(U)<R gives strictness in the minimization, or W(U)>=R gives strictness in the union bound. For sharpness choose target 5 and u_0=3 at odd depth one: T(3)=5. Take F^(3i)(3) for i=0..m−1 as N and take successively longer finite sets of unit siblings of 3 as U. The ratio tends to the bound.

## Exact height-restricted union

For a fixed positive height cap X, each nonunit rail has an earliest marked u_0. Its j-th sibling is F^j(u_0)=4^j(u_0+1/3)−1/3. Thus all eligible repaired siblings under X are given by 1<=j<=floor(log_4((3X+1)/(3u_0+1))) and 3∤j. With a finite repair-clock limit J on each source separately, mark the source indices 3i and union the integer intervals [3i+1,3i+J], deleting multiples of 3. Their exact geometric weight is obtained by sorting and merging intervals, then subtract W(U∩repair). This is a literal interval-cover compiler, not independent parent summation. If requiring first-hit rather than common d-step arrival, an extra sibling equal to the target must be excluded. Since F^j(a) for j>=1 is strictly larger than a, for nonrepeating target or first-hit banks with all eligible siblings larger than the target (as in the sharp example), first-hit qualification is preserved. The stated theorem uses common arrival depth, not an unrestricted first-hit assumption.

The benefit of infinite repair is small even for separated rails; arbitrary growing heights do not improve the worst-case constant beyond 5/21. This isolates the exact obstruction as literal sharing along F³, in the same sense as the earlier variable-budget marked ancestor forest. It is no density lower bound and no positive Collatz convergence proof.

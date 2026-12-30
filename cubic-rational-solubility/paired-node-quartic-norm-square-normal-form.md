# Four shared tropes yield a square-plus-norm quartic

Assume the fourteen-node paired setup and transverse plane conics of the [common-tangent result](https://github.com/eliottcassidy2000/each-problem/commit/11ab3768afa88ce03ee33285cbac4e202ddb959a). Over the unordered paired-line field K the quartic D=LC−Q₀Q₁ has a presentation
```
D = a R² + b ∏_(i=1)^4 h_i ,  a,b ∈ K×,
```
where R is a K-defined quadric and the h_i define the four common trope planes. Their product is normalized over K, or is a scalar multiple of a norm when the plane orbit is transitive. This is a geometric normal form, not a rational point theorem.

## Compatible plane square roots

Work geometrically. The four restrictions D|_(h_i=0) are squares up to nonzero scalar; absorb the scalars and choose plane quadrics R_i. Each pair of planes meets a line not contained in L. That line cannot be contained in D, because points on both doubled plane sections are singular on D: at such a point the derivative annihilates two distinct planes. Off L the paired quartic is isomorphic to the projected K3 minus the removed hyperplane, so it has only isolated nodes there. Therefore on the pair line the two square roots agree up to a unique ± sign.

Any three of the planes meet in a singleton not in L, since three distinct tangents of the smooth conic A₀ cannot concur. This point cannot belong to D. If it were smooth on D, tangency to two planes already gives a contradiction. If it were an ordinary node, each of the three planes would give an odd exceptional coefficient at that node: off L the projection identifies the surfaces, and on a nodal hypersurface in P³ any plane containing the node has local linear order one (the tangent ideal of the node starts in degree two). Thus this node would occur in all three half-even words on the P-card. But the triple intersection of any three such words is exactly the partner, which was removed by projection and cannot be a point off L. The three pair signs consequently have product +1, as can be read by evaluating at the common point. Adjust the four signs to obtain agreement on every pair line.

## Gluing and descent

The four quadrics on the planes glue to a single global quadric R. This can be checked by extending one plane at a time: after matching the earlier planes, on the new plane the discrepancy vanishes on their distinct intersection lines; hence it is divisible by their product. A correction by the product of the earlier plane equations fixes the discrepancy, with the corresponding degree left over. At the fourth plane the discrepancy is zero because it is quadratic and vanishes on three distinct lines. Uniqueness holds because a quadric cannot vanish on four planes. Hence D−R² is a multiple of the product of the four plane equations.

All solutions R for the original normalized D differ by one global sign (the same pair-line argument). Therefore the one-dimensional space of R descends to K; choosing a nonzero K-generator replaces the coefficient 1 by some a∈K×. The unordered plane divisor is likewise K-defined and its product descends as a single polynomial up to scalar. The second coefficient b is nonzero by geometric irreducibility of D. This also explains why just displaying four plane square roots, without checking the actual triple intersections, would not give the global presentation.

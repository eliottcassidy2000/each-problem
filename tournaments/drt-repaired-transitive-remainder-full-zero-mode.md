# Full constant-mode cap under a sparse repair

Let S be a doubly regular tournament skew matrix of order n, a=√n, so S* S=nI−J. Let R induce a transitive tournament after an arc repair, with skew matrix T. Write E_R for the repair restricted to those R vertices and e=||E_R||. Then
[
R\arctan\!\big(1/(a+e)\big)\le \arctan(a).
]
In particular, if the internal repair graph has maximum degree Δ_R then e≤2Δ_R; repairs outside the card are irrelevant.

For a unit vector v supported on R, put q=|1*v|². Compression of the original skew matrix and the triangle inequality give ||Tv||≤√(a²−q)+e. Squaring and using √(a²−q)≤a−q/(2a) gives
[
T^*T\preceq(a+e)^2I-(1+e/a)J.
]
Thus the entire rank-one correction survives (rather than only its action on one eigenvector).

Write b=a+e and θ=atan(1/b). B=b²I+T² is positive definite: the PSD inequality implies it is semidefinite; a possible top-eigenvalue kernel has a nonzero constant projection because the transitive top skew eigenvector has coordinates exp(iπ j/R). Therefore Rθ<π/2. The rank-one criterion gives (b/a)1^T B^(-1)1≤1. As in the [unrepaired full-resolvent calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798310942113199), successive differences in (bI+iT)y=1 give the ratio (b+i)/(b−i), hence the sum of y is tan(Rθ); averaging the conjugate resolvents yields 1^T B^(-1)1=tan(Rθ)/b. Therefore tan(Rθ)≤a, as claimed. At e=0 this gives the unrepaired one-site correction. For bounded e and n tending to infinity the cap is R≤(π/2)(√n+e)−1+O(n^(-1/2)). This is a necessary size bound, not a claim about existence of a transitive card or a packing count.
# S108c: planted-pair Hamilton overlap at second order

Actual [S108c source](https://github.com/eliottcassidy2000/math/commit/dad92633c6bc1be6e2501a5c9802a6ad3dbc7ea0) contains the correct n=5 calculation but its hard-coded concluding prose denies the very invariance it checks. For any sigma,tau, applying the simultaneous relabeling sigma^-1 sends sigma's path to identity and tau's to pi=sigma^-1 tau. Hence sharing S,O is exactly a function of pi, not merely an averaging phenomenon. The displayed old Fourier energy still fails at n=8, as [S108b corrected](https://github.com/eliottcassidy2000/each-problem/commit/f988d8afce5bc5deded6a1b273ea6b346d2e8d1a).

New: draw a uniform tournament with density H^2/EH^2 relative to uniform, then select two independent uniform Hamilton paths of that board. The pair's marginal is weighted by 2^S 1[O=0] on uniform independent permutations. Consequently shared aligned edge count has PGF G_n(2u,0)/G_n(2,0), with G_n the [exact two-color run PGF](https://github.com/eliottcassidy2000/each-problem/commit/e80f914). Set t=u-1; substitution into the proven compact-uniform expansion gives w=2t, z2=2+4t+4t², z3=6t+12t²+8t³, P2=-2t-4t². Thus
E u^S = exp(2t)[1+2t/n+(-6t-4t²)/n²]+O(n^-3)
uniformly on each fixed compact complex disk. In particular E S=2+2/n-6/n²+O(n^-3) and Var S=2+2/n-18/n²+O(n^-3). Log PGF has second factorial cumulant -12/n²+O(n^-3), showing a second-order sub-Poisson effect, not independent edge collisions.

For j>=0 let p_j=e^-2 2^j/j!, p_j=0 for negative j. Exact asymptotic signed law:
P(S=j)=p_j+(2/n)(p_(j-1)-p_j)+(1/n²)(-6(p_(j-1)-p_j)-4(p_(j-2)-2p_(j-1)+p_j))+r_j,
sum_j |r_j|=O(n^-3). Indeed Cauchy's bound on any fixed circle |u|=R>1 gives |r_j|<=C_R n^-3 R^-j and sums geometrically. This yields a quantitative total variation expansion, stronger than convergence to Poisson2. Under the H²-tilted experiment O=0 exactly; selecting two paths from a uniform board without tilting the board is a different law (1/H² weights). No deterministic Hamilton-count or Chan–Pak result. 

The exact n5 aligned multiplicity counts (14,20,14,4,1) at s=0..4 after O=0 yield normalized probabilities weighted (14,40,56,32,16)/158. This is the actual run-corrected planted overlap.

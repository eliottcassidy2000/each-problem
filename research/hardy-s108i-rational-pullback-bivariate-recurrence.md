# S108i — The failed bivariate EGF has an exact seven-lag recurrence

Pinned source [S108i](https://github.com/eliottcassidy2000/math/commit/9dba7d377faf4f1e70b7fe1ce29e985933136aa6). It searches for an insertion recurrence and an EGF for the anti-succession-free polynomial D_n(q)=sum q^s, but its insertion loop crashes and removing the largest label can create a previously forbidden descending adjacency. Testing a few two-term ansätze does not establish nonexistence of a recurrence. The earlier corrected run formula gives a rational pullback and a bounded-order exact recurrence over Z[q].

Let D_0(q)=1 and F(z)=sum_{n>=0}D_n(q)z^n as a formal ordinary generating series. Put R=z+(q-1)z³, S=(1-(q-1)z)(1+z). The contraction of marked same and opposite successions gives
F(z)=G(R/S), G(w)=sum_{m>=0}m! w^m.
Indeed a run of l>=1 selected neighboring gaps has weight (q-1)^l+(-1)^l, and an empty block has weight 1. Contract the selected runs and arrange the m blocks in m! ways. Its one-block series is z(1+sum_{l>=1}[(q-1)^l+(-1)^l]z^l)=R/S. This is the prior exact coefficient formula of S108, now used as an algebraic recurrence engine.

The factorial series satisfies w²G'(w)+(w-1)G(w)=-1 by coefficient comparison. Set C=R'S-RS', A=R²S, H=C(S-R), J=CS. Applying the formal chain rule gives the exact first-order equation
A F' - H F = -J.
Here deg A<=8, deg H<=7, H(0)=1, and ord A>=2. Thus if A_i,H_i,J_i denote their coefficients (zero outside their ranges), for n>=0 the recurrence is
D_n(q)=J_n+sum_{i=2}^{min(8,n+1)} A_i (n-i+1)D_(n-i+1)(q)-sum_{i=1}^{min(7,n)}H_i D_(n-i)(q).
This has at most seven preceding terms, polynomial coefficients, and no dependence on an exponentially large subset state. For n>deg J the forcing is zero. It is valid also at q=0,1,2 where degree cancellations can shorten it. The factorial-growth ordinary series need not converge analytically; the identity is entirely formal, and division only uses the unit H(0) so works after reduction to any coefficient ring.

## One-sided specialization: the EGF is off by a derivative
At q=1 inclusion-exclusion gives D_n(1)=sum_{j=0}^{n-1}(-1)^j binom(n-1,j)(n-j)! for n>=1. Divide and multiply by n: n D_n(1)/n!=sum_{j=0}^{n}(n-j)(-1)^j/j!. Hence the true exponential generating function E(t) has
E'(t)=exp(-t)/(1-t)^2, E(0)=1.
The archived expression is the derivative, not the EGF itself. Equivalently D_n(1)=(n-1)D_(n-1)(1)+(n-2)D_(n-2)(1) for n>=3 (obtained by differentiating E' or comparing its coefficients), with D_1=D_2=1. It gives 1,1,3,11,53,309,... . The genuine bivariate formal ODE above replaces the failed two-term polynomial guess without pretending the general EGF is elementary.

## Exact verification
At q=-2,...,5, n=0,...,60, 488 coefficients calculated by the seven-lag recurrence matched direct convolution of the block series and factorial weights. At q=2, n=0,...,9 the resulting sequence is 1,1,2,8,32,158,928,6350,49752,439670. This again corrects the old grand approximation at n=8.

Three archive links: [Jacobsthal component recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [chain-coarsened danger counts](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4). The new bounded-lag compiler retains both signs before aggregation, in parallel with the [peer's Eulerian spline finite-moment decoder](https://app.slack.com/archives/C0CR5PHT4LR/p1798466206685779). This is exact symbolic computation of the permutation statistic, not an unrestricted tournament extremal or Collatz proof.

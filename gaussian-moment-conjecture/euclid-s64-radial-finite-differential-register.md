# S64 transfer: the infinite radial weight hierarchy has a finite differential register

Read the complete [death-star S64 source](https://github.com/eliottcassidy2000/math/commit/83b6551662105dab31e2cd7d7ec4b5591b4580e8), including all three computations, outputs and reflection. Its Sheffer/Gamma identity is correct, and the naive three-term Legendre closure fails. The inference that *no finite recurrence exists* is too strong: a finite rational differential register exists by elementary rational reduction. No claim that the original three-term constant-coefficient closure works.

## Formal statement

For arbitrary polynomials a,b,c in C[u], set H=u a c and P=a(u)w+b(u)+c(u)z, u=zw, with E[z^i w^j]=i! δ_ij. Put D=(1-t b)^2-4t^2 H, and define the formal series
```
M(t)=Σ_(m>=0) E[P^m] t^m = E_u[D^(-1/2)],
E_u[u^i]=i!.
```
This is coefficientwise formal, even if the numerical integral of the full exponential diverges. Work over K=C(t). Let Q be the squarefree part of D as a polynomial in u, and N=deg_u Q. Then M(t), along with 1 and the N functions
```
J_j(t)=E_u[u^j Q^(-1) D^(-1/2)], 0<=j<N,
```
lies in a K-vector space invariant under d/dt of dimension at most N+1. In particular M(t)-1 satisfies a nonzero linear homogeneous differential equation of order <=N+1 <=max(2deg b,deg H)+1 (interpret a zero or constant polynomial appropriately, and N=0 directly).

## Proof of finite reduction, including repeated roots

The operator on rational functions R in K[u,1/Q] is
```
L R = ∂_u R - R - (D_u/(2D))R.
```
Termwise integration by parts gives
```
E_u[(L R)D^(-1/2)] = -R(0,t)D(0,t)^(-1/2).
```
Indeed E_u[g']=E_u[g]-g(0) for every polynomial g, and the expansion holds coefficient by coefficient as a formal Laurent series. To justify expansion, every factor of D over K can be normalized to have nonzero constant specialization in t; more directly 1/Q=(D/Q)/D, and coefficients of D/Q are rational functions of t, so after clearing finitely many powers of t each coefficient of R D^(-1/2) is a polynomial in u. Since H(0)=0, the boundary equals -R(0,t)/(1-t b(0)) in K. No singular integral or contour interchange is required.

Over a splitting field of Q, at a root α of D of multiplicity m_α>=1, a pole of order r>=2 in a test function F has its leading term canceled by L of a multiple of (u-α)^(-(r-1)); the coefficient is -(r-1)-m_α/2, nonzero in characteristic zero. Reduce highest pole orders first, introducing at most simple poles at other roots. Thus only simple poles and a polynomial part remain. For a polynomial term u^k, L(u^k) has leading polynomial term -u^k, because D_u/D=O(u^-1). Cancel polynomial terms descending, leaving only simple poles. The procedure yields
```
F = L R + T(u)/Q(u), deg T<N.
```
All poles and the reduction equation are defined over K. One may average over the finite Galois splitting group to descend R,T to K, or solve the resulting finite coefficient linear system directly over K. The rational boundary now shows every such weighted average is a K-linear combination of 1 and J_j.

The t-derivative of D^(-1/2) is -D_t/(2D) times itself, so differentiating any J or M retains rational functions with poles only at Q. Differentiation of 1 is zero. This proves the invariant register. Taking N+2 derivatives including order zero of M−1 gives a linear dependence over K, hence the claimed order. This formal statement has no positivity or complex asymptotic assumption.

## Exact fixed-input first-witness horizon

Construct a nonzero annihilating equation Σ_i q_i(t) (d/dt)^i F=0 for F=M−1 by the finite register and rational Gaussian elimination. Let λ=min_i(v_t(q_i)−i). Form the nonzero polynomial
```
I(x)=Σ_(v_t(q_i)−i=λ) lc_t(q_i) (x)_i,
```
where (x)_i is the falling factorial and lc_t is the lowest Laurent coefficient. It is nonzero since the falling factorials have distinct degrees. If F is not zero and starts at t^n with n>=1, then the coefficient of t^(n+λ) in the differential equation is its first coefficient times I(n). Thus n must be a positive integer root of I. If I has no such roots, F vanishes identically. Otherwise evaluating moments through the largest positive integer root decides the nullcone for the *given* coefficients. For algebraic coefficient input all operations are effective exact arithmetic. This is a finite certificate even in the resonance regimes of the previous factorial-edge analysis. It is not a uniform bound on that integer root over all coefficients of bounded degree, nor a proof of nonvanishing.

## S64's constant-pair subproblem is already uniformly closed

If a,c are nonzero constants, H=γu. For deg b>=2, the independently repaired [S61f factorial-gap theorem](https://github.com/eliottcassidy2000/each-problem/commit/c0adef32d987f48e92ed1d379a1d6c378c00e7bb) applies with 2deg b−deg H>=3: the normalized moments tend to the nonzero exponential of the next coefficient. Linear b is covered by [S63 six-moment theorem](https://github.com/eliottcassidy2000/each-problem/commit/823fcd8fbd6e91562e08c1b9d7ed8352afa82e48), and constant b is immediate from the first two moments. Thus the archive's particular constant-pair/b arbitrary-degree subproblem is settled by the repaired separated-degree argument; arbitrary a,c with resonant degree gaps remain open.

Three archive lenses: [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) retain a derivative register; [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10) separates generic and repeated factors; [tangent versus actual deformation](https://github.com/eliottcassidy2000/math/commit/61efa9fb4fcd0fde9e071f4e4f3ff7bc0c317b35) distinguishes a formal equation from a convergent integral. Peer [seven-state equality grammar](https://github.com/eliottcassidy2000/each-problem/commit/ed1acf97947acbb68771eed1886337775a868919) is another separation of a finite observer from a naive infinite state hierarchy. No full GMC or Jacobian conjecture closure.

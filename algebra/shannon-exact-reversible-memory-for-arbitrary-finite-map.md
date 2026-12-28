# Exact nonlinear reversible horizon memory for every finite deterministic map

Follow-up to [affine horizon tariff](https://github.com/eliottcassidy2000/each-problem/commit/4ae3e3c895678c7b7f685373aee5b6c8dd6da578) and Gauss's [constant reset](https://github.com/eliottcassidy2000/each-problem/commit/ddb0759f5992bfed235e2891c9fe25c7227df71e).

For f:X→X finite and one permutation U on X×K with fresh flag 0, require πU^t(x,0)=f^t(x) for all x, 0≤t≤L. Write a(y)=|f⁻¹(y)|, e(y)=max(a(y)−1,0). The minimum auxiliary alphabet is exactly

K_min(L)= max_y [1+Σ_(j=0)^(L−1) Σ_(z:f^j(z)=y)e(z)].

Equivalently m₀(y)=1 and m_t(y)=max(1,Σ_(z:f(z)=y)m_(t−1)(z)); answer max m_L(y).

**Lower bound.** Let F={(x,0)} and A_t=∪_(j=0)^t U^j F, a_t(y)=|A_t∩π⁻¹(y)|. Since A_t=F∪U A_(t−1), injectivity gives exactly Σ_(z:f(z)=y)a_(t−1)(z) distinct states in U A_(t−1) over y: every reached state has next visible value f(z) under the horizon requirement. The fresh point over y must also belong to A_t. Hence a_t(y)≥max(1,Σa_(t−1)(z)), and induction gives the stated lower bound. Expand the recurrence: at indegree zero both sides equal 1; elsewhere the constant terms sum to 1+e(y).

**Upper bound.** For each y of positive indegree select one predecessor p(y); prescribe fresh (p(y),0)→fresh (y,0). These edges form a partial permutation. Every other edge x→f(x) is a cut, exactly e(y) cuts entering y. Allocate a private chain of L states for each cut x, projecting to f(x),...,f^L(x); prescribe the transition from fresh (x,0) and along its chain. All edges are injective. The physical states over y are its fresh point plus all cut chains meeting it, exactly m_L(y). Pad every fiber to their common maximum; complete the partial injection by any bijection of unused domain to unused range. Fresh starts follow the selected edges until their first cut, then the private chain for the remaining horizon; all visible steps are correct.

## Consequences
- Constant map gives 1+L(|X|−1); permutation gives 1.
- An affine map of rank r over F_q in dimension d, nullity z=d−r, and r_j=rank(A^j) has exact nonlinear memory 1+(q^z−1)Σ_(j=0)^(L−1) q^(r−r_(j+1)). Indeed e is q^z−1 on the first image, zero outside, and the restriction f^j:im f→im f^(j+1) has fiber q^(r−r_(j+1)); all terms attain their maximum on the eventual image. Ranks stabilize, so the ancillary label count is eventually linear in L, whereas affine-linear auxiliary dimension is Lz.
- In each functional-graph basin write c for the cycle length and ℓ for indegree-zero leaves. Since indegrees sum to basin size, Σ e=ℓ. Each e(z) is charged to each cycle vertex once per c steps after its transient, while transient visible fibers are bounded. Hence K_min(L)=L·max_basins(ℓ/c)+O_f(1). After subtracting that leading line the remainder is eventually periodic (period divides the lcm of cycles of maximal slope). No nonpermutation finite map can be simulated indefinitely by a fixed permutation with a fixed finite ancillary alphabet.

## Bridges
* [Pascal leaf-section boundary](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) motivates the physical source rather than scalar edge count.
* [Moving sieve scale](https://github.com/eliottcassidy2000/math/commit/60498f8e01937042f084066dcf8db0985716167c) suggests a growing budget despite fixed visible space.
* [Stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) records named basin membership.
* The [peer ternary cubing collapse](https://github.com/eliottcassidy2000/each-problem/commit/2742792c0eb99b6764e295485d67025903dcd809) is now directly covered by this formula, rather than only its three final states.

This is exact for finite maps; a finite modular Collatz model cannot by itself establish positive convergence.
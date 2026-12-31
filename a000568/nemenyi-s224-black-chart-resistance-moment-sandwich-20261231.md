# Black-chart return law and exact local electrical boundary

Use the [generic linear-radius black subdivision](https://github.com/eliottcassidy2000/each-problem/commit/2033c9bc377da397c29252aec675ab0660f8a984). A good SC root has black graph ball of radius R isomorphic to a subdivision of Q_d, d=(binom(n,2)−floor(n/2))/2. All statements below assume that ball, not a global cube.

## Exact moments and a resolvent sandwich

Let P be simple random walk on the actual black component. The two-step walk on SC vertices in the reference subdivision is (I+Adj(Q_d)/d)/2: choose a coordinate uniformly, then stay or flip with equal probability. Its root spectral measure is λ=1−J/d for J~Bin(d,1/2), by Walsh diagonalization; root weights equal 2^(-d) on every character. On the actual graph, any return walk of length 2k for k<R lies entirely inside distance k, and all its transition degrees are visible at distance k+1. Consequently its exact return moment is

    m_k = P^(2k)(root,root) = 2^(-d) Σ_(j=0)^d binom(d,j)(1−j/d)^k   (0≤k<R).

The actual P² restricted to SC is self-adjoint in degree measure with spectrum in [0,1]; conjugation by sqrt(degree) leaves the root diagonal unchanged. Its root measure μ has these moments, independently of events beyond the chart. In particular for 0≤z<1 and K<R,
 
    S_K(z)=Σ_(k=0)^K z^k m_k ≤ ∫(1−zλ)^(-1)dμ(λ)
       ≤ S_K(z)+m_K z^(K+1)/(1−z).

The upper bound uses λ^(k)≤λ^K for k>K, and holds for the reference measure too. The two full resolvents therefore differ by no more than the displayed interval width. By the binomial Chernoff bound m_K≤(3/4)^K+exp(−d/16) (split at J=d/4). Taking K=R−1 gives exponentially small local-chart error even for z approaching 1 at a sufficiently small exponential rate. The stationary atom at λ=1 is NOT removed by the finite moments; no full z=1 Green function claim.

## Wired boundary in the actual graph

Give each black edge unit resistance. Let the boundary be the black-distance sphere 2r≤R at the root. In the model, each cube level-j to level-(j+1) set of edges has c_j=(d−j)binom(d,j) elements, split into two unit-resistance edges by subdivision. Permutation of cube coordinates is transitive on every radial layer and crossing. The unique Dirichlet solution with root voltage 1 and sphere voltage 0 therefore is constant on each layer. Parallel crossings and series layers give the EXACT wired resistance

    R_eff(root, sphere 2r) = 2 Σ_(j=0)^(r−1) 1/[(d−j)binom(d,j)].

This also holds in the actual graph: a path exiting the ball must encounter the grounded sphere first, and interior degrees are within the exact chart. Outside edges carry no current under the wired problem; clamping every exterior vertex to 0 is the energy-minimizing solution on the exterior once the separating sphere is 0. For any individual target at distance≥2r, this wired value is a lower bound by Rayleigh monotonicity. There is a simpler exact exit-time identity. In the SC two-step reference chain, forward crossing probability from level j is (d−j)/(2d), the reverse is j/(2d), and holding probability is 1/2. For the first hit of level r, solve the birth-death difference equation: with Δ_j=E_j τ−E_(j+1) τ,

    (d−j)Δ_j − jΔ_(j−1)=2d.
    Δ_j = 2d (Σ_(i=0)^j binom(d,i))/c_j.

The actual black walk's first time hitting sphere 2r is twice the two-step hitting time. Therefore E_root τ_2r=4d Σ_(j=0)^(r−1)(Σ_(i=0)^j binom(d,i))/c_j. At r=1 this is exactly 4 steps. Again only the named wired boundary is closed, not the global diameter or pairwise resistance.

## Related sources

[Moment extremal sandwich](https://github.com/eliottcassidy2000/each-problem/commit/14655ef42008a11bcc5df416a0e8f6b08eb9d29b) uses quadrature for a general given moment vector; here the finite moments are exact binomial reads from the literal graph. [Partial-cube bridge ranks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45423-L45431) and [signed spectrum on the quotient walk](https://github.com/eliottcassidy2000/each-problem/commit/5261879637eaced6e1fb9bef4c998ea0f26c8d6e) motivate distinguishing local radial transport from all-class spectral modes. [First-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) is the stopping-time analogue; the marked sphere has literal boundary data. No unrestricted tournament graph spectral gap is asserted.
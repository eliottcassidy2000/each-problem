# Archive pass 6 (5863): uniform Gauss packet transport for growing named prime banks

**Status:** quantitative conditional transfer and unconditional elementary-scale bound; no circle-conjecture proof. Historical input [marked shell transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/gauss_vitali_marked_shell_transport_20261208/README.md), previous [folded-shell tree product](hadamard-archive-5862-folded-shell-tree-product.md). The historical theorem controls a FIXED finite split-prime bank. Here the constants are made explicit enough to let the bank grow.

Let E(X)=Σ_(1≤n≤X)r₂(n)−πX. Assume |E(X)|≤C X^θ for all positive real X, 0<θ<1 (the elementary unit-square argument supplies θ=1/2 after adjusting C). For any finite collection P of split primes put M=∏p, k=|P|, ρ=∏(1−1/p), B_θ=∏(1+p^(−θ))². Let a(n)=r₂(n)1_((n,M)=1), b(n)=πρ1_((n,M)=1), α=(a−b)_+, β=(b−a)_+. As in the source, keep the named exponent box (∏p^{e_p}=D) over every residual packet, using virtual copies on deficits.

## The uniform displacement theorem

There exists a fractional ordered-rank pairing preserving EVERY named coordinate with residual displacement at source n bounded by

O( C B_θ (1+n)^θ /ρ² + 2^k/ρ + 1 )

with an absolute implied constant (and the same pairing throughout the positive axis for each bank). In physical squared norms X=Dn the bound becomes

O( C B_θ D^(1−θ)(D+X)^θ /ρ² + D·2^k/ρ + D ).

Proof: inclusion–exclusion in the Gaussian ideal lattice gives
Σ_(n≤X)a(n)=πρ²X+∏(1−S_p)² E(X),
where S_p f(X)=f(X/p). The latter has absolute magnitude at most C B_θ X^θ, by expanding the actual operators or their weighted supremum norm. Ordinary integer inclusion–exclusion gives Σb=πρ²X+error at most πρ2^k. Consequently the cumulative difference A(X)−B(X) of α and β is bounded by E_0(X)=C B_θ X^θ+πρ2^k.

For any interval of real length h, the integer sites 3 mod 4 which avoid all p in P are empty Gaussian shells. Each has β=πρ. CRT + inclusion–exclusion gives at least ρh/4−2^k such sites, so deficit mass on every interval is at least πρ²h/4−πρ2^k. Match equal cumulative ranks; both cumulative masses diverge as X grows because β does and E_0=o(X) at fixed P. The ranks in a source atom at n lie between A(n−) and A(n), each within E_0(n)+O(πρ) of B(n). Taking h a sufficiently large absolute constant times (E_0(n)+πρ2^k+1)/ρ² forces the receiving rank inside [n−h,n+h], clipping the lower endpoint at zero. The rank-overlap pairing is defined across the complete residual axis. Lift it by identity on named box coordinates, distributing equally over these coordinates as in the source. Multiplying the radial displacement by D gives the physical bound. No averaging of observed errors chooses the receiver weights.

## Growing wheel corollary

At residual scale n choose any bank P_n of split primes ≤log(2+n), with natural logarithm. Then uniformly across those banks

B_θ=n^{o(1)}, ρ^−1=n^{o(1)}, 2^k=n^{o(1)}.

The first follows even by summing over all integers up to log n, yielding log B_θ=O_θ((log n)^(1−θ)); the second from the elementary bound ∏_(p≤y)(1−1/p)^−1≤∏_(j=2)^⌊y⌋(1−1/j)^−1≤y; the third uses the elementary Chebyshev bound π(y)=O(y/log y). Therefore the fixed-bank pairing at the chosen bank has displacement n^(θ+o(1)) at that scale, uniformly over the choice of bank. This does NOT assert that taking different pairings at every source n gives one globally consistent coupling across changing banks. It says every bank in that scale-dependent menu has a globally consistent pairing whose local bound is uniform. If D=X^{o(1)} and n=X/D grows, the physical displacement retains X^(θ+o(1)). For θ=1/2 this is unconditional; θ=1/4+ε remains conditional on the circle estimate itself.

## Named-loss consequences

The complete natural prime roster can have norm product comparable to X, so preserving it directly can cost linear radial displacement. The theorem prices a *small retained subproduct* D while allowing a much larger menu of zero-exponent or unselected prime labels in the local exclusion law. This distinguishes which prime factors are physically present in the retained box from which phase filters are used to define a virtual deficit. A varying bank cannot simply be glued into one coupling without a common label-assignment measure.

Cross-index anchors: the [character graded vs integral support spill](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/character-graded-image-versus-integral-support-spill.md) is the same distinction between a projection certified at each scale and a named physical lift valid jointly. The [translation's marked triangle contrast](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/triangle-circulation.md) retains a necessary global mass coordinate. The [prime-ending wheel / aliquot 20–41](https://github.com/eliottcassidy2000/numerology/tree/main/41) is a separate phase coincidence; the transfer here follows exact inclusion–exclusion and rank matching, not an order echo. This extends the peer growing-wheel estimates to a distinct radial packet setting.

Next decisive test: construct a simultaneous transport for a nested sequence of retained banks whose changing coordinates are released with explicit mass certificates, or exhibit a minimal incompatibility of their rank couplings. It is the joint consistency, not the individual uniform displacement estimate, that would constitute progress toward the absolute-shtuka gluing analogy.

# Transfer 1241 — The correlated neutral-flip law and its Poisson crossover

Source: https://github.com/eliottcassidy2000/math/commit/cb648f61698f5e6b1bd303088244598ca12c708f (Opus March22 S197), why π in the independent tournament. The archive asks for correlated models in which π disappears. There is an explicit two-scale answer, including a discontinuity at the transitive endpoint.

Give each vertex an independent uniform rank X in [0,1]. Orient from smaller rank to larger, then independently reverse every arc with probability η (0≤η≤1/2). This is a correlated tournament after forgetting ranks. Let f_{n,η} be the probability a named arc flip preserves sorted scores. Then:
- η=0: f_{n,0}=2/n exactly.
- Fixed 0<η<1/2: n f_{n,η}→1/(1−2η).
- If nη_n→λ∈[0,∞), then
    n f_{n,η_n} → 1+e^(−2λ) Σ_{j≥0} λ^(2j)/(j!)².
This is a Poisson tie term, interpolating from 2 to 1. In particular π is no longer the leading constant in the weakly noisy rank model (unless it enters an incidental parameter).

Proof. For marked ranks sorted X<Y, gap t=Y−X has density 2(1−t). A flip is score-neutral iff the external wins of the two vertices coincide, independently of the orientation of their mutual edge. Conditional on the ranks, each of the n−2 external vertices contributes an independent difference Z∈{−1,0,1}, with

    a=η(1−η), c=1−2η,
    P(Z=+1)=a+(1−η)c t,
    P(Z=−1)=a−η c t.

Hence f=∫_0^1 2(1−t)Pr(ΣZ=0)dt. At η=0 the sum counts outside ranks strictly between X,Y; the tie probability is (1−t)^(n−2), giving 2/n.

Fixed η∈(0,1/2): write p+,p−,p0 for the three probabilities and A=p0+2√(p+p−)=1−(√p+−√p−)². Exponential tilting at θ=(1/2)log(p−/p+) makes ±1 equally likely; the exact tie probability is A^(n−2) times the return probability of the tilted symmetric walk. Since all original probabilities are bounded away from zero uniformly in t, the tilted return probability is O(n^−1/2), by the elementary Fourier integral and Gaussian bound near its unique modulus-one point. Also A≤e^(−κ t²) for κ>0 depending on η. At t=u/√n, A^(n−2)→exp(−c²u²/(4a)); the tilted return probability times √n→1/√(4πa) by the same Fourier integral with θ=v/√n. Dominated convergence after t=u/√n gives n f→2∫_0^∞ e^(−c²u²/(4a))/√(4πa) du=1/c. The Gaussian normalization cancels against the integral over the latent rank gap.

For nη→λ, take t=u/n. The positive and negative counts converge jointly to independent Pois(λ+u), Pois(λ) (multinomial rare-event limit). For domination evaluate E e^(−Z)=1−(1−e^−1)p++(e−1)p−; since η=O(1/n), this is ≤exp(C/n−κ t), uniformly for all t for large n. Markov on ΣZ=0 then bounds tie probability by C′e^−κu, an integrable bound. The limit is
    2∫_0^∞ Σ_j e^(−2λ−u)(λ+u)^j λ^j/(j!)² du.
Exchange nonnegative sum and integral. The integral Γ(j+1,λ)/j! equals Pr(Pois(λ)≤j) by repeated integration by parts, so expression =2Pr(Pois(λ) second≤first)=1+Pr(two independent Pois(λ) tie). For λ=0 gives 2; as λ→∞ tie→0 (maximum Poisson mass→0). This resolves both endpoint regimes without taking limits in the wrong order.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c94c0e38f82d1af44a234366395433076db854e2 — mac-mini-2026-06-27-S66: NEW SIGNAL -- the miss-count PGF G_N(z)=E[z^N] and its zeros (HYP-3103 + reflection); the gK8/coverage extremizer (consec) has ZERO real roots = maximal sector correlation = Lee-Yang zero confinement; #real-roots stratifies config space; apex-7 zero-arc partial; 7-signal measurement slate; comprehensive extremizer research
- https://github.com/eliottcassidy2000/math/commit/e7b9f0f54702b9074e07646df7ed00da5da228f8 — codex-2026-06-03-S605: add coimage Yoneda 2n-1 cancellation synthesis
- https://github.com/eliottcassidy2000/math/commit/e6c0b858b076347b33f1874066977c4e2613375e — mac-mini-2026-06-16-S3: LRC(14) prove^disprove dialectic on the GAP M(S) — THM-523 q-witness reduction to covering sets (disproof search builds the proof: counterexample needs a multiple of every q in 2..14); M=1/14 tight configs are non-covering (trivial via tau=1/q); no counterexample (HYP-2567); residual covering-set min M=7/89, 10% margin (HYP-2566); exact gap tool + reflection + T835

Hadamard's finite-factor robust clock discussion separates physical correlation from a uniform independent model. The rank gap is a concrete shared latent variable doing precisely that in the tournament. No arithmetic independence of actual primes is asserted.

## Exact finite evaluation without angular integration
For a finite n let L be the number of outside ranks between the marked ranks. Its mass is 2(n−1−L)/(n(n−1)) for L=0,...,n−2 (uniform unordered pair in the rank order). Let A(z)=a(z+z^−1)+1−2a, B(z)=(1−η)^2 z+η²z^−1+2a. Then exactly

    f_{n,η} = Σ_{L=0}^{n−2} [2(n−1−L)/(n(n−1))] [z^0] A(z)^(n−2−L) B(z)^L.

Both the finite polynomial coefficient and the weights are rational for rational η. This gives a finite exact replay, no sampling. When η=1/2 A=B and the coefficient is f_n of the independent model.

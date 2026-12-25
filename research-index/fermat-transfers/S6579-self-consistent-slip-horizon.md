# S6579 — Distinct positive states bootstrap the infinite phase-slip envelope

Source: [Collatz phase-slip clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_phase_slip_clock_20261202/README.md). **Proved conditional on a never-crossing positive integer orbit existing.** Let Z_s=B_s/3^s be its actual normalized intercept after s odd steps. The source bounded the number of small slip heights d_j≤b using the *maximal* Q_s. Keeping the actual normalized intercept gives the stronger self-consistent bound
    Z_s ≤ 2n + 1 + s/16,
    limsup Z_s/s ≤1/16.
In particular, for each b≥0,
    liminf fraction of j≤s with d_j>b ≥ max(0,1−2^b/16).
So at least half the odd inputs must slip four or more steps early (b=3), and at least 15/16 must slip at all (b=0). This improves the previous ceiling-density restriction, but does not exclude the high-slip regime.

Proof: on a never-crossing positive orbit the odd inputs x_j are distinct by the source's positive-cycle argument. The normalized intercept is nondecreasing when an odd step appends a positive summand, and unchanged at even steps; hence B_(t_j)/3^(j−1)≤Z_s. The source's identity therefore gives x_j<2^(b+1)(n+Z_s) whenever d_j≤b. The integer odd count yields N_b=#{j≤s:d_j≤b}≤2^b(n+Z_s)+1. Also
    3 Z_s=Σ_(j=1)^s 2^(−{(j−1)log₂3}) 2^(−d_j)
         ≤Σ_j 2^(−d_j)
         =Σ_(b≥0) 2^(−b−1) N_b.
For b=0,1,2,3 use the new bound on N_b, and for b≥4 use N_b≤s. Then 3Z_s≤2(n+Z_s)+15/16+s/16; rearrange to the stated inequality. Substitution back into N_b/s and taking limsup proves the density bounds. No averaging assumption on any given parity itinerary enters. 

The key difference from merely sharpening the maximal first-crossing calculation is feedback: if many slips are small then the actual odd visits must crowd into a bounded interval whose size is controlled by their same intercept. The argument uses distinctness, so it must not be transferred blindly to a finite first-crossing word that may already include a positive cycle. Large phase slips keep the multiplicative slope high and remain the unresolved case; this is not ordinary Collatz convergence.

## Finite horizon with a bounded number of slips

This also answers the question raised after [Lagrange's 50,000 extremal leaf replay](https://github.com/eliottcassidy2000/each-problem/commit/70cbf6cadc2273163b963afe1ee301b64463caa1): even if repeats are allowed, any coefficient-active prefix from positive odd n with at most K ticks has a seed-linear horizon for each fixed K. More precisely, let s be its number of odd input sites, J=ceil(16(3n+K+2)/15)+1. Then
    s ≤ max(J, 6[2^(K+1)(n+J/3)−n]+K+1).
If the first s sites are distinct, the earlier bootstrap works for this finite prefix and N_0≥s−K. Hence (15/16)s≤3n+K+2. Otherwise, when s≥J a repeated odd input must occur among the first J sites (the same argument applies to that prefix). Since d₁=0 and d_(j+1)≤d_j+1, every d_j≤K. The earlier actual height formula and the source's crude intercept bound give every first-J site < M=2^(K+1)(n+J/3). Repetition makes the subsequent odd-return path periodic within those previously visited values, hence all later odd sites <M. But every non-tick through j−1 contributes at least 1/6 to the normalized intercept, and the multiplicative factor is ≥1 before crossing. Thus x_j≥n+(j−1−K)/6. Combining with M proves the displayed bound. It is O(2^K(n+K)), uniform in all positions of the K slips, includes K=0, and does not require the absence of other cycles. It bounds the lifespan of this narrow near-greedy language, not all positive parity itineraries.

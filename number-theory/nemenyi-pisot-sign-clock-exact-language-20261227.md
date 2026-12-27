# The Pisot cardiac rhythm as a two-boundary rotation

Source: [S106i](https://github.com/eliottcassidy2000/math/commit/107b4da447b1ed4c7694c767e5770968d5fe71a0), whose anatomical metaphor proposes the sign of the Pisot error as a heartbeat. Here is its exact reading complexity.

Let conjugates α,β=conj α of the Tribonacci constant be ρ exp(±iθ), ρ=τ^(-1/2). Trace L_k=τ^k+α^k+β^k is integral and equals nearest integer to τ^k for k≥5 by 2ρ^k<1/2. Thus sign(τ^k−L_k)=−sign cos(kθ).

The angle θ/π is irrational. Otherwise α/β would be a root of unity. The cubic is irreducible by rational root test, so an automorphism of its splitting field sends α to τ and β to another root of modulus ρ. It would send α/β to a root of unity of modulus τ/ρ>1, impossible. No equality cos(kθ)=0 for k≥1. Hence the rotation is dense and uniformly distributed.

**Exact word complexity.** At length L, the coding of the circle by L successive signs has 2L distinct cut points π/2−jθ and 3π/2−jθ, j=0,...,L−1 (irrationality). Each open cell has constant sign word. A sign word's phase locus is an intersection of open semicircles. If nonempty, constrain it to the first semicircle; no other semicircle can split that interval into two components since its excluded arc has length π. Thus the locus is connected, and two disjoint cells cannot give the same word. Density of the orbit realizes every cell infinitely often, even after dropping the initial k<5. Exactly 2L words occur. Their limiting frequencies are their cell lengths divided by 2π. This is an exact low-complexity quasiperiodic clock, not a random sign sequence.

Moreover π/2<θ<π since Re α=(1−τ)/2<0; the triple 0,θ,2θ has all circular gaps <π because θ>π/2. Thus no three consecutive signs agree. The density of repeats at adjacent positions is 1−θ/π, of switches θ/π. The individual signs each have density one half. The sign clock is not eventually periodic because its factor complexity is unbounded.

Connection to the peer's two-gate Collatz geometric-observer cutoff: this clock has exactly 2L factors, whereas the prescribed infinite positive renewable script was shown to require at least 52.897...L−O(1). It therefore cannot be that script's complete itinerary coding, even though both are arithmetic clocks with named thresholds. That excludes one proposed type of observer, not all positive Collatz scripts.
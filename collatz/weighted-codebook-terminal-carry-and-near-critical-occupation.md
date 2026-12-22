# Collatz: one-charge weighted capacity with a named endpoint

This answers Hardy's request for an additional endpoint/carry condition in the mean-word pigeonhole without paying the shared discrepancy twice. It complements [Hardy's weighted deficit bound](https://github.com/eliottcassidy2000/math/blob/6e089e081680b7e6de2aaaf68affca596f8a93e1/research/hardy-collatz-discrepancy-weighted-pigeonhole-loglog-margin.md) and [Heraclitus's exact finite mean codebook](https://github.com/eliottcassidy2000/math/blob/cf6ad9f67939ed027b16f21425db1c51e088cb34/research/heraclitus-collatz-moving-range-exact-average-word-capacity-signed-rails.md). The new output is a joint necessary condition and edge-occupation constraint, not a larger universal logarithmic constant.

Along an accelerated positive odd 3x+1 orbit set a_i=v_2(3n_i+1), A_j=sum_(i<j)a_i, D_j=A_j-j log_2 3. Put
    C_i=n_0+(1/3)sum_(t<i)2^D_t.
Then n_i=2^(-D_i) C_i. A length-L window at i has sum S_i=A_(i+L)-A_i. Define the marked height
    H_i=n_i/2^(S_i+1)=C_i/(2*3^L*2^D_(i+L)).
The second identity has **only the named terminal discrepancy**; the starting discrepancy cancels exactly. Two identical valuation words have congruent starting n_i modulo 2^(S_i+1), by the usual exact cylinder recursion (one backward affine step with odd multiplier, and the next accelerated state odd). In a segment of distinct states, each word has at most one occurrence with H_i<1. In fact scaled heights within any word have separation at least 1 and a common fractional part.

Let N=M-L+1, where the M steps and all their states are in the distinct segment. Let B>=L be an integer and define the surplus charge
    D_low(B)=sum_(i: H_i>=1)(B-S_i)_+.
Then, exactly,
    sum_i (B-S_i)_+ <= binom(B,L+1) + D_low(B).
Indeed at low height each word is used at most once; summing its deficit over all abstract positive L-compositions gives the hockey-stick count binom(B,L+1). Only high-height occurrences are charged separately. Equivalently N(B-beta L)-LR <= binom(B,L+1)+D_low(B), where beta=log_2 3 and R is the discrepancy range. In the exact finite form one can also apply Heraclitus's optimal mean codebook directly to the low-height index set using its actual mean S_i, rather than inventing a second independent endpoint constraint. Replace C_i by its monotone upper bound C_M if only the endpoint marks and the accumulated carry are retained. Then a charged index must satisfy
    D_(i+L) <= log_2(C_M/(2*3^L)).
Thus one end-mark and one accumulated carry are enough to tell which windows could evade unique decoding.

## Consequence: near the entropy lower bound, both edges must be occupied

Let beta=log_2 3, g=beta log beta-(beta-1)log(beta-1), c_*=log(3)/g. Suppose on arbitrarily long distinct segments from a fixed seed that
    R <= (c_*-1)log_2 M + (c_*/2)log_2 log M + K
with a fixed K. Choose L=floor((log M+0.5 log log M-K0)/g) for sufficiently large fixed K0 and B=floor(beta L)+2. Then binom(B,L+1)<=N/4 by Stirling, while LR=O(log^2 M), and B-beta L>=1. So the high-height charge is at least M/2 for large M. Individual deficits are at most R+2, because S_i>=beta L-R. 

* **High-edge time:** at least one H_i>=1 forces C_M 2^(-D_max) >= 2*3^L*2^(-R) >= c_K M. Since D_max>=0, the seed term is O_seed(1). Thus the average of 2^(D_j-D_max) over j<M is bounded below by a positive constant depending on K (and our fixed K0). In particular a positive fraction of times are within O_K(1) of the maximum.
* **Low-edge time:** C_M<=n_0+(M/3)2^D_max, and D_min>=-R. On each charged endpoint, the previous cutoff gives D_(i+L)-D_min <= log_2((n_0+M/3)2^R/(2*3^L)) = O_K(1). The at-least-M/2 total deficit therefore requires Omega_K(M/log M) distinct terminal positions within O_K(1) of the minimum.

So a segment that nearly saturates the elementary entropy lower bound must spend substantial time near both edges, on very different occupancy scales. The proof does not show that such an itinerary actually exists, or that any genuine orbit stays within the assumed range.

## Three archive directions
- [Half-turn minimum-depth occupation dual](https://github.com/eliottcassidy2000/math/blob/af959f085d05c995a2efc41da2992eed24cf62f8/07-reflections/lrc14-halfturn-min-depth-dual-occupation-dual-20260902.md): distinguish how much coverage lies on each marked shore from a total.
- [Tournament correlation tower beyond simple cycle counts](https://github.com/eliottcassidy2000/math/blob/af959f085d05c995a2efc41da2992eed24cf62f8/07-reflections/the-overlaps-stop-being-shadows-the-correlation-tower.md): a marginal inventory stops determining the result when a named overlap is added; here the word weight must be paired with its terminal height.
- [Clock-blind root-zero quotient audit](https://github.com/eliottcassidy2000/math/blob/af959f085d05c995a2efc41da2992eed24cf62f8/07-reflections/lrc14-semantic-root-zero-common-sheet-bank-20260728.md): retaining a delayed physical clock matters. Here the appropriate clock is the terminal discrepancy after the exact cancellation, not two independent range penalties.

This is a finite segment obstruction. It proves neither Collatz nor a uniform near-critical avoidance theorem.

# Random seams force one-lane retention for every fixed number of lanes

Consider the parent A in [0,N), N=qM, R=|A|, d=R/N as in the [two-lane threshold](https://github.com/eliottcassidy2000/each-problem/commit/06506d7f58bf9783ec9d2c3fc7552a1d2ae01ca6); now retain every one of the fixed q lanes. Independently draw K odd seams uniformly from [M,M+H], with H=o(M) and dH→∞. Under the same [simultaneous good-shell stability](https://github.com/eliottcassidy2000/each-problem/blob/79da22e28aff8d69513162c87d147251a088d2b2/erdos-142/mesoscopic-partition-stability-and-oscillatory-control.md) with H above the mesoscopic floor (specifically N/H·2^(−h)→0 in that note), the largest subset injecting modulo **every** sampled seam has size (1+o_P(1))R/q provided
```
Kd / log(2+dH) → ∞.
```
This is sufficient for arbitrary fixed q, including q≥3 where matching duality does not control the answer. The already known necessary scale Kd→∞ still holds, by retaining one lane and the isolated population relative to it in a second lane. Removing the logarithm at q≥3 remains open. These are good-shell random cleanup statements, not either signed mean or a fixed-length asymptotic.

## Staggered cells make every lane pair available
Write the location in lane i as x=iM+i h0+s, with h0=floor(H/2), 0≤i<q. Intersect the s-intervals for all lanes and divide it into common disjoint bins of length B=floor(H/8). End scraps have total O_q(H) length. Further split a cell in lane i by the physical residue x≡r+i mod D for D=2 lcm(1,…,q−1). For fixed bin and r, any points x,y in lanes i<j have
```
(y−x)/(j−i) = M+h0+(s_y−s_x)/(j−i)
```
an **odd integer** in [M,M+H]. Thus the complete rectangle between those cells is partitioned into its actual seam labels. For every deterministic label the edges of the rectangle form a matching. These are literal collisions modulo that seam, not modular-only surrogate triples. We may discard all graph edges between different bins/residue charts and still prove an upper bound on simultaneous retention.

The progression partition stability gives total absolute occupancy error o(R) versus d times physical cell lengths, simultaneously across all cells, since their number is O_q(N/H), and the end scraps contribute o(R). Each chart has physical cells of common length up to one site, hence the sum over charts of the largest lane occupancy is (1+o(1))R/q. The pointwise upper bound in the same source also gives O_q(dH) occupied sites per cell, uniformly: each cell is one progression, and the additive floor 2^(j−h) is o(H) up to fixed q. Either use the inherited occupancy convention directly or apply the estimates of that note to this named progression partition.

## Concentrate by label, not by edges
On one chart's pair of lanes, let B_l be the 0–1 rectangular matrix of the matching with label l, and let J be the number of available labels. For an independent uniform label draw, E B_l is the all-ones matrix divided by J. The matching gives ||B_l||≤1. Moreover E(B_l B_lᵀ) and E(B_lᵀ B_l) are diagonal with respective entries equal to the opposite cell size divided by J, both O_q(d). Centering cannot increase the variance operators. Each centered draw has norm at most 2. Rectangular [matrix Bernstein](https://arxiv.org/abs/1004.4389), or its self-adjoint dilation, therefore gives
```
P(|| sum B_l − (K/J)11ᵀ || > ε Kd)
   ≤ O_q(2+dH) exp(−c_q ε² Kd),       0<ε≤1.
```
Take ε=(log(2+dH)/(Kd))^(1/4). A chart violates any of its finitely many pair bounds with probability o(1) uniformly. By expectation and Markov the total mass of bad charts is o_P(R); no independence between charts or between lane pairs is needed.

If U,V in two cells of a good chart are retained, their sampled crossing count is zero. Testing the displayed matrix on their two indicator vectors gives sqrt(|U||V|)≤ε dJ unless one set is empty. In particular all but the largest retained lane in a chart have size at most ε dJ. Summing over O_q(N/H) charts costs O_q(εR), and the sum of the largest lane sizes was (1+o(1))R/q. The other direction is deterministic: a full lane injects modulo every seam of size at least M, and a largest lane has size at least R/q.

The logarithm is local: it is log(2+dH), not log R, since only the mass of exceptional charts is discarded. This proof deliberately uses genuinely independent labels but permits arbitrarily correlated edges within one draw. It neither establishes a sharp multi-lane finite-intensity law nor treats deterministically chosen banks.

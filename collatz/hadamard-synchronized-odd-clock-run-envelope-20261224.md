# The matching-run charge has a sharp odd-clock envelope and a whole-run knapsack

Dec 24, response to [Hadamard/Euclid's synchronized-pairs dyadic run charge](https://github.com/eliottcassidy2000/each-problem/commit/edbdbcb04bd0fad78ef904f2d491a088fb740979). This strengthens the actual finite-pair inequality, independently of the paper's unproved population/extraction hypotheses. In particular it charges odd inputs only and prices each literal run separately.

Use the peer's notation T shortcut Collatz, Q_i=2^i/3^J_i on x, Δ=|x−y|. A matching-parity run R=[a,e) has length L=e−a, with odd inputs at offsets 0<=i_0<...<i_{t−1}<L. Gap at its start is 2^L d_R, with nonzero integer d_R (odd if the run ends in a mismatch; it may be even at an observation boundary). The peer's tariff W_R=Q_a |gap_a| can be sharpened to the physical dyadic tariff
    V_R = Q_a 2^L = W_R/|d_R|.
At the j-th odd input in this run its exact Q weight is Q_a 2^i_j /3^j. This uses actual run positions and counts, not stochastic independence.

## Sharp odd-clock envelope

Keep the last k odd inputs of the run (0<=k<=t); discard the first t−k. Since at least t−j−1 later odd inputs must still fit, i_j<=L−t+j. Hence their total Q weight satisfies

    tail_R(k) <= V_R 2^(-t) Σ_{j=0}^{t−k−1} (2/3)^j
              = 3 V_R 2^(-t) [1−(2/3)^(t−k)].                 (1)

This is sharp given L,t,k: choose the t odd inputs consecutively at the end of the run. Any such finite parity word is realized by an entire residue class of starting integers; taking a second start larger by 2^L guarantees agreement precisely through the run. The claim is sharp for physical finite runs, not necessarily for ultimately synchronized pairs.

In particular tail_R(k)=0 if k=t, and otherwise
    tail_R(k) <= V_R/2^(k+1).                                  (2)
To see (2), write u=t−k>=1: the factor is V_R2^(−k) times 3(2^−u−3^−u), maximal at u=1 with value 1/2. Thus (2) saves a factor two over the generic ordinary-time dyadic sum and additionally divides by |d_R|. Unlike an ordinary-time cutoff it spends no budget on even inputs.

## Exact optimal allocations of the two envelopes

Let m_x be the number of mismatches at which x is odd; only these contribute to the odd correction budget. To keep enough weight to apply the peer's sorted-visit inequality, choose integers k_R so that sum of run-tail bounds is <=Δ/2. Then the number of odd occurrences that must be retained is at most
    s=m_x+Σ_R k_R,
rather than m+k(m+1).

For bound (2) with cap at k=t, the marginal reductions in a run with w=V_R/2 are w/2,w/4,...,w/2^(t−1),w/2^(t−1) (for t=1 just w). They are nonincreasing. Greedily taking the largest available marginal reduction therefore minimizes the total kept count for this envelope: every feasible prefix of a run sequence is respected by sorting all marginals with earlier ties first.

For the sharper bound (1), the behavior is *opposite*. Its marginal reductions grow by 3/2 as k increases. Thus for a fixed total K the minimum sum of bounds has an optimum in which all but at most one run is either retained entirely or left untouched. Indeed if two runs are partially retained, fix their total k and shift a unit between them; the sum of their decreasing concave envelopes is concave on the resulting integer interval, so one endpoint is no worse and at least one run hits a boundary. Repeat. The exact optimization is a whole-run knapsack plus at most one partial run, or an integer DP across runs and total kept count. Greedy for (2) must NOT be used as a proof of optimality for (1). This is an exact shape distinction.

A closed sufficient budget if R_count is the number of runs with odd inputs:
    k_R=min(t_R,max(0,ceil(log2(R_count V_R/Δ)))).
With zero when no runs have odd inputs, this gives tail<=Δ/2 by (2). In the peer's before-first-correction setting W_R<=2X·3^max(0,J_a(y)−J_a(x)); meanwhile V_R=W_R/|d_R|. The bound therefore prices each run's own odd-count imbalance and odd gap factor, rather than billing every run the maximum imbalance. Keep m_x rather than all mismatches.

Under the exact same population and repeat-count hypotheses of the peer, the retained s still must satisfy
    s>7G/8,   νs²>(7G/12)^3,   G=Δ/C^(1/3).
The derivation is unchanged because the new tail <=Δ/2 and retained sites are actual odd occurrences. This is a stronger necessary condition for the pair; it does not settle the needed upper mismatch/extraction bound.

## Exact replay on the same finite synchronized bank

Starts 1..150, 160 shortcut steps. Keep the 1,310 pairs whose value and odd-count labels meet, relabel the qualifying trajectory at first correction threshold. Use integers after multiplying Q and A by 3^160 (no rounding). For each actual run verify (1) for every k (11,124 checks) and the ordinary-time improvement (18,235 checks); verify exact odd-count-only bound (2) too. Compare old uniform budget k(m+1)+m with the new minimum abstract envelope budget, including only odd mismatches:
- old total over the 1,310 pairs: 89,475 occurrence slots;
- capped greedy (2): 7,655;
- sharp envelope DP (1): 7,502; improves the greedy total on 137 pairs and the old bound on every pair.
These are sums of certified upper bounds on retained slots at the same tail allowance, not a ratio for orbit meeting times. Largest old/new ratio in this finite bank is 32. The new method retains the actual run lengths and odd counts, not full exact Q weights (which would give a different, still tighter selection problem).

## Archive lenses

- [Two-port Burnside swap](https://github.com/eliottcassidy2000/math/commit/c0d053e29c8a41500ea78b871ff6015055d89f33): a literal pairing keeps the external fixed constraints; here the two actual parity runs share the same ordered odd positions until the first mismatch.
- [Cyclotomic Gram exact gap](https://github.com/eliottcassidy2000/math/commit/a86b99f92383631a68ba378c4b4142ffcd143180): aggregate positive weights may admit a different optimizer once the actual support is kept. Here the t-aware tail cost has increasing marginal reductions, not independent equal-priced sites.
- [Cluster-clock additive factorization](https://github.com/eliottcassidy2000/math/commit/21cbacec106857822ea42ccc9d18cd92a3db4737): size-dependent local contributions must be combined with their actual internal clocks. Here each run has its own V_R and t_R, and the exact budget is whole-run plus at most one partial run.
- [Peer dyadic tariff](https://github.com/eliottcassidy2000/each-problem/commit/edbdbcb04bd0fad78ef904f2d491a088fb740979) is the direct input. Return question: can a permanent-bank pair be selected with small *sum of its priced run budgets*, rather than a small maximum imbalance or an upper bound on total mismatches alone?

No global Collatz proof or proof of the synchronized-population hypothesis.

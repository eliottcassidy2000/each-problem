# Whole-orbit Collatz minima pay a ballot factor

This sharpens the [endpoint-only entropy estimate from the Principia discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798684734094589). Let T(x)=x/2 if x is even and (3x+1)/2 if x is odd. Let A(M) count a≤M such that T^k(a)≥a for every k≥0. With β=log₃2, write h₂ for binary entropy. Then

    A(M) ≪ M^h₂(β) / (log M)^(3/2)     (M≥3).

The exponent of M is the same as in the endpoint argument, but requiring every prefix saves an additional factor log M.

## The exact prefix wall

Let n=ceil(log₂(M+1)); ignore the fewer than n starts a<n. Let j_k count odd steps among the first k. Because each intermediate state is at least a, the exact product of shortcut step ratios gives

    0 ≤ log(T^k(a)/a)
      = (j_k−βk) log 3 + sum_(odd i<k) log(1+1/(3 T^i(a)))
      ≤ (j_k−βk) log 3 + k/(3a).

Thus j_k−βk≥−1 for every k≤n. The map from starts in [0,2^n) to length-n parity words is injective: if two starts have the same parity at every step, their difference is successively multiplied by 1/2 or 3/2, so integrality through step n forces divisibility by 2^n.

## Counting the wall, not assuming randomness of trajectories

Give the binary words independent Bernoulli(β) weights. The centered walk S_k=j_k−βk has bounded increments and fixed positive variance. A word's weight is 2^(−n h₂(β)) exp(θ S_n), where θ=log(β/(1−β))>0.

We use the elementary one-sided bound O((z+1)/sqrt(m)) for survival for m steps above zero from z≥0, for either this walk or its negative. Here is a proof. Stop on exiting [0,L], L=sqrt(m), and let b bound the increment magnitude. For z<L, the probability of upward exit is at most (z+b)/(L+b) by the martingale for the position, since the downward overshoot is bounded by b. The nonnegative quadratic (x+b)(L+b−x) on the entire overshoot range has expected drift −variance per step before exit. Stopping first at a deterministic time and then taking a limit gives expected exit time O((z+1)(L+1)). The chance the walk has not exited by m is O((z+1)/sqrt(m)) by Markov. The result is trivial for z≥L. This also justifies the bounded stopped-position calculation.

Split n into three blocks of comparable lengths. On the event S_k≥−1 for every k and S_n∈[u,u+1), u an integer ≥−1, the first block has to survive from 1. The reversed last block's partial sums S_n−S_(n−k) must be at most u+2, so its negative walk must survive from u+2. Each requirement involves only its own block. Conditioned on the first and last blocks, the middle block must land in an interval of length one; its binomial maximum point probability is O(1/sqrt(n)) by Stirling (at most two lattice values fit). Independence therefore bounds the joint event by O((u+3)n^(-3/2)). Multiply these bounds by 2^(n h₂(β)) exp(−θu) and sum over u≥−1. The exponential sum converges, proving the stated bound after restoring fewer than n small starts.

No random model of Collatz was used; the tilted measures only count deterministic allowable words. This does not prove that any escaping orbit has sufficiently many low visitors, or that escaping orbits do not exist.

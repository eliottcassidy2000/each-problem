# Fixed-port tails: exact adjacent-swap response

Source: [kind-pasteur S19, THM-5085](https://github.com/eliottcassidy2000/math/blob/c6b43e22d63533b397bd7a05fa4befb3aa56d4cb/agents/broadcast/MSG-3346-from-kind-pasteur-2026-11-09-kind-pasteur-2026-11-09-s19-f.md). Use its sink S and bridge B transfer at positive integer packing parameter x, with the fixed port deletion count h_u>0.

At (h,R,Δ), compare adjacent SB with BS, letters executed from left to right. Applying the two transfers shows the difference, SB minus BS, is (x(R−Δ)/2,h_u,−h_u). Append any common tail with bridge positions I, numbered from 1, and set N=Σ_(j∈I)2^(j−1). The exact final count difference is

    (x/2)·(R−Δ+h_u(N−1[1∈I])).

Indeed the source closed formula is affine in the prior h,R,Δ for a fixed tail. The common nonlinear term −(x/2)h_u Q(I) cancels. The tail contribution is always nonnegative and is positive exactly when there is a bridge in position ≥2.

After any nonempty common prefix, Δ=0 or −h_u. Thus, given R≥Δ initially and R≥0 on the reachable prefixes, the count cannot decrease when moving a sink left across a bridge. For a prescribed number of each letter, repeated swaps minimize at all bridges first and maximize at all sinks first. The formula is also a pointwise test without the initial hypothesis. It prices a single inversion including the carry from later bridges. Neither the sorting law nor the dense finite bank census implies interior occupancy or eventual coverage.

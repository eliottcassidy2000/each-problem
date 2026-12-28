# Transfer 935 — finite prime-box Möbius cancellation is a sharp antichain theorem

Source [opus:2026-03-16:S90bj](https://github.com/eliottcassidy2000/math/commit/b23356da6ab60b50e3e2e0591187e224725483d1) calls the finite squarefree cube a prime torus. Its actual threshold subcomplex admits an exact combinatorial bound but does not establish RH.

For distinct primes p_1<...<p_r let P=∏p_i, and M_P(X)=Σ_{d|P,d≤X}μ(d). For every r≥1 and X≥1,
 |M_P(X)|≤binom(r−1,floor((r−1)/2)).
The constant is sharp for each fixed r over choices of prime sets and X. Moreover, with Q=P/p_1 the exact residual is
 M_P(X)=Σ_{d|Q,X/p_1<d≤X} (−1)^{ω(d)}.
So the signed cancellation resides on a literal antichain, not the entire hypercube.

Proof: pair each d|Q with p_1d; their signs are opposite. Both occur iff d≤X/p_1, neither if d>X, and only d in the displayed interval survives. If one residual subset properly contains another, their product ratio is at least p_2>p_1 (if r=1 there is no comparable pair). But two residual products have ratio strictly less than p_1, impossible. Thus they are an antichain of subsets of r−1 prime names. The standard permutation-chain proof of Sperner's inequality is short: each subset of size j lies on j!(r−1−j)! maximal chains, and an antichain meets at most one subset on each chain. Divide by (r−1)! to get Σ binom(r−1,|S|)^{-1}≤1, hence the bound.

Sharpness: for fixed r choose r primes in [Y,2Y] for arbitrarily large Y, by the prime number theorem (only this standard existence fact is used). Set j=floor((r−1)/2), X=(2Y)^j and Y>2^{j+1}. Every j-element product of the other primes is ≤X and ≥Y^j>X/p_1. Products with smaller cardinality are ≤(2Y)^{j−1}≤X/p_1; products of larger cardinality are ≥Y^{j+1}>X. Thus the residual consists of exactly the middle layer and every sign is (−1)^j. Equality follows. For j=0, X=1 gives the same result directly.

The threshold family K_X={S:∏_{i∈S}p_i≤X} is a downward-closed simplicial complex. Including the empty face in the sum gives M_P(X)=−reduced χ(K_X); each prime support is a face, not a separately oriented torus. This exact Euler characteristic and antichain cancellation are scoped to a fixed set of primes. They cannot control the actual infinite-prime Mertens summatory function at square-root scale, and no RH proof is claimed.
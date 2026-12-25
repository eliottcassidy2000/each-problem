# Forgetting tournament labels kills the nonlazy parity mode

Let \(M=\binom n2\). Compare the rate-one continuous arc-flip chain with the nonlazy discrete chain that flips exactly one uniformly chosen arc per step. Project both onto isomorphism classes, with stationery weights induced by the uniform labelled cube. At
\[
t=\left\lfloor M\bigl((3/8)\log n+s\bigr)\right\rfloor
\]
for fixed real \(s\), their projected likelihoods differ by \(o(1)\) in stationary \(L^2\), **uniformly over all initial tournaments**. Thus any profile proved for the continuous-time quotient at this window transfers with the same constants to the nonlazy quotient. There is no such assertion for the labelled cube, whose discrete parity mode persists forever.

This extends the [quotient lower fence](https://github.com/eliottcassidy2000/each-problem/commit/6c6fde106515b4736dc6dbe648c5318668cd0191) and the [signed support bank](https://github.com/eliottcassidy2000/each-problem/commit/79775ad3c26f1258b2ba59640653de7b5e9547a9) from fixed support degrees to the actual clock comparison.

## Complement obstruction and exact negative spectral edge

Relabel the initial board uniformly and expand its law in signed edge Walsh characters. Every coefficient has modulus at most one and vanishes if a support automorphism negates its character. A lone-edge component does this by swapping its endpoints. At the other end, if a support's **complement** has two isolated vertices, their transposition fixes the complement character and negates the full-support character. It therefore negates their product, the character of the support. A surviving complement has at most one isolated vertex; hence with \(k\) edges missing, \(k\ge\lfloor n/2\rfloor\).

This bound is attained: take the missing graph to be a matching of \(\lfloor n/2\rfloor\) pairs. Its automorphisms are pair permutations and swaps within pairs; there is at most one unmatched vertex. For the former the signs on the full graph and matching are both positive, using any coherent orientation of the matching edges. For a swap within a pair both signs are negative. Thus the support stabilizer sign is always positive, and averaging produces a nonzero invariant. The lowest discrete eigenvalue in the quotient is consequently
\[
-1+2\lfloor n/2\rfloor/M.
\]
In particular the period-two Walsh character of the labelled chain has disappeared.

## Uniform L² comparison at the cutoff scale

A degree-\(e\) character is multiplied by \(a_e=(1-2e/M)^t\) in discrete time and \(b_e=\exp(-2et/M)\) in continuous time. Put \(w=\exp(-4t/M)=n^{-3/2}\exp(-4s)(1+o(1))\). For \(e\le M/2\) both squared multipliers are bounded by \(w^e\). All continuous multipliers satisfy this bound. For \(e>M/2\), the sum of discrete squared multipliers over surviving supports is at most
\[
\sum_{k=\lfloor n/2\rfloor}^{\lfloor M/2\rfloor}\binom Mk w^k=o(1),
\]
because \(e_{\rm Euler}M/k=O(n)\) throughout the range, whereas \(nw=O(n^{-1/2})\).

For the terms bounded by \(w^e\), use the graph of the support, which has no connected components on two sites. The total weight of connected supports on \(v\ge3\) sites is at most
\[
\binom nv v^{v-2}w^{v-1}(1+w)^{\binom v2}.
\]
Choose a marked spanning tree and bound the remaining edges freely. Since \(nw=o(1)\), this is at most \(w^{-1}(e_{\rm Euler}\,n w\exp(nw/2))^v/v^2\). Summing over \(v\ge4\) gives \(O(n^4w^3)=o(1)\); the triangle weight is \(O(n^3w^3)=o(1)\). Wedges have total weight \(W=n\binom{n-1}{2}w^2=O_s(1)\).

For assemblies of disjoint components, dropping disjointness and dividing by the component-count factorial bounds the full expansion by the exponential of the total connected weight. Assemblies containing a nonwedge have total weight \(o(1)\), by marking one nonwedge first. Assemblies of \(j\) wedges have total weight at most \(W^j/j!\), so their tail is uniformly summable at fixed \(s\). On each fixed number of wedges, \(e=2j\) is fixed, and \(a_e/b_e\to1\) since \(t=O(M\log n)\). It follows from Parseval that the squared \(L^2\) difference is \(o(1)\), including the high-degree bank by the complement bound. Symmetric labelled likelihoods are exactly the quotient likelihoods pulled back, so this also bounds the total variation distance between the two quotient laws.

The same estimates give a self-contained uniform post-cutoff upper bound: for fixed \(s\ge0\), stationary chi-square is at most \(\exp(e^{-8s}/2)-1+o(1)\) in either clock, with the same proof using the exact wedge weight. The continuous transitive-start score-square lower bound transfers by the comparison, including the \(O(M)\) window by its variance estimate. No claim about labelled nonlazy mixing or the Chan–Pak height spectrum follows.

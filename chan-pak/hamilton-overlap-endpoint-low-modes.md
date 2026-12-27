# The low modes of Hamilton arc covariance are pinned to the endpoints

2026-12-27. In a uniform labeled \(n\)-vertex tournament let \(X\) be the arc-incidence vector of a uniform Hamilton path conditional on the tournament. Put \(C=\operatorname{Cov}(X\mid T)\). With probability tending to one, at least \(2n-1\) eigenvalues of \(C\), counting zeros, are \(O(n^{-2})\). More precisely the entire span of the out-star and in-star incidence rows is a \((2n-1)\)-dimensional subspace of Rayleigh quotients \(O(n^{-2})\). No marked Walsh estimates are needed for this subspace.

## Uniform endpoint bound by inserting a named vertex

Fix a vertex \(v\) and condition on \(T-v\). Given any Hamilton order of \(T-v\), consider disjoint consecutive pairs at which \(v\) can be inserted. Each such insertion requires two independent, specified orientations of arcs incident to \(v\). Between disjoint pairs these tests are independent, and each passes with probability \(1/4\). There are \(\lfloor(n-1)/2\rfloor\) such pairs. Thus for an absolute \(c>0\), a given old order has fewer than \(n/32\) legal marked insertions with probability at most \(e^{-cn}\) for all sufficiently large \(n\). Averaging over the Hamilton orders of \(T-v\), then applying Markov, gives probability at most \(2e^{-cn}\) that more than half of the orders are bad. Good insertions yield distinct Hamilton orders of \(T\): deleting \(v\) and reading its position recovers the old order and slot. Consequently \(H(T)\ge nH(T-v)/64\) except with exponentially small probability, simultaneously for all \(v\) by the union bound.

The number of paths starting at \(v\), or ending at \(v\), is separately at most \(H(T-v)\), since deleting an endpoint always leaves a directed Hamilton path. Both endpoint distributions therefore have max probability at most \(64/n\) on the same event.

## Convert the endpoint scale to the arc-space scale

Let \(B=(B_{\rm out};B_{\rm in})\) be the \(2n\)-by-\(\binom n2\) arc-star matrix. Every path satisfies \(B X=(\mathbf1-e_{\rm last},\,\mathbf1-e_{\rm first})\). The endpoint cap and \((a+b)^2\le2(a^2+b^2)\) imply
\[
 z^\top B C B^\top z\le (128/n)\,\|z\|^2 .
\]
Now \(B B^\top\) is the block matrix with diagonal blocks the out- and in-degree diagonals and off-blocks \(A,A^\top\), where \(A\) is the ordinary directed adjacency matrix. Divide by \(n\). The diagonal blocks are \(I/2+o_{\mathbb P}(1)\) in operator norm by scalar Chernoff and a union bound. Write \(A=(J-I+S)/2\) with \(S\) the skew sign matrix. The Hermitian matrix \(iS\) has \(\mathbb E\operatorname{tr}((iS)^4)=O(n^3)\): a closed length-four walk must repeat each unordered independent sign edge, so at most three vertices participate. Thus \(\|S\|_{\rm op}/n=o_{\mathbb P}(1)\). In operator norm \(BB^\top/n\) approaches the matrix with both diagonal blocks \(I/2\) and both off-blocks \(J/(2n)\). Its eigenvalues are \(0,1/2,1\), with the first and last simple. The vector \((\mathbf1,-\mathbf1)\) remains *exactly* in the kernel of \(BB^\top\), so all other eigenvalues are at least \(n/3\) with high probability. For \(y=B^\top z\) choose \(z\) orthogonal to this kernel, giving \(\|y\|^2\ge(n/3)\|z\|^2\). The Rayleigh quotient of \(C\) at \(y\) is at most \(384/n^2\). Min-max gives the claim.

## Complement to the second-term trace calculation

In the [proposed second-term expansion](https://app.slack.com/archives/C0CR5PHT4LR/p1798371476335109), the matrix \(T_0=(m+2m^2)I-m^2 B^\top B\), \(m=2/n\), has \(2n-2\) modes \(o_{\mathbb P}(1/n)\) just from the same Gram comparison. Its remaining single incidence mode also contributes \(O_{\mathbb P}(n^{-q})\) to any fixed \(q\)-th trace. The bulk shift contributes \(q\,2^{q+1} n^{1-q}\) relative to \(M m^q\); removing the incidence modes contributes \(-2^{q+1}n^{1-q}\). This verifies the sign of the proposed pure-incidence correction. For the one and two diagonal insertions, the difference from replacing each \(T_0\) by \(mI\) is a sum of a scalar \(O(n^{-2})\) correction and rank-\(O(n)\) pieces. For the latter the trace bound is \(O(n)m^{q-j}\|D-mI\|^j=o_{\mathbb P}(n^{1-q})\), for \(j=1,2\) under the stated uniform diagonal hypothesis. The actual-compression argument above identifies the small modes directly with the two endpoint indicators, and does not by itself establish the rest of the cumulant expansion.

## Archive parallels

- [Dual root registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa): incidence geometry keeps a vertex-scale representation distinct from the arc-scale spectrum.
- [Skein differences under local modification](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76): compare paths through a named local change with their induced paths on a smaller object. Here insertion at disjoint slots provides an exact injection.
- [Private endpoint layers](https://github.com/eliottcassidy2000/math/commit/5f8768621ee47cf49a70b9e5bba8e5f7b47fa438): only the two actual missing contacts are allowed to fluctuate in a star read, unlike the abstract two-shore incidence law.

Nothing here assumes the endpoint choices are independent of each other or independent of the random tournament.

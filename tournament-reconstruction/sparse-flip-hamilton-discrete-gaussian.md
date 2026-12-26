# A discrete-Gaussian saddle for sparse flips off the transitive tournament

Flip **all unordered arcs independently** off the increasing transitive order with probability \(p_n<1/2\). This assumption is necessary for the Eulerian expectation; a model freezing adjacent arcs is not included. Write
\[
\lambda_n=\log\frac{1-p_n}{p_n},\quad x_n=\frac n{\lambda_n},\quad A_n=e^{\lambda_n}(x_n/e)^n.
\]
If \(\lambda_n/\sqrt n\to a\in(0,\infty)\), then
\[
\frac{\mathbb E H}{A_n}
=\sum_{j\in\mathbb Z}e^{-a^2(j-\{x_n\})^2/2}+o(1).
\]
The factor depends on the fractional saddle position. It is a genuine discrete Gaussian, not a continuous saddle constant. Furthermore under the probability law on orderings obtained by weighting each ordering by its probability of being a directed path, the law of its number \(d\) of descents, centered at \(\lfloor x_n\rfloor-1\), is within \(o(1)\) TV of that discrete Gaussian normalized to total one. This is a law of **expected path occurrences**, not of a quenched random tournament's path histogram.

## Exact reduction
An ordering with \(d\) descents has path probability \(p_n^d(1-p_n)^{n-1-d}\). If \(A(n,d)\) denotes its descent count, the sum over all orderings is \((1-p_n)^{n-1}\sum_d A(n,d)q^d\), \(q=e^{-\lambda_n}\). The identity
\[
\sum_{u\ge1}u^n q^{u-1}
=(1-q)^{-n-1}\sum_d A(n,d)q^d
\]
follows by sorting the values of an \(n\)-tuple in \([u]\), breaking ties in index order: a given sorted permutation forces strict increases at its \(d\) descents, leaving \(\binom{u+n-1-d}{n}\) tuples. Thus the prefactor multiplying the sum on the left is \((1-p_n)^{n-1}(1-q)^{n+1}=1+o(1)\) in the stated regime. The earlier [second susceptibility](https://github.com/eliottcassidy2000/each-problem/commit/6f27e2c906014ef5b496b4c043d59b1b6c74600c) concerns fixed low orders rather than this moving saddle.

## Lattice limit and actual descent weights
For the term at \(u=x_n+y\), dividing by \(A_n\) gives \(\exp(n[\log(1+y/x_n)-y/x_n])\). For bounded \(y\) this is \(\exp(-a^2y^2/2)+o(1)\) uniformly. On \(|y|\le x_n/2\) it is bounded by \(e^{-c y^2}\) for some fixed \(c>0\). Beyond that central range the exponent is \(-\Omega(n)\) at the boundary and falls with slope at least a fixed positive multiple of \(\lambda_n\); the right tail is geometrically summable and the far left has only \(O(\sqrt n)\) terms. Truncating to fixed distance from the saddle and then growing that distance proves the theta sum.

To transfer from summation indices to actual descents, for \(d+1=x_n+O(1)\) use the coefficient identity
\[
A(n,d)=\sum_{j=0}^{d}(-1)^j\binom{n+1}{j}(d+1-j)^n .
\]
Its terms other than \(j=0\), relative to \((d+1)^n\), have total magnitude at most \((1+\exp[-n/(d+1)])^{n+1}-1=o(1)\), uniformly there. For all \(d\), \(A(n,d)\le(d+1)^n\) by the nonnegative sorted-tuple identity. Hence the same tail bound and finite central comparisons give the TV result.

At the exponentially smaller scales \(\lambda_n/n\to c>0\), the corresponding pressure is instead \(\max_{u\ge1}(\log u-c(u-1))\). At the tie \(c=\log((u+1)/u)\), with \(\lambda_n=cn+b+o(1)\), only the adjacent counts \(u-1,u\) survive, with limiting weight ratio \(e^{-b}\). This follows by the same exact sum and geometric tails. Neither asymptotic is a local motif or maximum-Hamilton-count theorem.

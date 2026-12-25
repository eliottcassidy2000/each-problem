# Sharp variance of the same-score flip count

This strengthens the [same-score flip concentration result](https://github.com/eliottcassidy2000/each-problem/commit/41ffa6b4f1b2eb5fda2b2103966282adf625b1c5). In a uniform tournament on $n$ vertices let $X$ count physical single-arc flips preserving the sorted score sequence and $M=\binom n2$. Then
$$
\operatorname{Var}X\sim\frac{2/\sqrt3-1}{\pi}n^2,\qquad
\operatorname{Var}(X/M)\sim\frac{4(2/\sqrt3-1)}{\pi n^2}.
$$
This is also the variance scale and coefficient for the number or fraction of distinct score-preserving neighbors in a uniform ordinary tournament class, using the exponential exception bound in the parent note (take the fraction to be zero for an isolated class). No Gaussian limit for the fluctuations is claimed.

A neutral pair has equal residual outdegrees after its mutual arc is deleted. Its probability is $p_n=4^{-(n-2)}\binom{2n-4}{n-2}$.

**Overlapping pairs give the main term.** At pairs $uv,uw$, expose the three internal arcs. The external outdegrees of $u,v,w$ are three independent $\operatorname{Bin}(n-3,1/2)$ variables. Both neutral events require the latter two to equal the first up to two shifts in $\{-1,0,1\}$. With $b_i=2^{-(n-3)}\binom{n-3}{i}$ and the three independent bits $c=1_{u\to v}$, $d=1_{u\to w}$, $e=1_{v\to w}$, their exact joint probability is
$$
J=\frac18\sum_{c,d,e\in\{0,1\}}\sum_i b_i b_{i+d-e} b_{i+c+e-1}.
$$
For any of those shifts, Stirling on $i=(n-3)/2+x\sqrt{n-3}$ and a Riemann sum give $J\sim 2/(\pi\sqrt3\,n)$. One may take a slowly growing window in $x$; outside it bound two factors by $O(1/n)$ and use the binomial tail on the first. Thus the overlapping covariance is asymptotic to $(2/\sqrt3-1)/(\pi n)$.

**Disjoint pairs are weakly negatively correlated.** Expose their four cross arcs. The two shifts have the form $A+B,A-B$, where $A,B$ are independent differences of two fair bits. The remaining two external differences use disjoint arcs. Put $m=n-4$ and $q_i=4^{-m}\binom{2m}{m+i}$. The exact joint probability is $q_0^2/4+q_1^2/2+q_0q_2/4$ and each mean is $3q_0/8+q_1/2+q_2/8$. Subtracting the squared mean and simplifying gives covariance
$$D=\frac{q_0^2}{(m+1)^2}\left[\frac12-\left(1-\frac{3}{4(m+2)}\right)^2\right].$$
It is strictly negative for every $n\ge5$, and $D\sim-1/(2\pi n^3)$. The positive sign at order four is a small-order exception.

Finally,
$$
\operatorname{Var}X=Mp_n(1-p_n)+2n\binom{n-1}{2}(J-p_n^2)+6\binom n4 D.
$$
The diagonal is $O(n^{3/2})$ and the disjoint term $O(n)$, leaving the claimed constant. Direct comparison with all 33,864 labeled tournaments through order six gives variances $3/4,27/16,115/64,44055/16384$ at orders three through six. Transfer to ordinary classes uses the parent's exponentially small exceptional fractions for stabilizers and multiple or isomorphic flips, with bounded error after dividing the count by $M$.

Three archive lenses: [Hamilton overlap second-moment ledger](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15) motivates distinguishing overlap types rather than squaring a one-pair mean; [ternary block conflicts](https://github.com/eliottcassidy2000/math/commit/6c003c81d3a90bf2a7abc602970dbb3c68a59a9c) suggests retaining the order of the shared site in a triple; [named unit contacts](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687) distinguish an actual contact condition from its density. This is the ordinary score-preserving register, not the blue path-grid chart or a Hamilton extremal theorem.

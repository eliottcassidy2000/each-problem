# The converse-paired Pfaffian fence at even order

Write $M=\binom n2$, $k=n/2$, and $p_*=(M-2k)/(2M-2k)$. For the ordinary loopless tournament relabeling metagraph at even order, the independence fraction is at most
$$
p_*-\frac{0.528-o(1)}{n^2}.
$$
This refines the [single-gap Pfaffian estimate](https://app.slack.com/archives/C0CR5PHT4LR/p1798230283739579). It is an upper bound, not a matching second-order asymptotic. The new ingredient is that a set choosing exactly one of a converse pair loses the ability to correlate with the *converse-even* Pfaffian mode on that pair.

## Split the spectral loss

Use the uniform labeled cube and take an invariant independent-set indicator $f$ of density $p$. Let $f_\pm=(f\pm f\circ R)/2$ for converse $R$. If $d$ is the probability that the pair is mixed (exactly one selected), then $\|f_-\|_2^2=d/4$. The unit bottom eigenfunction $\phi$ is the product of all arc signs times the normalized Pfaffian; it is converse-even since $M-k$ is even. Let $c=\langle f,\phi\rangle$. The [next-mode support classification](https://github.com/eliottcassidy2000/each-problem/commit/4624daa2d77547ee02cba97711b35f72e0d806de) gives a gap at least two for the odd part, and at least four for the even residual: the sole intermediate degree $M-k-1$ is odd. The adjacency quadratic form therefore implies
$$
 (M-\lambda_1)p(p_*-p)\ge 4p(1-p)-4c^2-d/2,\quad\lambda_1=-M+2k .
$$

## Gaussian tradeoff, without assuming a global Gaussian limit

Put $W=|\phi|$. On each mixed pair $f_+-1/2=0$; elsewhere its magnitude is $1/2$. Since $\mathbb E\phi=0$, $2|c|\le\mathbb E[W\,1_{\rm not\ mixed}]$. Expose the odd principal minor $D$ in the row expansion of the Pfaffian. Conditionally, $W$ has the form $u|Z_D|$, where $Z_D$ is the normalized Rademacher linear form in the missing row and $\mathbb E u^2=1$. The variance-one form is asymptotically normal conditionally on good minors, uniformly in Wasserstein-1, and the bad minors have probability $o(1)$. Here is one justification not requiring any bound on the *smallest* nonzero eigenvalue. The row cofactor direction is the nullvector of $D$ (rank exactly one below full, since its even principal Pfaffians are odd). Fix a small $\epsilon>0$. The global semicircle law for $iD/\sqrt{n-1}$ and interlacing put $\gg\epsilon n$ eigenvalues of every even subminor within $2\epsilon\sqrt n$ in unscaled units. The real low-singular-value subspace has that dimension. Conditionally on that subminor, the missing sign row has squared projection onto this subspace at least half its dimension except with probability $O_\epsilon(n^{-2})$: the quadratic form has variance at most twice the rank, so its standard degree-two Rademacher fourth-moment bound and Markov suffice. Solve the nullvector equation across that row; the squared missing coordinate is $1/(1+\|D_{\rm sub}^{-1}r\|^2)=O(\epsilon)$. Union over coordinates and then let $\epsilon\downarrow0$. Berry–Esseen for the normalized linear form, plus its variance-one tail bound, now gives the stated conditional Wasserstein convergence. See [Benaych-Georges–Knowles](https://arxiv.org/abs/1601.04055) for the Wigner semicircle law.

Write $d_D$ for the conditional mixed probability, and $q(x)$ for the $x$-quantile of $|N(0,1)|$. The largest expectation of $|N(0,1)|$ over a set of probability $1-x$ is $J(x)=\sqrt{2/\pi}\exp[-q(x)^2/2]$. This upper-tail functional is uniformly Lipschitz for Wasserstein-1 distance, by integrating quantiles (or taking the infimum of the positive-part test plus the threshold cost). Thus conditionally the nonmixed expectation is bounded by $u[J(d_D)+o(1)]$ on good minors, and the total bad-minor contribution is $o(1)$ by Cauchy–Schwarz. An additional Cauchy–Schwarz over $D$ gives $4c^2\le\mathbb E J(d_D)^2+o(1)$.

For $x=\Pr(|N|\le q)$ with $q\le1$, use $x\le\sqrt{2/\pi}\,q$ and $e^{-q^2}\le 1-(1-e^{-1})q^2$ to get
$$
J(x)^2+x/2\le 2/\pi+1/[16(1-e^{-1})]<.736.
$$
For $q\ge1$, the bound is $2/(\pi e)+1/2<.736$. Averaging yields $4c^2+d/2\le .736+o(1)$. If the density does not approach one-half the asserted upper bound already holds; otherwise the Rayleigh loss is at least $.264-o(1)$, and $(M-\lambda_1)p\sim n^2/2$. As in the spectral fence, the classes with stabilizers or an isomorphic one-arc flip can be removed at exponentially small normalized cost: each moved-pair orbit imposes all but at most one of its independent binary constraints, and the union over permutations is exponentially small after sorting by the number of moved vertices. Burnside gives the same class-count error. This transfers the labeled conclusion.

Three archive lenses: [sleeve saturation](https://github.com/eliottcassidy2000/math/commit/279941250883f52d470d92bb666f21ff7eb06858) tracks overlap rather than raw mass, just as converse-pair occupancy matters here; [augmentation index](https://github.com/eliottcassidy2000/math/commit/af92d8da76af6b1787f8d8f6ec50f43d8ebbb4e3) distinguishes the correct symmetry sector before estimating; [source-perspective recursion](https://github.com/eliottcassidy2000/math/commit/8d7e425689ea32750a64d6c2aa4737169bc9db28) warns that conditioning on a named view is not a global distribution statement. In this proof no global Gaussian limit for the Pfaffian is assumed.

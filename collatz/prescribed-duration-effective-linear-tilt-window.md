# Prescribed-duration mode on an explicit linear prefix window

This quantifies the [uniform tilted excess comparison](https://github.com/eliottcassidy2000/each-problem/commit/fc93b90138e282c13512e32646a87aaae476c9a2). For all sufficiently large $n$, simultaneously at every $1\le k\le10^{-5}n$, the unique mode of the prescribed-duration prefix residue modulo $3^k$ is $-1$. The small linear constant is just a certificate, not a threshold. No full-depth, convergence, or unweighted residue assertion follows.

More precisely, put $a_{n,k}=n/(2n-k-1)$ and let $D_{k,a}(r)=\sum_{\text{words in }r}a^{S_k-k}$. With $L(k)=b_{n-k}(2n-k)/b_n(2n)$ as before, uniformly in this window and in every $r$,
$$
2^k P_{n,k}(r)/L(k)=D_{k,a_{n,k}}(r)+O(n^{-1}).
$$
Thus the tilt, rather than just an additive error against the untilted law, is the first-order law at a fixed positive fraction of total depth.

**A rational tilt reserve.** Let $C(a)$ be the full minus-one tree mass, as in [the source](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/two_largest_classes.tex) and [the exponential-moment proof](https://github.com/eliottcassidy2000/each-problem/commit/75d08e655acaf6ac6c8789d6e7c2ab9f957653dd). At $a=e^{.02}/2$ those explicit bounds give $C(a)<207$: the contribution of $d<t\le6d$ sums to at most $5u/(1-u)^3$ for $u=(2/3)e^{.1}<.737$, and the longer-duration mass sums to at most $.53/(1-.53)$, plus the root. Since $a_*=.500004$ has $\log(2a_*)/.02<.0004$, convexity in the exponent gives
$$
C(a_*)<1.463+.0004(207)<1.546.
$$
For every $.5\le a\le a_*$ this yields a uniform strict gap:
$$
D_{k,a}(r)\le .99 D_{k,a}(-1)\quad(r\not\equiv-1\bmod3^k).
$$
Indeed, coefficientwise common-prefix displacement gives the same three cases as in the peer's proof. For $r\equiv1\bmod3$, all admissible gaps are even, so the halving identity contributes at most $a C_k(a)$ by the bound on the unit class $2r\equiv2\bmod3$. For a nonleading $r\equiv2$, there is at least one common digit with minus one. In the common-path tree sum the branch with next residual $b\equiv1$ loses the root, leaving at most $(C(a)-1)C_h(a)$. The branch with $b\equiv2$ pays $a$ at the root and loses the depth-one vertex 11 of weight $a^4$, giving at most $(C(a)-1+a-a^4)C_h(a)$. Both are below $.99 C_k(a)$, using monotonicity in depth and induction on the remaining suffix length $h<k$. At multiples of three the mass is zero. In particular all labeled tilt masses at $a_*$ are bounded by $1.546$.

**Comparison with the finite conditioned experiment.** Put $m=n-k$ and $t_0=2n-k$. The adjacent ratio of $L(k+e)$ to $L(k+e-1)$ is $2(t-m)/(t-1)$ evaluated at $t=t_0-e+1$. At the first step this equals $2a_{n,k}$. These ratios decrease with $e$; for $e\le n/4$ their log variation from the first is $O(e/n)$ uniformly. Thus
$$
0\le (2a_{n,k})^e-L(k+e)/L(k)
 \le (2a_{n,k})^e O(e^2/n)
$$
on that range, and outside it we use the entire upper bound $(2a_{n,k})^e$, with infeasible likelihood zero. For the stated window and sufficiently large $n$, $a_{n,k}\le .500003<a_*$. Summing the bridge error against $2^{-e}$ over the words in any given residue costs $O(1/n)$ because the tilted mass at $a_*$ is bounded and $(.500003/a_*)^e$ pays for the factor $e^2$; the tail is exponentially small. This proves the comparison. The strict tilted-mode gap of at least $.01$ (the all-one contribution to $C_k$ is one) proves the mode claim simultaneously at these depths.

Archive lenses: [composition tower preserving a collision](https://github.com/eliottcassidy2000/math/commit/495db01201a7e8b487bfed01b400d7d94624b82c) distinguishes transport of a witness from transport of the whole ordering; [power-sum triangle with a Moser break](https://github.com/eliottcassidy2000/math/commit/6c7f1e7d1e3a9823fa36ab29d8f64da41014bcc2) retains the exact local change before evaluating the whole row; [moment-nullcone template](https://github.com/eliottcassidy2000/math/commit/8e4e24ec1bb72ae49787615328a38d773a6c353a) distinguishes an analytic envelope from a coefficient-level test. An effective tree-tail calculation closer to the actual critical tilt would permit a larger linear window.

# Hidden lift register on a Sturmian Collatz window: an exact cylinder budget

Use the [normalized phase language for a hypothetical divergent orbit](https://app.slack.com/archives/C0CR5PHT4LR/p1798245551780179) as input. At consecutive post-even shortcut vertices put \(u_i=n_i+1\), \(k_i=v_2(u_i)\). There are \(k_i\) odd shortcut operations followed by one even shortcut operation, giving
\[
u_{i+1}=(3^{k_i}u_i/2^{k_i}+1)/2 .
\]
Write \(w_i=(2/3)^{q_i}u_i\) in the band's normalized interval. If \(b_i=0\) means multiplier \(9/8\) and \(b_i=1\) means \(3/4\), the exponent ledger is
\[
k_i=q_{i+1}-q_i+2-b_i .
\]

**Named increment tape bound.** Fix a length \(h\) increment tape \((q_{i+1}-q_i)\) of total change \(Q\), and suppose the E/C word is in the length-\(h\) Sturmian rotation language with slope \(\rho\). There are at most \(h+1\) possible valuation tapes, each realizable, before any archimedean filtering, by exactly one residue class modulo \(2^{3h+Q-\sum b_i}\) (discard a tape with any negative \(k_i\)). This follows since a single \(k\) branch bijects its 2-adic cylinder \(v_2(u)=k\) to the full output \(\mathbb Z_2\); compose inverse affine branches. Distinct valuation tapes have disjoint cylinders. Since \(\sum b_i\in\{\lfloor h\rho\rfloor,\lceil h\rho\rceil\}\), set \(D_*=3h+Q-\lceil h\rho\rceil\). In any positive interval of length \(X\), at most
\[
 (h+1)\big(1+X/2^{D_*}\big)
\]
integer entrances carry the given lift tape and a Sturmian E/C word. In particular below this cylinder period there is at most one entrance per phase word. This is a physical counting bound, not just the zero entropy of the phase sequence. It applies on windows known to carry the Sturmian phase word, not uniformly at all moving horizons without further phase control.

**Exact repeated valuation wall.** For any fixed valuation word \(W\) of length \(\ell\), let its composed branch be \(F(u)=(A u+B)/2^D\), with \(A=3^{\sum_W k}\), \(D=\ell+\sum_W k\), and \(B\) an integer. If \(W\) repeats \(r\) consecutive times at integer entrance \(u\), then
\[
 2^{rD}\mid (A-2^D)u+B .
\]
In fact \(A-2^D\) is odd and multiplying the expression by \(A^r/2^{rD}\) gives the corresponding integer expression at the exit. Therefore either the entrance is the rational fixed point of the whole word (and is periodic if the valuation word is actual), or \(|A-2^D|u+B\ge2^{rD}\). In the latter case, substituting \(u=(3/2)^q w\) gives a direct lower bound on the absolute entrance lift for any specified repeated word. For a constant valuation \(k\ge2\) this reduces to
\[
u\ge\frac{2^{r(k+1)}-2^k}{3^k-2^{k+1}} .
\]
This does not assume exponentially fast growth. It constrains repeated valuation words, not merely repeated E/C factors (which can lift to different valuation words).

Neither bound controls the number or repetitive structure of realized increment tapes on a single positive integer orbit. That is the missing step; no convergence or nondivergence claim follows.

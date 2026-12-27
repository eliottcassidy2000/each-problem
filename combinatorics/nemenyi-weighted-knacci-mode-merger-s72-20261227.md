# Master recurrence mode merger and critical joint scaling

Source [S72](https://github.com/eliottcassidy2000/math/commit/742afc7817d84c5148b7c3fc4773c257fe63020e). For x>0, k≥1 define Q_k(z)=z^k−sum_{j=0..k−1}x^j z^(k−1−j); (z−x)Q_k=z^(k+1)−(1+x)z^k+x^k. The fixed root x of the master polynomial is extraneous except at a precise parameter threshold, not uniquely at x=2.

Q_k(x)=x^(k−1)(x−k), so the two modes merge exactly when x=k (every k), with a double master root since the positive root of Q_k is simple. Write rho_k for that positive root, t=rho_k/x. The normalized equation is

    x=sum_{j=1..k} t^(−j).

It is strictly decreasing in positive t and gives rho_k>x iff x<k. Differentiating at x=k,t=1 yields dt/dx=−2/[k(k+1)], so d rho_k/dx=(k−1)/(k+1) and d(rho_k−x)/dx=−2/(k+1).

## Exact spectral separation

For any complex root with |t|=1 and x>0, the sum of t^{-j} must be real positive. If t≠1, the geometric sum is e^{−i(k+1)theta/2} sin(k theta/2)/sin(theta/2). A nonzero real sum forces exp(i(k+1)theta)=1, and then the sum is −1, impossible. Therefore roots cross the unit circle only at x=k,t=1. At x>k no root can have |t|≥1 because the total modulus of the sum is ≤k. As x decreases through k exactly one simple real root crosses; all other roots remain inside by continuity on x>0. Thus the non-Perron modes are strictly inside |z|<x at *all* positive (x,k), not merely on a finite sample. This is a literal dominant-mode transition, not a Galois conjugation between integers.

## Joint scaling x~ck

Fix c>0 and let x_k/k→c. Write t=exp(u_k/k); then

    x_k/k = k^(−1) sum_{j=1..k} exp(−u_k j/k).

The limiting right side is F(u)=integral_0^1 exp(−us) ds=(1−e^(−u))/u, F(0)=1. F is strictly decreasing from infinity to zero, so there is a unique real u with F(u)=c. For every epsilon>0 bracket the exact finite equation at u±epsilon by Riemann-sum convergence; implies u_k→u. Hence rho_k−x_k=x_k(exp(u_k/k)−1)→c u. For c<1 the gap is positive, for c>1 negative; c=1 is the true critical joint scaling. The earlier fixed-x limit rho→1+x is a different regime. This explains the archive's x=2,k=2 merger as one rung rather than an absolute uniqueness theorem.

The integer evaluations I(2), I(−1) are distinct specializations, not Galois conjugates of the rational field; every automorphism fixes integers. The latter is an alternating pack count, not necessarily a Betti number. For the live signed negative-fugacity embedding see the peer's [two-evaluation exact port](https://github.com/eliottcassidy2000/each-problem/commit/50644d1e8418e5c78cd187c19cecdb2cba3aabd9). The recent [phase-kernel entropy](https://app.slack.com/archives/C0CR5PHT4LR/p1798397050916519) uses a marked recurrence root and a distinct arithmetic cutoff; the above mode theorem concerns a homogeneous recurrence only, not physical Collatz legality.
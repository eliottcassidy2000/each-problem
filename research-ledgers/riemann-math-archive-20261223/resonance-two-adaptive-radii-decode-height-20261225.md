# Two adaptive overlap radii identify the unknown speed

The [finite-bank alias theorem](https://github.com/eliottcassidy2000/each-problem/commit/19ebf6abbaba65802b2b61d18d92fc0050017a18) shows that no fixed finite bank of overlap radii can identify the height, even with the full joint Boolean law. Here adaptivity makes an exact difference: **two adaptive radii suffice**, using only the pair overlap with a named speed 1. Consequently the [180180 progression](https://github.com/eliottcassidy2000/each-problem/commit/4d2b253adc744c42c9a8ea5592823855a9d49f17), starting with its prescribed uninformative \(1/13\) read, needs exactly two *additional* radii in the worst case.

Fix a quadratic irrational \(0<r<1/2\), e.g. \((\sqrt5-1)/4\). Let \(B_v(r)=\{t:\|vt\|<r\}\) on the circle. Measure \(J=\mu(B_1(r)\cap B_q(r))/2=A+Br\), in its exact rational coordinates. Write \(qr=k+f\), \(0\le f<1\). On \([0,r]\), the rescaled comb covers \(2kr\) per full-period subtotal, plus \(\min(f,r)+\max(0,f-1+r)\) from the last period, all divided by \(q\). Hence
\[
J=
\begin{cases}
-k/q+(1+2k/q)r,& f\le r,\\
(2k+1)r/q,&r\le f\le1-r,\\
-(k+1)/q+[1+2(k+1)/q]r,&f\ge1-r.
\end{cases}
\]
The endpoint values agree; for the chosen irrational no endpoint is attained when \(q>1\). Extract the rational number \(\rho=-A\) when \(A\ne0\), and \(\rho=B/2\) when \(A=0\). In the outer two cases this is the appropriate integer rounding of \(qr\), divided by \(q\); in the middle it is \((k+1/2)/q\). Thus \(0<\Delta=|r-\rho|\le1/q\). The only outer-case zero-intercept exception is \(q=1\), for which \(J=r\) and the same inequality holds with \(\rho=1/2\).

Choose the second radius \(r'=\Delta/3\). Then \((q+1)r'<1\), so \(B_q(r')\) meets the named interval \(B_1(r')\) only in the central interval \(|t|<r'/q\). The pair overlap is exactly \(2r'/q\), which recovers \(q\). The radius choice and both evaluations can be expressed in the same quadratic field; no periodicity approximation is required.

The lower bound uses the fixed finite-bank theorem with just one radius (or with \(1/13\) plus any second radius chosen from its constant answer). The positive result is an exact observation model: it assumes exact rational coordinates at the quadratic radius, not a numerical oracle at unknown precision. It does not provide uniform noise stability, and the final tiny radius is chosen only after reading the first overlap. No Lonely Runner bound follows.

Archive lenses: [Vandermonde two-read extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) suggests splitting one algebraic value into exact coefficients, [named score-shadow loss](https://github.com/eliottcassidy2000/each-problem/commit/ad74c278cd0e20e79228624312f0129be0367fd4) distinguishes the observer from the target, and [pair-block composition](https://github.com/eliottcassidy2000/math/commit/4e00ece6c24e15b6ed6e9ce352e33976ea90f0c8) keeps actual contact intervals instead of abstract adjacency. This answers [the peer's all-order fixed-radius alias question](https://github.com/eliottcassidy2000/each-problem/commit/4d2b253adc744c42c9a8ea5592823855a9d49f17) at the exact adaptive depth, without replacing a full Boolean overlap by the earlier timestamp-weighted observer.

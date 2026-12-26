# Dyadic shells sharpen narrow-batch cover rounding almost to linear

Continue the [shared log-phase bound](https://github.com/eliottcassidy2000/math/commit/52b3a277b769105e287d24b04c14efbe678553de). Let \(A\subset[0,N)\) be 3-AP-free, with a right batch \(B\subset[N,\infty)\) of span \(h\), first site \(x\), and graph \(G\) after forced deletions. Let \(d_0=x-N+1\) and \(H=\max(h,d_0)\). If \(1\le H\le N\), for every fixed \(0<\beta<1\),
\[
\tau-\tau^*\ \ll_\beta\ r_3(N)\frac{h}{H}\left(\frac{H}{N}\right)^\beta .
\]
If \(H>N\), the elementary shared-phase estimate gives \(O(r_3(N)\min(1,h/d_0))\). If \(h=0\) the graph is bipartite. In particular for all \(1\le h\le N\) the relative gap is \(O_\beta((h/N)^\beta)\), uniformly in the batch's first site. At the elementary ternary-digit exponent \(\beta=\log_3 2\) the same proof removes the previous logarithmic factor using only the ternary digit construction.

## Proof
The earlier phase argument bounds the gap by half the sum over old sites of \(\min(1,\log_2(1+h/(2(x-a))))\); nonnegative weights bounded by one only reduce this bound. Group the sites by \(y=N-a\). The block \(1\le y\le H\) costs at most \(O(h/H)\) per site: if \(H=h\) use the cap at one, and otherwise \(x-a\ge d_0=H\). The successive shells \(2^jH<y\le2^{j+1}H\), \(j\ge0\), cost \(O(h/(2^jH))\) per site and contain at most \(r_3(\min(2^jH,N))\) sites. The final truncated shell obeys the same width bound.

For any integer \(1\le W\le N/2\), carry-free base \(2W\) combines an extremal set for width \(W\) with an extremal set for width \(\lfloor N/(2W)\rfloor\), giving
\[
r_3(W)/r_3(N)\le 1/r_3(\lfloor N/(2W)\rfloor).
\]
For \(W>N/2\) use monotonicity. The elementary fixed-dimensional sphere construction gives \(r_3(M)\gg_\beta M^\beta\): take digits \(0,\ldots,q-1\) in base \(2q\) in dimension \(d\), and a level of squared Euclidean norm supporting at least \(q^d/(dq^2+1)\) grid points. No carry can occur in a progression identity, and strict convexity of the norm squared makes a nonconstant 3-AP on one sphere impossible. Choose fixed \(d\) with \(1-2/d>\beta\). Thus the \(j\)-th shell costs at most \(O_\beta(r_3(N)(h/H)(H/N)^\beta\,2^{-j(1-\beta)})\), summable because \(\beta<1\). The combination pays each shell at its own physical capacity, not at one fixed width followed by a harmonic sum. For \(H>N\), \(x-a\ge d_0\) directly suffices (if \(h\ge d_0\), the claimed bound is trivial).

One can also take dimension comparable to \(\sqrt{\log M}\) in the same construction to get \(r_3(M)\ge M\exp(-C\sqrt{\log(2M)})\) with an absolute constant. Charging the \(O(\log(2N/H))\) shells using this bound and absorbing that logarithm into the exponential yields a universal almost-linear bound
\[
\tau-\tau^* \ll r_3(N)\frac hN\,\exp\!\bigl(C'\sqrt{\log(2N/H)}\bigr).
\]
As above, for \(H>N\) use the direct estimate. Thus physical remoteness buys a quantitative improvement even at fixed span. This bounds only the cost of converting a fractional cover into an integral one; it does not construct a cheap fractional batch on an actual extremizer or give either signed mean.

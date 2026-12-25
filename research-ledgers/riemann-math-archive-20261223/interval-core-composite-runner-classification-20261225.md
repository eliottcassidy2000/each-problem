# All composite exceptions to the interval-core minimum are 4, 6, 12

This answers the [prime-wing theorem's composite question](https://github.com/eliottcassidy2000/each-problem/commit/72bbee95c57a7d2a5a834bf28b402f3f7fa16725) without a bounded-order scan. Start from speeds \(1,\ldots,N-1\), threshold \(1/(N+1)\), add an integer \(v>N\), and measure the remaining good phase set \(M_N(v)\). For every \(N\ge4\) the unique minimizer is \(2N\) with mass \(\delta=1/[N(N+1)]\), **except** \(N=4,6,12\) where the unique minimizer is \(2N+1\) and the mass is respectively \(2/45,\ 6/455,\ 152/25025\).

## Every difficult finite branch reduces to the long-wing sum

For \(N\ge5\), use the cited theorem's treatment of multiples, the \(v\ge4N\) tail, and the \(b=1\) wing for \(v=hN+r\), \(h=1,2,3\), \(r\ge3\) or \(r=2,h\le2\). In those cases the claimed unique minimum follows directly from its estimates. Only \(r=1\) and \(r=2,h=3\) remain. Write
\[
S_N=\sum_{\substack{2\le b<N\\(b,N)=1}}\frac1b .
\]
The left wing corresponding to unit \(b\) has length \(\delta/b\) and is centered at \(p/N\) with \(p=b^{-1}\pmod N\); the total measure is twice the sum over left wings by reflection.

For \(r=1\), every left wing except \(b=1\) is fully safe. Indeed \(bp=1+jN\) with \(j\ge1\) for \(b>1\), and the available phase length above the lower cutoff suffices exactly when \(v\le b[p(N+1)-N]\). The right-hand side equals \(N[j(N+1)-b+1]+1\ge 3N+1\). The \(b=1\) wing starts at phase \(1/N\) and ends at \((1-h)/(N+1)\); thus its good mass relative to \(\delta\) is \([1+(h-2)_+N]/(hN+1)\). This gives the exact formula
\[
M_N(hN+1)/(2\delta)=S_N+\frac{1+(h-2)_+N}{hN+1}.
\]
The minimum among these three speeds is uniquely at \(h=2\).

For \(r=2,h=3\), let \(z=2p\bmod N\) in \([1,N-1]\). For unit \(b\ne1,2\) one has \(bz=2+jN\) with \(j\ge1\); therefore \(b[z(N+1)-N]\ge3N+2\), and these left wings are fully safe. The \(b=1\) contribution alone is at least \(\delta(N+2)/(3N+2)>\delta/3\). Thus it suffices to find reciprocals summing at least \(1/6\) among the other units excluding 2. If \(N\) is odd and \(3\nmid N\), take \(b=3\); if \(N\) is odd and \(3\mid N\), take \(b=4\). For even \(N\) the bound \(S_N\ge1/2\) below suffices apart from 6 and 12, and even at those orders \(1/5\) alone suffices. This case is always strict.

## A universal harmonic cutoff without a search

For odd \(N\), \(2\) gives \(S_N\ge1/2\). For \(N=2^a\ge8\), use units 3 and 5. For \(N=2^a p^b\) with \(p\ge7\), again use 3 and 5; for \(p=5\), use 3,7,9. For \(p=3\), as soon as \(N\ge18\) the units 5,7,11,13,17 sum in reciprocal weight to more than \(1/2\). This leaves just \(4,6,12\) among even orders with at most two distinct primes.

For \(k\ge3\) distinct primes, replacing a forbidden prime \(q\) by a smaller absent prime \(p\) cannot increase the count of allowed integers in any initial interval. Indeed each integer divisible by \(q\) but not \(p\), coprime to the shared forbidden primes, maps injectively to a smaller integer in the opposite class by replacing its entire \(q\)-power by the corresponding \(p\)-power. Thus allowed integers for the original prime bank occur no later, rank by rank, than for the primorial \(P_k\). Since \(N\ge P_k\), it suffices to lower-bound \(S_{P_k}\).

Write \(H^*(P)=1+S_P\). For primorial \(P\) and next prime \(q\), summing the \(q\) translates and removing the multiples of \(q\) gives
\[
H^*(Pq)-H^*(P)\ge \frac{\varphi(P)}P(H_q-1)-H^*(P)/q.
\]
Möbius inversion and \(H_m=\log m+\gamma+O(1/m)\) with absolute error at most \(1/m\) give the upper bound
\[
\frac{H^*(P)}{\varphi(P)/P}\le
\log P+\gamma+\sum_{p\mid P}\frac{\log p}{p-1}+\frac{2^k}{\varphi(P)}
\le\frac{q-1}{2}\log(2q)+2 .
\]
Here \(k\ge3\) gives \(2^k/\varphi(P)\le1\); there are at most \((q-1)/2\) primes below \(q\), and \(\log p/(p-1)\le\log2\). The harmonic trapezoid bound gives \(H_q-1\ge\log q-1/2\). For \(q\ge7\), \(q(\log q-1/2)>(q-1)\log(2q)/2+2\): the difference is increasing, and at 7 it is \(4\log7-3\log2-11/2>0\) (use \(7^4/2^3>256\) and \(\log2>56/81\) or \(\log2\ge56/81\) from the first two atanh terms). Therefore \(H^*(P_k)\) is increasing for \(k\ge3\). Finally \(S_{30}=107850959/215656441>1/2\), directly summing the seven units greater than 1. This proves the required uniform lower bound.

For \(N=6,12\), substitute their explicit \(S_N\) into the r=1 formula; the values at \(2N+1\) are below \(\delta\), and all other branches were already separated. For \(N=4\), the two reflected intervals are \([1/5,4/15]\) and its reflection, so the added comb sees a phase interval of length \(v/15\). At \(v\ge9\) its minimum good fraction is at least \(1/3\), strictly greater unless \(v=9\): for \(3/5\le L<1\) use \(L-2/5\), and for \(L\ge1\) the ratio is at least \(3/7\). At \(v=9\) the phase interval is \([1.8,2.4]\) and attains the minimum \(2/45\). For \(v=5,6,7,8\), the same single interval gives \(4/75,2/15,4/35,1/20\), all larger.

Archive lenses: [primitive harmonic law](https://github.com/eliottcassidy2000/math/commit/cacc87070e8d20b0f82a0e0bc75ce85a5d18ff7f), [Tutte harmonic bridge](https://github.com/eliottcassidy2000/math/commit/5d82403d0bf6f73edd955fd2bfd7830f18531968) (its older mod-6 assertion must be read through the correction), and [cellwise Farey recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d). The result is only for adding one runner to the specific interval core.

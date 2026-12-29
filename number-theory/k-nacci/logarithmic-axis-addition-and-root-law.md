# The bit-cost of subdividing a doubling on the intrinsic axis

Archive [S18s](https://github.com/eliottcassidy2000/math/commit/a9192358c7d7bfd883d3c08916532a67ba38e6fd) takes the linear interpolant, giving nD(2^(1/n))->phi log2. On the intrinsic axis D(x)=-log(2-x)/log x-1, the exact answer is different and obeys a stronger addition law.

Set u=log x, 0<u<log2. Expand -log(2-exp u)=-log2+sum_{m>=1}exp(mu)/(m2^m). The constant cancels and the linear coefficient is 1. Absolute convergence on complex disks |u|<log2 permits exchange:
[
D(e^u)=\sum_{r\ge2}\frac{u^{r-1}}{r!}\sum_{m\ge1}\frac{m^{r-1}}{2^m}
=u+u^2+\frac{13}{12}u^3+\cdots.
]
The sums at powers 1,2,3 are 2,6,26. Every coefficient is positive. Consequently n D(2^(1/n)) strictly decreases for integers n>=2, converges to log2, and equals log2+(log2)^2/n+(13/12)(log2)^3/n^2+O(n^-3). The n=1 value is divergent. This is an intrinsic bit cost with no fitted golden-ratio slope.

More generally for x,y>1 and xy<2, D(xy)>D(x)+D(y), by positive higher-order coefficients and (u+v)^j>u^j+v^j for j>=2. And for 0<t<1, D(x^t)<tD(x) for x in (1,2). Therefore division of a logarithmic increment is strictly cheaper than the linear split, whereas multiplying increments has positive cumulative excess. The exact excess at small u,v begins at 2uv. These are literal exponentiation/addition inequalities, not a claim that logarithms destroy geometric information: log is injective on positive numbers.

The singularity at u=log2 is logarithmic: with h=log2-u, 2-exp u=2h(1+O(h)), giving D(e^u)=log(1/h)/log2-2+O(h log(1/h)). Thus the same coordinate has a linear infinitesimal law and a logarithmic distant boundary. The reported Cassidy epsilon corresponds to a finite coordinate as in the preceding transfer; choosing a fixed epsilon alone does not establish any lattice discrepancy bound.
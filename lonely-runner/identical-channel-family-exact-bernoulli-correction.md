# Exact finite-clock correction in the identical-channel five-speed family

For \(V_k=(1,k,k+1,k+2,k+3)\), \(k\ge2\), [Cauchy](https://github.com/eliottcassidy2000/each-problem/commit/1f1fb2b752ff4bd800f793eca9253ee77c515c0b) proved the identical chronological three-channel read and limiting safe mass \(5/108\), with a \(14/k\) error. At threshold \(1/6\) the full finite-clock correction is the following rational function on each of the 18 residue classes:
\[
M(V_k)=\frac5{108}+\frac1{324}\sum_{j=0}^3\frac{C_j(k\bmod18)}{k+j}.
\]

k mod 18 | C0 | C1 | C2 | C3
---|---:|---:|---:|---:
0 | 0 | 9 | -36 | 54
1 | 22 | 0 | 27 | -4
2 | -8 | -27 | 0 | -10
3 | 18 | 36 | -9 | -72
4 | -44 | -27 | 0 | 62
5 | -50 | 0 | 27 | 32
6 | 0 | 9 | -36 | 54
7 | 70 | 0 | 27 | -52
8 | 52 | -27 | 0 | -70
9 | -54 | 36 | -9 | 0
10 | -32 | -27 | 0 | 50
11 | -62 | 0 | 27 | 44
12 | 72 | 9 | -36 | -18
13 | 10 | 0 | 27 | 8
14 | 4 | -27 | 0 | -22
15 | -54 | 36 | -9 | 0
16 | 16 | -27 | 0 | 2
17 | -2 | 0 | 27 | -16

Consequently
\[
\left|M(V_k)-\frac5{108}-\frac{c_{k\bmod6}}{k}\right|\le\frac{5}{6k^2},
\qquad (c_0,\dots,c_5)=\frac1{36}(3,5,-5,-3,-1,1).
\]
The leading sign really oscillates while the three-channel word is unchanged.

**Proof.** Use physical coordinates \(x=t\), \(y=kt\bmod1\). Reflection \(t\mapsto1-t\) doubles the contribution of \(1/6\le x\le1/2\). There the safe region, up to measure-zero boundary pieces, is the following list of strips \(\ell(x)\le y\le u(x)\). When \(x\in[1/6,2/9]\), it is \([1/6,5/6-3x]\). When \(x\in[1/3,1/2]\), it includes \([7/6-2x,5/6-x]\); when \(x\in[4/9,1/2]\), add \([13/6-3x,5/6]\). These follow by ordering the four bad centers \(0,-x,-2x,-3x\bmod1\) and removing length \(1/6\) at both ends of each gap. All other strips are empty. The doubled area is \(5/108\).

On each strip the indicator along the circle equals \(\lfloor kx-\ell(x)\rfloor-\lfloor kx-u(x)\rfloor\) almost everywhere. After subtracting its Haar length \(u(x)-\ell(x)\), the integral has primitive
\[
\frac{B_2(\{kx-u(x)\})}{2(k+j_u)}
-\frac{B_2(\{kx-\ell(x)\})}{2(k+j_\ell)},
\quad B_2(t)=t^2-t+1/6,
\]
where \(j_u,j_\ell\) are negatives of the boundary slopes. Evaluate at the six specified interval ends and double for reflection. Since the arguments at ends have denominator dividing 18 and the slopes lie in \(\{0,-1,-2,-3\}\), this yields the table using only \(\,324B_2(b/18)=b^2-18b+54\,\) for \(0\le b<18\). Summing each row gives \(324c_{k\bmod6}\). The error after replacing each \(1/(k+j)\) by \(1/k\) is at most \(\max_k\sum_j j|C_j(k)|/(324k^2)=270/(324k^2)\).

Independent exact check: for every \(2\le k\le120\), sort the walls \((6i+1)/(6v)\), \((6i+5)/(6v)\) for each speed \(v\), evaluate strict safety on the rational cell midpoints, and sum their widths with a common denominator. All 119 values agree, including \(0,1/20,29/1260\) at \(k=2,3,4\). No density claim about arbitrary five-speed banks.

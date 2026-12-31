# S662: the finite Euler–Brouncker continuant and positive exact remainder

The [actual S662 pi trinity](https://github.com/eliottcassidy2000/math/commit/0dd0b1773dbd403201c02fdb6ae03726ab69b1a8) compares classical sums, Wallis products and Brouncker's continued fraction. The following concrete extension preserves the entire finite truncation and gives a positive product-denominator expansion of its truncation error, not just three equal infinite values. It is an elementary generalization of the classical Euler continued-fraction transformation.

For a>0, 0<=x<=1 let S_N(a,x)=sum_(j=0)^N (-x)^j/(a+j). Put P_N=prod_(j=0)^N(a+j), Q_N=P_N S_N, and P_-1=1,Q_-1=0. For N>=1, define b_N=a+N-x(a+N-1), c_N=x(a+N-1)^2. Then BOTH P and Q satisfy
```
Y_N=b_N Y_(N-1)+c_N Y_(N-2).
```
For Q the difference Q_N-(a+N)Q_(N-1)=(-x)^N P_(N-1) is -x(a+N-1) times its preceding difference; expanding yields the recurrence (sign and scale kept). The same recurrence for P follows directly from its product. Initial values P_0=a,Q_0=1 imply the finite continued fraction
```
1/S_N = a + x a² / [a+1-xa + x(a+1)² /
            (a+2-x(a+1) + ... + c_N/b_N)] .
```
More precisely the depth-N fraction has partial numerators c_1,...,c_N and denominators b_1,...,b_N, with usual continuant convention. At x=1 every b_N=1 and c_N=(a+N-1)^2. For a=1/2, multiply the fraction by 2 to get the reciprocal of the odd-denominator alternating sum; then denominators become 2 and numerators 1²,3²,5²,... . Its limiting value is 4/pi. Thus every finite reciprocal Brouncker convergent already equals the corresponding finite Leibniz sum exactly. No numerical identification is needed.

## Exact product expansion of the missed mass

The finite geometric identity under the integral gives
```
S_inf-S_N = (-x)^(N+1) int_0^1 t^(a+N)/(1+x t) dt.
```
This holds also at x=1 by dominated integral convergence. Set A=a+N+1, y=x/(1+x). The integral admits the positive series
```
I = 1/(1+x) * sum_(r>=0) y^r r!/(A)^(rising r+1).
```
Indeed expand 1/(1+xt)=(1+x)^(-1) sum y^r(1-t)^r and integrate the beta factors. Every term positive. The ratio of successive terms is y(r+1)/(A+r+1)<=y<=1/2. Hence truncating after r=R leaves a rigorously bounded positive remainder no larger than the next term divided by 1-y. This gives an exact rational sum/product/continued-fraction certificate whenever a,x rational, with explicit sign and computable relative error; the usual alternating bound is just the coarse integral estimate 1/((1+x)A)<=I<=1/A.

For x=1,a=1/2, the limiting value S_inf=pi/2 and the reciprocal fraction relation above gives a controlled rational certificate for pi. As N increases, the positive beta-series tail can be evaluated independently of cancellation in the alternating sum. The expression does not produce a new transcendence or digit theorem.

Three lenses: [two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [earlier repeated-even Basel signed recurrence](https://github.com/eliottcassidy2000/each-problem/commit/1e0e75283033babd223dd12b2563b888e0a70076). This is literal finite boundary-state retention, not merely the trinity analogy.

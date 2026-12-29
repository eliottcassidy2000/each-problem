# All odd-order CRT-comb moments: alignment is optimal from order five onward

The [third connected-arc extremum](https://github.com/eliottcassidy2000/each-problem/commit/9478ee9f7cbe222765ebfb57b32dd4fe9f36903d), [Euler's sharp fifth arbitrary-set moment](https://github.com/eliottcassidy2000/each-problem/commit/0f4ce3ff1824ee439f53cf16ac0a7998349e8257), and [even-order formula](https://github.com/eliottcassidy2000/each-problem/commit/b4bd5f578014e3b66378f16b5c19a43da6782f3f) extend to **every odd r≥7, for arbitrary measurable residual sets**. Together they give the sharp centered product bound at every order ≥2 for circle arcs (order three uses arc geometry). For complementary-factor speeds dU/u_i, divide the following constant by U.

Theorem: for r≥7 odd and measurable events E_i on a common nonatomic probability space with measures b_i, the maximum absolute centered moment is
    G_r=max_(0≤b≤1/2) [b(1−b)^r−(1−b)b^r].
Equality holds by taking all sets identical at the unique maximizing b (up to complementing individual sets). We make no such arbitrary-set assertion for r=3, where parity correlations can do better.

## 1. Uniform competitive measure band
Complement individual sets to have 0≤b_i≤1/2, affecting only the sign of the centered product J. Let M=r^r/(r+1)^(r+1)=max b(1−b)^r, and use the aligned comparison value G0=M(1−r^(1−r)) at b=1/(r+1). Hölder gives |J|^r≤∏ f(b_i), f(b)=b(1−b)^r+(1−b)b^r. We prove any |J|≥G0 must have
    a=1/(2r) ≤ b_i ≤ B=3/(2r).

First M≥1/[3(r+1)] since (1+1/r)^r<e<3. If b≥2/r, the decreasing first summand is at most (2/e)M<.736M: its endpoint ratio is 2(1+1/r)(1−(r+2)/r²)^r≤2e^(−1−1/r). The second is at most 2^(-r-1), whose normalized bound 3(r+1)/2^(r+1)≤24/256<.094. Thus f(b)<.83M outside the coarse upper band. Inside it f≤M+(2/r)^r≤(1+ε_r)M, ε_r=3(r+1)(2/r)^r. For r≥7, ε_r<.004 and rε_r<.027 (both decrease; the ratio of consecutive terms follows immediately from (r/(r+1))^r<1). Hence the uniform bound f≤(1+ε_r)M holds. If one b_i≥2/r, Hölder gives |J|^r/M^r<.83 e^.027<.86, while G0^r/M^r≥1−r^(2−r)>.9999. Therefore all b_i<2/r.

Now for b≤1/(2r) the first summand ratio is at most (1/2)e^(1/2+1/(2r))<.886. For b≥3/(2r) the first summand ratio is at most (3/2)e^(−1/2−1/(2r))<.91. These follow by evaluating the monotone branches at the endpoints and using 1+x≤e^x. Within the coarse upper band the second summand is ≤ε_r M. If any coordinate is outside [a,B], Hölder gives |J|^r/M^r<(.91+.004)e^.027<.94, again impossible. This proves the stated band without an r-dependent census.

## 2. Negative moment cannot win
At a point belonging to j sets the centered product has sign (−1)^(r−j) and magnitude at most (1−a)^j B^(r−j). The negative proper cells have even j≥2. Their magnitude per incidence is at most
    C_-=(1−a)^(r−1) B/(r−1) < 1/[r(r−1)],
because consecutive even j ratio shows the maximum at j=r−1 (B/(1−a)≤3/13, and j/(j−2)≤2 for even j≥4), and e^{−(r−1)/(2r)}≤e^{−3/7}<2/3. The all-outside cell contributes at most B^r. Thus −J≤B^r+C_-∑b_i≤B^r+1.5/[r(r−1)]. Relative to 1/[3(r+1)] this is at most 3(r+1)B^r+4.5(r+1)/(r(r−1))<.86 for r≥7 (each term decreases). This is strictly below G0≥(1−r^(1−r))/[3(r+1)], so a competitive |J| is positive in the complemented orientation.

## 3. The overlap inequality forces alignment
Write m=min b_i, t=measure of full intersection, A=∏(1−b_i), D=∏b_i, S=Σb_i. Positive proper cells have odd j≤r−2 and cost per incidence at most
    C=(1−a)^(r−2)B²/(r−2) ≤ 2.25/[r²(r−2)].
Indeed the ratio from j−2 to j is bounded as above, now j/(j−2)≤3. Outside the full intersection the total incidence mass is S−rt. The outside-all cell has measure at least 1+(r−1)t−S, by the union bound for the remaining sets outside the common intersection. Ignore all other negative cells to obtain
    J≤t A+C(S−rt)−D(1+(r−1)t−S).
The coefficient of t is A−rC−(r−1)D>0, since A≥(11/14)^7>.18 (the sequence (1−1.5/r)^r increases), rC≤2.25/35<.065 and (r−1)D≤(r−1)B^r<.0002 for r≥7. Thus replace t by m. Keeping one minimum coordinate fixed, view the bound mA+C(S−rm)+D(S−(r−1)m−1) as a function of the other r−1 measures. Its derivative in b_i is
    −m∏_(j≠i)(1−b_j)+C+D+(D/b_i)(S−(r−1)m−1).
The last bracket is ≤(r−1)B−(r−2)a−1=−1/(2r)<0. The other terms are strictly negative combined: m∏_(j≠i)(1−b_j)>.09/r, whereas r(C+D)<.065+.0002<.09. Decrease all other measures to m, obtaining the bound m(1−m)^r−(1−m)m^r. The aligned sets attain it. At any global maximum the strict inequalities force t=m and all b_i=m; hence sets agree a.e.

For b≥1/(r+1), the aligned function has negative derivative. For 0<b<1/(r+1), the critical equation is
    [1−(r+1)b]/[r−(r+1)b]=(b/(1−b))^(r−1).
The left side strictly decreases from 1/r to zero and the right side strictly increases from zero, giving the unique maximizing length. This closes all remaining odd orders of the restricted CRT comb. No independent-speed or unrestricted runner conclusion.

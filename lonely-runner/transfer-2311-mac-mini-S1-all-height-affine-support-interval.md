# Transfer 2311 — exact affine support interval for the empty-sector observer

## Source

The [mac-mini June19 S1 synthesis](https://github.com/eliottcassidy2000/math/commit/5d6eb531e4428e2ce3ce8046194a0ff3feffc592) identifies HYP-2607 as a joint distributional inequality: the alternating moment terms should not be optimized separately. Its proposed convex-order route needs a careful qualification. We replace a scalar assertion at one dual coefficient by an exact linear support interval, first on a complete finite bank and then on a family with unbounded apex and dilation. This is a genuine robustness theorem, not a proof of unrestricted Lonely Runner.

Let N count missing nonzero sectors from E={0} union seven distinct positive speeds. Let p_j(E)=P(N=j). Put

    H_lambda(E)=p_0(E)+p_6(E)+lambda*p_3(E).

At lambda=1/10 the archived g8 observer is precisely H_lambda. The consecutive chart A={0,1,...,7} has literal distribution

    (481/1470,359/1470,25/147,26/245,17/210,5/98,1/49).

In particular H_lambda(A)=73/210+(26/245)*lambda.

## 1. What convex order can and cannot do

The dual g(j)=(1,0,0,1/10,0,0,1) has second differences (1,1/10,−1/5,1/10,1); it is not convex on the integer support. In addition ordinary convex order requires equal means of the two compared distributions, since both affine functions x and −x are convex. Here the means are not constant.

For the finite bank below compute call functions C_t(E)=E[(N−t)_+] for t=0,...,5. Their counts strictly above/below the consecutive chart are:

| t | above | below |
|---:|---:|---:|
|0|11430|1|
|1|8792|2637|
|2|32|11399|
|3|0|11431|
|4|0|11431|
|5|0|11431|

All other rows are equal (at the mean and the last three hinges only A itself). E=0,2,4,6,7,8,10,12 has mean 9383/5880 < AP mean393/245. For E=0,1,2,3,4,5,6,8 the mean is 67/40 > AP. Thus a single conventional order direction comparing all E with A is unavailable even before testing the nonconvex objective. The exact hinge identity is

    g(N)=1−N+(N−1)_+ + (N−2)_+/10 − (N−3)_+/5
         +(N−4)_+/10 + (N−5)_+.

It explicitly identifies the mixed signs. This is consistent with the source's insight that joint control is necessary; it does not rule out a custom coupling or prove the source's more general extremal conjecture impossible.

## 2. Exact finite support interval

Take every primitive seven-element positive subset S of [1,16], with E={0} union S. There are 11,432 such S. We find the *complete* real interval of lambda for which A maximizes H_lambda on this bank:

    −835/156 <= lambda <= 17161/12882.

The only ties apart from A are at the two endpoints: lower at E=0,1,3,4,5,6,7,9, upper at E=0,1,4,5,9,10,13,14. For every strictly interior lambda, A is unique. Outside the closed interval the corresponding endpoint witness strictly beats A.

Proof: set u(E)=p0+p6, v(E)=p3. Each row imposes

    lambda*(v(E)−v(A)) <= u(A)−u(E).

The exact sweep finds no negative u-gap, and only A has zero gap. For v(E)>v(A) divide by the positive difference to produce an upper bound; for v(E)<v(A) divide with reversed sign to obtain a lower bound. Taking the minimum upper and maximum lower gives the two fractions. Equal v adds no restriction. Both extrema are attained at the specified row, and the strict comparisons certify every tie. These are literal supporting slopes of a two-dimensional projection of the distribution polytope, removing no term of the dual.

The upper-binding row has
(21527/114660,9371/38220,13627/57330,835/3822,4223/57330,155/5733,1/98).
The lower-binding row has
(697/2940,2671/8820,353/1470,13/147,67/882,5/126,1/63).
Exact distribution replay: D=7*lcm(S), sort all wall ticks kD/(7v) including 0,D, read each integer midpoint's seven-sector mask with the zero anchor, and add the interval length to p_(7−popcount). Compare each affine slope by integer cross-product. The source's proof target lambda=1/10 lies deep inside this verified support interval, not next to a binding finite slope.

## 3. Height-free extension via the signed aperture

The [transfer 2310 signed-aperture compiler](https://github.com/eliottcassidy2000/each-problem/commit/ce67560f6039f935bf4d0f814df6392fec760dbd) works for any rational lambda=R/M (M>0), replacing the scaled g8 coefficients by (M,0,0,R,0,0,M). For a primitive six-positive core S subset [1,16] and E={0} union qS union {a}, a>q max S, gcd(a,q)=1, let B,U,V,C be its baseline ticks, positive and negative weighted lengths, and total absolute weight over merged sector intervals. With D=7*lcm(S), plateau is Q=(7B+U−V)/(7MD), and for r=q mod7 the exact bounds become

    H_lambda(E)−Q <= ((7−r)U+rV)/(7MqD),
    |H_lambda(E)−Q| <= r(7−r)C/(49Mqa).

If Q is strictly below H_lambda(A), the finite q,a cutoff is complete. At lambda=0, the maximum plateau is 1/5. All 7,980 cores give only 125 q nodes and 874 exact numerator tests, max q bound 1, a bound 50; unique AP equality at H_0(A)=73/210, no excess. The proof for all lambda in a segment uses affine interpolation of the two endpoint inequalities, preserving the marked configuration rather than trying to impose convex order on N.

At the positive endpoint lambda=17161/12882 the AP target is 1543303/3156090 and maximum plateau 272358367/676981305 (core {3,5,8,11,13,16}). The coarse complete compiler has 28,111 q nodes and 1,898,791 exact tests; maximum admitted q bound 13, a bound 561. There is no excess; exactly the AP and the finite upper-binding row tie. Thus the positive support interval is already *sharp at arbitrary dilation and apex height*: every lambda in [0,17161/12882] has A as maximizer, uniquely except at the latter endpoint. Larger lambda fails on the same finite witness.

## 4. A tighter whole-mask cutoff

A second compiler sums the signed sector coefficients before taking an oscillation, rather than adding their separate absolute tariffs. For each core cell and r=1,...,6 let w_s be its signed sector weights and define seven integer values

  F_t = 7 * sum_s w_s 1_{t∈{rs,...,rs+r−1} mod7} − r sum_s w_s.

This is precisely seven times the residual centered observer on phase sector t. Its sum over seven sectors is zero. On the whole cell the residual's upper conditional value is max F_t/7. Its centered primitive oscillation is the range of the successive prefix sums of F_t divided by 49. Merge consecutive equal whole weight vectors. Let Sup_r be the sum of their max F_t times cell ticks, and Osc_r the sum of their prefix-sum ranges (include initial zero). Then

  H_lambda−Q <= Sup_r/(7 M q D),
  |H_lambda−Q| <= Osc_r/(49 M q a).

Using the same outer q bound but these residue filters reduces the positive endpoint to 15,913 q nodes and 828,403 exact numerator tests (bounds q=5,a=304), with the identical two equality rows. The improvement is caused by real signed cancellation within the marked cell, not a conjectural global convex order. Both scans use exact arithmetic; direct integer evaluation of a whole residual arc can use a single interval primitive, splitting at the circular boundary if necessary. 

## 5. The negative endpoint and complete sharp all-height interval

At lambda=−835/156 the AP target is −54/245. The maximum plateau among the 7,980 cores is −3299/6552, at S={1,2,3,4,6,8}, still strictly below target. Apply the whole-mask tariff at this signed endpoint (negative G_3 is allowed; the formula did not assume a nonnegative observer). The independent exact compiler using the ordered physical mask runs checks 16,357 q nodes and 722,881 candidate numerators, with actual max q=3 and a=171. It gives no excess, exactly the AP and the finite lower-binding row S={1,3,4,5,6,7},q=1,a=9 tied at −54/245. 

The two endpoint inequalities now imply by linear interpolation that **the entire sharp real interval [−835/156,17161/12882] remains exact on the infinite one-apex and dilation family**. For strict interior values, any non-AP row would need to tie both endpoint inequalities to tie the interpolation; the endpoint witness rows are different, so this is impossible. Either outside half-line already fails on its finite binding row. This is stronger than a check only at lambda=1/10 and includes sign reversal of the middle coefficient, without pretending it is a physical probability when lambda is negative.

Both endpoint tests, the finite support census, hinge comparison counts and whole-mask tariff were independently reviewed and replayed. The conditions keep the normalized six-positive core within [1,16]; arbitrary eight-site charts, other moment degrees and the unrestricted LRC remain open.

The root's separate whole-vector merged integer-arc replay of the negative endpoint gives the same 16,357 q nodes, 722,881 tested numerators, bound q=4 (some empty numerator ranges), a=171 and exactly the two ties. Thus the negative endpoint was also checked by two implementations, with no need to assert any result from a terminated coarse replay.

# One-sided dyadic singularities of the biased two-shore sum

Status: exact probability theorem for the limiting endpoint sum, not an unconditional tournament-extremal result. Extends Hardy's endpoint recursion (Slack 1798808056.789889) to every interior dyadic point and unequal shore biases.

Let X,Y in [0,1] have independent binary digits, with zero probabilities p,r respectively, both strictly between 0 and 1. Put S=X+Y, A=pr, B=p(1-r)+(1-p)r, C=(1-p)(1-r). Thus S=(D+S')/2 with D=0,1,2 of probabilities A,B,C and S' an independent copy. The variables have no atoms (maximum cylinder probability decays geometrically), hence neither does S.

Write L_k=P(1-2^-k<S<1), R_k=P(1<S<1+2^-k), k>=0. The CDF identity at 1 gives L_0=A/(A+C), R_0=C/(A+C). At 0 and 2 the scaling gives P(S<2^-k)=A^k L_0 and P(S>2-2^-k)=C^k R_0. Separating the first digit sum yields exactly

    L_k=B L_(k-1)+A C^(k-1) R_0,
    R_k=B R_(k-1)+C A^(k-1) L_0.

Consequently L_k=B^k L_0 + A R_0 (B^k-C^k)/(B-C), R_k=B^k R_0 + C L_0 (B^k-A^k)/(B-A), with divided differences interpreted as k B^(k-1) at equality. The respective exponential bases are max(B,C) and max(B,A); at a tie the positive prefactor grows linearly in k. No cancellation is possible, since the recurrence is positive.

The same exponents hold at EVERY interior dyadic x=l/2^h. Indeed let W_j be the probability that the first h binary digits of the two variables, read as integers and added, sum to j. S=(J+S')/2^h. All W_j>0 for 0<=j<=2^(h+1)-2, zero outside. For k>=1,

    P(x-2^(-h-k)<S<x)=W_(l-1) L_k + W_(l-2) C^k R_0,
    P(x<S<x+2^(-h-k))=W_(l-1) R_k + W_l A^k L_0.

Since W_(l-1)>0 for every interior dyadic point, the exponents and tie factors are unchanged. By sandwiching any radius between consecutive dyadic radii, the one-sided local dimensions (log mass / log radius) are exactly

    d_left=-log_2 max(B,C), d_right=-log_2 max(B,A).

At B=C or B=A the respective mass is comparable to epsilon^d log(1/epsilon), otherwise to epsilon^d. The weight polynomial of J is the finite carry ledger product over i=0,...,h-1 of (A+B z^(2^i)+C z^(2^(i+1))). Note that two-sided dimension is the smaller one-sided dimension; it does not describe both sides individually.

For equal biases p=r: B=2p(1-p), A=p^2, C=(1-p)^2. Between p=1/3 and p=2/3 both one-sided exponents coincide at -log_2(2p(1-p)); outside that interval the exponents split. At the boundaries one side has the logarithmic enhancement. For p=1/2 both dimensions are 1, consistent with the triangular density. This sharp transition differs from the entropy/correlation thresholds for the multiplicative Hamilton product. It concerns the additive phase appearing in its endpoint tangent, and does not assert interior product singularities.

Archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [finite height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354). The carry register distinguishes a positive same-lane recurrence from the full nonlinear product; analogous boundary marks are not a substitute for the actual transport.

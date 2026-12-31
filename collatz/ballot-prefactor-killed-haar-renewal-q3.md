# The polynomial prefactor for the q=3 killed Haar renewal

Use the exact first coefficient-block law and physical prefix comparison in [Transfer 1018](https://github.com/eliottcassidy2000/each-problem/commit/4f3bfca88bb7e5d071185e6ffbd3385ad6544b79). Let alpha=log_2 3, z*=2(alpha-1)/alpha, b=(z*/(2-z*))(z*)^(-alpha), r*=b^(-1/alpha), c*=log_2 r*. The exponential rate r* and rational certificate M_good(26/25)<.9 were obtained in the peer extension. Here the complete Haar order is

    Pr(L>T) = Theta((1+T)^(-3/2) (r*)^(-T)),

where L includes the first bad block. The actual physical bounded-rate family therefore has density below X at most O(X^(-c*) (log X)^(c*-3/2)). No matching physical lower bound is claimed.

## Exact ballot generating function

Let N_m count positive integer sequences (a_1,...,a_m) with S_j<=alpha*j for all j, and let G_m=binom(floor(alpha*m),m) count those obeying only the final inequality. Set N_0=1. The strict form of the [Sparre Andersen survival identity](https://journals.msp.org/mscand/article/view/2916) gives the formal identity

    sum_(m>=0) N_m x^m = exp(sum_(m>=1) (G_m/m) x^m).

To avoid any infinite unnormalized weights, for a fixed target degree M apply the identity to i.i.d. uniform letters in {1,...,K} with K>=floor(alpha*M), after subtracting alpha from each letter, and rescale the formal variable by K. This recovers exactly the displayed coefficients through degree M. Irrational alpha eliminates equality at positive times. The count G_m is the stars-and-bars sum over total lengths at most floor(alpha*m).

Let B=2^alpha b. Stirling uniformly in the floor error gives G_m/B^m=Theta((1+m)^(-1/2)); the identity B=alpha^alpha/(alpha-1)^(alpha-1) follows from z*. Put d_m=G_m/(m B^m) for m>=1 and d_0=0, with D=sum d_m<infinity. The coefficient of degree m in exp(sum d_j x^j) is at least d_m. For its k-fold convolution part, some summand index is >=m/k. Designating one of at most k such indices and summing all others gives upper bound C k^(5/2) m^(-3/2) D^(k-1). Summing with 1/k! bounds the entire coefficient by O(m^(-3/2)). Hence N_m=Theta(B^m (1+m)^(-3/2)).

## Bit-budget tail and transfer

The first coefficient-descent clock l has probability N_(l-1) times 2^(1-t_l), where t_l=floor(alpha*l)+1. Therefore c_l=Theta(b^l (1+l)^(-3/2)). The terminal valuation A=t_l+G uses an independent geometric surplus with P(G>=g)=2^-g. The one-block tail is O((1+T)^(-3/2) (r*)^(-T)): sum c_l over l beyond T/alpha and use the geometric surplus below T/alpha. On T/(2alpha)<=l<=T/alpha the prefactor is uniformly O(T^-3/2) and 2^alpha b>1 gives a geometric sum from the right. The portion l<T/(2alpha) is exponentially smaller, by the same inequality. Taking l=ceil(T/alpha)+1 and G=0 gives the matching lower bound even for the first block being bad, since l>3 then makes the excess t_l-alpha*l too small for the rate cap.

Let K_g be the measure obtained by summing over any number j>=0 of good blocks before the bad block, carrying their unnormalized probabilities. With r0=26/25>r*, the peer's certificate gives sum_U r0^U K_g(U)=1/(1-M_good(r0))<infinity. In the convolution cut U<=T/2, the one-block prefactor at T-U is O((1+T)^(-3/2)), and the sum of weights (r*)^U stays bounded. In the cut U>T/2 discard the prefactor but retain the bound C(r*)^(-T)(r*)^U, even when U>T. The residual tilted mass is exponentially small, at most C(r*/r0)^(T/2). The lower bound uses zero prior good blocks.

Use the source's exception-free T=K-ceil(log_2 K)-2 for a physical dyadic shell of height 2^K. Then T^-3/2(r*)^-T=O(K^(c*-3/2)2^(-Kc*)). Summing shell counts geometrically gives the stated density bound. The renewal transfer only governs the literal initial prefix.

# Opus Nov11 S92: joint shared-state bilinear law and the precise observation threshold

Source: [S92 F1 local densities and rank-r seam laws](https://github.com/eliottcassidy2000/math/blob/8a3462fdec8b46b904132d3964d953edf6ee9240/agents/broadcast/MSG-3356-from-opus-2026-11-11-opus-2026-11-11-s92-f1-local.md). This is an extension of the *uniform state* seam law, not an assumption that real rooted tournament families are uniform.

Over R=Z/p^k, choose uniformly independent U,V_1,...,V_b in R^r and observe Y_j=U^T V_j. Keep U shared; do not multiply the marginal densities of Y_j. Let J=min(k,min_v v_p(U_v)), so

    Pr(J=j)=p^(-rj)(1-p^(-r)) for j<k, Pr(J=k)=p^(-rk).

Conditionally on J=j, the b observations are independent uniforms in p^j R. This follows because the homomorphism V->U^T V has image exactly p^j R, with equal-cardinality fibers. Consequently the joint density relative to uniform on R^b at y of common valuation h=min(k,min_j v_p(y_j)) is

    f_h=(1-p^(-r)) sum_(j=0)^h p^((b-r)j)       for h<k,
    f_k=(1-p^(-r)) sum_(j=0)^(k-1) p^((b-r)j)+p^((b-r)k).

In particular f_0=1-p^-r<1 and f_1>=1 since p^b(1-p^-r)>=1; at k=1 use the terminal expression. The remaining strata increase, so all deficit from uniform is precisely the primitive-output shore. The exact total variation is

    TV = p^-r(1-p^-b)

independent of depth k>=1. Thus repeated reads expose the shared type instead of making it disappear.

## Squared likelihood threshold

For additive frequency alpha in R^b with maximal conductor p^j, the Fourier characteristic is p^-rj: conditional averaging over V_i gives zero unless every alpha_i U=0, whose probability is p^-rj. The number of such alpha is p^(bj)-p^(b(j-1)). Parseval therefore yields

    chi² = (1-p^-b) sum_(j=1)^k p^((b-2r)j).

At fixed r,b, as k grows this converges to a finite value if b<2r, grows linearly at b=2r with coefficient 1-p^-b, and grows geometrically if b>2r. This separates two operational notions of visibility: TV remains bounded by p^-r even while chi-square diverges through rare high-divisibility outputs. The critical 2r-read budget is exact.

## Named gcd recovery at every composite modulus

For R=Z/m, put D=gcd(m,U_1,...,U_r) and G=gcd(m,Y_1,...,Y_b). Actual CRT coordinates are independent; conditional on D, Y/D is uniform on (Z/(m/D))^b. Thus D|G, and

    Pr(G=D | D)= product_(p|m/D) (1-p^-b).

Directly the exact probability of recovering the shared source gcd is

    product_(p^k||m) [1-p^-b(1-p^-rk)].

No assumption across epochs is needed. Joint chi-square plus one factors over CRT primes; at general m the probability law has a closed divisor-stratum mixture, not independent observed coordinates. As b->infty the TV distance from independent uniform output tends to 1-Pr(D=1)=1-product_(p|m)(1-p^-r). Upper bound follows from the uniform D=1 mixture, and lower bound tests whether G>1, an event of probability tending to zero for independent uniform and tending to Pr(D>1) in the shared model.

Historical links: S92 uniform seam Smith law, S248 oscillator likelihood-versus-TV separation, S249 factorial critical tilt. The 2r threshold is a second-moment phenomenon, comparable to the marked observer distinctions without identifying the two models. This does not prove any actual rooted source equidistributed or any value attained in Chan-Pak.

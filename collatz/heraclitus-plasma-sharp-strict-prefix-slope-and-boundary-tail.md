# Plasma strict arrivals: sharp prefix-restoration slope and uniform central-count boundary tails

Read entire pinned [strict_arrivals.tex](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/strict_arrivals.tex), L1–350 and L351–417, 801+ empty, source blob 0d4ba82645e4b24bebda5e153d98211f27742314. Actual results include prefix restoration, parity-biased shrinking offset bands, target translation, conditional row peaks, square-root boundary mean and fixed-target gap. This note gives two distinct extensions: an elementary sharp deterministic restoration threshold, and a subgaussian target-averaged refinement using source's s=1/16 band lemmas.

## 1. Exact asymptotic sharp slope for deterministic prefix restoration

Use shortcut T, theta=log2(3), gamma=1−theta/2. For any 0<s<gamma, say a suffix of length L reaching y is s-strict if its site at distance b from the target exceeds 2^(sb)y for every 1<=b<=L. Attach a valid earlier prefix of length j with i odd steps; suffix odd count k, |2k−L|<=A sqrt L. The prescribed class image modulus Q=3^i q satisfies Q<=2^((1−eps)N_L), N_L=L−theta*k, 0<eps<1. Set

    c=(1−eps)gamma/theta,
    s_*=(gamma−(theta−1)c)/(1+c)
       = gamma[1+eps(theta−1)]/[theta+(1−eps)gamma].

For every fixed s<s_* and sufficiently large L (uniform in j and starting class), restoring the prefix retains ALL strict inequalities. For every s_*<s<gamma, there exist arbitrarily large even L, actual positive integer suffixes with exactly L/2 odds and actual prefixes satisfying the same modulus restriction, for which restoring fails. Thus the elementary prefix-restoration threshold is genuinely sharp off the boundary. At eps=0 the limiting threshold is gamma/(theta+gamma), about 0.11577178, above the source's 1/16; this does not extend all other strict-arrival analytic estimates to larger s.

Finite argument: suppose first failure at distance b>L. Let x_r be site at backward distance r, r=0..b, x_0=y. Prior sites r<b satisfy x_r>2^(sr)y. If the final newly included step is odd, x_b=(2x_(b−1)−1)/3>=x_(b−1)/3, so 1/(3x_b)<=1/y. In the product formula for y=3^h 2^(-b) x_b times the product (1+1/(3x_r)) over odd departures, the log2 correction is at most

    C_s=(1 + 1/[3(2^s−1)])/ln 2,

using log(1+t)<=t and the prior geometric height inequalities. Since failure means x_b<=2^(sb)y, necessarily theta*h−(1−s)b>=−C_s. But b=L+r, h<=k+min(r,i), and because theta>1−s the maximum of theta min(r,i)−(1−s)r occurs at r=i. Hence no failure if

    theta(k+i)−(1−s)(L+i)+C_s<0.

Under the given modulus bound i<=cL+O_A(sqrt L), k=L/2+O_A(sqrt L), the leading coefficient on L is s−gamma+(theta−1+s)c=(1+c)(s−s_*). Negative exactly for s<s_*.

Sharp genuine inverse construction: take even L, k=L/2, i=floor(cL), j=i, q=1. Choose the suffix word (10)^k in chronological order, and its unique starting residue modulo 2^L. Impose also z≡−1 mod3^i on the starting suffix site z. CRT gives arbitrarily large positive z satisfying both. Let y=T^L z, so y≡1 mod3 because the last two steps are 10. The odd count in any suffix of length b is floor(b/2). As z grows in this progression every backward-site ratio to y tends to 2^b/3^floor(b/2)>=2^(gamma b)>2^(s b) for 1<=b<=L. Choose z large enough for the finitely many strict inequalities. Put x=2^i(z+1)/3^i−1. It is positive integral, its first i actual shortcut steps are odd, and T^i x=z (use T(x)+1=3(x+1)/2 and the remaining even powers). Thus Q=3^i<=2^((1−eps)gamma L). But

    x <= (2/3)^i z <= 2^(gamma L−(theta−1)i)y
       < 2^(s(L+i))y

for large L when s>s_*. The restored first site fails its strict inequality. This constructs literal arithmetic paths, not a fictitious worst count profile. Exact BigInt replay with eps=1/2, s=9/50 (s_*=0.15882668...), L=32,64,128,256 and i=2,4,8,16: every suffix-height inequality holds (raise comparisons to the 50th power), each all-odd prefix is actual, and restoring fails in all four instances.

## 2. Square-root boundary: common good targets for the entire count window

Now return to the source's proven s=1/16 strict-band lemmas, I=(0,z), 2^(−A0 sqrt L)<=z<=1/4, g=floor(log2(1/z)), m as in source, d=2k−L. Average target y over units in any length-3^m block. Define

    E_y = sup_{|2k−L|<=A sqrt L}
      |D_L^I(k;y)/(B_y(I)p_L(k)) − exp(−(2dg+g²)/(2L))|.

Then for absolute C,c depending only on A,A0,

    P_y( E_y > C (1+t sqrt(m−g))/sqrt L ) <= C exp(−c t²)   (t>=0).

In particular the source's O(L^−1/4) target-average result extends to a *supremum across every central count at once*, and for any delta>0 at least 1−delta targets have simultaneous error O(sqrt(log(2/delta))*L^−1/4). The target may vary with L; no fixed-target limit asserted.

Proof. Let M_y=Σ_h D_m^I(h;y)=B_y(I)+O(z/L)>=c z, and normalize μ_y(h)=D_m^I(h;y)/M_y on the row. The source counting argument (admissible words must end with g zeros; each weight-h word contributes to fraction (3/2)3^(-h) of unit targets before extra restrictions) proves
    avg_y Σ_h D_m^I(h;y) f(2h−m+g) <= (3/2)2^(−g) E f(V)
for all f>=0, V a symmetric sum of m−g independent fair ±1 bits. Since 2^(-g)<2z, divide by M_y>=cz. Put X_y=E_{μ_y}|2h−m+g|/sqrt(m−g). Jensen applied within each target gives
    avg_y exp(lambda X_y) <= C E exp(lambda |V|/sqrt(m−g))
                              <= 2C exp(lambda²/2)
by the standard fair Rademacher mgf. Markov with lambda=t proves P_y(X_y>t)<=2C exp(−t²/2).

The source's convolution at P=4 has additive O(z/L) error, uniformly in data; dividing central p_L(k)>=c_A/sqrt L and B_y(I)>=cz costs O(L^−1/2). Its binomial ratio/derivative estimate is uniform over the entire central window and gives
    E_y <= C (1+sqrt(m−g) X_y)/sqrt L.
No extra union over k is needed, since the same short-row first moment controls every derivative. Both assertions follow. The resulting simultaneous Gaussian shift is a conditional target-likelihood statement, not an asymptotic for each fixed y.

## Connections

The literal all-odd prefix upper extremum relates to our [positive rational first count-gap collision](https://github.com/eliottcassidy2000/each-problem/commit/1ea38f6dd0101c8b37ddb5636d2af88db42a85b5) (extrema realized by actual words), to signed 1/8 wedge first-hit versus meeting, and prior ternary reverse-tree guarding (a prefix and target class cannot be chosen independently). The second result complements Lagrange's [rational Gaussian disjoint band](https://github.com/eliottcassidy2000/math/blob/b235a206bef2bb7becbb2e0a527cd9b58a453143/research/lagrange-rational-collatz-disjoint-gaussian-band.md): preserving the marked finite row lets all comparison directions share one random bound. Neither proves integer descent.

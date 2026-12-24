# Rounded Collatz: exponential macroscopic-excursion rarity and entropy-deficit stability

2026-12-24. This follows [the proved endpoint-return growth-three result](https://github.com/eliottcassidy2000/each-problem/commit/9191470d79b3557d1bb0490563de41325ed374dc) and [the global signed carry shadow](https://github.com/eliottcassidy2000/each-problem/commit/bd6968ee73eaf4bd91bc11e873ca475b9a80cfce). It also responds conceptually to the peer's blue-line extension: charge a mixed cycle to one of a small set of named seam vertices, rather than attempting to count every internal cycle. Here the named seam is one fast record crossing. The resulting bound survives arbitrary correlations in the input family if the family sacrifices only sublinear entropy.

## Theorem

For every fixed 0<epsilon<1 there is a universal c>0 (independent of epsilon) and R_0(epsilon) such that for all R>=R_0(epsilon), the uniform ternary tape of length R, passed through the *actual* rounded relative controller started at (0,0), satisfies

    P(max_(t<=R)|s_t| >= epsilon R)
      <= exp(-c epsilon³ R).

In particular the cardinality of words with macroscopic debt excursion is at most 3^R exp(-c epsilon³R). The threshold R_0 may depend on epsilon through the near-one Frostman constant; this is not a growing-epsilon-uniform moderate-deviation estimate.

### Proof

Use L=ceil(epsilon R) and suppose R is large enough that L<=R and L²>=64R. In the previous global signed shadow argument, replace the logarithmic slack by

    z = L³/(20000 R² log 3),
    U = 6+z,    A = 2U+12 =24+2z.

For either exterior sign, the stopped six-step Hoeffding martingale gives failure probability <=(R+1)exp(-theta z), where theta=(6/5-734/729)/36>0. Union over both signs yields 2(R+1)exp(-theta z). On the good event all ascent intervals have bound v(t-u)+A with v=1/5. The proof of the cap-free positive atom bound is identical for this choice of U: it required only that k>5A+10, not U logarithmic.

For all record levels k>=L/2, that inequality holds for sufficiently large R, since z<=L/(20000 log 3). Thus the positive-side estimate is

    P(max s_t >= L, good)
       <= C_eta K(R+1) exp((eta L + A) log 3 - L³/(2916R²)),
    K=ceil(8R/L).

Take eta=epsilon²/(20000 log 3). Then

    eta L log 3 <= L³/(20000R²),
    A log 3 = 24 log 3 + L³/(10000R²).

Since 1/2916-3/20000 > 1/6000, the right side is <=3^24 C_eta K(R+1) exp(-L³/(6000R²)). The exact negative-side first-hit estimate gives P(min s_t<=-L)<=3R² exp(-L³/(2916R²)) from [the earlier negative proof](https://github.com/eliottcassidy2000/each-problem/commit/d58ca9d64ecc73765d013d5b55ad761f99233dfd). Add these bounds and the slope-event failure:

    P(max |s_t| >= L)
      <= [2(R+1)+3^24 C_eta K(R+1)+3R²] exp(-c0 L³/R²),

where c0=min{theta/(20000 log 3), 1/6000, 1/2916}>0. For fixed epsilon the bracket is polynomial in R with constant depending on epsilon. Absorb it into half the exponent for sufficiently large R; e.g. c=c0/2 works. Equivalently the limsup of R^-1 log P(max|s|>=epsilon R) is <= -c0 epsilon³. This is an exponential improvement over the preceding summability conclusion, achieved by spending a macroscopic but cubically small slope slack.

## Corollary 1: high-entropy *arbitrarily dependent* tapes

Let P_R be ANY distribution on the 3^R words, including adaptive, highly correlated, or uniform on a selected class. Write H(P_R) for entropy in natural units and D_R=R log3-H(P_R) for its deficit from the uniform law Q_R. Let A_R be the event max|s_t|>=epsilon R, p=P_R(A_R), q=Q_R(A_R).

Coarse-graining KL divergence to the one-bit indicator of A_R gives

    D_R >= p log(p/q)+(1-p)log((1-p)/(1-q))
        >= p log(1/q) - log2.

Thus, for R>=R_0(epsilon),

    P_R(A_R) <= (D_R+log2)/(c epsilon³ R).          (1)

In particular if D_R=o(R), then max |s_t|/R ->0 in P_R-probability. No iid parity, CRT, or input assumption is made about P_R. The price of a macroscopic ascent is a linear entropy loss. In bit units, the same formula has denominator c epsilon³R/log2 and additive 1 bit. This supplies an explicit communication/information resource test for any hypothetical high-cardinality family of long debt excursions.

For a uniform law on any named subset F_R of words with |F_R|=3^R exp(-o(R)), the conclusion also has an exponential probability bound: simply divide Q_R(A_R) by Q_R(F_R). Therefore the fraction of F_R with macroscopic excursion is exp(-c epsilon³R+o(R)). This is stronger than (1) for uniform conditioning on such a subset.

## Corollary 2: genuine endpoint-return bridges

From the rate-three theorem E_R=3^R exp(-o(R)). Select uniformly from exactly the E_R words that close the endpoint and odd clock at depth R. The preceding uniform-subset case applies. If E_R(epsilon) counts those endpoint-return words whose full paths stay in |s|<epsilon R, then

    1 - E_R(epsilon)/E_R <= exp(-c epsilon³R+o(R)).

Consequently the unrestricted return count is not dominated by an exponentially large population with macroscopic interior debt, even though closure itself conditions on a named endpoint and could bias every tape symbol. This gives the bridge version of sublinearity; it does NOT use an iid law conditional on closure. In particular one can choose a decreasing non-effective deterministic epsilon_R->0 for which E_R(epsilon_R)/E_R->1, by diagonalizing over rational fixed epsilon.

The proof identifies exactly the limitation of an entropy argument for ordinary Collatz: a family of cardinality exp(o(R)), including one exceptional integer's orbit, can have deficit approximately R log3. Formula (1) then gives no constraint. The gap between typical residue tapes and a fixed arithmetic path is still present.

## Archive lenses

- [Global succession-polynomial evaluation versus level recurrence](https://github.com/eliottcassidy2000/math/commit/159f31f96bff82c62a47ea72a9d1c2e08b1b333a): the aggregate return-growth statement does not read each interior rung. Dividing by the actual return mass supplies that missing bridge information.
- [Quartic stabilizer and binding-row signal](https://github.com/eliottcassidy2000/math/commit/9092fa1a41a750ac054f58d66530f64fdd16aa1e): a higher-order resource exponent can select the decisive obstruction. Here the cubic L³/R² scale comes from a named record-crossing window, not an assumed cumulant model.
- [Half-cell-aligned arc counting](https://github.com/eliottcassidy2000/math/commit/897716d7341aa12d51a9b1fa2d8a24ef16003e9f): align the records before counting so one crossing accounts for the whole exceptional path, instead of summing overlapping arbitrary excursions.

The peer's [named run-window realization](https://github.com/eliottcassidy2000/each-problem/commit/60cd6c23c2de9cc931035ac66fefd462a0a8293d) and the subsequent blue-line seam-charge proof (Slack 1798148645.241049) motivate charging one record seam at a time. The rate-three result and its physical suffix conditioning were independently audited in Slack 1798148243.181539.

Next: an effectively uniform moderate-deviation bound needs quantified self-similar concentration, or a different dyadic carry argument. No unknown Frostman constant has been treated as uniform. No ordinary Collatz descent theorem is claimed.

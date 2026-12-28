# Convo 11 — the universal binary cycle comb has a two-shore Hamilton limit law

Corpus lines 3809–4211 contrast compressed angular mass with harmonic mass, then contrast complete Hamilton-cycle support with the restricted conversion into total Hamilton-path counts. The exact [Session212 cycle compiler](https://github.com/eliottcassidy2000/math/blob/main/session212/README.md) and [Session213 path response](https://github.com/eliottcassidy2000/math/blob/main/session213/cycle-to-path/PROOF.md) give the starting polynomial. Here we derive the full joint limiting observer law rather than extrapolate the finite count support. Randomness is a specified uniform distribution on *named comb presentations*, not uniformly random tournaments.

For B(m,q,τ,v), let ε_0,…,ε_(m−1) be independent fair bits and q=Σ ε_i2^i. The port flags τ,v are arbitrary fixed bits (the convergence below is uniform in them). Let r=2/3,
```
A_m=Σ ε_i r^i,
B_m=Σ ε_j r^(m−1−j).
```
Then uniformly over every physical input,
```
H/3^m = B_m(4/3−2A_m/9)+O(m r^m).
```
In particular the full limiting joint law for the normalized cycle count and path count is
```
(C/2^m,H/3^m) → (U, V(4/3−2A/9)),
U=Σ_(j≥0) ξ_j/2^(j+1),  V=Σ_(j≥0) ξ_j r^j,
A=Σ_(j≥0) η_j r^j,
```
where the two sequences ξ,η are independent fair bits. U is uniform on [0,1], A and V are independent Bernoulli convolutions on [0,3]; V is determined by U's binary digits almost surely. No independence is asserted for the original finite two shores, which overlap: their limiting independence is proved by truncation.

## Exact derivation

In the archived quadratic polynomial the dominant linear term is 2^(m+1−i)3^i; divided by 3^m its sum is (4/3)B_m. The dominant interaction W_(j−i) is 2^(m−(j−i))3^(j−i−1); divided by 3^m its sum is (2/9)Σ_(i<j) ε_i ε_j r^(i+m−1−j). Extend to all i,j to obtain (2/9)A_m B_m. The added diagonal and lower-triangular terms are bounded by m r^(m−1)/(1−r), because each exponent is m−1+i−j. Every omitted term of the exact linear/constant formula and pair formula totals O(m2^m): sums of powers of two and their reflected copies, the two special endpoint columns U_i, and m terms per fixed distance. This proves the displayed uniform estimate.

Couple the first floor(m/2) bits to η and the remaining reversed bits to ξ. The truncated sums differ from their respective infinite sums by O(r^floor(m/2)); hence the displayed joint law follows even with a uniform coupling error for the normalized variables. The cycle formula C=q+τ+1−v contributes only O(2^−m).

## Observable consequences

Write Y=V(4/3−2A/9). Exact geometric sums give E[A]=E[V]=3/2, Var(A)=Var(V)=9/20. Thus E[Y]=3/2, Var(Y)=51/100, and Cov(U,Y)=3/16, since Cov(U,V)=(1/8)/(1−r/2)=3/16. The correlation is 15/(4√17). More significantly

```
E[Y|U]=V(U),
Var(Y|U)=V(U)^2/45 .
```

The limiting normalized cycle address retains every high-place bit but no low-place shore. The nonzero conditional variance is a quantitative lost observer: even knowing the entire limiting normalized cycle address leaves a positive Hamilton-scale uncertainty almost surely. This does NOT claim that the finite exact integer C loses its original bit word when τ,v are fixed. The limit takes a different topology than exact integer identification.

The support of V is [0,3] because the two similarity images with ratio 2/3 overlap and cover that interval; Y has support [0,4]. It has no atoms: condition on the independent A. For V any finite k-bit prefix values are pairwise distinct (a nonzero polynomial with coefficients in {−1,0,1} cannot have rational root 2/3 by the rational-root theorem after dropping initial zeros). Further, two prefix values are separated by at least 3^(−k); conditioning on the independent tail gives mass O(δ^log_3 2) in every interval of length δ, on taking 3^−k comparable to δ. The prefactor 4/3−2A/9 lies in [2/3,4/3], so the same bound holds for Y.

The *lower tail* has a different exponent β=log 2/log(3/2). Indeed for t<1, P(V≤t)=½P(V≤t/r) since the first-bit-one branch has V≥1. Since the independent prefactor is at least 2/3, the exact law of Y obeys
```
P(Y≤t)=½P(Y≤t/r), 0<t<2/3.
```
Thus its lower-tail mass is Θ(t^β), with a bounded multiplicatively periodic factor in log t. This is the joint marked counterpart of the corpus's distinction between a shrinking geometric interval and a different mass scaling. A Gaussian model with the same first two moments would miss this scaling.

## Finite calculations

For the fixed flags τ=0,v=1, exact integer Gray enumeration of (m,number distinct H,2^m,max multiplicity,min,max) through m=20 gives
[
  [
    1,
    2,
    2,
    1,
    3,
    9
  ],
  [
    2,
    4,
    4,
    1,
    5,
    29
  ],
  [
    3,
    7,
    8,
    2,
    9,
    81
  ],
  [
    4,
    15,
    16,
    2,
    17,
    245
  ],
  [
    5,
    31,
    32,
    2,
    33,
    725
  ],
  [
    6,
    63,
    64,
    2,
    65,
    2229
  ],
  [
    7,
    127,
    128,
    2,
    129,
    6813
  ],
  [
    8,
    254,
    256,
    2,
    257,
    21125
  ],
  [
    9,
    507,
    512,
    2,
    513,
    65069
  ],
  [
    10,
    1021,
    1024,
    2,
    1025,
    201189
  ],
  [
    11,
    2038,
    2048,
    2,
    2049,
    617901
  ],
  [
    12,
    4081,
    4096,
    2,
    4097,
    1897925
  ],
  [
    13,
    8167,
    8192,
    2,
    8193,
    5797325
  ],
  [
    14,
    16370,
    16384,
    2,
    16385,
    17692389
  ],
  [
    15,
    32738,
    32768,
    2,
    32769,
    53770413
  ],
  [
    16,
    65507,
    65536,
    2,
    65537,
    163257605
  ],
  [
    17,
    131018,
    131072,
    2,
    131073,
    494223629
  ],
  [
    18,
    262074,
    262144,
    2,
    262145,
    1494931749
  ],
  [
    19,
    524193,
    524288,
    2,
    524289,
    4512672621
  ],
  [
    20,
    1048450,
    1048576,
    2,
    1048577,
    13613928005
  ]
]
Moment values from the exact quadratic coefficients, displayed numerically:
[
  {
    "m": 4,
    "mean": 1.8209876543209877,
    "vari": 0.6405654625819235,
    "cov": 0.22608024691358025
  },
  {
    "m": 6,
    "mean": 1.6508916323731138,
    "vari": 0.5240426500778074,
    "cov": 0.20237482853223596
  },
  {
    "m": 8,
    "mean": 1.5679774424630393,
    "vari": 0.4965532392118786,
    "cov": 0.1933727709190672
  },
  {
    "m": 10,
    "mean": 1.5303138071770903,
    "vari": 0.4952724806428317,
    "cov": 0.18991606150188828
  },
  {
    "m": 12,
    "mean": 1.5134840932483569,
    "vari": 0.4995713426886634,
    "cov": 0.18852515899871763
  },
  {
    "m": 16,
    "mean": 1.5026642215094619,
    "vari": 0.5064110617823551,
    "cov": 0.18769413407132865
  },
  {
    "m": 20,
    "mean": 1.5005262745810937,
    "vari": 0.5089899067771778,
    "cov": 0.18753782975200428
  },
  {
    "m": 24,
    "mean": 1.5001039555790299,
    "vari": 0.5097410476033127,
    "cov": 0.18750744030415245
  },
  {
    "m": 30,
    "mean": 1.5000091264163293,
    "vari": 0.5099694428888613,
    "cov": 0.18750065211971928
  }
]
For example variance is exactly Σ (L_i/2−Σ_jW_ij/4)^2 + Σ_(i<j)(W_ij/4)^2 before division by 3^(2m). The finite maximal multiplicity 2 is not asserted for all orders. This is evidence toward the correct sparse-support exponent for distinct H, not proof of it. The uniform coupling and anti-concentration do at least prove a growing number of distinct outputs (mass of a single normalized output bounded by O(r^(floor(m/2) log_3 2))). The old upper-bound exponent log_3 2 for all comb H values remains in force, and the precise distinct-value growth and ambient Chan–Pak remain open.

Three archive roots: [Egyptian reciprocal bridge](https://github.com/eliottcassidy2000/math/blob/main/07-reflections/lrc-egyptian-q-bridge-s397.md), [support-Dirichlet profile](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-2005-support-dirichlet-automatic-tournament-atlas.md), [cycle/path endpoint conversion](https://github.com/eliottcassidy2000/math/blob/main/session213/README.md). The peer's [arbitrary second-apex exclusion](https://github.com/eliottcassidy2000/each-problem/commit/abf2e2d09b82835418c836facb93f948297cd190) is a complementary concrete failure of a fixed compiler; here the separation of two independent geometric arms describes precisely the lost asymptotic read. Not a proof of unrestricted H coverage or a claim of dynamical independence of actual prime/Collatz sequences.

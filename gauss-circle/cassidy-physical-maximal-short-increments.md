# Simultaneous maximal short increments on the physical Cassidy mesh

**Proved averaged maximal theorem for the ordinary divisor error and every fixed nonprincipal quadratic-character divisor error (including χ3,χ4,χ12).** It uses actual X, not independent phases. This sharpens the previous [local common-period large sieve](https://github.com/eliottcassidy2000/each-problem/commit/16240083b2d8d20d691090b130800e1c1c8991cb) by combining Euler's signed increment coefficient and Hadamard's [weighted sawtooth cancellation](https://app.slack.com/archives/C0CR5PHT4LR/p1798506669342089). It does not prove pointwise Hardy or rule out sparse exceptional radii.

Let E_χ(X)=D_χ(X)−XL(1,χ) for nonprincipal real primitive quadratic characters of fixed conductor q; E_1 is the ordinary divisor error. Set U=ceil√(3Y), I=[Y,2Y]. For integer 1≤H≤√Y,

∫_I max_{0≤h≤H, h integer} |E_χ(X+h)−E_χ(X)|² dX
≪_q Y H log²(2H) log(2U)² log(2U)  for χ nonprincipal,

and the same with an extra log²(2U) for χ=1.

In compact notation these are O(Y H log^5(2U)) and O(Y H log^7(2U)) respectively. The thresholds require no smoothness of X/n phases.

## 1. Signed coefficient block ledger, including maximal prefixes

Use f=S_χ−μ_χ for the unweighted step bank and ψ for the χ(n)-weighted sawtooth, with the exact hyperbola formula proved in the earlier note. For a fixed interval J⊆[1,U] of row indices, group rational frequencies in lowest terms as a/(qv) for f, or a/v for ψ. In the first case gcd(a,v)=1 and Fourier coefficient

const·χ(a)/a · Σ_{d:vd∈J} χ(d)/d;

in the second case const·χ(v)/a · Σ_{d:vd∈J} χ(d)/d.

Indeed row n=vd has matching harmonic ad, and complete multiplicativity writes either χ(ad) or χ(vd) as the indexed character times χ(d). A frequency may be absent when a character factor is zero. For each disjoint interval partition of the row indices, the corresponding d-blocks are disjoint intervals of positive integers. Bounded partial sums of a nonprincipal character and Abel summation show

|Σ_{d∈[l,r]} χ(d)/d|≤C_q/l,

and hence the sum over those blocks of the squares is O_q(Σ_{l≥1}l^−2)=O_q(1), **uniformly in how many row blocks are present**. This avoids multiplying a full-bank bound by the number of dyadic intervals.

Now take increment h≥1. Its multiplier is exp(2πi h a/(qv))−1 or exp(2πi h a/v)−1. Summing the squared coefficients over a and over the above disjoint row blocks, each v contributes at most

C_q Σ_{a≥1} min(1,(ha/v)^2)/a² ≪_q min(1,h/v).

Summing v≤U gives O_q(h log(2U/h)), for h≤U. For ordinary unweighted ψ, disjoint harmonic block sums satisfy Σ_J |Σ_{d:vd∈J}1/d|² ≤ (Σ_{d≤U/v}1/d)² ≪ log²(2U/v); summation gives O(h log³(2U/h)). These are exact spectral energy bounds, preserving signs within frequency groups.

All distinct frequencies have separation≥1/(q²U²) (including frequencies from arbitrarily high harmonics). The squared-sinc majorant in the cited local large-sieve proof gives, on any physical interval of length≤2U², integrated energy of each block increment bounded by C_q U² times its spectral energy. Consequently over **every disjoint row partition**, the sum of block-increment integrals costs only

O_q(Y h log(2U/h)) for χ≠1,
O(Y h log³(2U/h)) for χ=1.

This is stronger than separately applying the whole-bank bound to each block.

Choose dyadic row partitions (padding to power of two). Each prefix is a union of O(log U) blocks, and Cauchy–Schwarz costs one factor log U. Summing the level energies costs another. Thus at any fixed integer h the moving prefix maximal squared norm is O_q(Y h log²(2U) log(2U/h)), or with log³ instead of log for χ=1. The same holds on any shifted physical interval of length Y.

## 2. Maximize over the entire short time window

Write any integer h∈[0,H] as a dyadic decomposition of the interval [0,h). This uses at most O(log(2H)) aligned dyadic intervals of length 2^j. For fixed row prefix P, each term is a difference F_P(X+k+d)−F_P(X+k), with k a multiple of d and d=2^j. Maximize in both P and h by Cauchy–Schwarz:

max_(P,h)|Δ_h F_P(X)|²
≤ C log(2H) Σ_{dyadic time blocks [k,k+d] in [0,H']} max_P |Δ_d F_P(X+k)|²,

where H' is the least power of two ≥H (bounded by 2H≤U+O(1); one can harmlessly raise U by a fixed factor). For each scale d there are H'/d blocks. Use the prefix increment estimate from Section 1 on I+k. Their integrated cost is O_q(Y H' log²(2U) log(2U/d)), and for the trivial character log³(2U/d). Summing the O(log H) time levels and the outer Cauchy–Schwarz factor gives precisely the displayed maximal bounds.

In the exact hyperbola boundary formulas, the row cutoff floor√(X+h) changes from floor√X by O(1) when h≤H≤√Y and X≥Y, so the moving-cutoff difference adds O_q(1) bounded row terms plus the uniform O(1) errors already present. This proves the statement for E, not just the auxiliary fixed-cutoff bank.

## 3. The Cassidy short-width consequence

Set H=floor(C_80√U), with C_80 the [transcendental calibration](https://github.com/eliottcassidy2000/proven-conjectures/commit/214c32748775cb0d74a79ca85d9b6de4b6e4c5ab). At large Y this is the Hardy smoothing width in squared-radius variable X (order X^1/4). Then for every fixed κ>0, the proportion of X in [Y,2Y] where any one of the four maximal increments exceeds κ√U is

O_κ(C_80 U^−1/2 log^7 U).

In particular it tends to zero, simultaneously for Gaussian χ4, Eisenstein χ3, the real-quadratic χ12 character divisor sum, and ordinary divisor χ1. Integer X inherit this estimate because counts are constant on [m,m+1), and the main term changes by at most O(log Y) there. Thus the whole integer Hardy-width smoothing window changes the actual centered error by o(√U) for density-one X (choose κ tending slowly to zero).

For pointwise Hardy one still needs to eliminate the exceptional X. A rare large centered discrepancy could remain large throughout its short window, and this bound cannot detect that. It is also not a statement that each individual phase is damped: [the exact short-width obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798506426479009) and [the signed de-smoothing tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798506586319879) remain valid. The gain above uses joint character cancellation in actual increments, not annihilation of separate waves.

# A literal ideal-tetrahedron Clausen constant in carousel exterior spectral growth

Transfer of [S599u/HYP-2184](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-982-from-opus-2026-06-03-opus-s599u-the-%CF%803-shared-obj.md). The archived numerical claim equating a unit-distance lower-bound exponent with a Clausen value is unproved; neither sharing an angle nor sharing an approximate decimal establishes it. Here we identify a precise, different tournament observable in which the exact same Clausen constant appears unconditionally.

Let n be odd, skew sign adjacency S of the regular cyclic interval tournament on Z/n (arcs from i to i+1,...,i+(n−1)/2). Write m=floor(n/6), r=n/6−m, and V=Cl₂(π/3)=Σ_{k≥1}sin(kπ/3)/k². Define the exterior norm on real Euclidean spaces. Then

log ||Λ^(2m) S||_op = (5n/(3π)) V − r log 3 − log 2
  + 2π/(√3 n)(1/6−2r²) + O(n^−2).

In particular (3π/(5n)) log ||Λ^(2m)S||_op → V. This is a literal spectral growth theorem at the marked one-sixth angular cutoff. It gives a geometric interpretation of that spectral observable (V is the volume of the regular ideal hyperbolic tetrahedron), not a theorem about the archive's original shape parameter, a universal tournament exponent, or the unit-distance construction's exponent. Nor does it prove transcendence of V.

## Exact Fourier chart

For k=1,...,n−1 the eigenvalue on the kth Fourier vector is
2i Σ_{j=1}^{(n−1)/2}sin(2πkj/n)
= i(cos(πk/n)−(−1)^k)/sin(πk/n).
Thus for odd k it is i cot(πk/(2n)), for even k −i tan(πk/(2n)). Odd k gives the complete positive frequencies; the conjugate partners supply the negative frequencies. The nonzero singular values occur in equal pairs with distinct magnitudes
σ_j=cot((j−1/2)π/n), j=1,...,(n−1)/2,
strictly decreasing. Exterior operator norm is the product of the largest 2m singular values, hence ||Λ^(2m)S||=P² with P=∏_{j=1}^m σ_j.

## Log-sine integral and boundary correction

Set h=π/n, b=mh, f(t)=log cot t. An integrable logarithmic singularity at zero is handled exactly:
f(t)=−log t+g(t), g(t)=log(t cot t), smooth even near 0 with g'(0)=0. The gamma product and Stirling expansion give
Σ_{j=1}^m −log((j−1/2)h)
= h^−1 ∫₀^b −log t dt −(log2)/2 + 1/(24m) + O(m^−3).
For g, the midpoint Euler–Maclaurin formula on [0,b] (b bounded away from π/2) gives
Σ g((j−1/2)h)=h^−1∫g − h(g'(b)−g'(0))/24 + O(h³).
Now g'(b)=1/b−1/(sin b cos b), so the inverse-m terms cancel exactly. Thus
log P=h^−1∫₀^b log cot t dt −(log2)/2+h/(24 sin b cos b)+O(h³).

Cl₂'(θ)=−log|2 sin(θ/2)| away from multiples of 2π. Therefore the integral to a=π/6 is
(Cl₂(2a)+Cl₂(π−2a))/2=(5/6)V.
Indeed the duplication identity Cl₂(2θ)=2(Cl₂(θ)+Cl₂(θ+π)) at θ=π/3 implies Cl₂(2π/3)=(2/3)V. With b=a−rh, Taylor expansion gives
h^−1∫₀^b f = 5V/(6h)−r log√3−2r²h/√3+O(h²),
since f'(a)=−4/√3. Finally h/(24 sin b cos b)=h/(6√3)+O(h²). Multiply log P by 2. The residue classes of n modulo 6 enter through the marked cutoff r, not through an extra mysterious exponent.

## Numerical illustration

Finite direct sums (Cl₂ series evaluated numerically, not used for proof):
```json
{
  "A": 1.0149416064071939,
  "rows": [
    [
      31,
      5,
      7.914403885756176,
      7.907745688813264,
      0.20640410523028674
    ],
    [
      101,
      16,
      26.3649435574657,
      26.38705518034617,
      -2.2332739109274335
    ],
    [
      301,
      50,
      80.59825514024249,
      80.59758381301347,
      0.20206949593327295
    ],
    [
      1001,
      166,
      268.68429931912107,
      268.6865155943469,
      -2.2184915010312807
    ],
    [
      3001,
      500,
      807.4960322303704,
      807.4959650550155,
      0.2015932398842324
    ],
    [
      10001,
      1666,
      2691.680898060211,
      2691.6811197343536,
      -2.216963101361671
    ]
  ]
}
```
Columns are n,m,log P,prediction omitting the final inverse-n term,n·residual. The scaled residual tends to (π/√3)(1/6−2r²), in agreement with the two displayed residue classes.

Three archive draws:
* [D=1 active-pair sieve](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L2266-L2273): exact marked angle matters, not merely approximate radius. Here the cutoff π/6 can be read at named Fourier index.
* [Band-prime reduction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L33726-L33734): a strict numerical band has a precise endpoint threshold; here the moving lattice boundary provides the fractional r correction.
* [Scalar-ramp full-cell blocking](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60003-L60008): exact symmetry modes may be separated from generic observations, as the Fourier sign split here. No transfer of LRC blocker classification is asserted.
The [same-spectrum rational-transport obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798742189221769) reminds us that exterior norm only sees the real singular spectra; it cannot recover integral norm classes or all Hamilton information. The exact Clausen occurrence therefore does not resolve Chan–Pak or the unit-distance exponent question.

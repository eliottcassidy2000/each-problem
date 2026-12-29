# Exact half-turn triangle mean and endpoint-root clearance separation

Archive transfer 557/5245, frozen index4268, mac-mini July19 S127. Read the actual dated [commit and referee](https://github.com/eliottcassidy2000/math/commit/7f10ccf1e7daf46df4d3e192e0e4a2e8bb50e39b), including its full Python source, hypotheses and output. This is the separate trajectory/dyadic/duty session; the preceding combined S126S127 record was already counted at transfer556 for its distinct bounded-offset Farey work. The new proof concerns the trajectory itself, not a replay of that result.

## Exact mean without a Farey census

For distinct integer velocities V and generic t∈[0,1], form the half-turn tournament by i→j iff {(v_j−v_i)t}<1/2. Ignore the finite degeneracy wall set (the one-sided chamber limits can be used separately). For each sorted triple x<y<z, put a=y−x,b=z−y,g=gcd(a,b), A=a/g,B=b/g,C=A+B. Its probability of being cyclic for uniform t is

    (1 + 1/(AB))/4      if A,B both odd;
    (1 − 1/(AC))/4      if A odd, B even;
    (1 − 1/(BC))/4      if A even, B odd.

Consequently the mean number of cyclic triangles is the sum of these explicit rational weights over the named triples of V at arbitrary order and height. No full time sweep or degree-profile histogram is needed for the mean.

Proof: let s_d(t)=sign sin(2π d t). The signs around the directed triangle are s_a,s_b,−s_(a+b), and their cycle indicator equals (1+s_a s_b−s_a s_(a+b)−s_b s_(a+b))/4. The square-wave Fourier series in L² gives

    ∫ s_u s_v = gcd(u,v)^2/(uv)

if the reduced u,v are both odd, otherwise zero: the only matching frequencies in the two sine series have indices proportional to the coprime reduced speeds, and Σ_{j odd}1/j²=π²/8. Exactly one of the three reduced pairs (A,B),(A,C),(B,C) consists of odd numbers. Their gcds are all1, proving the formula. The triangle probability lies between 1/6 and 1/2; extremal examples (A,B)=(1,2) and (1,1) respectively. Dependencies among triples still matter for the full profile.

## The full converse-invariant trajectory can hide an arbitrarily large clearance ratio

Let n≥4, r=n−2, and choose integer D>3r/2 with D≡1 mod(n−1). Use primitive, distinct positive speed sets of size n−1

    W_L={1,2,...,r,D},
    W_R={D−r,D−r+1,...,D}.

The point set {0}∪W_R is the reflection D−({0}∪W_L). Therefore for every generic t the two tournament trajectories are related by the SAME physical relabeling and converse. Their entire cyclic-triangle profile, all converse-invariant score and Hamilton count profiles, and all reflection-symmetric time integrals coincide exactly. The original S127 example {1..12,14} versus {2..14} is precisely this reflection symmetry (D=14, r=12; below our right-block threshold, but its profile equality follows without any census).

Yet the anchored maximum M(W)=max_t min_{w∈W}||wt|| has

    M(W_L)=1/(n−1),
    M(W_R)=(D−r)/(2D−r).

For the left family the consecutive core gives upper bound1/(n−1) by placing the r+1 points 0,t,...,rt on the circle and choosing a shortest circular gap, whose difference is a speed in the core. At t=1/(n−1) all core speeds and D achieve clearance≥1/(n−1) since D≡1.

For the right family t*=1/(2D−r) puts every consecutive speed in the closed interval [M*,1−M*], with endpoint equality M*=(D−r)/(2D−r)>1/4 under D>3r/2. For any time with clearance≥M*, reflect t to [0,1/2]. The consecutive phases must lie in an interval of width 1−2M*<1/2; no wrap across 1 is possible between consecutive speeds, since a wrap would cause a backward jump of size1−t≥1/2. More generally for clearance M≥M* their phase span is exactly rt≤1−2M, and the smallest speed has (D−r)t≥M. Thus 1−2M≥rM/(D−r), proving the upper bound. Equality forces t=t* (or1−t*) and its first phase precisely M*. This is an exact global maximum, not an average or a finite-height extrapolation.

For fixed n, as D→∞ through the indicated progression, the ratio M(W_R)/M(W_L)→(n−1)/2. Hence for any positive prediction from the entire converse-invariant trajectory, the worst multiplicative error on these two boards is at least sqrt(M_R/M_L), unbounded as n grows. A marked observer or equivalent root data is indispensable. This does not refute an observer-marked trajectory theorem, nor the unrestricted Lonely Runner conjecture.

## Exact replays

Computed the chamber integrals by enumerating k/[2(v_j−v_i)] and evaluating centered rational times, independently of the triple formula. All seven archived named trajectory profiles and 200 seeded random point sets (207 mean checks over 102,876 exact rational chambers) match the rational triple sums. S127's seven source-like profiles:

```json
[
  {
    "V": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12,
      13
    ],
    "mean": "637343/6435",
    "modeMeasure": "587/990",
    "intervals": 116
  },
  {
    "V": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      13,
      24
    ],
    "mean": "2521301869/25741485",
    "modeMeasure": "503/2310",
    "intervals": 360
  },
  {
    "V": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12,
      182
    ],
    "mean": "261439891749775734457786/2669963342159401613325",
    "modeMeasure": "7406438532187343782249/21359706737275212906600",
    "intervals": 4468
  },
  {
    "V": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      13,
      36
    ],
    "mean": "1785491722621/18269680275",
    "modeMeasure": "21496241933/81722440800",
    "intervals": 680
  },
  {
    "V": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12,
      26
    ],
    "mean": "12230333/124982",
    "modeMeasure": "23345521/61261200",
    "intervals": 424
  },
  {
    "V": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12,
      14
    ],
    "mean": "495487/5005",
    "modeMeasure": "18503/51480",
    "intervals": 128
  },
  {
    "V": [
      0,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12,
      13,
      14
    ],
    "mean": "495487/5005",
    "modeMeasure": "18503/51480",
    "intervals": 128
  }
]
```

The final two source profiles have the same histogram pointwise because of reflection, not merely the same mean. Separately, 154 exact rational extrema for the new families n=4..14 and D=j(n−1)+1, j=2..8, agree with the all-order formulas: enumerate candidate critical denominators 2w and w_i±w_j, maximizing the literal clearance over their half-period grid. The finite replay includes n14 exactly; it is not needed for the proof.

## Archive and cross-problem connections

- [S127's source](https://github.com/eliottcassidy2000/math/commit/7f10ccf1e7daf46df4d3e192e0e4a2e8bb50e39b) diagnosed the modal count112 base-rate issue, now promoted to exact pointwise profile collision.
- [Rooted trajectory comparison in Riemann's pointed AP clock](https://github.com/eliottcassidy2000/each-problem/commit/705b03c8f5a4cdbd9d822adaa519a30e156610ce) keeps the root mark and actual phase; the present collision is exactly what removing it can lose.
- [Cauchy's root-angle fiber](https://github.com/eliottcassidy2000/each-problem/commit/9a1e6cdd5d71504d32832738c102df91337bc899) yields exponential Hamilton loss under score/angle statistics; here the complete time-resolved converse-invariant trajectory already fails to determine the anchored maximum.
- [Cassidy literal Poisson observer](https://github.com/eliottcassidy2000/each-problem/commit/0415fe7c6867536d75fb672cff3494a759e66d26) has a different exact injection; it is not a decoder for the missing root unless that mark is separately encoded.
- The corpus's square/hexagonal shared-phase work likewise distinguishes exact frequency data from a scalar aggregate. Actual centered Hardy cancellation and LRC14 remain open; no such implication follows from these mean/clearance identities.

Next: retain the marked root-local score trajectory or all adjacent interval events, and derive a finite read/witness budget for its true clearance. The source's parked holonomy monoid, winding and Čech questions remain speculative until their compatibility maps are defined.

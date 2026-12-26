# Sharp ternary correlation norm error tariff for the Plasma rate certificate

Primary read: plasma-ai/collatz@356812b5f350b4c518d42897b2b8d17495ff7754, paper/checks/check_rates.py (entire 197-line blob df0ee74014f56af17ef6f0c599f284f0d94b935e). The source reconstructs correlation triples by CRT and upper-rounds their 71/48 power. This note concerns the error added to the rate statistic by missing row mass; the depth-16 reported table is a source premise, not independently recomputed here.

Let a be a probability row on cyclic group of order 3d, let C_a=a*reverse(a) be its normalized autocorrelation, and for each residue h mod d write (u,v,w)=(C_a(h),C_a(h+d),C_a(h+2d)). Define
    T(C)=d^(47/71) [Σ_h (((u−v)^2+(v−w)^2+(w−u)^2)/2)^(71/48)]^(24/71).
This is a seminorm on signed rows: the inner square root is Euclidean length after orthogonal projection away from constants, times sqrt(3/2); the outer exponent corresponds to ℓ^(71/24). In particular the unscaled seminorm has value 1 on each point mass, so is ≤1 on every nonnegative probability row.

Suppose the true nonnegative row extends a lower approximate row of mass M by omitted mass δ≤D, where D is the aggregate deficit. After normalization b=(1−ε)a+εc where ε=δ/(M+δ) and c is a probability row. Exactly
    C_b=(1−ε)^2 C_a+ε(1−ε)(a*reverse(c)+c*reverse(a))+ε² C_c.
All three new correlation rows are probability rows. The seminorm bound and triangle inequality imply
    T(C_b) ≤ (1−ε)^2 T(C_a)+(2ε−ε²)d^(47/71).
In particular the extra upward tariff is ≤2d^(47/71)D/M. This replaces a crude dimension-linear error, under the stated entrywise lower-row premise. This argument uses the triangular Euclidean contrast rather than treating three lag errors independently.

At depth 16, the source's d=3^14=4,782,969, D=2,947,907,304 and M=73,042,271,030,916,448,094,045. The exact integer condition 26411^71≥d^47>26410^71 and 2*26411*D*10^9<3*M show the entire upward error is <3e−9 (numerically <2.132e−9), rather than the source's sufficient 10^−6 tolerance. These integer inequalities were checked using BigInt; the code is directly replayable as:
```js
const d=3n**14n,D=2947907304n,M=73042271030916448094045n;
if(!(26411n**71n>=d**47n && 26410n**71n<d**47n &&
     2n*26411n*D*10n**9n<3n*M)) throw Error("failed");
```
Compare the source's exact rate code, especially _replay and _moment. The new bound needs no assumptions about the locations of missing mass, but is only an improvement to finite certification precision; it does not establish the upstream table, inverse-digit mixing at arbitrary depth, or Collatz convergence.

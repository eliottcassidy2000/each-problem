# Strict V-shape of linear score OCR at every order

Transfer 916, [KPS S16c](https://github.com/eliottcassidy2000/math/commit/86bc95633d565b980dfa516a8457601a92d9d299). The historical update correctly identified the V-shaped small-order pattern, but left monotonicity above n=12 open. The [preceding global-minimum proof](https://github.com/eliottcassidy2000/each-problem/commit/e3a649e439521dc59ae876c5bc2061e8cffaa8fb) established the minimum120/131 at exactly 7 and 8. It can now be strengthened to strict monotonicity everywhere after 8.

**Theorem.** For linear squared-score regression under the uniform labelled tournament measure, OCR(3)=OCR(4)=1, strictly decreases from 4 to 7, ties at 7 and 8, and strictly increases from 8 onward to 1. This is not nonlinear score-class conditional OCR.

## Tail monotonicity

Use V_r and V_1 from the preceding exact variance formula, and put R_r=V_r/V_1. Then OCR=1/(1+Σ_(r≥2)R_r). We compare that positive residual between n and n+1.

The degree-four ratio has a particularly simple exact expression:
```
R_2(n)=(n−4)^2/[(n−2)^2(n−3)].
```
For real n≥20 its logarithmic derivative is −(n²−10n+20)/[(n−4)(n−2)(n−3)], at most −1/(2n); R_2(n)≥1/(2n), hence derivative at most −1/(4n²). Integrating shows that R_2(n)−R_2(n+1)≥1/[4(n+1)²].

For r≥3 and j an allowed component count, a single positive summand R_(r,j) is a constant (depending only on r,j) times
(n−2r)_j (n−2r)! /[(n−2)(n−2)!].
Its ratio at n+1 over n is
```
a²(n−2)/[(a−j)(n−1)²],  a=n+1−2r.
```
If n≥6r, this is <1 for every j≤r. Indeed it suffices to show a²≤(a−r)(n−1). The difference of right minus left is (r−2)n−(2r−2)(2r−1)+r, at n=6r at least 2r²−5r−2>0 for r≥3. Under n≥6r all j≤r are already feasible and no newly activated j terms occur.

Therefore compare all low orders 3≤r≤floor(n/6) term by term; each decreases. The only possible increase comes from higher r>n/6 at n+1. The [preceding variance tail](https://github.com/eliottcassidy2000/each-problem/commit/e3a649e439521dc59ae876c5bc2061e8cffaa8fb) gives V_r(N)<(30/N)^r/2, V_1(N)≥3/(2N) for N=n+1≥257. Since r>n/6 implies r≥9,
```
Σ_(r>n/6) R_r(N) ≤ N(30/N)^9/[3(1−30/N)] < 1/(4N²).
```
The strict comparison reduces to 4·30^9 < 3(1−30/N)N^6, valid at N=257 by integer arithmetic and increasing right-hand side thereafter. Thus even charging every high term at n+1 as new, its total cannot offset the R_2 decrease. The residual strictly decreases for n≥256, proving strict OCR increase throughout the infinite tail.

## Finite certificate

For n=3,...,257 compute W(n)=n!V(n) and A(n)=2(n−2)(n−2)!=n!V_1(n) as in the previous proof. Compare A(n+1)W(n)−A(n)W(n+1). Exact integer replay output:
```
{"bad":[],"ties":[[3,4,0],[7,8,0]],"negative":[[4,5,-1],[5,6,-1],[6,7,-1]]}
```
No nonpositive step occurs from 8 through 256. The only ties are 3→4 and 7→8; only negative steps are 4→5,5→6,6→7. Combined with the tail proof and the prior asymptotic this establishes the full sequence shape, with no sampled extrapolation.

The preceding theorem's global minimum is a weaker consequence, but the new proof also identifies a mechanism for strict monotonicity: falling per-shape residuals below the linear cutoff, with the entire remaining positive tail unable to pay for even the degree-four decrease. This uses the marked path-block multiplicities rather than a heuristic count of cycle diversity. It makes no claim about minimum feedback arcs, deterministic Hamilton-path spectra, or other sampling measures.

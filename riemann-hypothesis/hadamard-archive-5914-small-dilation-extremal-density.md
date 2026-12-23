# Small-dilation phase envelope and typical law (conditional on RH and LI)

Extends [S5914 half-prime and Pythagorean dilation margin](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rh_dilation_half_prime_pythagorean_20261208/README.md) and its immediate neighbor [S5915 five-four outgoing knots](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rh_five_four_outgoing_knots_20261208/README.md). The neighbor already identifies the minimum over the logarithmic torus closure; here we determine the different scales of the extremum and typical fluctuation. Assume RH and, separately, LI: positive ordinates indexed with multiplicities are rationally linearly independent, in particular simple.

Set F(X)=X^(-2) Σ_{p≤X}(X−p)log p, h=log λ>0, r=e^(−h/2), y=log X. The archive explicit formula gives
```
G_h(y)=e^(y/2)(F(e^(y+h))−F(e^y))
      = b_h + 2 Re Σ_{γ>0} a_γ(h)e^(iγ y) + o(1),
b_h=(2/3)(1−r), a_γ(h)=(1−r e^(iγh))/(ρ(ρ+1)), ρ=1/2+iγ.
```
The error vanishes for fixed h. The continuous absolutely convergent series on the product torus has a uniform tail by Riemann–von Mangoldt. Under LI, finite-dimensional Kronecker equidistribution, followed by uniform approximation, gives the full torus Haar law and shows its entire range recurs at arbitrarily large heights. In particular liminf G_h=b_h−S(h), limsup=b_h+S(h), where S(h)=2Σ|a_γ(h)|. Mean is the prime-square bias; variance is 2Σ|a_γ(h)|². The limiting law is nonatomic (convolution with a nonzero arcsine law), so the logarithmic density of the negative sign exists, even with the explicit formula error, and equals Pr(b_h+2 Re Σa_γ(h)U_γ<0), for independent uniform unit-circle U_γ. Eventual positivity is impossible whenever S(h)>b_h; when S(h)<b_h it holds on RH alone. Equality is not decided by the leading asymptotic.

## 1. Sharp small-dilation cost of worst-case gluing

As h→0+,
```
S(h) = h/(2π)·log²(1/h) + O(h log(1/h)).
```
Below T=1/h, Taylor with bounded |ρ|h gives |1−exp((−1/2+iγ)h)|=h|ρ|+O(h²|ρ|²), hence |a_γ(h)|=h/|ρ+1|+O(h²). Accumulated error is O(h²N(T))=O(h log(1/h)); replacing |ρ+1| by γ costs O(h). Above T, |a_γ(h)|≤2/γ², so the tail is O(log T/T). Partial summation in N(T)=(T/2π)log(T/(2π))−T/(2π)+O(log T) gives Σ_{0<γ≤T}1/γ=(1/(4π))log²T+O(log T). Multiplying by 2h proves the coefficient. For tiny dilations the full torus can overwhelm the mean by a logarithmic-square factor.

A concrete negative window needs just four retained ordinates from the [neighbor's enclosure code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rh_five_four_outgoing_knots_20261208/replay.py). They are below 15,22,26,31 and above 14. For 0<h≤1/50,
|1−r e^(iγh)|≥2√r sin(γh/2)≥0.979γh,
using √r≥1−h/4≥0.995 and sin x≥x−x³/6 for x≤31/100. Also |ρ(ρ+1)|≤γ(γ+1) for γ≥14 by squaring. Thus S(h)/h≥(979/1000)·2·(1/16+1/23+1/27+1/32)>1/3≥b_h/h. Every λ∈(1,e^(.02)] has infinitely many negative signs under RH+LI. By the source's concavity between outgoing knots, infinitely many of those prime-knot values must be negative. The conditional positive interval λ≥5/4 is complementary.

## 2. Typical fluctuation has a finite limiting law despite the divergent worst case

Divide by h. The random law tends in L² to
```
Z = 1/3 + 2 Re Σ_{γ>0} [(1/2−iγ)/(ρ(ρ+1))] U_γ.
```
Indeed a_γ(h)/h converges to the displayed coefficient; the integral formula for 1−exp((−1/2+iγ)h) gives |a_γ(h)/h|≤1/|ρ+1|. The common square-summable envelope proves L² convergence. Limiting variance is 2Σ1/(γ²+9/4) ≤ C=2+EulerGamma−log(4π)<0.046192 (the archived RH identity). The limiting distribution is nonatomic since an independent nonzero cosine has nonatomic law. Thus as h→0 the logarithmic negative-sign densities tend to a fixed δ=Pr(Z<0). This is y first, h second, not simultaneous changing scales.

Cantelli gives δ≤C/(C+1/9)<0.294. Rotate the first four uniform U's so their cosines all ≤−0.98. Since the coefficient magnitude is 1/|ρ+1|≥1/(γ+1), those four terms have magnitude at least 1.96(1/16+1/23+1/27+1/32)>1/3. The independent remaining sum is symmetric, hence is nonpositive with probability at least 1/2. Therefore δ≥(acos(0.98)/π)^4/2>0. This is a lower bound, not a computed density. The logarithmic-square extremal divergence and finite typical variance are compatible: exact return of many phases is rare. The archived S5916 4–5 fold removes the oscillatory tail while keeping the mean, without claiming raw positivity.

## 3. Three structural threads
The two-rail marked torus phase (S5915), signed Pythagorean chord norm (S5914), and neighboring [4–5 fold](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rh_four_five_compact_filter_20261208/README.md) separate phase, radial scale and which moments can be read without hard alignment. S5913 exact same-factor pivot law is a discrete analogy: same bulk total is not the same exceptional response. Gauss S127 parity-sensitive multinacci cusp asymptotic similarly distinguishes an extremal trace from a typical integrated law; not an identity of functions.

Exact rational checks:
```js
let ds=[16n,23n,27n,32n], D=ds.reduce((a,b)=>a*b,1n),S=ds.reduce((a,b)=>a+D/b,0n);
if(3n*1958n*S<=1000n*D||3n*196n*S<=100n*D)throw Error('margin');
if(46192n*9n*1000n>=294n*(46192n*9n+1000000n))throw Error('Cantelli');
console.log('three exact comparisons passed');
```
The proofs concern the conditional phase law, not RH or LI themselves. The missing arithmetic input remains an unconditional sign for a fixed appropriate larger dilation or folded window.

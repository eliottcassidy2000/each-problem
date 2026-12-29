# Opus S3: the missing corner lifts the Fourier zeros by a quadratic floor, but not the danger barrier

Archive source [Opus S3](https://github.com/eliottcassidy2000/math/commit/da70b892d0a5606149fc0019e0462938d262ca09) studies the deleted-corner exponential sum at spacing 30, and suggests using its product log to approximate log danger multiplicity. The two logs are distinct objects. The deleted-corner spectral floor admits an exact asymptotic, and the strongest possible power-spectrum observer still fails to determine the danger barrier.

## 1. Exact zero types and even-spacing floor

For integer D≥3 let

    P_D(z)=(1+z+z²)(1+z^D+z^(2D))−z^(2D+2).
    N=D+1.

On z=e^(iθ), divide by z^N. The result is

    Q(θ)=a(θ)b(θ)−e^(iNθ),
    a=1+2cos θ,   b=1+2cos(Dθ).

Consequently all circle zeros occur at e^(iNθ)=±1. In the plus case b=a, so a²=1; these give z=−1 (D odd) and z=±i (D≡3 mod4). In the minus case b=1−2cosθ, so ab=−1 iff cos²θ=1/2; these are precisely the four primitive eighth roots if D≡3 mod8, otherwise none. These conditions are sufficient as well. Every such root is simple because the imaginary part of Q has nonzero derivative ±N there. In particular the archived spacing D=30 has no circle zero despite the clean tensor's many zeros.

**Theorem.** Along even D→∞,

    min_{|z|=1}|P_D(z)| = [2π²+O(1/N)]/N².

Proof: N is odd. On the positive phase grid θ=2πk/N, the exact absolute residual is |4cosθ(1+cosθ)|. On the negative phase grid θ=(2k+1)π/N, it is |2−4cos²θ|. Choose the positive grid point θ=π±π/N, giving

    |Q|=4cos(π/N)(1−cos(π/N))=2π²/N²+O(N^−4).

Let θ* minimize |Q|, and write ε=|Q(θ*)|=O(N^−2). Since |Im Q|=|sin Nθ*|≤ε, there is a nearest phase grid θ0 with |θ*−θ0|=O(ε/N)=O(N^−3). The global derivative bound |Q'|≤7N gives |Q(θ0)|=O(N^−2). The positive-grid residual has simple zeros at π/2 and 3π/2, and a quadratic zero at π. The negative-grid residual has simple zeros at the odd eighth angles. Each simple zero is separated from the corresponding grid by at least π/(4N), since N is odd; near each simple zero the absolute residual is at least a constant times distance to it. Away from the finitely many zeros the residual is uniformly positive. Thus for large N the minimizing grid point must be on the positive grid at distance O(1/N) from π. Both θ0 and Dθ0 mod 2π are then within O(1/N) of π because Dθ0≡−θ0. Along the interval of length O(N^−3) from θ0 to θ*, both sines are O(1/N), hence (ab)'=O(1). The real part of the phase factor changes from 1 by O(N^−4). Therefore

    |Q(θ*)| ≥ |Re Q(θ*)| ≥ |a(θ0)^2−1|−O(N^−3).

The distance of θ0 from π is at least π/N, and locally |a²−1|=2(θ0−π)²+O((θ0−π)^4). This proves the lower bound and the theorem. In particular deleting a single corner leaves a minimum squared power of asymptotic size 4π⁴/N⁴, so the logarithm pays a 4 log N depth (with natural logs). This is an exact fourfold scale in the squared power, not a claim about the count m(t).

Numerical diagnostics (not the proof): D=30 min approx 0.0200738946, N² times min ≈19.2910; D=100 ≈19.6916; D=1000 ≈19.7387, approaching 2π²≈19.7392. The exact test-point upper bound at D=30 is 4 cos(π/31)(1−cos(π/31)).

## 2. Homometric anchored spectrum, unequal danger barriers

Let A={0,1,3}, C={0,5,12}; sums A+C and A−C+12 are uniquely represented, yielding

    X={0,1,3,5,6,8,12,13,15},
    Y={0,1,3,7,8,10,12,13,15}.

The exponential sums over these anchored sets have identical squared magnitude everywhere on the unit circle: T_X=T_A T_C, T_Y=z^12 T_A T_C(z^−1), and the second factor is conjugate on the circle. This is stronger than equality of finitely many Fourier powers or a log spectral average.

But their positive-speed sets have exact maxima M(X\{0})=2/9 and M(Y\{0})=2/11. To certify the finite computation: each distance tent is piecewise affine with slope ±v and integer intercept, so any maximum of their lower envelope is attained at a rational with denominator ≤2V (individual tent breakpoints or pair-line crossings). Here V=15. The following 930 phase checks give exact values and witnesses 4/9 and 2/11.

```js
function maxgap(S) {
  let best=[0,1,0,1];
  for(let q=1;q<=2*Math.max(...S);q++) for(let a=0;a<q;a++){
    const m=Math.min(...S.map(v=>{const r=v*a%q;return Math.min(r,q-r)}));
    if(m*best[1]>best[0]*q) best=[m,q,a,q];
  }
  return best;
}
const X=[1,3,5,6,8,12,13,15],Y=[1,3,7,8,10,12,13,15];
const x=maxgap(X),y=maxgap(Y);
if(x[0]*9!==2*x[1] || y[0]*11!==2*y[1]) throw Error("gap");
```

At the common height 1/5 the X-danger cover has an open hole, while the Y-danger cover is complete. Hence their log danger-multiplicity integrals are respectively −∞ and finite even though the complete spectral log and spectrum agree. This counterexample retains the explicit zero anchor in both polynomials; it is not merely translation of support. It does not contest LRC at the cardinality-dependent target 1/9. For any fixed finite set, ∫log m is finite iff there is no open zero-multiplicity interval; regularizing by m+η produces mass(hole)·logη + Σ_{k≥1}mass(m=k)log k + O(η). This exact identity identifies the missing resource of the proposed smoothing: a spectral factorization alone cannot control the physical zero-multiplicity set.

## Archive lenses

- [Marked carry edges distinguish homometric binary phases](https://github.com/eliottcassidy2000/math/commit/790618efb34eaeb0382f673d9c057b57c298634d): all lag data may fail to determine an extremal event.
- [Rule 150 one-line spectrum versus column](https://github.com/eliottcassidy2000/math/commit/0ab249db55857856770e4d7f2c249fc8ba3c0e6a): the full spectral power polynomial retains less than the actual phase.
- [Tutte product and unit-circle witness grids](https://github.com/eliottcassidy2000/math/commit/5d82403d0bf6f73edd955fd2bfd7830f18531968): keeping exact grid boundary cases rather than a continuum envelope explains why D mod8 matters.

Compare the [nested converse collision](https://github.com/eliottcassidy2000/each-problem/commit/bd8f35dc78366ea87c3a308db0efb2a43cbf1a12): complete count observables can tie while a phase or named orientation differs. A next quantitative test is how much signed bispectral/three-point data is needed to restore the marked danger maximum. No unrestricted LRC or spectral certificate for it follows.

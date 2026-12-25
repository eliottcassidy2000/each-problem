# Explicit finite-height peak-ratio consequence of the effective Padé preprint

25 Dec 2026. Following the team's near-three relative band obstruction and the primary 2018 theorem audit, here is an explicit (large but finite) threshold: **assuming the stated Theorem 1.2 in the 2026 effective Padé preprint, no positive nontrivial shortcut Collatz cycle has minimum x≥2^4096 and peak P≤(18/5)x.** The finite count below is independently proved; the external preprint's full all-height analytic certificate has not been independently replayed here. This is a conditional application of that public stated theorem, not an unconditional verification of it.

Primary source: H. Sadeghi, E. Ma, R. K. Pasumarthi, [Effective Simultaneous Padé Measures for 1, ln 2, ln 3, v1](https://hexagonmath.org/pdf/2612.01142v1), Theorem 1.2 p.2. Its stated effective homogeneous lower bound is
  |(K+L)ln2−K ln3| > exp[−4.235(0.46057+ln K)] for integers K≥2,L≥1.
This is distinct from a bound for irrationality of ln3 alone. The same paper describes the symmetric integral kernel, integrality by coefficient clearing, complex contour estimates, and computed continued-fraction tail certificate. The original Wu–Wang 2014 abstract at DOI 10.1016/j.jnt.2014.03.007 verifies only the ln3 headline; I did not recover its actual full theorem text here. The peer independently located the stronger asymptotic primary 2018 bound of Bondareva–Luchin–Salikhov. This note uses the explicit 2026 statement to give finite constants rather than an asymptotic exponent comparison.

## Exact finite rotation count for peak 18/5
Put K=18/5, N=log₂ x≥4096, L0=ln(3/2), α=ln(9/8), D=ln3/L0, W=ln(K/2)=ln1.8 and Δ=W−L0=ln(6/5). Let f=Δ/L0. Elementary log bounds are D>2.70, f<0.45, L0>0.4, and
  |α/L0−9/31|<0.000167.
These can be certified with the positive atanh series, as in the exact replay below.

Parse a full hypothetical cycle from even-step boundaries into macros 1^h0, including h=0. Every boundary entrance y lies in [x,Kx/2]. Each macro has at most three odd departures, because four successive odd steps multiply height by more than K. Thus the physical cycle length k≤4B, B the number of macro entrances. Along a J-macro window, if s_j=ln(y_j/x), then
  s_j=s_0+jα+L0·Σ_(i<j)(h_i−2)+η_j,
  0≤η_j≤J/x.
The correction bound is because each odd step contributes ln(1+1/(3y))≤1/(3x). Set J=ceil((N+5)/D). Reduce the nominal rotation r_j=(s_0+jα) mod L0 to [0,L0); all actual lifts have s_j=r_j+L0 q_j+η_j. As s_j∈[0,L0+Δ], the possible q_j are 0 or 1 when r_j≤Δ, 0 alone in the middle, and −1 or 0 when r_j≥L0−J/x. Because J/(xL0)<0.0001, the high-multiplicity guard is a single circular arc of normalized length at most f+0.0001<0.4501.

For every window of 31 consecutive nominal rotation sites, the points are within 31·0.000167 of a translated grid of 31 equidistant points. The enlarged guard arc therefore contains at most
  floor(31·(0.4501+2·31·0.000167)+1)=15
grid points; the expression before flooring is below 16. In J+1 boundary times at most 15 ceil((J+1)/31) lift choices can be binary. Partition possible initial phases into at most 6(J+1) cells (including endpoints separately) by the rotated seam and the two high-multiplicity guard ends. The nominal wrap bit b_j is fixed on each cell because its boundary is the next seam pullback. The lift sequence determines every macro length by h_j=2−b_j+q_(j+1)−q_j. Hence the total number of possible words is at most
  6(J+1)·2^[15 ceil((J+1)/31)].
We may ignore any inconsistent lift sequences; this is an upper bound, requiring neither independence nor approximate equidistribution.

Total physical bit length in a J-macro window equals
  D J+(s_J−s_0−η_J)/L0 ≥ D J−W/L0−J/(xL0)>N+3.
So equality of two such words implies equality of the entrance residue mod 2^bitlength, hence equality of the actual entrance in [x,1.8x]. All entrances of a primitive cycle are distinct, even when windows wrap around the cycle. Consequently B is bounded by the word count above.

Use J+1<N/2.70+4 and ceil z≤z+1. Then for N≥4096,
  log₂ k ≤ (50/279) N + log₂ N +21.
This is a concrete finite upper bound.

## Combine with the effective two-log theorem
Write a for the total number of odd steps. A nontrivial cycle at this height has a≥2 and k−a≥1. Summing its positive affine corrections gives
  0<k ln2−a ln3=Σ_odd ln(1+1/(3y))≤k/(3x).
Apply the source's Theorem 1.2 at K=a, L=k−a; since a≤k and exp(−4.235·0.46057)>1/8,
  k/(3x) > (1/8) k^(−4.235).
It follows that log₂ k> N/5.235−1. But 1/5.235−50/279>1/100; at N=4096, N/100>log₂ N+22, and the left difference increases for larger N. Contradiction. This proves the stated consequence of the explicit input theorem.

## Rigorous elementary constant replay
```js
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function R(a,b=1n){let g=gcd(a,b);return [a/g,b/g]}
function add(a,b){return R(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function mul(a,b){return R(a[0]*b[0],a[1]*b[1])}
function sub(a,b){return add(a,[-b[0],b[1]])}
function div(a,b){let x=R(a[0]*b[1],a[1]*b[0]);return x[1]<0n?[-x[0],-x[1]]:x}
function lt(a,b){return a[0]*b[1]<b[0]*a[1]}
function lg(n,d){let w=R(n-d,n+d),w2=mul(w,w),p=w,s=R(0n);for(let j=0;j<40;j++){s=add(s,div(p,R(BigInt(2*j+1))));p=mul(p,w2)}s=mul(R(2n),s);let tail=div(mul(R(2n),p),mul(R(81n),sub(R(1n),w2)));return [s,add(s,tail)]}
let L=lg(3n,2n),a=lg(9n,8n),b=lg(6n,5n),c=lg(3n,1n);
if(!lt(R(27n,10n),div(c[0],L[1]))||!lt(R(2n,5n),L[0])||!lt(div(b[1],L[0]),R(45n,100n)))throw Error("logs");
let lo=div(a[0],L[1]),hi=div(a[1],L[0]),v=R(9n,31n),eps=R(167n,1000000n);
if(!lt(sub(v,eps),lo)||!lt(hi,add(v,eps)))throw Error("rotation");
let g=add(mul(R(31n),add(R(4501n,10000n),mul(R(62n),eps))),R(1n));
if(!lt(g,R(16n)))throw Error("grid");
if(!lt(R(1n,100n),sub(R(200n,1047n),R(50n,279n))))throw Error("exponents");
```

A larger q can sharpen the relative threshold but adds a finite additive overhead in the word count. The theorem is not a complete finite cutoff for all cycles with smaller minima or an unrestricted Collatz proof.

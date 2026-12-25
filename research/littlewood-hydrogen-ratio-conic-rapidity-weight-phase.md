# Hydrogen ratio conic, three-tone obstruction, and rapidity phase law

Transfer 631, raw368, [Kind-Pasteur March 15 S116c](https://github.com/eliottcassidy2000/math/commit/77a0cbc43012988240f30730d19a493ea0bcc8a9). This packet explores spectral lines, rapidity circles, temperament, Collatz drift and tournament counts. The historical claim equating Lyman/Balmer/Paschen/Brackett adjacent photons to 2/1,3/2,4/3,5/4 is false: it confuses level indices with differences of inverse squares. The archive's other two normalization errors: half-log of the prime Cayley product grows as log log X (not twice that); Catalan ratio tends to 4, i.e. two octaves per step (not one). The Doppler identity for approaching radial v/c=3/5 is correct. We replace the two principal analogies by exact models.

## 1. Every rational interval has infinitely many common-lower hydrogenic witnesses

Use the nonrelativistic one-electron line formula in [NIST's atomic-spectroscopy compendium](https://www.nist.gov/pml/atomic-spectroscopy-compendium-basic-ideas-notation-data-and-formulas/atomic-spectroscopy-atomic), or [Bohr's original 1913 paper](https://commons.princeton.edu/josephhenry/wp-content/uploads/sites/71/2021/01/Bohr-1913.pdf). Frequency for n→m is a common positive constant times f_m(n)=m^{-2}−n^{-2}, n>m. Actual observed fine structure, Lamb shift and other corrections are not modeled here.

For arbitrary rational λ>1, seek positive integers m<n<k with f_m(k)/f_m(n)=λ. In variables y=m/n,z=m/k this is
```
z²=λ y²−(λ−1),  0<z<y<1.
```
It is a conic through (1,1). Intersect with the line z=1+t(y−1) to get the second point
```
y=1−2(t−λ)/(t²−λ),  z=1−2t(t−λ)/(t²−λ).
```
For all rational t in a sufficiently small right neighborhood of λ, both coordinates are rational and satisfy the strict positive inequalities. Clear denominators of (1,1/y,1/z), then divide by the common gcd. Distinct slopes give distinct primitive integer triples: **every rational frequency ratio λ>1 occurs for infinitely many primitive triples on common lower levels**. This is a statement about the Bohr line model, not about reproducing a piece of music or exact measured atomic splittings.

Examples with minimum largest principal number k, proved by the finite bank below:
| λ | (m,n,k) | primitive triples k≤500 |
|---|---|---:|
|2|5,7,35|3|
|3/2|3,5,15|4|
|4/3|35,55,77|5|
|5/4|1,2,4|4|
|6/5|3,7,21|4|
|9/8|6,14,21|6|
|16/15|2,7,14|6|
|7/4|2,3,12|3|
|8/7|2,5,10|5|

The ratio 2 example is exactly the three-square AP 1,25,49, after reciprocating 5,7,35 to common numerator 35. For fixed m, all finite λ obey λ< (m+1)²/(2m+1) (the limiting series frequency divided by the first line). Hence no Lyman common-lower fourth or larger interval (λ≥4/3), and no Balmer common-lower octave. The pair (21,39,91) for λ=4/3 shows that smallest max k and smallest visible lower level are different optimizations; we only claim the listed global min-k.

For exact enumeration with λ=r/s, k²=s m²n²/(r m²−(r−s)n²). Search 1≤m<n<500, retain positive integral k² with integral root n<k≤500, gcd=1. This exhausts k≤500, hence certifies minimum k (all products below 2^53 in this bank). Replay:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
for(const [r,s] of [[2,1],[3,2],[4,3],[5,4],[6,5],[9,8],[16,15],[7,4],[8,7]]){
 let min=null,count=0;
 for(let m=1;m<500;m++)for(let n=m+1;n<500;n++){
  const den=r*m*m-(r-s)*n*n,num=s*m*m*n*n;
  if(den<=0||num%den)continue;
  const k=Math.sqrt(num/den);
  if(!Number.isInteger(k)||k<=n||k>500||gcd(gcd(m,n),k)!==1)continue;
  count++;if(!min||k<min[2]||k===min[2]&&m<min[0])min=[m,n,k];
 }
 console.log(r,s,min,count);
}
```

## 2. All pairs permitted, but the harmonic triple is impossible

Suppose three common-lower frequency lines f_m(n_i) are in ratio 1:2:3 with f_m(n_1)>0. Then the four positive rational squares 1/m²,1/n₁²,1/n₂²,1/n₃² form a distinct arithmetic progression, with common difference −f_m(n₁). Clearing denominators gives a nonconstant integer-square AP of length four, impossible by Fermat–Euler's theorem (see [González-Jiménez–Steuding, arithmetic progressions of four squares, pp.125–129](https://verso.mat.uam.es/~enrique.gonzalez.jimenez/research/papers/09_Gonzalez-Jimenez-Steuding%20-%20Arithmetic%20progressions%20of%20four%20squares%20over%20quadratic%20fields.pdf)). Thus any individual pair ratio is realizable, yet a simultaneous 1:2:3 collection is forbidden. More generally rational λ,μ>1 on the same three tones require two conics y,z,w with z²=λy²−λ+1,w²=μy²−μ+1, together with y,z,w positive and <1. This is a separate rational-point condition on an intersection of quadrics (generically genus one), not automatic from the individual conics. The harmonic case gives a classical rank-zero obstruction. This is the precise distinction between the three-square/planar lane and the next four-square/elliptic lane; it does not prove Pollock's conjectures.

## 3. Rapidity circle is not equidistributed without logarithmic weighting

For base B>1 let θ_X={log_B X}; give each positive n≤X mass proportional to n^w, w>−1. The same theorem holds replacing n by primes p≤X with mass p^w. Along any subsequence θ_X→θ, the distribution of log_B n mod1 tends to the wrapped reverse exponential density
```
f(u)=a exp(−a{θ−u})/(1−exp(−a)), a=(w+1)log B.
```
Proof: n/X converges in distribution to density (w+1)t^w on (0,1), by Riemann sums. For primes use the prime number theorem and partial summation to obtain the same limiting power-law cdf t^{w+1}; integrability near 0 follows by dyadic bounds (or the standard PNT weighted sum asymptotic). Then −log_B(n/X) is asymptotically exponential of rate a. Wrap by summing its geometric translates. This agrees with the known failure of ordinary Benford distribution for primes, but here retains the endpoint phase and every weight w>−1.

Equivalent Fourier read: for fixed integer k, normalized moment asymptotically equals exp(2πikθ_X) a/(a+2πik). Its modulus is positive for k≠0. At the source's ordinary rapidity ln(n)/2 mod1, a=2. The maximum excess over uniform mass on a circular arc is
```
v=log(a/(1−exp(−a)))/a,
D=(1−exp(−av))/(1−exp(−a))−v.
```
Indeed in the backward distance coordinate density decreases from >1 to <1, crossing 1 at v; the entire positive region is a single circular arc. For a=2, v≈0.4192803192, D≈0.2372373235. This is an interval discrepancy of the limiting continuous law, not TV convergence of an atomic empirical distribution. For unweighted naturals and primes the discrepancy does not vanish, regardless of endpoint.

At critical w=−1 the phase IS uniform for both: in complete base-B blocks [B^j,B^{j+1}), ordinary harmonic mass is log B+o(1), subarc [u,v] gets (v−u)log B+o(1). For primes PNT yields respective asymptotics 1/j and (v−u)/j by partial summation, whose accumulated totals grow like log j. Last incomplete block is negligible. For w<−1 mass converges to an atomic probability, not uniform. The genuine transition is the weighting exponent −1, not irrationality of the scale factor. This does not supply a distribution theorem for a marked individual Collatz orbit or digits of π.

## 4. Archive and peer connections

* [Congruent square gap classes](https://github.com/eliottcassidy2000/math/blob/cb8078a7d9df888b1239deed4cb5eaef32eb0a2a/05-knowledge/results/congruent_square_gap_classes_20261019.md) already identifies the three-versus-four AP-square obstruction in square-sum cliques. Reciprocation and a common spectral ground level now realize the same obstruction exactly.
* [Prime tape congruent-number construction](https://github.com/eliottcassidy2000/math/blob/cb8078a7d9df888b1239deed4cb5eaef32eb0a2a/research/gilbreath-eta-three-equally-spaced-prime-tapes.md) retains the prime-root condition; our conic has integer roots but no prime-root guarantee.
* [Elliptic translation obstruction](https://github.com/eliottcassidy2000/math/blob/cb8078a7d9df888b1239deed4cb5eaef32eb0a2a/05-knowledge/results/square_sum_elliptic_translation_obstruction_20261019.md) distinguishes individual parametrization from compatible multiple square classes. Here the pair-to-triple transition is exactly that jump.
* Independently checked the [peer five-leaf disconnected bracket work](https://github.com/eliottcassidy2000/each-problem/commit/961af03ba1f02a0e6422d534a1f3ee99169b59f0) in the specific complementary witness (14,195,64,15,14): adjacent labels 13,48,12,7, both four-leaf labels 6, root 4; contiguous triple labels 32/3,45/4,56/9. Therefore exactly two isolated legal trees. It extends transfer630's pentagon connectivity at the first larger arity. The hydrogen ratio result similarly separates pairwise solvability from simultaneous closure, through a different arithmetic mechanism.

Next: classify common-lower triples for other rational tone ratios via the associated genus-one curves, and quantify log-phase discrepancies when an actual trajectory selects only an arithmetic subset of the base-B blocks.

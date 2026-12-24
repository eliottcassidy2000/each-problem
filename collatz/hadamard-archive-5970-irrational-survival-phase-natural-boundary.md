# S5970 — exact irrational-phase survival profile and natural boundary

[Source: Collatz affine height survivor cones](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_affine_height_survivor_cones_20261209/README.md). The number C_n of all-prefix coefficient survivors in the dyadic shell was bounded above and below by constants times exp(nh)/n^(3/2). We replace the unspecified constants by an exact quasiperiodic amplitude, with an explicit reconstruction law and uniform error. This is finite logarithmic-horizon survival, not a proof or refutation of Collatz.

The underlying binomial moving-boundary persistence problem is classical: [Bauer, Godrèche, Luck (1999), sec. 2.1 and appendix A](https://arxiv.org/abs/cond-mat/9905252) prove the generating relation and describe the periodic large-deviation amplitudes and Fourier multipliers. In particular their equations 2.21–2.22 already predict the nonconstant prefactor; do not claim priority for that fact. The contribution here is a direct coefficient-level O(n^-1/2) normalized error, explicit jump decoder, and a dense radial singularity proof specialized to the Collatz slope, without relying on analytic continuation across a dense set of phases.

## 1. Exact recurrence and uniform profile

Put α=log 2/log 3, λ=exp(h(α)), t=log(α/(1−α))>0, σ²=α(1−α), and
```
F_n = sum_{r=ceil(αn)}^n binom(n,r),
a_n=C_n/λ^n,
b_n=F_n/(n λ^n),
A(z)=sum_{n≥0} a_n z^n,
B(z)=sum_{n≥1} b_n z^n.
```
No nonempty prefix has zero tilted height because α is irrational by unique prime factorization. Apply the Sparre Andersen/Spitzer survival identity to increments 1−α and −α with equal probability, then rescale: A(z)=exp(B(z)), so n a_n=sum_{j=1}^n j b_j a_(n−j). Equivalently n C_n=sum F_j C_(n−j), an integer recurrence.

Uniform Stirling at r=ceil(αn) and the geometric ratio of succeeding binomial coefficients yield
```
b_n = c n^(-3/2) f({αn}) + O(n^(-5/2)),
f(x)=exp[-t(1−x)] for 0≤x<1 (periodic, right-continuous),
c=1/[(1−e^(-t)) sqrt(2πσ²)].
```
The ratio at r+j is (n−r−j)/(r+j+1), differing from e^(-t) by O((j+1)/n), dominated by a fixed geometric ratio <1 for all n. Telescoping the products and summing their differences gives O(1/n) relative tail error, uniform in the ceiling phase. Stirling contributes the same uniform error.

For an elementary bound a_n=O(n^-3/2), note β=sum b_n<∞ and b_n≤K n^-3/2. In each length-r convolution summand some part≥n/r, so b^{*r}_n≤K r^(5/2) β^(r−1)n^-3/2 by selecting its index and freely summing the others. Summing with 1/r! in exp B gives a finite constant. This bypasses any ballot estimate.

**Theorem (uniform phase refinement).**
```
n^(3/2) C_n / λ^n = G({αn}) + O(n^-1/2),
G(x)=c sum_{j≥0} a_j f({x−αj}).
```
Proof: divide the coefficient recurrence by n, multiply by n^1.5, and set i=n−j. For i≤n/2, the factor sqrt(n) (n−i)b_(n−i) differs from c f({α(n−i)}) by O((i+1)/n). Weighted by a_i, this costs O(n^-1/2) because sum_{i≤n/2}(i+1)a_i=O(sqrt n). For i>n/2, a_i=O(n^-3/2) and sum_{j<n/2} j b_j=O(sqrt n), hence contribution O(n^-1/2). The omitted tail of G costs O(n^-1/2) by summability. All constants depend only on α.

Thus the source's real shell count (for sufficiently large n, by its first-slope-drop debt bound) has a definite positive bounded amplitude. The phase θ={αn} is from the 2-power versus 3-power height fence and must be retained.

## 2. Exact Fourier and jump reconstruction

The series for G converges uniformly. It is right-continuous and has a left limit everywhere, continuous off the dense orbit θ_j={αj}, j≥0. At each orbit point exactly one summand has a jump (irrationality), all others are continuous there by uniform convergence. Thus
```
G(θ_j−)−G(θ_j+) = a_j / sqrt(2πσ²).
```
Positive a_j for all j, so every orbit point is a genuine downward jump; the largest is at j=0 since a_j<1 for j≥1 by the tilted endpoint estimate a_j≤E_α[e^(−t S_j) 1_survival]<1. The largest jump is exactly 0.8267325637… for Collatz. This reads the *entire* survivor sequence from the amplitudes at named points. In distributional terms dG=tG dx−(2πσ²)^(-1/2) sum a_j δ_θj, a finite signed measure.

For every integer m,
```
Ghat(m) = A(exp(−2πimα)) / [sqrt(2πσ²)(t−2πim)].
```
All modes are nonzero: B converges absolutely on the closed disk, so its exponential A never vanishes there. This is stronger than simply showing a nonconstant profile. Mean = A(1)/(t sqrt(2πσ²)); as n runs through the positive integers the empirical law of the scaled counts converges to the push-forward of uniform circle measure by G, by equidistribution and Riemann integrability (uniform limit of bounded functions with finitely many jumps). This law is nondegenerate: the jump at zero produces distinct left and right limits on nontrivial intervals by the one-sided continuity. Uniform phase approximation also rules out a single prefactor constant.

## 3. Dense radial singularity and non-P-recursiveness

At z=r e^(−2πimα), multiply z A'(z) by sqrt(1−r). By the coefficient refinement,
```
lim_{r↑1} sqrt(1−r) z A'(z) = sqrt(π) Ghat(m) ≠ 0.
```
Indeed the error from the normalized estimate in n a_n is O(n^-1), whose Abel sum grows only logarithmically. For the main term, u_n=G({αn}) exp(−2πimαn) has Cesàro mean Ghat(m), from irrational equidistribution. Partial summation with weights n^-1/2 r^n transfers that mean to the displayed limit (the constant term follows by integral comparison; the zero-mean partial sums are o(N)). This avoids assuming a Tauberian converse at each potentially accumulating singularity.

A is bounded and continuous on its circle but cannot extend holomorphically at any of these dense points, since A' is radially unbounded. The whole unit circle is therefore a natural boundary; the unnormalized generating function of C_n has natural boundary at |z|=λ^-1. In particular (C_n) is not P-recursive: a polynomial-coefficient linear differential equation for its nonzero generating function would have only finitely many possible singularities in the finite plane. This is an exact negative answer about one type of finite recursion, not about nonlinear recurrence, integer Collatz escape, or natural-boundary claims for zeta functions.

## 4. Verification and structural parallels

Exact integer dynamic programming through n=256 verifies all 256 coefficient recurrences using 3^r>2^n, not floating threshold decisions. First counts C_0..C_19:
1,1,1,2,3,4,8,13,19,38,64,128,226,367,734,1295,2114,4228,7495,14990.
C_256=37933744616918826336506027646167154052909131283110018145640477926649259.
A floating-point recurrence through n=10000 gives partial sums A≈6.84733, B≈1.92431 (difference A−exp(B) is from finite truncation); c≈1.99195, t≈0.536208. These are finite approximations, not certified limits or extrema. At n=10000, scaled count≈10.66769; G truncated at j=n−1≈10.37897, respecting the relatively slow O(n^-1/2) error. A thousand phase grid points in the n≤10000 truncation range roughly 10.06 to 10.89; not rigorous min/max.

Three structural roots: S5965's full Frobenius polynomial vs its evaluations (here the Fourier multiplier never vanishes, not only the zero mode), S5969's binomial moving-cutoff receiver (the tail convolution is made exact before asymptotics), and the archive's golden/Zeckendorf phase staircase (the 1999 paper also plots the golden slope, making the comparison literal). Littlewood's S238 golden boundary CDF gives another nonconstant scaling amplitude; Kaczynski's S232 automorphism Burnside trace is another exact cycle-decomposition relation, with the important distinction that a random-walk positive-cycle count counts the slope words, not arithmetic descents. The nonconstant shell survivor amplitude quantifies why averaging over binary heights cannot remove all exact marked phases.

## Exact replay

```js
const N=256;let pow3=[1n];
for(let j=1;j<=N;j++)pow3.push(pow3[j-1]*3n);
let row=[1n],walk=[1n],C=[1n],F=[0n];
for(let n=1;n<=N;n++){
 let nr=Array(n+1).fill(0n),nw=Array(n+1).fill(0n),T=1n<<BigInt(n);
 for(let j=0;j<=n;j++){nr[j]=(row[j]??0n)+(row[j-1]??0n);
  if(pow3[j]>T)nw[j]=(walk[j]??0n)+(walk[j-1]??0n)}
 F[n]=nr.reduce((s,v,j)=>s+(pow3[j]>T?v:0n),0n);
 C[n]=nw.reduce((s,v)=>s+v,0n);
 let q=0n;for(let j=1;j<=n;j++)q+=F[j]*C[n-j];
 if(q!==BigInt(n)*C[n])throw Error("recurrence");row=nr;walk=nw;
}
console.log(C.slice(0,20).map(String),String(C[N]));
```

The missing positive-integer constraint is still the source's least positive dyadic representative coupling to the real affine cap. The phase theorem does not supply this constraint; it certifies the complete scalar survivor-count asymptotics and its reconstruction, a more precise input for future coupled-prefix work.

# Hamilton-biased distance is almost binomial: the radial observer loses an extra half power

Cauchy transfer 529, [kind-pasteur S107d](https://github.com/eliottcassidy2000/math/commit/ec7f20c0e09a9e4658e254f333322b69ece50339). The historical source began the Krawtchouk distance convolution but its computation stopped at an unbound variable. Its conjectured grand energy formula is false, corrected in [transfer 516](https://github.com/eliottcassidy2000/each-problem/commit/7ff561f5b02f91b94796a05673b3f6ec5e77ba00). We use the corrected energies to derive exact distance shells and asymptotically sharp distances from uniform, including the information lost by radialization.

Write M=binom(n,2), f(T)=H(T)/EH on the fair sign cube of dimension M, and E_j=Σ_(|S|=j) f̂(S)²; E_0=1. Consider two independent *Hamilton-biased* boards, each drawn with density f relative to uniform. This is a precise sampling model (equivalently plant one uniform Hamilton spine then fill free signs fairly), not a uniform sample of isomorphism classes. Let X be their coordinatewise product of signs, and D its number of negative coordinates, the Hamming distance between boards.

## Exact shells and variance

The density of X relative to uniform is
```
g(x)=Σ_S f̂(S)² χ_S(x).
```
This is convolution on the Boolean group, by independence of the two biased boards. In particular all odd coefficients vanish. If D₀∼Bin(M,1/2) is the reference distance, symmetrizing within a weight shell gives the exact Radon–Nikodym ratio
```
P(D=d)/P(D₀=d) = Σ_j E_j K_j(d;M)/binom(M,j).
```
K_j is the elementary symmetric sign sum of degree j, equivalently the coefficient of z^j in (1−z)^d(1+z)^(M−d). This recovers every shell from the known energy polynomial. Conversely orthogonality gives E_j=E[K_j(D)] with the same normalization. In particular E D=M/2 and
```
Var(D)=M/4+E_2/2 = M/4+(n−2)/[n(n−1)].
```
Indeed K_2(D)=((M−2D)²−M)/2, and its biased expectation is E_2. The tiny absolute correction to a variance of order n² is a signed Hamilton interaction, not a large distance distortion.

## Sharp radial total variation

Let Z=(M−2D₀)/√M. The exact density ratio equals
```
1 + E_2/(M−1)(Z²−1) + R(D₀).
```
Orthogonality under the fair shell law gives ||R||₂²=Σ_(j≥4) E_j²/binom(M,j). The [uniform energy tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) is Σ_(j≥4)E_j=O(n^−2). The maximum nonzero degree is n−1; for n large binom(M,j)≥binom(M,4) on the residual support. Hence ||R||₂=O(n^−6). It follows directly that
```
TV(D,D₀)= E_2/[2(M−1)] E|Z²−1|+O(n^−6)
         ∼ 8 φ(1)/n³,
```
where φ is the standard normal density. The binomial CLT and bounded fourth moment give uniform integrability, and E|G²−1|=4φ(1) by one Gaussian integral. Since E_2=2(n−2)/(n(n−1)), the constant is 8φ(1)≈1.93577. This is a sharp statement about the *entire* radial law rather than just its first two moments.

## The marked difference is farther from uniform

Keeping all names rather than just D gives
```
g(X₀)−1 = (4/(n)_2²) Σ_(e,f adjacent) X_e X_f + R_full(X₀)
```
for fair independent reference signs X₀. The coefficients are positive because the convolution squares the Hamilton Walsh coefficients; there are W=n binom(n−1,2) adjacent-edge pairs. The leading standard deviation is σ_n=4√W/(n)_2² ∼2√2 n^−5/2.

The remaining squared L² energy is Σ_(|S|≥4) f̂(S)^4. An even path forest of 2j edges and c components has |f̂(S)|=2^c/(n)_(2j) with c≤j, hence its square is at most 4^j/(n)_(2j)². For 2j≥4 and 2j<n this upper bound is nonincreasing in j (the advancing ratio is 4/[(n−2j)(n−2j−1)]²≤1 whenever the next degree exists). Thus the maximum relevant coefficient square is O(n^−8). Combined with the tail O(n^−2), ||R_full||₂=O(n^−5).

For completeness the normalized unsigned wedge sum W^(−1/2)Σadjacent X_eX_f tends to a standard normal. Replace the signs with independent standard Gaussians one at a time. In each replacement the polynomial is A+X_e B with B a linear combination of 2(n−2) other inputs, coefficients W^(−1/2); its variance is O(n^−2) and fourth moment O(n^−4) by independence. Taylor to second order against a smooth bounded-third-derivative function gives error O(n^−3) per replacement, hence O(n^−1) overall. In Gaussian coordinates the quadratic form is the line graph adjacency matrix of K_n, divided by 2√W. This matrix has zero diagonal, spectral norm at most its row sum 2(n−2), and Frobenius norm √(2W). So after orthogonal diagonalization it is a sum of independent centered χ² variables with maximal normalized coefficient O(n^−1/2); the variance is one and the fourth-moment Lyapunov condition holds. Both Gaussian and sign versions therefore converge to N(0,1). Their second moments are one, enough for convergence of first absolute moment.

Consequently
```
TV(X,X₀)= (1/2) σ_n E|normalized wedge sum|+O(n^−5)
         ∼ 2/(√π n^(5/2)).
```
The radial read loses a factor n^−1/2 in the visible distance from uniform. This quantifies what the named vs scalar observers forget; the result is about two independently size-biased random boards, not a bound on a deterministic flip sequence or on pairwise comparison of fixed isomorphism classes.

## Exact finite replay

Integer Walsh transforms compute the biased pair convolution without enumerating all board pairs. Check every shell through n=6 against the Krawtchouk transform and verify the exact radial second moment. 
```js
function choose(n,k){if(k<0||k>n)return 0n;let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a}
function K(m,d,j){let a=0n;for(let i=0;i<=d;i++)a+=(-1n)**BigInt(i)*choose(j,i)*choose(m-j,d-i);return a}
function fft(a){for(let h=1;h<a.length;h*=2)for(let i=0;i<a.length;i+=2*h)for(let j=0;j<h;j++){let x=a[i+j],y=a[i+j+h];a[i+j]=x+y;a[i+j+h]=x-y;}return a}
function pop(m){let c=0;while(m){m&=m-1;c++;}return c}
let shells=0,total=0;for(let n=3;n<=6;n++){let ed=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)ed.push([i,j]);let M=ed.length,N=1<<M,h=[];for(let mask=0;mask<N;mask++){let A=Array.from({length:n},()=>Array(n).fill(0));for(let k=0;k<M;k++){let [i,j]=ed[k];A[i][j]=mask>>k&1;A[j][i]=1-A[i][j];}let dp=Array.from({length:1<<n},()=>new Int32Array(n));for(let i=0;i<n;i++)dp[1<<i][i]=1;for(let m=1;m<(1<<n);m++)for(let i=0;i<n;i++)if(dp[m][i])for(let j=0;j<n;j++)if(!(m>>j&1)&&A[i][j])dp[m|1<<j][j]+=dp[m][i];h.push(BigInt(dp[(1<<n)-1].reduce((s,x)=>s+x,0)));}
 let f=fft(h),e=Array(M+1).fill(0n);for(let i=0;i<N;i++)e[pop(i)]+=f[i]**2n;let c=fft(f.map(x=>x*x)),d=Array(M+1).fill(0n);for(let i=0;i<N;i++)d[pop(i)]+=c[i];for(let i=0;i<=M;i++){let t=0n;for(let j=0;j<=M;j++)t+=e[j]*K(M,i,j);if(t!==d[i])throw Error("shell");shells++}let check=d.reduce((s,v,i)=>s+v*BigInt(M-2*i)**2n,0n);if(check!==BigInt(N)*(BigInt(M)*e[0]+2n*e[2]))throw Error("variance");total+=N}
console.log({shells,total});
```
All 38 shells and four variance identities agree over 33,864 boards. Asymptotic constants use the proof, not extrapolation.

Three archive lenses: [common-amplitude Krawtchouk aliases](https://github.com/eliottcassidy2000/math/commit/cd9feff71332939604bd05a1ba3b3acdff23fa6b) separates the distance read from an unknown spectral scale; [dyadic square-coordinate shell precision](https://github.com/eliottcassidy2000/math/commit/75472ef0285a693a105b22e67d7d9d5023d69acf) keeps discrete shell addresses; [strict Gilbreath Krawtchouk chambers](https://github.com/eliottcassidy2000/math/commit/408682506e326e6cea2884fe11f1fd203d592d46) realizes a related stencil on an actual tape but not prime adjacency. The [peer joint p-adic phase obstruction](https://github.com/eliottcassidy2000/each-problem/commit/14e7b044e7f953fcbe9741aa91f2323019c70fd0) similarly shows why a scalar projection is not a joint distribution, and the [peer grade-sensitive subset bank](https://github.com/eliottcassidy2000/each-problem/commit/251895abba5a6fbfd3908bbe4cb8bed0b3c70a74) makes the lost mark explicit. Here the exact transforms reveal the difference even when both laws are close to uniform. No prime or ordinary Collatz proof follows.

# Two actual alternating-mask clocks have exact quadratic Fourier overlap

This addresses the named slow-mode difficulty of [Hardy's actual-reference obstruction](https://github.com/eliottcassidy2000/each-problem/commit/60d43db9837c8ae0df350412811e1350721dcb12) and [Kaczynski's relative posterior dissipation](https://github.com/eliottcassidy2000/each-problem/commit/7c1c479893bbe422587fe75a95b1436a2f3e9ea2). It gives an exact ordinary L² theorem on the two literal clocks, not a uniform relative contraction or absolute continuity assertion.

On X=1+3Z_3 use A(x)=x/4, B(x)=1+3x/2 and C=B^(-1)4³B:x→64x+42. The coordinates
a(x)=log(x)/log(4), c(x)=log((3x+2)/5)/log(64)
are both Z_3-valued, reduce compatibly to depth n, and a(4x)=a(x)+1, c(Cx)=c(x)+1, based at x=1. This follows directly from multiplicative 4 generating 1+3Z_3 and 64 generating 1+9Z_3. Thus F(t)=c(4^t) is the exact change of coordinates, an isometry of the depth-n residue bank.

## Exact mutually unbiased primitive sectors

Put N=3^n, n≥1, k,l units mod3. Then
```
S_n(k,l)=N^(-1) sum_{t mod N} exp(2πi(k F(t)−l t)/N).
|S_n(k,l)|² = 3/N if l=2k mod3; 0 otherwise.
```
Thus the two primitive next-trit Fourier bases split into two sectors of size N/3, with every allowed overlap having identical absolute magnitude √(3/N). These are physical coordinate changes, not independent phases.

Proof (n≥3; n=1,2 exact finite replay below). Using the convergent 3-adic log,
F'(t)=4^t/(3·4^t+2), F''(t)=2·4^t log(4)/(3·4^t+2)².
The second derivative has exact valuation 1. Moreover v3(F'(t)−F'(s))=1+v3(t−s) by subtraction and LTE, so modulo 3^j, F' ranges bijectively over 2 mod3 as t ranges mod3^(j−1).
For s divisible by 3^r, r≥1, the expansion
F(t+s)=F(t)+sF'(t)+s²F''(t)/2 mod 3^(3r+1)
follows by inserting the exponential expansion of 4^s into log(1+A_t(4^s−1)), A_t=3·4^t/(3·4^t+2), then dividing by log64 of valuation2. Terms of degree≥3 have valuation ≥3r+1 after division (for the exp terms use v3(j!)≤(j−1)/2; for the outer log use v3(j)≤j−2 when j≥3). The quadratic coefficient keeps valuation1.

For odd n=2m+1 use t=u+3^m v, u mod3^m, v mod3^(m+1). Quadratic and higher terms vanish. Inner geometric sum vanishes unless kF'(u)−l≡0 mod3^(m+1). There is exactly one u for l=2k mod3, none otherwise. For the unique u the inner sum has magnitude 3^(m+1), so |S|²=3/N.

For even n=2m, m≥2, take t=u+3^(m−1)v, u mod3^(m−1), v mod3^(m+1). Now precisely the quadratic term survives, and the normalized exponent in v is Dv/3^(m+1)+a v²/3, with D=kF'(u)−l and a=k F''(u)/6 a 3-adic unit. Grouping v=v0+3w kills the sum unless D=0 mod3^m, unique u when l=2k mod3. The inner magnitude is 3^m times the nondegenerate three-point quadratic Gauss sum of magnitude √3. This gives the same formula. For n=1,2 the cyclotomic integer replay below verifies the formula (indeed all primitive pairs through n=4).

## New exact energy payment: 3/7 on each individual physical A mode

Let T be the renewal density pushforward with G_h=A^hB and p_h=(1/4)(3/4)^h. This sends depth-n signed density to depth n+1. The geometric A shift gives multiplier m(θ)=(1−a)/(1−a e^(iθ)), a=3/4. Because a(Bx)=a(B1)+3 c(x) (directly from log(Bx/B1)=log((3x+2)/5)), the output A-Fourier coefficients at k mod3N have absolute value
|m(2πk/(3N))| · |input C-Fourier coefficient at k mod N|.
Sign depends only on Fourier convention and is immaterial here.

Take input u to be an L²-normalized single primitive A-clock character at depth n. Its C-clock coefficients have squared magnitude 3/N in one primitive residue class mod3 and zero elsewhere by the theorem. Consequently the exact norm-squared ratio is
```
||Tu||²/||u||² = (3/N) sum_{k mod 3N, k≡r mod3} |m(2πk/(3N))|²
 = (3/7) (1−a^(2N))/(1+a^N+a^(2N)), r∈{1,2}.
```
Proof: the squared geometric multiplier is (1−a)/(1+a)=1/7 times the Poisson kernel 1+2 sum_{j>=1} a^j cos(jθ). Averaging over the N grid points selects exactly multiples of N, and cos(2πr/3)=−1/2. This is <3/7 at every depth and approaches 3/7 exponentially. Thus every individual A-clock primitive mode is damped at the squared rate 3/7, and the trace per dimension of the next-trit energy operator is exactly that displayed rate. In particular an input with independent phases on its A-Fourier coefficients has exactly this average energy ratio. Compare the certified finite true stationary energy ratios 0.42–0.44 in [our previous depth-14 work](https://github.com/eliottcassidy2000/each-problem/commit/6475f0b7b712400c5750eaab40d1f48c44e3af6f), now close to an exact natural diagonal baseline. The actual input has not been proved incoherent; nontrivial phase cross terms can create near extremizers. The 3/7 diagonal is NOT an operator norm or a proof of a law-specific decay rate.

One exact uncertainty consequence: on primitive sectors, if input A Fourier support has size s, and C support has size t, st≥N/3, by Cauchy on the flat overlaps. For partial support, spectral projector overlap between chosen s and t coordinates is ≤√(3st/N). Thus a packet concentrated in one narrow marked low-frequency register cannot also be concentrated in a second narrow register without paying a product constraint. This does not yet control broad-band correlations or the true founder.

## Integer replay

The coordinate permutations are computed exactly as powers 4 and affine C. For each pair the squared sum is the cyclic autocorrelation polynomial of the exponent histogram. Subtract the asserted constant and check divisibility by Φ_(3^n)=1+z^(N/3)+z^(2N/3) by comparing the three equal-size blocks. No numerical complex approximation.
```javascript
let total=0,rows=[];for(let n=1;n<=4;n++){let N=3**n,M=3*N,C=new Int32Array(M).fill(-1),x=1;for(let k=0;k<N;k++){C[x]=k;x=(64*x+42)%M}let F=[];x=1;for(let t=0;t<N;t++){F.push(C[x]);x=4*x%M}let unit=Array.from({length:N},(_,i)=>i).filter(i=>i%3),count=0;for(let k of unit)for(let l of unit){let h=new Int32Array(N);for(let t=0;t<N;t++)h[((k*F[t]-l*t)%N+N)%N]++;let ac=new Int32Array(N);for(let i=0;i<N;i++)if(h[i])for(let j=0;j<N;j++)if(h[j])ac[(i-j+N)%N]+=h[i]*h[j];ac[0]-=l%3===(2*k)%3?3*N:0;for(let i=0;i<N/3;i++)if(ac[i]!==ac[i+N/3]||ac[i]!==ac[i+2*N/3])throw Error("mismatch");count++}rows.push([n,N,count]);total+=count}console.log(rows,total)
```
Verified 4+36+324+2916=3280 pairs.

Three archive lenses: [signed Frobenius clocks](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [quadratic Fourier coset alignment](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/weil-crypto148-quadratic-fourier-coset-alignment.md). The two physical clocks are a literal nonlinear arithmetic transform with flat primitive overlaps, not an assumption that all next-trit perturbations become independent. No ordinary Collatz convergence, stationary absolute continuity or uniform relative tail rate follows.

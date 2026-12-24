# Rotation 334 | A logarithmic absolute-resonance penalty at fixed dimension, with exact signed cancellation

Source [Opus S370 THM-1085](https://github.com/eliottcassidy2000/math/commit/5000073b3c13b03ffd2b70a7c350a2ef891635f4). Its measured nonuniform absolute-sum constants do not prove unboundedness at any fixed k. The following explicit sum-free triples prove it already at k=3, while the signed correction can be calculated exactly.

Take N=14k+2, k>=0, and V_N=(1,N,N²). Let m7 be the least product of absolute coefficients of a full-support resonance with no coefficient divisible by 7. Then
```
m7=N(N-1),
delta(V_N)=22/(343 N²),
m7 * pi³ * sum_{full-support resonances} |product hhat(n_i)| = Theta(log N).
```
In particular no fixed C at dimension three can bound the absolute Fourier sum by C/(pi³ m7), even though the signed centered moment here does have a bounded normalized constant (it tends to 22 pi³/343). For N>=16 these triples are sum-free even with repeated summands (N²>2N and N>2); the obstruction is not a Schur triple. The signed growth question in general is not settled.

## Proof of minimum
All resonances are (Nu,-u-Nz,z), u,z integers, with u,z,u+Nz nonzero. If |u|>=N-1 then the product is >=N(N-1); otherwise |u+Nz|>=N-|u| and N|u|(N-|u|)>=N(N-1). Equality at u=-1,z=1, whose coefficients -N,1-N,1 are all 7-units because N=2 mod7.

## Absolute penalty
For z=1 and u=-j, 1<=j<N, exclude j=0 or 2 mod7. All three coefficients then survive. Their product of absolute reciprocal integers is 1/[N j(N-j)]. Each sine numerator has absolute value at least sin(pi/7)>0, so after multiplication by m7*pi³ the sum over these j alone is at least
sin³(pi/7)*(N-1)/N * sum_{1<=j<=N/2, j not 0 or 2 mod7} 1/j = Omega(log N).
For an upper bound ignore the 7 filter and all sine factors. With r=N|z|, direct partial fractions give
sum_{u != 0,-r} 1/(|u||u+r|) = (4H_r-2/r)/r.
Multiplying by 1/(N|z|), summing over both signs of z, and using H_r<=1+log r gives O((1+log N)/N²) before normalization. This proves the two-sided logarithmic loss rather than a growing finite sample range. The absolute series itself remains convergent for each N, as established in pass332.

## Exact signed correction
Let f=h-1/7, h the bad-arc indicator, and F(x)=integral_0^x f(t)dt, an odd periodic primitive. On 0<=x<=1/2 its formula is (6/7)x up to x=1/14, and (1/14)-x/7 thereafter. In particular F(1/7)=5/98 and F(2/7)=3/98.
Write P=integral f(x)f(Nx)dx. Because f(Nx) has mean zero, P=(2/N)F(N/14)=5/(49N) for N=14k+2.

The centered triple moment is integral f(t)f(Nt)f(N²t) dt. The product of the last two factors is periodic with period 1/N and mean P. Therefore
delta=(1/N)[integral_{-N/14}^{N/14} f(x)f(Nx)dx - (N/7)P].
Since N/14=k+1/7, the k full periods on each side cancel, leaving
delta=(1/N)[integral_{-1/7}^{1/7} f(x)f(Nx) dx -(2/7)P].
On the residual interval the integral is (2/N)[F(N/14)-(1/7)F(N/7)] = 32/(343N).
Subtracting (2/7)P gives 22/(343N²). This exact cancellation is why absolute weights misestimate the signed correction.

For an exact endpoint replay at N=2,16,30,44,58,72, D=14N² and sum of interval numerator weights (7I_1-1)(7I_N-1)(7I_(N²)-1) was 308 in all six cases, giving 308/(343*14N²)=22/(343N²).
```js
for(let N of [2,16,30,44,58,72]){let V=[1,N,N*N],D=14*N*N,E=new Map();let ad=(x,s)=>E.set(x,(E.get(x)||0)+s);
for(let v of V){let h=D/(14*v);for(let j=0;j<=v;j++){ad(Math.max(0,(14*j-1)*h),1);ad(Math.min(D,(14*j+1)*h),-1)}}
let z=0,c=0,l=0;for(let x of [...E.keys()].sort((a,b)=>a-b)){z+=(x-l)*6**c*(-1)**(3-c);c+=E.get(x);l=x}console.assert(z===308)
}
```

Three archive lenses: [harmonic critical window](https://github.com/eliottcassidy2000/math/commit/14eeaf4f74ee9514612b9e58195f0046756ed6f1), [theta cancellation not harmonic-led](https://github.com/eliottcassidy2000/math/commit/14fbd7d6f9fe6cfa04b2bd6399bfb23db26da174), [minimum-start multiplicative budget](https://github.com/eliottcassidy2000/math/commit/b24f5de0ea0cf7fe9bfab803b378307a946451e9). Peer's [signed spine overlap](https://github.com/eliottcassidy2000/each-problem/commit/22a8da0e99269a54913442adabff776f9711e4d8) also exhibits cancellation despite large unsigned event overlap; the current family has a logarithmic absolute tariff but bounded signed tariff. Neither unrestricted LRC nor a general signed multiplicative-minimum bound follows.

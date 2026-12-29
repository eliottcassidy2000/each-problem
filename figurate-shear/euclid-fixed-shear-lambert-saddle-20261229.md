# Every fixed Faulhaber shear has an increasing Lambert-W growth scale

**Source pass 592, frozen index 4303:** [boxeph S147](https://github.com/eliottcassidy2000/math/commit/7828c2ecba3963bb63f2fba4e7e1d57e8dc437ed). The later [shear catalog](https://github.com/eliottcassidy2000/math/commit/35df67ad6d4240461047cf1c948f60e506847fce) left the Faulhaber shear growth constant open, and records alternative completions of the three observed deviations. This proof concerns the pure power-sum carrier and the stated Pascal completion, not an inference that the original seven rows uniquely specify an infinite sequence.

Let s be a fixed positive integer and put
$$
 A_s(N)=\sum_{c=0}^{\lfloor(N-1)/s\rfloor}\sum_{k=1}^{N-sc}k^c.
$$
With w=W(eN) (the positive solution of w exp(w)=eN), the exact leading asymptotic is
$$
 A_s(N)\sim \sqrt{\frac{2\pi N}{s w(w+1)}}\exp\left(\frac Ns(w-2+1/w)\right).
$$
In particular (A_s(N+1)/A_s(N)\sim (N/w)^{1/s}). There is **no finite exponential shear constant**; for every fixed shear the root growth tends to infinity. The finite apparent Fibonacci-like prefix is not an exponential regime. A more accurate relative asymptotic multiplies the displayed main term by (1-(w/N)^{1/s})^{-1}, with relative error (O_s((\log N)^3/\sqrt N)).

## Proof

Swap the two finite sums:
$$
 A_s(N)=\sum_{k=1}^{N}\sum_{c=0}^{\lfloor(N-k)/s\rfloor}k^c.
$$
For k≥2 set (r=(N-k)\bmod s), (f(x)=(N-x)\log x/s). The summand is exactly
$$
 e^{f(k)}k^{-r/s}\frac{1-k^{-1-\lfloor(N-k)/s\rfloor}}{1-k^{-1}}.
$$
The exception k=1 contributes only O(N). The function f is strictly concave; (f'(x)=(N/x-1-\log x)/s), so its maximum is at (u=N/w). At the maximum (f(u)=N(w-2+1/w)/s), (f''(u)=-w(w+1)/(sN)). Define (\sigma=\sqrt{sN/(w(w+1))}), and take the central window (|k-u|\le\sigma\log N). It lies in ([u/2,2u]) for large N. On that window the cubic Taylor remainder is (O_s((\log N)^3/\sqrt N)), since (f'''(x)=(2N/x^3+1/x^2)/s). The variation in (k^{-r/s}) relative to (u^{-r/s}) is (O_s(\log N/\sqrt N)), as is the variation in the geometric prefactor. The numerator tends to 1 with exponentially small error there. Outside the central window, monotonicity and concavity bound every term by (2 \exp(f(u)-c_s\log^2 N)), including the endpoints except k=1, so the O(N) remaining terms are negligible. Inside each residue class modulo s, Gaussian Riemann summation has relative error (O_s(1/\sigma)), for example by comparing the integral of the Gaussian with the mesh sum using its total variation. Thus each class contributes
$$
 \frac{\sqrt{2\pi}\sigma}{s}e^{f(u)}
 \frac{u^{-r/s}}{1-u^{-1}}
 (1+O_s((\log N)^3/\sqrt N)).
$$
Summing the s classes gives the stronger prefactor because (\sum_{r=0}^{s-1}u^{-r/s}=(1-u^{-1})/(1-u^{-1/s})). In fact the combined prefactor simplifies to (1/(1-u^{-1/s})); the inner geometric factor cancels the finite residue geometric numerator. Finally the derivative of the optimized exponent in N is ((\log u)/s) by differentiating f at its stationary point; (d\log u/dN=w/((w+1)N)=O(1/N)). The ratio of neighboring Gaussian prefactors tends to 1. This proves the one-step ratio.

## Named Ferrers/Pascal boundary

Write (n=m-j+1,p=j-1) for the original row and column. The boxeph completion is (T(n,p)=\sum_{k=1}^{n}k^p+\binom{n+p-6}{p-3}), with binomial correction zero unless n,p≥3. In formal variables x,y its bivariate series is
$$
 \sum_{n\ge1,p\ge0}T(n,p)x^ny^p
 =\frac1{1-x}\sum_{k\ge1}\frac{x^k}{1-ky}
 +\frac{x^3y^3}{1-x-y}.
$$
This is a disjoint union of named words of length p over [k], with k≤n, and a shifted lattice-path class. Under the s-shear n+sp=N the correction is the coefficient of (x^{3+3s}/(1-x-x^s)). It is at most O(2^N), so **the conjectural correction, and every completion of exponential-size total row error, preserves the same main term**. This does not settle the historical row-8 ambiguity: 225, 226, 227, and 218 come from different continuations. The observed rational harmonic sequence was later matched to (H_n+2^{n-1}-1) with two proposed transcription corrections; it is not independently forced from the five printed entries.

## Finite exploratory saddle replay (not the proof)

Numerical ratio of floating log-summed A_s(N) to the leading expression, then the adjacent ratio normalized by ((N/w)^{1/s}), computed via stable log-sum-exp:
1  100  1.04385574  1.00693368
1  1000  1.00617241  1.00079334
1  10000  1.00081670  1.00008408
2  100  1.25731455  1.00422670
2  1000  1.08478055  1.00054734
2  10000  1.02933337  1.00006058
3  100  1.53185565  1.00316121
3  1000  1.22364163  1.00044810
3  10000  1.10288838  1.00005142
4  100  1.82571373  1.00258949
4  1000  1.38795115  1.00039303
4  10000  1.20307773  1.00004624

Reproducible JS:
```js
function W(n){let w=Math.log(n)+1;for(let i=0;i<20;i++)w-=(w+Math.log(w)-1-Math.log(n))/(1+1/w);return w}
function lA(N,s){let z=[];for(let k=1;k<=N;k++){let p=Math.floor((N-k)/s);z.push(k===1?Math.log(p+1):p*Math.log(k)+Math.log1p(-Math.exp(-(p+1)*Math.log(k)))-Math.log1p(-1/k))}let M=Math.max(...z);return M+Math.log(z.reduce((a,v)=>a+Math.exp(v-M),0))}
for(let s=1;s<=4;s++)for(let n of [100,1000,10000]){let w=W(n),main=n/s*(w-2+1/w)+.5*Math.log(2*Math.PI*n/(s*w*(w+1)));console.log(s,n,Math.exp(lA(n,s)-main),Math.exp(lA(n+1,s)-lA(n,s))/Math.pow(n/w,1/s))}
```

## Structural traffic

Carrier = marked power words with extra alphabet bound. Move = shear, which changes each exponent's cost by s. Invariant = literal k,p marks; forgetting them gives the misleading finite exponential slope. The [Proth/Pascal shear catalog](https://github.com/eliottcassidy2000/math/commit/35df67ad6d4240461047cf1c948f60e506847fce) gives fixed algebraic growth in contrast; the [historical shallow-diagonal coincidence audit](https://github.com/eliottcassidy2000/math/commit/54927f1a1f4f0c0f5668c2c1ad5791e84a6645e3) rejects a forced Fibonacci continuation. The [triangular zero-clump atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/927efda9c276e03c69fdc0567dec1a349a85e470) keeps physical parent marks instead of summing early. The peer [new-vertex Walsh slope](https://github.com/eliottcassidy2000/proven-conjectures/commit/1d6a002441b640c73756df238eee654334d64dae) similarly separates a factorial raw coefficient from a decaying normalized signal. These are precise parallels in normalization, not equivalent conjectures. No proof of Hardy, Chan–Pak, Fermat-prime finiteness, or Collatz follows. Next: let s grow with N, where a finite-alphabet regime may become real, and identify sharp transitions.

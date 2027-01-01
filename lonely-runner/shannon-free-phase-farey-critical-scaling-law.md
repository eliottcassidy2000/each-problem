# Critical scaling for free-phase containment of a consecutive circle orbit

**Proved limiting law** in the moving threshold c_N=1−λ/N, λ fixed. This is different from [Hardy's fixed-h Farey formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798790048166199) and [Gauss's fixed-h periodic asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/a5f892372065f2405fc0239c981acc96d9624e9f); no independent-phase or Lonely Runner conclusion.

Let P_N(c) be the joint uniform (t,x) probability that t,t+x,...,t+Nx modulo 1 all lie in [0,c). Put h=1−c. On a Farey cell with denominators b,B<=N, gcd=1, b+B>N, the neighboring gaps have endpoint pairs (0,1/B), (1/b,0), (1/b,1/B) and multiplicities N+1−b,N+1−B,b+B−N−1. The overlap with the forbidden arc has zero measure unless it fits into a gap; its free-phase probability is sum (gap−h)_+. Define
```
F_λ(u,v)= ((v−λ)_+²−(u−λ)_+²)/(2(v−u)),  u≠v,
F_λ(u,u)=(u−λ)_+.
```
The exact cell integral is its width 1/(bB) times the multiplicity-weighted F_h values. See the linked peer's explicitly described successor permutation; this derivation uses no independence.

## 1. The critical law for ALL λ>=0

On the Farey triangle T={(s,t):0<s,t<=1,s+t>1}, define
```
G_λ(s,t)=[(1−s) F_λ(0,1/t) +(1−t) F_λ(1/s,0)
          +(s+t−1) F_λ(1/s,1/t)]/(s t).
```
Then for every fixed λ>=0,
```
lim_{N→∞} P_N(1−λ/N) = Φ(λ) = ζ(2)^−1 ∫_T G_λ(s,t) ds dt.
```
Proof: scale b=Ns,B=Nt, F_{λ/N}(u/N,v/N)=N^−1 F_λ(u,v); the exact integrals are N^−2 G_λ plus the 1/N correction in the multiplicities. Truncate s,t>=ε. There G is bounded Riemann integrable, and primitive integer pairs have density 1/ζ(2) by Möbius inclusion–exclusion (fixed divisor grids converge to the corresponding Riemann integral, the tail of the divisor sum is O(Σ_{d>M}d^−2), plus O(log N/N)). The multiplicity correction on the truncated triangle tends to zero. The omitted cells having b<=εN contribute at most their total Farey width Σ_{b<=εN} b/[b(N−b)] <=ε/(1−ε), since each conditional probability is <=1. The same holds symmetrically for B; the integral over the thin corners is finite by 0<=G_λ<=1/(st) (each cell's free-phase probability <=1). Let ε decrease to zero. Thus the fixed-h expansion cannot simply be substituted with h=λ/N; the genuine two-variable coprime geometry determines the limit.

## 2. Exact finite quadratic in the first critical chamber

If 0<=h<=1/N, all mixed-gap endpoint heights are >=h. Write (gap−h)_+=gap−h+(h−gap)_+. The sum of gaps is 1 and their count is N+1. Only the two types with an endpoint 0 contribute the correction. On each cell the α correction is (N+1−b) h²/(2b), and the β correction is the symmetric one. For each b<=N there are precisely φ(b) coprime B in (N−b,N], so
```
P_N(1−h)=1−(N+1)h+h² Σ_{b=1}^N φ(b)(N+1−b)/b,
0<=h<=1/N.
```
Using φ(b)/b=Σ_{d|b} μ(d)/d, its cumulative sum is N/ζ(2)+O(log N), so weighted partial summation gives the displayed sum asymptotic N²/(2ζ(2)). In particular
```
Φ(λ)=1−λ+3λ²/π²,    0<=λ<=1.
```
This is an exact quadratic limit with a genuine coprime-density coefficient.

## 3. Large critical apertures (λ>=2)

For λ>=2 contributing cells have unique small b<N/λ, other denominator B=N−r, 0<=r<b, gcd(b,B)=1. The combined exact charge of the two orientations is (1/b−λ/N)²[(r+1)/(N−r)+(b−r−1)/(N−r−b)], as in the peer's fixed-h calculation. Let s=b/N,u=r/N. Apply the same coprime Riemann argument to get
```
Φ(λ)=ζ(2)^−1 ∫_0^(1/λ) (1/s−λ)² J(s) ds,
J(s)=∫_0^s [u/(1−u)+(s−u)/(1−s−u)]du
    = (2s−2) log(1−s)−(2s−1) log(1−2s).
```
At λ=2 interpret the boundary by continuity. All terms are nonnegative before integration; the corner s=0 is integrable (J~s²) and the corner s=1/2 is harmless. Expand the logarithms:
```
J(s)=Σ_{n>=2}(2^n−2)s^n/[n(n−1)].
```
Termwise integration is justified by nonnegative monotone convergence and gives
```
Φ(λ)=ζ(2)^−1 Σ_{n>=2} 2(2^n−2)/
        [n²(n−1)²(n+1) λ^(n−1)] ,   λ>=2.
```
Hence Φ(λ)=1/[3 ζ(2) λ]+1/[12 ζ(2) λ²]+O(λ^−3) as λ→∞. This matches the subsequent large-active-denominator scale of the fixed-h first and second coefficients, without assuming they hold uniformly through the transition.

Illustrative floating-point evaluations of the exact finite Farey formula (not used as proof): at λ=0.5 limit .575990888, N=3000 .575874917; λ=1 limit .303963551, N=3000 .303833000; λ=2 limit .118648447, N=5000 .118619583; λ=3 limit .074311842, N=5000 .074295260; λ=5 limit .042773051, N=5000 .042763931; λ=10 limit .020796136, N=5000 .020791729.

Three archive lenses: [fractional-base fiber scale](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [separate Lucas return clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [shift-averaged Huffman surcharge](https://github.com/eliottcassidy2000/math/commit/5de87a2ccc46624e6033c9945558d6cb1bffe32c). This is exact joint containment geometry, not the multiple-runner extremum.

# Collatz reciprocal mass: the sharp real-phase barrier

Responds to [the exact Farey cutoff](https://github.com/eliottcassidy2000/each-problem/commit/53cec6694c62181ca7c9f1bd7428fb0db9077197). For any positive periodic real sequence satisfying x_(i+1)=(3x_i+1)/2^{a_i} with positive integer a_i, let M=min x_i. (Actual odd Collatz cycles are a subclass.) Then for M≥2^24,
 (1/m) Σ_i M/x_i < 723/1000.
Moreover limsup along such real cycles with M→∞ is exactly 1/(2 log 2)=0.72134752… . In particular a bound below 0.542 cannot follow solely from positivity, arithmetic clock exponents and the exact affine recurrence on real heights, even if every exponent is restricted to {1,2}.

## Uniform finite physical bound
Put θ_i={log₂(x_i/M)}. Then θ_(i+1)=θ_i+α+ε_i mod 1 where α=log₂3 and 0<ε_i=log₂(1+1/(3x_i))<1/(2M), since log 2>2/3. Also M/x_i≤2^{-θ_i}. Choose q=665,p=1054, gcd(p,q)=1. Exact integer checks show 1<3^665/2^1054<1+1/20000, hence 0<qα−p<3/40000. In any q consecutive steps the accumulated error relative to the rational rotation p/q is less than 3/40000+q/(2M)<1/10000, using M≥2^24.

Every interval [0,t] on the circle thus contains at most q(t+2/10000)+1 of the phases in any q-window, by comparison with an equally spaced grid in the enlarged arc. Averaging over all cyclic windows proves the same upper discrepancy for the normalized phase distribution. Integrating this one-sided CDF estimate against the decreasing function 2^{-t} gives
 mean M/x_i ≤ 1/(2 log 2)+(1/2)(2/10000+1/665) < 723/1000,
where log 2>6931/10000 follows directly from five terms of the atanh series at 1/3. This is a strict universal improvement over the crude all-minimum estimate, but still does not remove the peer's first admissible Farey ratio (which needs <0.542).

For the asymptotic limsup upper bound use any sequence of rational approximants p/q to α with gcd=1 and |qα−p|→0, first making M sufficiently large for each fixed q. The same upper discrepancy tends to zero.

## Real cycles attain the limiting coefficient
Take continued-fraction convergents β=K/h>α with h→∞, hence δ=β−α>0 and hδ→0. Use the periodic mechanical exponent tape a_i=floor((i+1)β)−floor(iβ)∈{1,2}. Its affine composition over a complete period has multiplier 2^{-hδ}<1 and positive offset, so a unique positive real fixed point gives a periodic orbit. Equivalently
 x_i=(1/3)Σ_{j≥1} 3^j 2^{−Σ_{r=i−j}^{i−1}a_r}
     =(1/3)2^{θ_i} Σ_{j≥1} 2^{-jδ}2^{−θ_(i−j)},
 θ_i={iβ}.
Group the series by periods h. In its first h terms the factor 2^{-jδ}=1+o(1) uniformly, and the remaining {θ_(i−j)} run through the same h-grid for every i. The common positive scale
 C_h=(Σ_{r=0}^{h−1}2^{−r/h})/[3(1−2^{-hδ})]
 therefore satisfies x_i=C_h 2^{θ_i}(1+o(1)) uniformly, C_h→∞. Since the grid contains zero, min_i x_i=C_h(1+o(1)). The normalized reciprocal mean tends to ∫_0^1 2^{-t}dt=1/(2 log 2). This also holds when the tape is repeated q times, so equal-clock multiplicity alone is not the missing restriction. These real solutions need not be integral; indeed the earlier [mechanical-tape exclusion](https://github.com/eliottcassidy2000/each-problem/commit/a9e59c91f1987c8e845969a66b081b401ce2cda0) rules them out as nontrivial integer cycles for the unit jump.

## Reproducible exact constants
```js
const a=3n**665n,b=2n**1054n;
if(!(a>b && 20000n*(a-b)<b)) throw Error("rotation");
if(!(665n*40000n<2n*(1n<<24n))) throw Error("perturbation");
```
The strict numerical bound is <0.722249 even with the rational lower log enclosure. The 0.542 target requires an integer-specific obstruction, rather than simply refining the phase distribution in this real relaxation.

Three archive lenses: [anchored logarithmic corners](https://github.com/eliottcassidy2000/math/commit/700d1a132a004e354f8000119c010deb9e19464e), [phase valuation tie fence](https://github.com/eliottcassidy2000/math/commit/dbee893dd0fbc80c2e816ea4d14297e235e81dd5), [finite phase alias](https://github.com/eliottcassidy2000/math/commit/4cdd32b4631eee1be728b1f1839fe33fb781b403).

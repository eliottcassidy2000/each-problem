# No limiting ratio is needed for the dependent-center density barrier

[The proportional-center theorem](https://github.com/eliottcassidy2000/math/commit/1f9b61183fa05da16aaa79e6073165705e131287) treats one larger center E(D) and singleton U(D) per smaller center D when their ratios converge. One can remove this regularity and still rule out **two arbitrary charts** of this kind covering all integers. The bound here does not rule out three. This includes wildly oscillatory choices and superlinear larger centers. Independently varying centers (more than one E at a given D within a chart) are not governed by this result.

Put f(t)=(t³−t)/6. The ordered nonnegative chambers use 0≤a<D, 0≤b<E. Ignore the terms Da² and Eb² only for the moment to control potentially large E. On each fixed D, if there is a representation of N≤X then E^3+D^3≤3X+O(X^(1/3)); hence all relevant E,D are O(X^(1/3)), regardless of the functions. Write τ=0 if U is unrestricted and τ=1 if U≥D. Even after maximizing over E at **each** D, the leading lattice-chamber count can be bounded pointwise.

For scaled d>0,e≥d, after dropping any extra singleton cost the chamber area at height 1 is
```
F(d,e)=area{ 0≤a≤d, 0≤b≤e:
            da²+eb² ≤ 1−(d³+e³)/3−τ d³/6 } .
```
Use a=d x, b=e y and swap the order of the y and e bounds. For each fixed d,x, the maximum permissible physical b at E=e is
```
min(e, sqrt([1−(1/3+τ/6+x²)d³−e³/3]_+/e)).
```
The first branch increases in e and the second decreases wherever it is positive. The free maximum is attained at their intersection; if the intersection is below d, the maximum on e≥d is at d. This proves
```
F(d,e) ≤ d ∫₀¹ max_{e≥d} min(e, sqrt([1−(1/3+τ/6+x²)d³−e³/3]_+/e)) dx .
```
Let L=1/3+τ/6+x² and z=d³. The expression inside the integral is d[(3/4)(1−Lz)]^(1/3) for z≤1/(L+4/3), and d^(1/2)[1−(L+1/3)z]^(1/2) above that until cutoff. Integrating this envelope over d gives an explicit one-variable integral. It retains the a-dependent budget rather than replacing every b search by its maximum at a=0.

A simple rigorous upper bound now suffices: the displayed b maximum is always at most (3/4)^(1/3), since this bounds the free intersection before imposing e≥d. Also d≤(3/2)^(1/3) from the two-center baseline. Integrating the trivial bound d(3/4)^(1/3) on this interval gives (27/16)^(1/3)/2, which is above one half and thus not enough on its own. Keep the actual d dependence: since L≥1/3, the same free maximum is at most [(3/4)(1−d³/3)]^(1/3). On z=d³≤3/2 use the stronger bound b≤d^(−1/2)(1−2z/3)^(1/2) when z≥3/5: the free intersection is then below d already for L=1/3. Dropping x in these two bounds permits the following elementary exact integrals. The upper bound is
```
I₁ + I₂ = ∫₀^(3/5) (1/3) z^(−1/3) [(3/4)(1−z/3)]^(1/3) dz
          + ∫_(3/5)^(3/2) (1/3) z^(−1/2) (1−2z/3)^(1/2) dz .
```
For a concise certificate, use concavity to upper-bound the first cube root by its value at z=0, so I₁≤(27/100)^(1/3)/2<13/40. The second integral is at most (1/3)(3/5)^(-1/2) times the integral of (1−2z/3)^(1/2) on the displayed interval. That integral equals (3/5)^(3/2), giving I₂≤1/5. This simple bound is 0.525. Tighten the first part by retaining the x term, or certify directly by the following rational upper Darboux sum for the full chamber envelope (without dropping x).

On d∈[0,6/5] and x∈[0,1], for each small rectangle use the upper endpoint of d as the prefactor and the lower endpoints of d and x when bounding the maximizing b. The b-envelope is decreasing in x and in d: its feasible set of b contracts when either coordinate increases, including the lower restriction e≥d. The bounds below use integer bisection at resolution 1/N with all cube and square comparisons exact. The real envelope integrand is therefore bounded by the sum. This certifies <1/2 without any smoothness assumptions on the selector.
```js
const N=500n;
let sum=0n;
for(let i=0n;i<6n*N/5n;i++)for(let j=0n;j<N;j++){
 // The free intersection is at b^3=(3/4)A, A=1-(1/3+x^2)d^3.
 const A=3n*N**5n-(N*N+3n*j*j)*i**3n;
 if(A<=0n)continue;
 const free=A>=4n*i**3n*N*N;
 let lo=0n,hi=N+1n;
 while(lo+1n<hi){
   const b=(lo+hi)/2n;
   const ok=free ? 4n*b**3n*N*N<=A :
                   3n*i*b*b*N*N<=A-i**3n*N*N;
   if(ok)lo=b; else hi=b;
 }
 sum+=(i+1n)*(lo+1n);
}
if(2n*sum>=N**4n)throw Error("not below one half");
```
Terms allowed by the original f have scaled RHS 1+O(X^(−2/3)) uniformly, since the relevant centers are O(X^(1/3)). Inflate the height by that factor and sum the pointwise count envelope, with an O(X^(2/3)) total boundary rounding error. A bound on two charts follows by addition. The proportional-source constants remain stronger when their extra regularity holds.

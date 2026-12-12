# The staggered five-term chart misses at least three quarters of the integers

[The adjacent-center chart](https://github.com/eliottcassidy2000/math/commit/ed888b3a1cd7729daacb860530076570173e77db) is onto modulo every integer. This finite-projection result cannot extend to positive integer surjectivity with the prescribed height and bounds. In fact
```
N = D(D+1)(5D+1)/6 + D a² + (D+1)b²,
D≥1, 0≤a≤D−1, 0≤b≤D
```
represents at most (c+o(1))X integers N≤X, with
```
c = integral_[0,1]² 1/(5/2 + 3x² + 3y²) dx dy < 1/4.
```
Signs of a,b do not change N, so the nonnegative chamber loses no outputs. The same c bounds **every one fixed center separation and fixed singleton offset**, independent of those shifts. Therefore no menu of at most four such charts can prove the five-tetrahedron Pollock conjecture, even if their target sets were disjoint. This is a statement about fixed pairing charts, not the unrestricted sum.

## Exact height-volume bound

Scale (D,a,b) by X^(1/3). The rescaled lattice triples with N≤X lie in a bounded region, and the scaled cubic expression converges uniformly there to (5/6)d³+d(u²+v²). The inequalities on a,b converge to 0≤u,v≤d. The boundary of the limiting region is a finite union of algebraic patches of measure zero. Either Riemann sums or upper/lower fixed-dilation approximants therefore give a triple count (c+o(1))X. Changing the second center or the singleton by a fixed integer changes only lower-degree terms and shifts the two root bounds by O(1). Hence it leaves this limiting region and c unchanged. For the integral set u=dx, v=dy with d the scaled center coordinate; the Jacobian factor is d², and its integral up to (5/6+x²+y²)^(−1/3) gives the stated c. Counting triples overcounts represented values, so this is an upper density, not a claimed density.

## A rational certificate for c<1/4

Write f(x,y)=1/(5/2+3x²+3y²). Both partial derivatives have absolute value less than one. For example 6x/(5/2+3x²)² is maximized at x=√(5/18), with value less than 1/2; adding y only decreases it. Thus the midpoint rule on the 128×128 grid has absolute error at most 1/128. The exact ceiling sum below certifies its mean is <31/128, so the integral is <32/128. Nothing depends on a floating-point quadrature.
```js
const N=128n,S=1000000n;
let z=0n;
for(let i=0n;i<N;i++)for(let j=0n;j<N;j++){
 const den=10n*N*N+3n*((2n*i+1n)**2n+(2n*j+1n)**2n);
 const num=4n*N*N*S;
 z+=(num+den-1n)/den;
}
if(128n*z>=31n*N*N*S)throw Error("upper bound");
```

**Triangulation:** the [staggered problem card](tetrahedral-pair-centers.md) distinguishes CRT coverage from size control; the [half-star switching mechanism](https://github.com/eliottcassidy2000/abstract-structures/blob/main/euler/QUARTIC-CUT-LEGALITY-FOUR-HUBS.md) similarly separates passing all smaller views from actual legality; the common five-term count here is a shape constraint, not a universal invariant. The next useful variation is a center separation or singleton offset proportional to the actual center, changing the leading cubic volume, or an adaptive menu with enough genuinely different charts.

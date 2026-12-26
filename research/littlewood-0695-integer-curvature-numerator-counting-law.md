# Pass 695: counting the integer curvature numerator, beyond the isolated 42

Source [Kind-Pasteur S116j4](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8). Define D(a,b,c)=abc−ab−bc−ca and f=abc/D, where 2≤a≤b≤c and D≠0. The finite archive search correctly isolated D=1 at (2,3,7); some printed order comparisons are wrong (20>18). Here D is the **unreduced integer numerator** of the angle deficit, not its reduced numerator or the Hardy–Littlewood prime triangle deficit.

## Exact fibers

For a fixed integer D=k and a≥2,

    ((a−1)b−a)((a−1)c−a)=a²+(a−1)k.

For k>0 we have a³−3a²≤k and b,c not both in the exceptional a=b=2 lane. The positive divisors u of the right-hand side with u≤sqrt(right-hand side) and u≡−a mod(a−1) give b=(u+a)/(a−1), c=(right-hand-side/u+a)/(a−1); impose the same congruence on the complementary divisor and b≥a. This is an exact finite divisor recovery, not a heuristic search. In particular the a=2 row is (b−2)(c−2)=k+4. For a≥4 the numerator is at least a²(a−3)≥16. With a=3,b=3 it is 3c−9; at b≥4 it is already ≥8. Thus k=1 has the unique solution (2,3,7). Likewise k=−1 has exactly (2,3,5), since a≥3 gives D≥0 and a=b=2 gives D=−4. These are the two signed product/reciprocal equalities. The other two flat families (2,4,4),(3,3,3) and (2,3,6) have D=0.

For fixed k>0 the divisor formula bounds multiplicity by O_ε(k^(1/3+ε)), by summing over a≤O(k^(1/3)) and using the elementary divisor bound on a²+(a−1)k=O(k^(4/3)). For a fixed a the growth is divisor-sized rather than a free three-dimensional search.

## A sharp counting law

Let

    P(X)=#{2≤a≤b≤c: abc≤X},
    N(X)=#{2≤a≤b≤c: 1≤D(a,b,c)≤X}.

As X→∞,

    N(X)−P(X) = (X/2) log X + C X + o(X),

where natural logarithms are used and the absolutely convergent constant is

    C = Σ_(a≥2) { [−(1/2)log(a−1)−ψ(α_a)−1/2]/(a−1)
                  −[−(1/2)log a−ψ(a)−1/2]/a },
    α_2=1, α_a=a−a/(a−1) for a≥3.

Here ψ is the logarithmic derivative of Gamma, or equivalently −ψ(α)=lim_(L→∞)(Σ_(i=0)^L 1/(α+i)−log(L+α)). Numerical partial sums to a=10⁶ give 0.3624199454 (the remaining tail is O(log A/A); no certified last digits are claimed). In particular

    P(X) = X(log X)^2/12 + (γ/2−2/3)X log X + O(X),
    N(X) = X(log X)^2/12 + (γ/2−1/6)X log X + O(X).

The 42 boundary is isolated, but the additive curvature correction gives an entire systematic secondary logarithmic band. The coefficient 1/2 is the sum of smallest-coordinate contributions 1/[2a(a−1)], not an empirical fit.

### Fixed-sheet calculation

For fixed α>0 define B_α(Y) as the number of lattice pairs α+i≤α+j with i,j≥0, product≤Y. The hyperbola method (two rectangle counts up to sqrt Y, subtract the doubly counted square, divide by two and restore the diagonal) gives

    B_α(Y) = (Y/2)log Y + (−ψ(α)−1/2)Y + O_α(sqrt Y).

In detail, the number of choices for the second coordinate at u=α+i is floor(Y/u−α)+1, which differs from Y/u by a bounded α-dependent quantity. Up to sqrt Y there are sqrt Y+O_α(1) first coordinates; their reciprocal sum is log sqrt Y−ψ(α)+O_α(1/sqrt Y). The diagonal correction is O(sqrt Y).

On an a-slice the product bank is B_a(X/a). The curvature bank has coordinates b−a/(a−1), c−a/(a−1) with upper product bound Y=(X+a²/(a−1))/(a−1). For a≥3 their minimum is α_a. For a=2 discard b=2, which always has D=−4, so α_2=1. Removing D≤0 then costs only finitely many entries for every such fixed slice. Consequently

    (N_a(X)−P_a(X))/X = log X/[2a(a−1)] + C_a + o_a(1),

with C_a the displayed summand. The shifted harmonic limit implies ψ(a)=log a+O(1/a) and ψ(α_a)=log a+O(1/a), hence C_a=O(log a/a²). This estimate alone does not justify interchanging a-sum and limit; we give uniform tail control next.

### Uniform tail and passage to the limit

For a≥4 all D>0 and D≥abc/4, so a≤(4X)^(1/3) can occur. Put K=(a−1)b−a and B=sqrt(X/a); set B' to the positive root of (a−1)b²−2ab=X. Thus b≤B' on the curvature slice, and b≤B on the product slice. From its quadratic formula B'−B=O(B/a+1), uniformly in a≥4. In the common range a≤b≤B the upper c cutoffs are (X+ab)/K and X/(ab). Their difference is

    X/[a(a−1)b]+O(X/(a b²)+1),

as follows by expanding 1/K=1/((a−1)b)+O(1/(a b²)). Taking floors changes each difference by at most one. In the added range max(a,B)<b≤B' (including the endpoint if integral), the number of available c is O(B/a+1) per b: the upper cutoff is decreasing in b, and its value at b=B exceeds B by O(B/a+1). Hence all those extra terms are O((B/a+1)²) per a. This also covers a>X^(1/3), where the common range is empty.

The total common-range O(1) error is O(X^(2/3)) since Σ_(a≤O(X^(1/3)))sqrt(X/a)=O(X^(2/3)). For a≥A≥4 the other error terms, divided by X, are bounded by O(Σ_(a≥A)(a^(-2)+a^(-3)))+o(1) after summation; the square-expanded cross and constant terms are o(X). For the main term,

    Σ_(a≤b≤B) 1/b = (1/2)log X − (3/2)log a + O(1/a)

when a≤X^(1/3). Subtract the corresponding log X coefficient also for all a>X^(1/3), which costs O(X^(-1/3)log X) after division by X. Thus the normalized residual on the whole tail a≥A is O(log A/A)+o(1), uniformly as X→∞. Take the fixed-a limits, then A→∞. This proves the exact constant formula.

For P, count ordered triples of positive integers with product≤X. The elementary two-divisor asymptotic X log X+(2γ−1)X+O(sqrt X), summed over the first coordinate, yields (X/2)(log X)^2+(3γ−1)X log X+O(X), using the harmonic and log-weighted harmonic sums. Inclusion–exclusion excluding coordinate 1 subtracts 3X log X+O(X). The repeated-coordinate triples are O(X) by Σ_(a≥2) X/a². Divide by six. Adding the curvature correction proves the displayed expansion for N.

### Exact count replay

The counts are integers, computed without floating point except in the displayed ratios:

| X | N(X) | P(X) | difference |
|---:|---:|---:|---:|
| 100 | 356 | 77 | 279 |
| 1,000 | 6,008 | 2,158 | 3,850 |
| 10,000 | 93,788 | 44,047 | 49,741 |
| 100,000 | 1,363,633 | 751,643 | 611,990 |
| 1,000,000 | 18,778,464 | 11,508,029 | 7,270,435 |
| 10,000,000 | 248,033,675 | 163,818,222 | 84,215,453 |
| 100,000,000 | 3,171,167,080 | 2,213,891,053 | 957,276,027 |
| 1,000,000,000 | 39,503,516,124 | 28,779,475,536 | 10,724,040,588 |

```js
for(const X of [100,1000,10000,100000,1000000,10000000,100000000,1000000000]){
 let N=0,P=0;
 for(let a=2;a*a*(a-3)<=X;a++){
  for(let b=a;(a-1)*b*b-2*a*b<=X;b++){
   let K=a*b-a-b;if(K<=0)continue;
   let lo=Math.max(b,Math.floor(a*b/K)+1),hi=Math.floor((X+a*b)/K);
   N+=Math.max(0,hi-lo+1);
  }
  for(let b=a;a*b*b<=X;b++)P+=Math.max(0,Math.floor(X/(a*b))-b+1);
 }
 console.log(X,N,P,N-P);
}
```

At 10⁹ the normalized remainder (N−P−X log X/2)/X is 0.3624076695, close to the series partial sum; this is a finite check and the limit follows from the proof above.

Three distinctly useful archive lenses:
- [The 41/42/43 atlas](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/05-knowledge/results/forty_one_forty_two_forty_three_atlas_20261204/README.md): corrected product/carry and actual Fano geometry, not just a repeated numerical echo.
- [Gilbreath primitive divisor inverse](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/research/heraclitus_gilbreath_tight_moment_bank_primitive_divisor_inverse.md): retain a named root and recover remaining two variables by exact complementary factors; analogous here.
- [Hardy–Littlewood rough boundary transfer](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/research/hardy-littlewood-triangle-deficit-rough-boundary-transfer.md): separates a boundary correction from an interior mean; unlike this lattice count, actual-prime adjacency still requires a prime correlation theorem.

Peer [Paley(7) two Fano layers](https://github.com/eliottcassidy2000/each-problem/commit/9e5ff040a74086245a94ef3a12b63127a129cecd): the physically labelled pair of layers determines much more than 14 anonymous triangles. Here the first-coordinate labels likewise determine the exact correction series; knowing only the total product misses a secondary-order term. Next test: restrict all three coordinates to odd integers and compute how the boundary coefficient changes. No prime-tuple, Gilbreath, or Collatz conclusion.

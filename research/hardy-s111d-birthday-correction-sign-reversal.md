# S111d — the birthday correction fails at ten and reverses sign at fourteen

Source: [S111d](https://github.com/eliottcassidy2000/math/commit/220176ad6ea0fb170f10f14169c85549363b947a), read entire message and diff. The archival proposed correction multiplies the rejected numerator 2m^k by G(m)=1-(1-1/m)^m for k>=3,m>=2. It matches n<=9 but it is not the true multi-block correction. The exact numerator is A(m,k)=[z^k]((1+z)/(1-z))^m; m=n-2k. See [corrected Walsh energy](https://github.com/eliottcassidy2000/each-problem/commit/dae7669ef7dcc6ccc18f91ef5d5b9e96bb1fbdae) and [S111c error peak](https://github.com/eliottcassidy2000/each-problem/commit/440ef823051375105baeee55e0a7f1fb3233b1f4).

## All-shell classification

Put R_k(m)=A(m,k)/(2m^k), k>=1. At k=1,2, R=1; at m=1 all R=1. For m>=2, R_k strictly decreases for k>=2. The exact low shells are
```
R_3=2/3+1/(3m²)
R_4=1/3+2/(3m²).
```
Hence the birthday correction is precisely correct for k=3,m=2,3 (plus the uncorrected k<=2 or m=1 cases). For k=3,m>=4 it strictly **underestimates**; for every k>=4,m>=2 it strictly **overestimates**. This proves that the n=8 and n=9 coincidences are accidental low-shell interpolations, not a universal one-minus-e correction.

Proof: differentiate the generating function:
```
(1-z²) F'(z)=2m F(z),
(k+1) A_(k+1)=2m A_k+(k-1)A_(k-1).
```
The coefficients A_k are nondecreasing, since convolution with one factor (1,2,2,2,...) has this property for any nonnegative coefficient sequence. Thus R_(k-1)<=m R_k and the normalized recurrence gives R_(k+1)<= [2+(k-1)/m] R_k/(k+1) < R_k for k>1,m>1. The explicit formulas come from exp(m[2z+2z³/3+...]). For k>=4, R_k<=R_4<=1/2 while G(m)>1-e^-1>1/2.

For k=3,
```
R_3-G(m)=(1-1/m²)(F(m)-1/3),
F(x)=x/(x+1)*(1-1/x)^(x-1).
```
F(2)=F(3)=1/3. Its logarithmic derivative for x>=3 is log(1-1/x)+1/x+1/[x(x+1)], strictly positive: if u=1/x<=1/3, then -log(1-u)-u < u²/[2(1-u)] <= u²/(1+u). Hence R_3>G for m>=4, with a positive uniform gap for m>=4. In particular the limiting low-shell correction is 2/3, not 1-e^-1. Higher k each have distinct limiting factor 2^(k-1)/k!.

## All-order normalized aggregate discrepancy

Let E(n) be the birthday-patched relative squared energy minus the true relative squared energy, summed over all shells (equivalently difference in archived D_n divided by n!). The sign law is:
* E(n)=0 for n<=9.
* E(n)>0 for 10<=n<=13.
* E(n)<0 for every n>=14.

Furthermore n³ E(n) -> 2/3-2/e <0. Thus even the aggregate sign of the revised formula changes once, not just its numerical accuracy.

For n>=122, m=n-6>=10. Monotonicity of F and the prefactor above, plus the literal rational check R_3(10)-G(10)>1/60, give a lower gap of 1/60 for the k=3 term. Write r_(n,k)=n^k (n-2k)^k/(n)_(2k). From [paired denominator bound](https://github.com/eliottcassidy2000/each-problem/commit/e3f67c6265f8121959478c0065105065893da4e9), r<=1; at k=3 we also have r >= ((n-6)/n)^3 >=1/2 for n>=30. Thus the k=3 contribution to E(n) is less than -1/(60 n³). All higher positive contributions are bounded above by sum_(k>=4) 2/n^k = 2/[n³(n-1)] <1/(60n³) for n>=122. This proves strict negativity without a finite-height extrapolation. Exact rational comparisons through 121 settle the finite bank. For the limit, r_(n,3)->1, R_3-G -> 1/e-1/3 and the k>=4 tail is O(n^-4).

## Exact replay
3306 nontrivial shell comparisons, n<=121, and exact summed rational differences for every n<=121 agree with the sign laws. The first totals on the D_n scale (before division by n!) are n=8,9 zero; n=10 +4; n=11 +288/5; n=12 +1444/3; n=13 +688224/343; n=14 −3787643/128. Already n=11 yields a noninteger D_n prediction, so there cannot be a literal integer counting model for the putative correction. The rational gap at m=10 also passes integer comparison.

Three archive roots: [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9). Parmenides's physical two-permutation rare-meeting model of a cubic profile demonstrates the value of retaining the actual probability space. A claimed birthday-event fraction in a different forest ensemble cannot substitute for the exact coefficients. This is a rigorous correction of a formerly proposed formula, not a deterministic Hamilton-extremal or Chan–Pak result.

# S109c: exact global cutoff for the Hamilton size-bias TV plateau

[Archive S109c](https://github.com/eliottcassidy2000/math/commit/82b14539710bfa3a4f56a4c41bd5786ad82d982c) observes that the total variation between the uniform labeled tournament and its Hamilton-weighted law equals 1/4 at orders 3,4,5 and fails at 6. This is now a global characterization: it never returns to 1/4, and the largest value among *all* n>=6 occurs uniquely at n=6.

Let H(T) be the directed Hamilton path count and Z=H/EH. Write T_n=E|Z-1|/2, with uniform labeled law. The exact small-order values are
```
n           2       3     4     5      6             7              8
T_n         0       1/4   1/4   1/4    477/2048      28187/131072   6617/32768
classes      1       2     4     12     56            456            6880
```
T_1=0 too. Every n>=9 has T_n<477/2048. This proves the claimed cutoff and second tier, not strict monotonicity at all n.

## Uniform tail after a finite variance certificate

Uniform labeled path planting gives E H=n!/2^(n-1). Two-path inclusion-exclusion gives E Z²=D_n(2)/n!, where D_n(2)=sum over backward-succession-free permutations of 2^forward-successions. Use the [correct factorial carrier](https://github.com/eliottcassidy2000/each-problem/commit/5db0acec3b57653f3152cdd98632755af95df6f0):
```
F(z)=sum_n D_n(2) z^n=A(C(z)),
A(u)=sum_r r! u^r, C(z)=z(1+z²)/(1-z²).
```
Formal A satisfies u² A'+(u-1)A=-1. Substituting C, multiplying by (1-z²)^3, and comparing powers gives (write D_n=0 for n<0):
```
D_0=1;
D_n= n D_(n-1)-3D_(n-2)+(n+2)D_(n-3)+5D_(n-4)
     +(8-n)D_(n-5)-D_(n-6)+(6-n)D_(n-7)
     +3*[n=2]-5*[n=4]+[n=6], n>=1.
```
This is an exact integer recurrence (correct D_8=49752). For n=9..999 exact integer replay gives
```
(D_n-n!)*1024² < n!*477².
```
Therefore Cauchy-Schwarz T_n<=sqrt(E(Z-1)²)/2<477/2048 across that interval. The largest variance in this finite bank is at n=9, approximately 0.21161265432. The comparison itself is exact, not floating point.

For n>=1000, the [universal Walsh-wedge bound](https://github.com/eliottcassidy2000/each-problem/commit/c521d81c184a482c3033896943d450be36b36fb3) yields
```
Var(Z)<=exp(4e^4 W/n^4)-1 <= exp(2e^4/n)-1,
W=n binom(n-1,2).
```
Use e^4<55 and exp(x)<=1/(1-x) for 0<=x<1. The bound is then below 11/89, strictly smaller than (477/1024)². This covers all remaining integers with no use of an unproved global monotonicity conjecture.

The finite variance proof is executable using arbitrary precision:
```
D=[1]; f=1
for n in 1..999:
 d(i)=D[i] if i>=0 else 0
 D.append(n*d(n-1)-3*d(n-2)+(n+2)*d(n-3)+5*d(n-4)
          +(8-n)*d(n-5)-d(n-6)+(6-n)*d(n-7)
          +3*(n==2)-5*(n==4)+(n==6))
 f *= n
 if n>=9: assert (D[n]-f)*1024^2 < f*477^2
```

## Exact finite TV by orbit-weighted census

For each order n=2..8, start from all representatives of order n-1, adjoin a new last vertex in every 2^(n-1) possible orientation, canonicalize by sorting vertices by outdegree and enumerating all orders inside equal-score blocks. Take the minimum lexicographic adjacency bitmask. Canonicalization is complete because an isomorphism preserves outdegrees and every equal-degree permutation is enumerated. The number of equal minimizing orders is exactly the automorphism-group order. This lists every isomorphism class (deletion of any vertex gives a representative at the preceding order).

Compute H by endpoint-subset DP. For each representative with automorphism size a, add weight n!/a to the labeled histogram and multiply the TV numerator |2^(n-1)H-n!| by that same weight. The denominator is 2^(binom(n,2)+1)*n!. Every order verifies both the total labeled mass and first Hamilton moment; E H² also agrees with D_n(2). At n=7 the orbit count is 456 and labeled total 2,097,152; at n=8 it is 6,880 and labeled total 268,435,456. These are not uniform-class TV values. Replay pseudocode:
```
reps = [single_vertex]
for n=2..8:
 next = empty map
 for A in reps:
  for k in 0..2^(n-1)-1:
   T = append_vertex(A,k)
   key,aut = minimum_bitmask_over_score_sorted_orders(T)
   next[key]=(decode(key),aut)
 reps = next.values()
 N=0; S=0; numerator=0
 for T,aut in reps:
  w=factorial(n)/aut; h=endpoint_subset_DP(T)
  N+=w; S+=w*h
  numerator+=w*abs(2^(n-1)*h-factorial(n))
 assert N==2^binom(n,2)
 assert S*2^(n-1)==N*factorial(n)
 TV=numerator/(2*N*factorial(n))
```
Together with the 991 exact variance comparisons and the uniform tail, this is a finite certificate for a genuinely infinite assertion. The cutoff is not a universal relation between mean absolute deviation and variance; it uses the actual tournament distribution in the small cases. The first later values strictly decrease through 8. Beyond 8 the proof bounds all values below the second-tier maximum but does not show pairwise monotonicity.

## Three archive lenses and peer bridge

- [Tilted ensemble local-limit audit](https://github.com/eliottcassidy2000/math/blob/a7d6649d2171c84d47206ac83418424bd5418532/05-knowledge/results/tilted_ensemble_local_limit_20261110/audit/AUDIT.md): orbit size weights are necessary to pass from class census to labeled law.
- [Silent-tournament density ladder](https://github.com/eliottcassidy2000/math/blob/a7d6649d2171c84d47206ac83418424bd5418532/05-knowledge/results/gauss_silent_tournament_density_ladder_exact_mixtures_20261212.md): uniform and Hamilton-weighted measures differ even on marked carriers; here their TV is computed directly.
- [Cauchy-Schwarz density-route loss](https://github.com/eliottcassidy2000/math/blob/a7d6649d2171c84d47206ac83418424bd5418532/07-reflections/cauchy-schwarz-is-the-density-routes-only-real-loss-the-resonance-cancels-in-S-not-in-Qs-boxeph-S98.md): identify when L² is sufficient and when the actual L¹ read must be retained.
- The [peer adaptive four-read gain](https://github.com/eliottcassidy2000/each-problem/commit/bf137549df17fb12ea6e5dfb0496878192ddc8bf) shows a related split between the complete observation and a selected information budget. It does not change this full-board plateau. Next: prove TV strict decrease after order five, or find its first later reversal; distinguish that from monotonicity of variance.
No unrestricted Chan–Pak or Collatz result.

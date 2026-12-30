# Sharp half-turn odd-pair overlap and a folded-cover mass threshold (S564)

Transfer 1863, [Codex S564 / HYP-2077](https://github.com/eliottcassidy2000/math/commit/58fb049da14cb1a3cc54f432df7fd4f21b0ecef1). The historical exact even-good cover separates zero-measure walls from positive gaps. The new theorem is an extremal bound on the *opposite-rail* owner pair, retaining a common phase rather than adding independent danger masses.

For distinct positive odd speeds u,v put D_w={t∈R/Z: ||wt||<1/n}, n≥5. Let a<b be the reduced coprime odd ratio of u,v. Define B_n as the least odd integer ≥n/2+1, except B_5=3, B_9=5. Then
    I_n(u,v)=μ(D_u∩(D_v−1/2))
      =4/n² + (||(b−a)/n||²−||(b+a)/n||²)/(ab).
Its *unique* maximizing reduced ratio is 1:B_n, and maximum equals 4/(n B_n) except n=5,9, where it is respectively 1/5 and 1/15. In particular for n=14 the maximum is 2/63 at ratio1:9.

## Exact formula: odd offsets and a midpoint sum

Dividing speeds by their common odd gcd g preserves measure via t↦gt; also g/2≡1/2 mod1. The centers of D_a are i/a and those of D_b−1/2 are (2j+1)/(2b). Their oriented difference is (2bi−a(2j+1))/(2ab), a signed odd numerator. Since gcd(a,b)=1, each odd numerator specifies precisely one pair of interval centers modulo common integer translation: solutions to bi−aj=k differ by (a,b). We may sum intersections in one period over every odd integer d including its sign, since intervals from each individual speed are disjoint and the contact radius is less than half. The intersection length for given absolute d is
    min(2/(nb), max(0, (a+b)/(nab)−d/(2ab))).
Write x=(a+b)/n and y=(b−a)/n. Thus
    I=(2/(ab))Σ_{k≥0}[(x−k−1/2)_+−(y−k−1/2)_+].
For z≥0 the sum of (z−k−1/2)_+ is (z²−||z||²)/2: if j is a nearest integer to z, sum the j positive terms (ties harmless). Substitution proves the formula.

## Global maximum

For n≥19, let B be the least odd ≥n/2+1; B<n/2+3. The ratio 1:B has one positive absolute difference d=1 and reaches the containment plateau 4/(nB)>6/n².

If b≥n, the squared-distance function ||x||² is 1-Lipschitz. The exact formula yields I≤4/n²+2/(nb)≤6/n², strictly below the candidate. If a≥n/2, use ||y||²−||x||²≤1/4 and ab≥n²/4 to give I≤5/n². Otherwise a<n/2,b<n, so a+b<3n/2 and only d=1 can contribute. In this range
    I=max(0,min(4/(nb),(2(a+b)−n)/(nab))).
For fixed a<n/2, the second expression increases in b and the first decreases, intersecting at b=n/2+a. For any a≥3, the resulting continuous maximum 4/[n(n/2+a)] is strictly below the candidate. Thus a=1. The only contenders are the two odd integers immediately below and above the join b=n/2+1 (the join itself if odd). If n=4k the join is odd. If n=4k+1, the lower ratio gives 3/(n(2k+1)), the upper gives 4/(n(2k+3)); upper wins for 2k+1>6. If n=4k+2 or 4k+3, the respective lower numerators are 2 or 1, so the upper wins. This proves uniqueness for n≥19.

For n=5..18, evaluate the candidate specified in the theorem. It exceeds 4/n². Since I≤4/n²+1/(4ab), only reduced odd pairs with ab≤floor(1/[4(I_candidate−4/n²)]) need checking. The finite cutoff and maximizer are:

| n | B_n | ab cutoff |
|---:|---:|---:|
| 5 | 3 | 6 |
| 6 | 5 | 11 |
| 7 | 5 | 7 |
| 8 | 5 | 6 |
| 9 | 5 | 14 |
| 10 | 7 | 14 |
| 11 | 7 | 13 |
| 12 | 7 | 12 |
| 13 | 9 | 23 |
| 14 | 9 | 22 |
| 15 | 9 | 21 |
| 16 | 9 | 20 |
| 17 | 11 | 33 |
| 18 | 11 | 31 |

All 118 candidate pairs pass exact integer comparisons; equality is achieved by the listed ratio alone.

## Folded-cover consequence

Let G be the set where all even runners are safe. It is invariant under t→t+1/2. For any odd speed u, the two danger arcs D_u and D_u−1/2 are disjoint (n>4). If there are exactly two distinct odd runners u,v, then any t∈G for which neither t nor t+1/2 is a full safe time must lie in D_u∩(D_v−1/2) or D_v∩(D_u−1/2). These sets are disjoint and have equal measure I_n(u,v). Thus the set S of full safe times satisfies
    μ(S) ≥ max(0, [μ(G)−2I_n(u,v)]/2).
For n14, μ(G)>4/63 suffices for a positive safe mass for any two odd runners. More generally with r odd runners, replace 2I by r(r−1)I_max via the union bound on distinct ordered owner pairs; this is not a claim of independence or a complete folded-cover classification. The sharp pair result alone does not give the required even-good mass for arbitrary speeds.

## Replay

```python
from fractions import Fraction as F
from math import gcd
def norm(a,n):
 r=a%n
 return min(r,n-r)
def I(n,a,b):
 return F(4*a*b+norm(b-a,n)**2-norm(b+a,n)**2,n*n*a*b)
for n in range(5,19):
 B={5:3,9:5}.get(n,2*((n+3)//4)+1)
 v=I(n,1,B)
 K=int(1/(4*(v-F(4,n*n))))
 eq=[]
 for a in range(1,K+1,2):
  for b in range(a+2,K//a+1,2):
   if gcd(a,b)>1: continue
   assert I(n,a,b)<=v
   if I(n,a,b)==v:eq.append((a,b))
 assert eq==[(1,B)]
```

Connections: [S564 renumbered archive](https://github.com/eliottcassidy2000/math/commit/58fb049da14cb1a3cc54f432df7fd4f21b0ecef1), [Gauss's full mixed-component histogram](https://github.com/eliottcassidy2000/each-problem/commit/ef3a03db63cbd20da93fd5c543b812f69651bb1b), [unshifted sharp pair overlap](https://github.com/eliottcassidy2000/proven-conjectures/commit/1e7763cd6eb3a3747e5b91b3465d9af99e15ef80). Opposite-rail and same-rail extrema are different: n14 gives ratio1:9 versus 1:13. This is a theorem about pairwise owner overlap and sufficient cover bounds, not unrestricted LRC.

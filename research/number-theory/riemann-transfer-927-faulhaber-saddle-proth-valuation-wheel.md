# S419 transfer 927: a superexponential power-sum diagonal and an independent prime valuation wheel

Source: [Opus S419](https://github.com/eliottcassidy2000/math/commit/aa2009b04003349a043d4b03ec71757413b41a8b), owner's Faulhaber triangle and harmonic Proth diagonal. Keep the first 28 supplied cells distinct from extrapolation of their three +1 corrections. The shallow recurrence in that session is false at the first unprinted term, as later [Rosetta audit](https://github.com/eliottcassidy2000/math/commit/7478ed6bc06eaf456a61dbb296bfdeb636867aa8) already noticed. Here are its all-order generating/asymptotic laws, and an exact two-rail prime-power sieve for the Proth-shaped diagonal.

## 1. Arbitrary sloped Faulhaber sums

Use the pure power-sum model F(n,k)=Σ_{j=1}^{n−k+1} j^(k−1), and take h≥1 fixed. Write m=n−k+1, l=k−1; index the marked diagonal by N=m+h l. Its count D_h(N) is summed over all m≥1,l≥0 on that diagonal. Thus h=1 gives row sums, h=2 shallow Fibonacci-style diagonals. Its ordinary formal generating series is exactly
```
Σ_{N≥1} D_h(N) z^N = 1/(1−z) Σ_{j≥1} z^j/(1−j z^h).
```
Proof: interchange finite coefficient sums over m≥j and l≥0. This is a formal identity, the series has radius zero. The full h=2 initial sequence is 1,2,4,7,12,21,37,68,129,254,520,1099 before corrections. At N=8 the proposed recurrence predicts 65, not 68. All corrections marked in the seven supplied rows enter first at N=9, so this break precedes any unknown correction cell.

The two competing zero-extended correction models also have exact diagonal generating series:
- flat 1 on k≥4,n−k≥2: m≥3,l≥3, so z^(3+3h)/[(1−z)(1−z^h)];
- shifted Pascal binom(n−6,k−4) on that same quadrant: binom(m+l−6,l−3), so z^(3+3h)/(1−z−z^h).

The latter yields 2 instead of 1 at row8,col5, predicting 356 there rather than 355. Both agree with all seven supplied rows; no presumed new owner data. The diagonal difference first appears at N=4+4h, from (m,l)=(4,4). Both correction families are at most exponential and do not affect the following superexponential asymptotics.

## 2. The exact leading saddle constant

Let W be the positive real Lambert function and put m_*=N/W(eN), sigma²=h m_*²/(N+m_*). For every fixed h≥1,
```
D_h(N) ~ m_* sqrt(2π/[h(N+m_*)]) · m_*^((N−m_*)/h).
D_h(N)^(1/N) ~ [N/(e log N)]^(1/h).
```
Proof: the term for m is sum_{j≤m} j^l with l=(N−m)/h and m≡N mod h. The top term =exp f(m), f(m)=(N−m)log(m)/h, uniquely maximal at m_* (derivative zero), with f''(m_*)=−1/sigma². On |m−m_*|≤sigma log N, l/m→∞ uniformly, and the ratio of the entire power sum to the top term lies between 1 and (1−exp(−l/m))^(−1), hence tends to 1 uniformly. The bound follows by (1−i/m)^l≤exp(−il/m). Taylor expansion has uniform remainder O_h((log N)^3/sqrt N)=o(1) there, since f'''=(2N+m)/(h m³) and sigma~sqrt(hN)/log N. At the two window boundaries the loss is asymptotic to (log N)^2/2; strict concavity implies at least that loss everywhere outside, where the crude m-factor bound is enough even after summing N terms. The central Gaussian lattice has spacing h/sigma→0 regardless of N mod h, giving sigma sqrt(2π)/h and the stated prefactor. Finally f(m_*)/N=(W(eN)−2+1/W(eN))/h gives the root growth. In particular no fixed constant-coefficient recurrence can generate these diagonals.

This matches the exact peak mechanism, not just the Lambert-W notation, of the [distinct triangle-rail saddle](https://github.com/eliottcassidy2000/math/commit/606ba1d609fffddbadbbbbd556d0bfe51877eec6): the present exponent comes from a literal diagonal resource constraint, and gives a full multiplicative asymptotic for this easier model.

## 3. Exact joint prime valuation wheel on the Proth diagonal

The harmonic candidate increments for n≥2 are (n·2^(n−2)+1)/n. Only three of five printed cumulative values match this model; we do not "correct" the remaining values without a definition. Consider more generally the two signed rails A_±(n)=n b^(n−2)±1, n≥2, fixed integer b≥2. For every finite set P of odd primes not dividing b and any positive requested precisions A_p, the **entire joint capped valuation distribution is exactly a product** on a finite period. This remains true when orders at larger primes are divisible by smaller marked primes.

For a single p write d_p=ord_p(b), a divisor of p−1. Freeze a phase n mod d_p. Then n↦n b^(n−2) is a bijective register from n mod p^A to Z/p^A under that frozen phase. At A=1 this is multiplication by a fixed nonzero scalar. To lift, vary n by d_p p^j u (u mod p). Since b^(d_p p^j)≡1 mod p^(j+1), that raises the output modulo p^(j+1) by exactly d_p u p^j b^(n−2), with unit multiplier. Each next digit is reached exactly once. The function is periodic mod d_p p^A, so the frozen phase description is legitimate.

Take M=lcm_{p∈P}(d_p p^A_p). Under uniform n mod M, uncover its prime-power coordinates in increasing prime order. For coordinate p, the entire phase n mod d_p has ALREADY been revealed because every prime dividing d_p is smaller than p. The next register (n b^(n−2) mod p^A_p) is therefore uniform, conditionally on all smaller revealed coordinates, independent of their output values. Inductively this proves the exact product law on arbitrary finite P, including phase-sharing cases such as 3|ord_7(2) or 5|ord_11(2).

At each p, plus and minus cannot both vanish, so its disjoint local states are:
```
neither divisible: mass 1−2/p
one specified sign, exact valuation j<A_p, j≥1: mass (p−1)/p^(j+1)
specified sign valuation ≥A_p: mass 1/p^A_p.
```
These follow by the uniform register and odd p. Thus plus and minus are negatively dependent at one prime, but the full *two-rail* variables for distinct primes are independent. This is not independent randomness of primality or of the actual successive n values.

For b=2, the periods through an odd-prime bound y have M=lcm(d_p p) dividing lcm(1,…,floor y), since p and d_p are coprime and each ≤y. Consequently the joint survivor proportions for a fixed finite prime bank are exactly product(1−1/p) for one rail and product(1−2/p) for both. Errors in counting 2≤n≤N instead of full periods are at most M. Taking y=floor(log N/(2 log log N)), for large N, M≤floor(y)!≤sqrt N. The elementary Euler product bound product_{p≤y}(1−1/p)≤1/H_floor(y) and omission of the finitely many primes dividing 2b change only the constant. Since product(1−2/p)≤product(1−1/p)^2, we obtain the unconditional bounds
```
#{n≤N : A_+(n) prime} = O_b(N/log log N)
#{n≤N : A_+(n) and A_−(n) prime} = O_b(N/(log log N)^2).
```
The exceptions where a prime rail actually equals one of the small sieving primes have n=O_b(log y), negligible. This is a genuine bound on prime runs in the indexed diagonal, not an upper bound on the primes themselves or on consecutive primes in the naturals. The formulas do not imply infinitely or finitely many primes on either rail, the Sierpinski minimum, or the Fermat-prime cutoff.

Archive lenses: [Rosetta Moser diagonal audit](https://github.com/eliottcassidy2000/math/commit/7478ed6bc06eaf456a61dbb296bfdeb636867aa8), [third figurate Proth unification](https://github.com/eliottcassidy2000/math/commit/e908f9b65d49d5b510e41a914f7c7efd6bd9a5ce), [triangle-rail Lambert W saddle](https://github.com/eliottcassidy2000/math/commit/606ba1d609fffddbadbbbbd556d0bfe51877eec6). The [peer shared-phase obstruction](https://github.com/eliottcassidy2000/each-problem/commit/53ebb17de4346f09174bc0165a3ad5a7e924ccf3) proves a finite joint histogram can miss the physical Lonely Runner maximum. Here conditional CRT exposes exactly why the joint histogram factors, without assuming phase independence or equating it with the physical prime test.

## Exact replay

646 joint signed valuation cells across complete periods with actual phase sharing and 700 formal-generation coefficient checks.
```python
from collections import Counter
from fractions import Fraction
from math import lcm,prod
from itertools import product
def order(b,p):
 d=1;t=b%p
 while t!=1:t=t*b%p;d+=1
 return d
def label(n,b,p,A):
 t=n*pow(b,n-2,p**A)
 for sign in (1,-1):
  j=0
  while j<A and (t+sign)%p**(j+1)==0:j+=1
  if j:return (sign,j)
 return (0,0)
def mass(z,p,A):
 sign,j=z
 if not sign:return Fraction(p-2,p)
 if j==A:return Fraction(1,p**A)
 return Fraction(p-1,p**(j+1))
checks=0
for b in [2,3,5,7,10]:
 for P0,A0 in [([3,5,7,11],[1,1,1,1]),([3,5,7],[2,2,2]),([3,7],[3,2]),([5,11],[3,2])]:
  P=[(p,a) for p,a in zip(P0,A0) if b%p]
  M=lcm(*(order(b,p)*p**A for p,A in P))
  c=Counter(tuple(label(n,b,p,A) for p,A in P) for n in range(2,M+2))
  for z in product(*[[(0,0)]+[(s,j) for s in (1,-1) for j in range(1,A+1)] for p,A in P]):
   assert Fraction(c[z],M)==prod(mass(x,p,A) for x,(p,A) in zip(z,P))
   checks+=1
print('joint valuation cells',checks)
def diag(n,h):
 return sum(sum(j**((n-m)//h) for j in range(1,m+1)) for m in range(1,n+1) if (n-m)%h==0)
print('shallow', [diag(n,2) for n in range(1,13)])
for h in range(1,8):
 raw=[0]*101
 for j in range(1,101):
  for l in range((100-j)//h+1):
   raw[j+h*l]+=j**l
 for n in range(1,101):
  raw[n]+=raw[n-1]
  assert raw[n]==diag(n,h)
  checks+=1
print('total',checks)

```

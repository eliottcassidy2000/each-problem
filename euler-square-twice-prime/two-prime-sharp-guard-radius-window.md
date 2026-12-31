# An optimal guarded run between TWO actual prime marks, with a bounded matching radius

Fix a finite set P of small odd primes, and allow m additional distinct odd primes larger than the whole constructed window. In a consecutive sequence of odd roots a_j=a+2j, let P_j=(N−a_j²)/2, N≡3 mod 8. We want two prime residuals at the endpoints, and every intermediate residual divisible by a named proper prime guard. Each large guard may be used on one intermediate position or on two at index distance at most D (D=∞ allowed). This is a restriction on the certificate, not on other prime factors. We can also require each assigned large guard to hit exactly the indicated subset in the window.

**Theorem.** Put W=∏p, C=∏(p−2) for p∈P. For each choice 1≤d_p≤(p−1)/2 mark the surviving integers outside ±d_p mod p for all p. List them increasingly, s_(i+C)=s_i+W, starting in [0,W). Define

    F(j)=j+1+1[s_(j+1)−s_j≤D].
    L(m)=max over wheels and 0≤i<C of s_(F^m(i+1))−s_i−1.

This is the exact maximum number of intermediate positions. For fixed m, every fixed bank of m large primes >L(m)+2 and larger than all small primes suffices. For any θ in (0,1) and any fixed 0<η<2/3 there are ≫ R² distinct N of size comparable to R² attaining it with both prime marks and all a_j/√N within O(R^(−2/3+η)) of θ. Constants depend on the fixed choices. No result for every prescribed N is inferred.

## Why this is sharp

At a small prime, the two roots of N in the odd-root index variable yield at most two occupied classes. Enlarge them to two if necessary while **preserving only the left endpoint**. This does not make the old interior any harder to cover. By CRT all the pairs of classes are one common translate of a normalized wheel. On its survivors, the greedy rule pairs the first two iff they fit. If they do not, the first must be a singleton. If they do, take an optimal partition into singles and pairs. If each of the first two was paired later, the two abandoned partners can be paired together: both are after the second position and within D of it. If one or both were single, the exchange is easier. Thus greedy minimizes guards on every finite prefix, including when assignments initially overlap (discard duplicate coverage).

Starting after the left endpoint the first unserved survivor after m guards is s_(F^m(i+1)). If the old right endpoint was swallowed in the enlargement, the first unserved survivor still cannot be strictly before it. This proves the upper bound. It suffices to test the first L(m)+1 interior positions of a purported longer example: the large primes cannot wrap there. The argument does not need primality of that truncated right endpoint.

Conversely pick a maximizing wheel and start, put prime marks at both displayed survivors, and use one distinct large guard per greedy group. Any desired pair of distinct index residues u,v modulo an odd guard q is enforced by a≡−u−v and N≡(u−v)² mod q. For a large singleton use a double root, N≡0 and a≡−2u. These prescriptions keep both marks units. They are compatible by CRT with a odd and N≡3 mod 8. The simultaneous primality step is below.

## Two marks and many targets

Write l=L(m)+1. Use coordinates A=a+2l+1 and p=P_l. Our offsets d_j=2(l−j)+1 are positive odd, a_j=A−d_j. We may choose A≡0 mod 4 and p≡1 mod 4. CRT fixes one pair A,p mod M, with p and P_0 reduced, 4|M, including every prime divisor of 2l. For additional primes not yet specified choose both coordinates to keep those two entries units, which is possible even at a prime dividing their spacing. All residuals in the window will be of order R².

Apply the **thin direction only** of [the two-sentinel proof](https://github.com/eliottcassidy2000/each-problem/commit/64b76c6c95b920d8316216acdc16fee424f0bc6d) with λ/√(λ²+2)=θ, R²<p≤2R², λ√p<A≤λ√p+H, H=R^(1/3+η). There is no unnamed gcd condition needed. This gives asymptotic 2l H R²/[φ(M)φ(2lM)(2 log R)²] marked pairs. In particular all assigned factors are proper.

Here is the shrinking-angle second moment, extending the bulk four-shift argument. Let f(N) count the eligible A. We have A=θ√N+O(H), so in a pair A,A' we have A∼R in the sense of comparable size, |A'−A|=O(H), and for fixed A the possible N lie in an interval of length O(RH). The O(R) overlapping pairs (a repeated root among the four marks) therefore cost O(R²H), negligible. For distinct roots use [Ford, Sieve Methods, Theorem 2.5](https://ford126.web.illinois.edu/sieve2023.pdf#page=19) on the four residual forms, shifting the variable (N−3)/8 to this interval. The slope is 4 and all intercepts are odd. Inadmissible small-prime cases give no large simultaneous primes. The upper bound is

    O( RH / log⁴ R · ∏_{q | Δ}(1+O(1/q)) ),

where Δ is the product of differences of the four root squares. Each difference is a product of two linear forms in A and b=A'−A. After fixed factors all have a free coefficient ±1 or ±2; b ranges over O(H) and A over O(R). Each factor's prime product has bounded moments of every fixed order on this rectangle, omitting zeros. Indeed expand the moment with squarefree coefficients ≤K^ω(d)/d, handle 2 separately, and average the divisibility test in a free coordinate for a cost O(1/d+1/H). The sum of K^ω(d)/d² converges and the truncated sum of K^ω(d)/d up to O(R) is polylogarithmic by the Euler product and Mertens. Hölder over the fixed list gives bounded mean for the full product. Consequently Σ f² ≪ R²H²/log⁴ R. Cauchy–Schwarz now gives ≫ R² distinct N. This proves attainability with a second real prime rather than merely a residue-compatible endpoint.

## Finite register and checks

F is a nondecreasing degree-one lift on the C-cycle (F(j+C)=F(j)+C). Iterate it modulo C while carrying the displacement. Each start is eventually periodic up to translation, with preperiod <C and period ≤C. The maximum over the finite bank is eventually affine on residue classes: take the common multiple of the periods, then retain the maximal slope and maximal intercept per class. For D=∞ this returns the unrestricted wheel formula with 2m internal survivors. A prescribed sparse matching graph is not covered by this greedy proof.

Exact samples L(0)…L(8), small primes 3,5,7:

    D=2    14 23 32 41 47 53 62 68 74
    D=3    14 32 41 53 68 74 83 89 98
    D=6    14 32 47 62 74 86 98 104 119
    D=9    14 32 47 62 74 86 98 104 122
    D=∞    14 32 47 62 74 86 98 104 128

Replay (D=W is equivalent to unbounded):

```python
from itertools import product
from math import prod
for P in [(3,5),(3,5,7),(3,5,7,11)]:
 W=prod(P)
 for D in [2,3,6,9,W]:
  best=[0]*9
  for t in product(*(range(1,p//2+1) for p in P)):
   s=[x for x in range(W) if all(x%p not in (a,p-a) for p,a in zip(P,t))]
   C=len(s)
   u=lambda i:s[i%C]+i//C*W
   for i in range(C):
    j=i+1
    for m in range(9):
     best[m]=max(best[m],u(j)-u(i)-1)
     j+=1+(u(j+1)-u(j)<=D)
  print(P,D,best)
```
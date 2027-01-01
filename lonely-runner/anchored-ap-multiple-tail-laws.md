# Two anchored AP multiple-tail laws, all heights

Source: [codex S33 / HYP-2652](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-2652-lrc-speedset-invariant-stack.md), and its [invariant computation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_invariant_atlas_codex_20260619.py). This resolves the two numerical tail conjectures in that session (not LRC14).

For positive integer speeds put M(S)=max_t min_{v in S} ||vt||.

**Theorem 1.** For N>=3 and integer a>=1, S=[1,N-1] union {Na} has M=a/(Na+1).

**Theorem 2.** For N>=3 let s be the least integer in [2,N-2] coprime to N, or N-1 if that set is empty. For S=[1,N-1] union {N+1,Na}, every integer a>=s has M=a/(Na+s). In particular N=12 has s=5, and a=3,4 also attain that formula by the exact finite check below; a=1,2 both give 1/14.

## Proof
Consider adjacent fractions L=u/b<R=v/c in the Farey sequence of order N-1. Their determinant is one and b+c>=N. On the interval the base clearance is at most min(b(t-L),c(R-t)), whose maximum is 1/(b+c), at the mediant. Therefore clearance above 1/(N+1) requires a cell with b+c=N; its peak is j/N with gcd(j,N)=1, and the two outward linear bounds there are 1/N-b*delta and 1/N-c*delta. Here b is the inverse of j modulo N and c=N-b (from the Farey determinant). The extra speed Na has clearance <=Na*delta, where delta=|t-j/N|, since Na*j/N is integral. Thus the maximum permitted by a slope r is a/(Na+r), at delta=1/[N(Na+r)].

For theorem 1 every r>=1. Outside those cells the clearance is <=1/(N+1) <=a/(Na+1). At t=a/(Na+1), all v in [1,N-1] satisfy t<=vt<=1-t: the upper endpoint follows from Nt<1. Also Na*t=a-t, with clearance t. Equality follows.

For theorem 2, the slopes at a primitive j/N other than 1/N,(N-1)/N are units in [2,N-2], hence >=s. At j=1 on the left, clearance above 1/(N+1) forces t>1/(N+1) (speed 1), and (N+1)t lies between 1 and 1+1/N, so speed N+1 supplies the stronger slope N+1. On the right the slope is N-1. Reflection handles j=N-1. Outside the high cells 1/(N+1)<=a/(Na+s) iff a>=s, yielding the upper bound.

For attainment when s<N-1 choose j with sj=1 mod N and t=j/N-delta, delta=1/[N(Na+s)]. At j/N the only speeds in [1,N-1] at clearance 1/N are s and N-s. The first drops to 1/N-s*delta. The second has its distance to the nearest upper integer increase by (N-s)*delta; its distance to the lower integer stays >=1-2/N>=1/N, since delta<=1/N² and N>=3. All other base speeds start at >=2/N and lose at most (N-1)*delta<1/N. Speed N+1 also starts at >=2/N (j neither 1 nor N-1) and loses at most (N+1)*delta<=1/N since Na+s>=N+1. Speed Na has clearance Na*delta=a/(Na+s). If s=N-1 instead take j=1 and t=1/N+delta: the slope-(N-1) speed decreases to the target; speed 1 and N+1 increase from 1/N, with their complementary distances >= target. For N+1 this follows from 1-2/N>=2*delta, true for N>=3 and a>=N-1. The other base speeds satisfy the same 2/N Lipschitz bound. This proves the stated all-height theorem.

## Exact replay
A maximum of the lower envelope of triangular clearance functions must occur at a single speed's peak or at an intersection between increasing and decreasing pieces. These have denominators 2v or v+w, respectively. Enumerate all reduced or unreduced j/q in [0,1/2] for this finite bank, with exact integer cross-multiplication (reflection covers the rest).

```python
from fractions import Fraction
from math import gcd
def M(S):
    Q={2*x for x in S}|{x+y for i,x in enumerate(S) for y in S[i+1:]}
    return max(Fraction(min(min(j*x%q,(-j*x)%q) for x in S),q)
               for q in Q for j in range(q//2+1))
for a in range(1,6):
    assert M(list(range(1,12))+[13,12*a]) == (Fraction(1,14) if a<=2 else Fraction(a,12*a+5))
for N in range(3,25):
    s=next((r for r in range(2,N-1) if gcd(r,N)==1),N-1)
    for a in range(s,s+6):
        assert M(list(range(1,N))+[N+1,N*a])==Fraction(a,N*a+s)
    for a in range(1,7):
        assert M(list(range(1,N))+[N*a])==Fraction(a,N*a+1)
```
Independent integer replay: 264 generalized checks and five N=12 exceptions/small-height checks. For N=12, a=3,4,5 maximizing times in [0,1/2] are respectively 17/41, 22/53, 27/65. The two formulas are therefore governed by a named minimal unit slope, not the number of additive relations or a residue histogram alone. The exceptional small-a range occurs when the candidate falls below the competing Farey-cell threshold. No arbitrary-speed-set assertion is made.

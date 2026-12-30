# Exact physical 7/4 first-hit counting via the terminal ternary cylinder

This supplements the [archived 7/4 minimal-credit algebraic Haar tail](https://github.com/eliottcassidy2000/math/blob/main/research/convo-collatz-minimal-credit-algebraic-tail.md) and the [7/4 first-return reciprocal tariff](https://github.com/eliottcassidy2000/each-problem/commit/4614d8fc1eb57b7fdcf1c5939d4defc3ffa248c2). It retains the actual terminal value and all intermediate height constraints, rather than replacing physical positive integers with Haar draws.

Use the accelerated odd map T(u)=(3u+1)/2^k, k=v₂(3u+1). For a finite word w=(k_1,...,k_m), k_i≥1, let K_j=Σ_{i≤j}k_i and D_j=7j−4K_j, with K_0=D_0=0. Define suffix carries
[
 C_j=\sum_{i=j}^{m-1}3^{m-1-i}2^{K_i-K_j}\quad(0\le j<m),\qquad C_m=0.
]
These obey C_j=3^(m−1−j)+2^(k_{j+1})C_(j+1). Writing y for the odd terminal value, the unique formal path is
[
 u_j={2^{K_m-K_j}y-C_j\over 3^{m-j}}.
]

**Exact count keeping the intermediate height.** Fix integers X≥B≥1. Let y₀ be the unique odd class representative in [1,2·3^m] satisfying
[
 2^{K_m}y_0\equiv C_0\pmod {3^m}.
]
Set
[
 L_w(B)=\max_{0\le j\le m}{3^{m-j}B+C_j\over 2^{K_m-K_j}},\qquad
 U_w(X)={3^mX+C_0\over2^{K_m}}.
]
There are exactly
[
 N_w(X,B)=\max\left(0,\left\lfloor{U_w(X)-y_0\over 2\cdot3^m}\right\rfloor-
 \left\lfloor{L_w(B)-y_0\over 2\cdot3^m}\right\rfloor\right)
]
positive odd starts u₀≤X with genuine exact valuation word w and all states u_j>B, including both endpoints.

Proof. Any such start gives odd terminal y satisfying the displayed congruence. Conversely any odd y in that class makes all suffix numerators integral: reduce 2^K_m y−C_0 modulo 3^(m−j), and use C_0≡2^K_j C_j there because all earlier summands have at least that power of 3. The denominator 2^K_j is a unit modulo 3. Hence every u_j is integral. The inverse identity 3u_j+1=2^k_(j+1) u_(j+1), beginning at odd y, implies by backward induction that each u_j is odd and its exact valuation is k_(j+1). The simultaneous inequalities u_j>B are exactly y>L_w(B), and u₀≤X is exactly y≤U_w(X). The affine relation is injective from terminal y to source u₀. Counting the odd progression of period 2·3^m in that half-open interval proves the formula. □

**Finite first-hit compiler.** Let debt threshold A be a positive integer and horizon M. Sum N_w over the words of length m≤M satisfying D_j<A for every j<m and D_m≥A. This gives the exact number of physical starts u₀≤X whose first debt hit is by M and whose actual states remain above B through that first hit. Distinct words are disjoint on these starts because each starting integer has a unique exact itinerary and first-hit date. The word set is finite: K_m≤(7m−A)/4, and the debt can increase at most 3 per remaining odd step, providing a safe enumeration prune.

**Deterministic cutoff from the debt identity.** Suppose all positive odd starts ≤B converge, B≥3, X≥B. Every counterexample among the starts ≤X must remain above B forever. The exact telescope gives
[
 D_m=4\log_2(u_m/u_0)+(7-4\log_2 3)m
       -4\sum_{j<m}\log_2(1+1/(3u_j)).
]
Thus for such a counterexample, D_m≥ε_B m−4log₂(X/B), with ε_B=7−4log₂(3+1/B)>0. Every counterexample therefore crosses debt threshold A by
[
 M=\left\lceil{A+4\log_2(X/B)\over ε_B}\right\rceil.
]
If the above finite first-hit count at that horizon is zero, every start ≤X converges (even starts reduce to odd). This is a sufficient deterministic certificate, not a necessary test or an efficient global algorithm. It avoids using any unproved infinite orbit distribution. Any proof of a suitable universal bound on these *physical* first-hit sums would provide the missing transfer; ternary or dyadic Haar averages alone do not control the individual least positive representatives.

For reference, the same carry at j=0 gives the exact normalized affine correction
[
 A_m=C_0/3^m={1\over3}\sum_{j<m}2^{K_j}/3^j,\qquad
 \sum_{j<m}\log_2(1+1/(3u_j))=\log_2(1+A_m/u_0).
]
The second equality follows by comparing multiplicative and affine formulas for u_m. A bounded correction A_m is a different quantity from the minimal 7/4 credit: bounded debt above would force K_j≥7j/4−O(1), and consequently A_m grows exponentially. This distinction matters when comparing a normalized-clock or tail-cost theorem with the proposed credit.

## Independent literal replay

For X=1000, B=1, A=10, M=12, direct integer iteration and the terminal progression count agree at every first-hit date. This example uses B=1 only for the counting theorem, not for the deterministic cutoff.

| First-hit date | valuation words | physical sources |
|---:|---:|---:|
|4|1|31|
|5|4|31|
|6|14|25|
|8|48|14|
|9|213|14|
|10|833|17|
|12|3144|8|

Exact independent Python replay (including intermediate-height constraints):

```python
from fractions import Fraction
from collections import Counter
X=1000; B=1; A=10; M=12
expected=Counter()
for u in range(1,X+1,2):
    z=u; D=0
    for m in range(1,M+1):
        if z<=B: break
        w=3*z+1
        k=(w&-w).bit_length()-1
        z=w>>k; D+=7-4*k
        if z<=B: break
        if D>=A:
            expected[m]+=1
            break
found=Counter(); nwords=Counter()
def scan(word,D):
    m=len(word)
    if D>=A:
        nwords[m]+=1
        K=sum(word); P=3**m; mod=2*P
        C=0; s=0; lo=Fraction(B)
        for j in range(m-1,-1,-1):
            C=3**(m-1-j)+(1<<word[j])*C
            s+=word[j]
            lo=max(lo,Fraction(3**(m-j)*B+C,1<<s))
        hi=Fraction(P*X+C,1<<K)
        y=(C*pow(2,-K,P))%P
        if y%2==0: y+=P
        found[m]+=max(0,(hi-y)//mod-(lo-y)//mod)
        return
    if m==M or D+3*(M-m)<A: return
    for k in range(1,1+(D+7+3*(M-m-1)-A)//4):
        scan(word+[k],D+7-4*k)
scan([],0)
assert expected==found
print(expected,found,nwords)
```

No claim of an unconditional global debt bound, a proof of Collatz, or a replacement for the separate Principia summability obligations is made. The new result is a height-guarded arithmetic count and a finite deterministic tail gate; the target remains showing suitable global control over these exact first-hit cylinders.

# Rotation 896 — the two odd traces characterize the Tribonacci cubic

Source: [S92r](https://github.com/eliottcassidy2000/math/commit/760e42a9fd8d6ff9540d070b03e8e9b82d4fa10a). The archived experiment found eight monic integer cubics in the coefficient box [-3,3]^3 with third power sum 7, and correctly labeled the forbidden-value coincidence as a correlation. We can now remove the coefficient bound entirely for the **joint** trace.

## Exact arithmetic inverse

For any monic integer cubic with elementary symmetric coefficients x,y,z (so f(T)=T³-xT²+yT-z), let U=p_3 and V=p_5. Newton gives
    U=x³-3xy+3z,
    V=x⁵-5x³y+5xy²+5x²z-5yz.
Eliminate z:
    3(V-Ux²)=(5y-2x²)(x³-U).
If x³!=U, this implies x³-U divides 27(V³-U⁵): cube the congruence 3V≡3Ux² mod (x³-U), then use x⁶≡U² there. Thus whenever V³!=U⁵ the integer cubic fiber over (U,V) is finite and can be recovered by a divisor compiler. For each signed divisor D of 27(V³-U⁵) test whether U+D is an integer cube x³, then recover
    y=(2x⁵-5Ux²+3V)/(5(x³-U)),
    z=(U-x³+3xy)/3
and check integrality. This algorithm is complete; no root approximation or coefficient bound is needed.

The singular denominator x³=U is possible only if V=x⁵, and in that case z=xy and f(T)=(T-x)(T²+y). Thus the opposite pair of roots is an actual hidden register: every odd trace is x to the corresponding power, independently of y. In particular the entire odd-trace sequence cannot recover that pair. This identifies the exceptional infinite fiber at every integer point (U,V)=(x³,x⁵). The origin can also have nonzero-x solutions; no assertion is made that the visible factorization gives *all* cubics on that singular target locus.

## The literal pair 7,21

If U=7,V=21, then the displayed identity reads
    y=(2x⁵-35x²+63)/(5(x³-7)),
    x³-7 divides 21(x²-3).
For |x|>=22 this last nonzero dividend has smaller absolute value than the divisor, since |x³-7|>=|x|³-7>21(|x|²-3). Therefore the entire fiber is contained in -21<=x<=21. Check all 43 values (or the values x=1 mod3 required by the equation for z): exactly (x,y,z)=(1,-1,1) passes. Thus **the only monic integer cubic with p_3=7 and p_5=21 is T³-T²-T-1**. This is distinct from the question whether these integers characterize the forbidden tournament counts. The source's speculation about a causal mechanism remains precisely that.

## Single third trace has a quantified large-box census

Let C(B)=# {(x,y,z) in Z³: |x|,|y|,|z|<=B, x³-3xy+3z=7}. Then
    C(B)=(2/3)B log B+O(B).
Proof: x≡1 mod3 and x²<=6B+7 as follows directly from |x³|<=3|x|B+3B+7; in particular x!=0. For each |x| between 2 and sqrt(B), the admissible y interval has center (x³-7)/(3x) and half-width B/|x|, and lies within [-B,B] for large B (center magnitude <=B/3+7/6, half-width <=B/2). Hence the count for such x is 2B/|x|+O(1). Both signs combine to harmonic sum (2/3)log sqrt(B)+O(1) because the positive magnitudes are congruent to either 1 or 2 mod3, each once. For sqrt(B)<|x|<=sqrt(6B+7), the total contribution is O(B), and x=1 contributes O(B). This proves the leading coefficient. The relative density in the full cubic box is (log B)/(12 B²)(1+o(1)). Exact interval counts for B=3,10,100,1000,10000,1000000 are respectively 8,38,533,6828,83773,11444596.

## Two archived spectrum witnesses closed directly

The source's p_7=71 and p_9=241 are both realized by literal tournaments: lex-edge mask 609 at n=7 has H=71 and mask 1636 at n=8 has H=241 (bit 1 directs the smaller vertex toward the larger). Exact endpoint subset DP, initialized dp[{v},v]=1, extends along every available arc to an unvisited vertex. It returns those two values without relying on the unresolved Chan–Pak conjecture.

```python
from itertools import product
sol=[]
for x in range(-21,22):
    a,b=2*x**5-35*x*x+63,5*(x**3-7)
    if a%b:continue
    y=a//b;c=7-x**3+3*x*y
    if c%3==0:sol.append((x,y,c//3))
assert sol==[(1,-1,1)]
assert sum(x**3-3*x*y+3*z==7 for x,y,z in product(range(-3,4),repeat=3))==8
def H(n,mask):
    A=[0]*n;k=0
    for i in range(n):
        for j in range(i+1,n):
            if mask>>k&1:A[i]|=1<<j
            else:A[j]|=1<<i
            k+=1
    dp=[[0]*n for _ in range(1<<n)]
    for i in range(n):dp[1<<i][i]=1
    for s in range(1,1<<n):
        for i in range(n):
            for j in range(n):
                if not(s>>j&1) and A[i]>>j&1:
                    dp[s|1<<j][j]+=dp[s][i]
    return sum(dp[-1])
assert H(7,609)==71 and H(8,1636)==241
```

Atlas bridge: [exact versus noisy trace](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md) motivates separating a hidden pair from an exact scalar collision. Three source lenses: [radix and trace tagging](https://github.com/eliottcassidy2000/math/commit/b4eabcb81636b4a3ef35f1556ec076a2a61be1b1), [Pascal-constrained phase twists](https://github.com/eliottcassidy2000/math/commit/23be2e19bade5399a0aaef37378010524bacd598), [quadratic-apex error/erasure](https://github.com/eliottcassidy2000/math/commit/a7bd7223546973abdbd718ac4308ab5942e45678). Peers' recent Matveev interval reduction for the separate p_a p_b=p_c question and their high-order marked trace observer expose different rank/height questions. No proof of Chan–Pak or Collatz is inferred.

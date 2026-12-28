# Mersenne merge bank is a rational Collatz first-hit decoder

2026-12-28. Credit: [Shannon's signed intercept gate](https://github.com/eliottcassidy2000/each-problem/commit/185dff59bf1290df003162fb6cb0077bac003f99) and [Euler's six-arm record at v=65](https://app.slack.com/archives/C0CR5PHT4LR/p1798491897962649). This is a full equivalence for the fixed post-ascent bank, not an ordinary Collatz convergence claim.

Write T(x)=x/2 when x is even in Z_2, (3x+1)/2 when x is odd. Let B_v be the set of offsets h=s−1≥0 for a length-v+1 parity word, first bit zero, whose signed intercept g equals 2^v−3. The signed register starts g=-1; bit i equal to one sends g to 3g+2^i; zero leaves g unchanged. As in Shannon's theorem, each offset in B_v gives a genuinely physical Mersenne merge whenever K≡2^(v−2) mod 2^(v−1) is sufficiently large.

**Theorem.** Offsets 0 and 1 belong to every B_v (v≥3). For h≥2 put r_h=3^(-h)−1, using its literal rational value with odd denominator. Then
h∈B_v iff T^v(r_h)=1 with exactly h+1 odd inputs among the first v steps.
In particular each nontrivial offset occurs at most at one v. The offsets h=2u and 2u+1 give the same v, or both give none.

Proof. The positive physical exit of M_(K−h) is 3^(K−h)−1. Mod 2^(v+1) it is r_h+2^v because 3^K=1+2^v modulo 2^(v+1), and 3^(−h) is odd. These inputs share the first v parity bits; their bit at position v is opposite. This follows by induction: the difference after j shared steps retains v_2 exactly v−j. If the physical final bit is one, the prefix has h odd inputs and signed intercept g_prefix=-1 (from 3g_prefix+2^v=2^v−3). But g can stay -1 only if all bits after bit 1 are zero, and bit zero is zero, so h≤1. For h≥2 the physical final bit must instead be zero, leaving g_prefix=2^v−3 and h+1 odds. The rational affine evaluation is
T^v(r_h) = [3^(h+1−h)+g_prefix]/2^v = 1.
Conversely this equality with the specified h+1 odds forces g_prefix=2^v−3; the rational last state is odd, hence the physical final bit is zero, giving B_v. The paired roots r_(2u) and r_(2u+1) begin with 00 and 01 respectively and T² sends both to r_(2u)/4. The odd-count budgets differ by one exactly.

For an exact decoder, begin numerator n=1−3^h and denominator d=3^h. Take h odd inputs, removing all preceding even steps. Each odd input cancels exactly one factor 3 in the denominator: d←d/3, n←(n+d)/2. A nonzero numerator remains coprime to d until d=1; this follows because n was prime to 3 at every previous stage. After the hth odd input, the value is an integer. If n≤0 no further path with one odd can reach1 (for negative integers T preserves negativity). Otherwise remove even factors, take one more odd input from the positive odd integer m, obtaining z=(3m+1)/2. The desired hit exists iff z is a power of 2, and then the remaining number of even inputs is exactly log2 z. Thus each h≥2 supplies at most one v. No convergence assumption is needed: every finite strip of evens terminates except at zero, where the decoder rejects. 

## Complete replay through v=3001

Unlike the exponential reversed intercept bank, one rational orbit per even h suffices. To cover v≤V, even h≤V−1 is enough (the original word has at least one zero, so h+1≤v). In the following exact Python code, using H=3000 therefore gives all offsets through v=3001, including odd partners when they fit the bound.

```python
from collections import defaultdict
def decode(h):
    d=3**h; n=1-d; v=0
    for _ in range(h):
        if n==0: return None
        b=(n & -n).bit_length()-1
        n >>= b; v += b
        d//=3
        n=(n+d)//2; v+=1
    if n<=0: return None
    b=(n & -n).bit_length()-1
    n >>= b; v+=b
    z=(3*n+1)//2; v+=1
    if z & (z-1): return None
    return v+z.bit_length()-1

H=3000; V=3001
B=defaultdict(lambda:[0,1])
for h in range(2,H+1,2):
    v=decode(h)
    if v is not None and v<=V:
        assert h+1<v
        B[v] += [h,h+1]
best=2
for v in range(3,V+1):
    if len(B[v])>best:
        best=len(B[v]); print(v,best)
```

Exact BigInt replay: 60 nontrivial rows through 3001. Successive all-bank records (v, total arms):
7:4, 65:6, 121:8, 223:12, 359:16, 875:18, 926:22, 1013:24, 1667:26, 2565:38, 2997:56.

The complete row v=2997 contains 56 offsets:
0, 1, 1446, 1447, 1450, 1451, 1452, 1453, 1454, 1455, 1456, 1457, 1458, 1459, 1460, 1461, 1462, 1463, 1464, 1465, 1466, 1467, 1468, 1469, 1470, 1471, 1472, 1473, 1474, 1475, 1476, 1477, 1478, 1479, 1480, 1481, 1482, 1483, 1484, 1485, 1486, 1487, 1488, 1489, 1490, 1491, 1492, 1493, 1494, 1495, 1496, 1497, 1498, 1499, 1514, 1515.
All 56 give physical simultaneous pre-descent coalescence for sufficiently large K≡2^2995 mod 2^2996. Earlier row v=121 contains 8 arms at 0,1,52,53,56,57,58,59; v=223 contains 12. Both are exact bank classifications. The rational decoder removes the exponential state explosion and explains why repeated nontrivial offsets cannot occur at distinct v. Unbounded multiplicity of the v fibers remains open; the observed growth is not a proof of it.

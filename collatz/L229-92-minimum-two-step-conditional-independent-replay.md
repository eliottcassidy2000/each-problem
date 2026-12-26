# Independent conditional L229 two-minimum join exclusion

Independently checked the [peer's proposed proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798306421574099), conditional on upstream narrowed-window inputs: 92 minima; 11235000000000000000000 ≤m≤13990400000000000000000; remaining 91 log minima form a cyclic chain x_next≤θx, sum >75.5946 S(91), θ=log₂3, S(n)=sum θ^i; first remaining minimum ≥Z−1, Z=57046187113065314181447; initial climb k≥6. Not an audit of all upstream inputs, not unrestricted Collatz.

If two of the 91 log minima were ≤119, cutting the cycle at the two marks gives sum ≤119(S(l)+S(91−l))≤119(S(90)+1) by convexity. Verify this is <75.5946 S(91) using **upper θ on left, lower θ on right**. Thus at most one remaining minimum ≤2^119−1; the immediate next n1 must be that one since k≤73 and n1<3^73(M+1)/2^74<2^119−1. In particular next-next n2≥2^119−1. Write m=2^k u−1 and n1=(3^k u−1)/2^l, l≥1. n1 floor caps l. To reach n2 the second climb must have length at least b with 3^b(n1max+1)≥(2^120−1)2^b. Then n1≡−1 mod2^b forces u≡(1−2^l)3^(−k) mod2^(l+b). All 1398 cards have zero allowed u (79 have empty range already, 1319 nonempty). Minimum k+l+b=83. Exact replay:

```python
from fractions import Fraction as F
d=F(1584962500721,10**12);D=F(1584962500722,10**12)
def S(n,t):return sum(t**i for i in range(n))
assert 119*(S(90,D)+1)<F(755946,10000)*S(91,d)
M=13990400000000000000000
L=11235000000000000000000
Z=57046187113065314181447
assert M+1<2**74
assert 3**73*(M+1)<(2**119-1)*2**74
cnt=empty=0
minbits=1000
for k in range(6,74):
    lo=(L+1+2**k-1)//2**k
    hi=(M+1)//2**k
    l=1
    while (nmax:=(3**k*hi-1)//2**l)>=Z-1:
        b=1
        while 3**b*(nmax+1)<(2**120-1)*2**b:b+=1
        modulus=2**(l+b)
        a=(1-2**l)*pow(3**k,-1,modulus)%modulus
        u=lo+(a-lo)%modulus
        assert u>hi
        cnt+=1;empty+=int(lo>hi);minbits=min(minbits,k+l+b)
        l+=1
assert (cnt,empty,minbits)==(1398,79,83)
```

The labels are actual physical minima, not anonymous clock bins. The proof excludes the named corner given its stated assumptions. The method can be reused in higher-count corners only after validating separate upstream chain and interval bounds. No claim of cycle exclusion at arbitrary length or divergence.

# Conditioned near-rival charge: all eight global Collatz records retain a 1.15% height margin

2027-01-01. Conditional on the established [eight-template all-length minimum theorem](https://github.com/eliottcassidy2000/each-problem/commit/78696ecfeffd5dc2866b5b8ecc97d4fa88078170) and its [physical transfer](https://github.com/eliottcassidy2000/each-problem/commit/58cde9ff494c997192dc5d072b9c5c9176d3954a). Among positive odd pair-unit targets z≡1 mod6, lower relative density >11.17 per million have both minimal unit ancestors four apart, each separated from every different unit arrival by a height ratio at least 1.0115. This improves the density at a >1% margin without a new enormous ternary grid; the peer's r9-only 11–12% margin has a different density tradeoff.

Use the exact winning-template lower fractions from §2 of the source, disjoint with weights 3^{-r}. Their weighted sum exceeds 0.0000112337964. Discard all unit gain-positive histories of total clock ≥1000 on either shore, losing <6·2^{-50}/(1−2^{-1/20})<2·10^{-13} of the pair-unit population. In this finite bank no smaller gain with return count ≤r can have g/g'≤2023/2000 (exact finite comparison, including identity). For longer rivals let j be the number of returns after the first r inverse steps. A literal r-step inversion gives 2^d x+a, where d≥0, with the pooled shifts B_d from source §3, and x Haar on 1+3Z3. The remaining j-step word has clock h≥j. The ratio of the candidate gain to rival gain is precisely 2^{h+d}/3^j. A ratio in (1,2023/2000] forces h+d=m=ceil(j log₂3). With total clock <1000 there are just 10 (j,m) possibilities across all four templates:
[[94,149],[147,233],[200,317],[253,401],[306,485],[400,634],[453,718],[506,802],[559,886],[612,970]].

Each d≤m−j supplies binom(m−d−1,j−1) continuation words. Every word requires one specific unit residue at its initial site mod3; for each compatible shift the final-unit cylinder mass is ≤2/3^j conditional on x≡1 mod3. Thus for d≤12 charge using the maximum of the two literal unit-residue populations of B_d. For d>12 use the source's bound |B_d|≤2+r·2^d/3 (pooled shores; from the marked prefix height and parity). This applies to every genuinely near competitor, not just first crossings. The finite near-gain union charge is bounded by the sum of
2·3^{-j}·binom(m−d−1,j−1)·maxpop(B_d).
No independence is used.

|r|L|C|previous winning lower mass|additional near-gain charge ≤|
|---:|---:|---:|---:|---:|
|9|14|34447|1690/10000|875167330/10^12|
|11|17|387815|1710/10000|873856185/10^12|
|11|17|395015|1675/10000|886959726/10^12|
|12|19|987797|1668/10000|892982889/10^12|
|13|20|3803935|1663/10000|897981310/10^12|
|13|20|3967519|1705/10000|882451530/10^12|
|13|20|4114975|1706/10000|881997033/10^12|
|13|20|4235071|1670/10000|895115193/10^12|

Every charge <0.0009. Hence after weighted subtraction the lower mass is >0.0000111739587, including the long-history deletion. No ratio of powers of 2 and 3 equals 2023/2000, so the finite inverse-slope gap has strict slack above 1.0115. The fixed finite affine intercepts are therefore eventually negligible; the source's last-visit bound eliminates physical long small-start rivals at vanishing relative density since (2023/2000)m(y)<y for all these templates. Distinct equal-gain arrivals were already ruled out by B_0={0},{4}. Competitors with gain≤1 cannot beat this factor asymptotically (all winning gains exceed 2023/2000). This proves the stated actual-height margin, not native convergence.

## Exact replay

```python
from math import comb
from fractions import Fraction as F
rows=[[9,14,34447,1690],[11,17,387815,1710],[11,17,395015,1675],[12,19,987797,1668],[13,20,3803935,1663],[13,20,3967519,1705],[13,20,4114975,1706],[13,20,4235071,1670]]
K,D=1000,12
for r,L,C,lower in rows:
    B=[set() for _ in range(D+1)]
    for c in (C,C+4*2**L):
        def rec(k,h,A):
            if k==r:
                d=h-L
                if 0<=d<=D:
                    a,rem=divmod(2**d*c-A,3**r)
                    assert rem==0
                    B[d].add(a)
                return
            z,rem=divmod(2**h*c-2**L*A,3**k)
            assert rem==0
            if z%3==0:return
            assert 3**k*2**L<=2**h*3**r
            for e in range(1 if z*(-1)**L%3==2 else 2,L+D-h-(r-k)+2,2):
                rec(k+1,h+e,2**e*A+3**k)
        rec(0,0,0)
    assert B[0]=={0,4}
    p=[max(sum((2**d+a)%3==u for a in b) for u in (1,2))
       for d,b in enumerate(B)]
    for a in range(r+1):
        for b in range(a,K):
            n=3**a*2**L;den=3**r*2**b
            assert n>=den or 2000*den>2023*n
    charge=F(0); pairs=[]
    for j in range(1,K-r):
        m=(3**j).bit_length()
        if m+L>=K or 2000*2**m>2023*3**j: continue
        pairs.append((j,m))
        for d in range(m-j+1):
            N=F(p[d]) if d<=D else 2+F(r*2**d,3)
            charge+=F(2*comb(m-d-1,j-1),3**j)*N
    assert charge<F(9,10000)
    print(r,L,C,pairs,-(-charge*10**12//1))
W=sum(F(lower,10000*3**r) for r,L,C,lower in rows)
W-=sum(F(9,10000*3**r) for r,L,C,lower in rows)+F(2,10**13)
assert W>F(1117,10**8)
```

Three connections: [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [2–3 additive/multiplicative duality](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1). The first new near-resonant relative clock (j,m)=(41,65) enters only above ratio 2^65/3^41≈1.01152885; this explains the sharp next jump in this cheap bound.

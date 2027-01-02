# Five Sierpiński rows in one exponent window: a sharp diameter and the unique cheapest obstruction

For the five multipliers in the [earlier wheel](https://github.com/eliottcassidy2000/each-problem/commit/0f1f857e621e60d71f4132535e092594f9a7fa63), in the fixed order
$$K=(21181,22699,24737,55459,67607),$$
pick one positive exponent $v_i$ per row. Repeats are allowed. The **span** is $\max v_i-\min v_i$, not the number of sites. A prime guards this packet if it divides $P(v)=\prod_i(1+K_i 2^{v_i})$. A bank blocks span $h$ if it guards every packet of span at most $h$. For a fixed finite bank one can equivalently restrict to arbitrarily late packets: translate all marks by a common multiple of the odd primes' periods. The prime 2 does nothing.

This asks for **joint local eligibility**, not for five simultaneous primes. A finite cover for one multiplier would block every span, but the converse at a fixed span fails: S below blocks span 21 yet misses a packet of span 22, so it covers no single row. The obstructed multiplier can switch.

## 1. An exact minimax, including the next layer

The unique minimum prime bank blocking span 21, even allowing primes of arbitrary size, is
$$S=\{3,5,7,11,13,17,19,31,37,73,331\}.$$
Every blocking bank of size at most 12 either contains S or equals
$$T=(S\setminus\{19\})\cup\{41,181\}.$$
Even the fractional covering optimum is 11 with unique optimum the indicator of S. Furthermore 331 is the sharp **initial prime cutoff** blocking span 21: the packet $(1412,1414,1423,1414,1427)$ avoids every smaller prime (direct trial, below).

For S, writing $n=v_{2}$ (one-based indexing) for the exponent in the 22699 row, the only surviving packets through span 22 are
$$n\equiv118\bmod360,\qquad v=n+(22,0,9,b,13),\qquad b=0\text{ or }12.$$
T admits the same two and also $n\equiv238$ with $b=0$. These assertions need only a 360-cell check: all named orders divide 360, every offset from n is in $[-22,22]$, and no enumeration of prime banks is used. In particular a search demanding prime witnesses for all five within 22 consecutive exponent sites is impossible. A span of 22 means **23** sites, and is sharp even for a much larger sieve below.

### Why no large replacement prime can do better

For each $q\in S$ the replay supplies $m_q=3$ packets, except $m_{19}=2$. Each is hit by q alone among S. Strip all powers of q from its product. The **32 residual products are pairwise coprime**, including across different q. Thus if an arbitrary bank B omits q it must pay for each of the $m_q$ packets separately, with no sharing even between omissions:
$$|B|\ge 11+\sum_{q\in S\setminus B}(m_q-1).$$
For a fractional cover of finite total weight, writing $x_q$ for the weight at q, the outside weight is at least $\sum_{q\in S} m_q(1-x_q)_+$. Adding the weights inside gives the stated uniqueness. Equivalently dual weights $1/m_q$ on the displayed packets saturate S and give load at most one half at every other prime.

The only possible size-12 substitution therefore omits 19. Write A,B for its two packet vectors and R for their products stripped of 19. One extra prime must hit A and the other B. Translating those two vectors by 360 in all coordinates still avoids the other ten guards. The gcd matrix with translated rows and original columns is
$$\begin{pmatrix}181&1\\29&41\end{pmatrix}.$$
The first row forces 181 on A. It cannot divide 29, so the second forces 41 on B. This proves necessity as well as the sufficiency from the 360-cell test. No primality assumptions on residuals enter.

### Short Python replay

```python
rows={
19: [(20, 22, 7, 10, 11), (92, 94, 103, 94, 99)],
331: [(692, 694, 703, 694, 707), (1052, 1054, 1063, 1054, 1067), (1412, 1414, 1423, 1414, 1427)],
37: [(260, 262, 247, 250, 251), (620, 622, 607, 610, 611), (980, 982, 967, 970, 971)],
31: [(1772, 1774, 1783, 1774, 1763), (2852, 2854, 2863, 2854, 2843), (5372, 5374, 5383, 5374, 5363)],
73: [(500, 502, 487, 490, 491), (2660, 2662, 2671, 2650, 2651), (3380, 3382, 3391, 3394, 3387)],
17: [(152, 154, 151, 154, 171), (332, 334, 331, 334, 351), (512, 514, 511, 526, 531)],
13: [(28, 30, 23, 18, 27), (140, 150, 143, 130, 131), (172, 174, 191, 186, 187)],
11: [(2060, 2062, 2047, 2062, 2051), (2132, 2134, 2119, 2134, 2115), (2420, 2422, 2431, 2422, 2411)],
7: [(1092, 1094, 1087, 1106, 1107), (1244, 1238, 1231, 1238, 1251), (1844, 1838, 1831, 1846, 1827)],
5: [(38, 28, 31, 24, 41), (62, 48, 53, 48, 49), (68, 60, 61, 60, 61)],
3: [(1, 3, 2, 1, 6), (5, 9, 4, 3, 10), (7, 13, 8, 7, 16)],
}
from math import gcd, prod, isqrt
from itertools import product
K = (21181,22699,24737,55459,67607)
S = {3,5,7,11,13,17,19,31,37,73,331}
T = S - {19} | {41,181}
def packets(G):
    assert all(pow(2,360,p)==1 and all(p%d for d in range(2,isqrt(p)+1)) for p in G)
    A = [{t for t in range(360) if all((k*pow(2,t,p)+1)%p for p in G)} for k in K]
    for n in sorted(A[1]):
        L = [[d for d in range(-22,23) if (n+d)%360 in a] for a in A]
        L[1] = [0]
        for s in product(*L):
            if max(s)-min(s)<=22:
                yield n,s
print(list(packets(S)), list(packets(T)))
assert all(max(s)-min(s)==22 for _,s in packets(T))
assert list(packets(S))==[(118,(22,0,9,0,13)),(118,(22,0,9,12,13))]
def residual(v,q):
    assert max(v)-min(v)<=21 and min(v)>0 and len(v)==5
    h=prod((k<<e)+1 for k,e in zip(K,v))
    assert h%q==0
    while h%q==0: h//=q
    assert gcd(h,prod(S))==1
    return h
P=1
for q in rows:
    assert len(rows[q])==(2 if q==19 else 3)
    for v in rows[q]:
        h=residual(v,q)
        assert gcd(P,h)==1
        P*=h
assert rows.keys()==S
A,B=rows[19]
for v in (A,B):
    h=residual(tuple(x+360 for x in v),19)
    print([gcd(h,residual(w,19)) for w in (A,B)])
w=(1412,1414,1423,1414,1427)
assert all(gcd(prod((k<<e)+1 for k,e in zip(K,w)),p)==1
           for p in range(2,331))
```

## 2. Every optimal wheel phase really lifts

Write $W=55440$. Require exclusion of **all** prime guards with doubling order dividing W, regardless of prime size. Of the two offset patterns above, each has 42 base phases modulo W. Their intersection has 28 phases. Thus 56 phases occur in total. On each phase we keep **every allowed alternative at once**, thus six entries on the intersection.

Every one of the 56 phases has a simultaneous lift $n=r+jW$ with $0\le j\le8032$ on which all marked terms

* avoid all primes up to **10,000,000**, without restricting their orders,
* still avoid every prime whose order divides W, and
* are pairwise coprime **within the packet**.

For example $r=30358,j=15$ gives $n=861958$ with both choices for 55459. Each lift repeats on an infinite arithmetic progression. Indeed write the terms as $1+a_i2^n$. A common prime of two must divide $a_i-a_h$. For each nonzero difference d in absolute value the exact gcd of that pair is $\gcd(1+a_i2^n,d)$ since the terms are odd. Include the orders of 2 at all odd prime divisors of these differences in the common translation period, along with W and the small prime periods. This also proves a general packet lifting rule: the extra pairwise-coprimality condition is itself a finite guard system independent of n.

**Replay.** Continue the first Python block. The mask bits refer to 21181 at +22, 22699 at 0, 24737 at +9, 55459 at 0, 55459 at +12, 67607 at +13. Thus 47 keeps only the first alternative and 55 only the second. The gcd against $2^W-1$ is the exact all-orders test from the earlier wheel, applied here to the joint window, not five marginal counts.

```python
# Continue after first Python check
from collections import Counter
W=55440
C=(21181<<22,22699,24737<<9,55459,55459<<12,67607<<13)
M=(1<<W)-1
J=[275,98,68,39,121,2792,433,3512,430,1572,1102,2450,755,654,5331,75,531,54,967,428,477,1118,992,263,4080,685,775,181,381,1662,15,710,255,3841,1371,782,559,2500,2656,114,7205,1116,3893,169,959,724,8032,24,256,244,557,1146,1407,78,226,207]
mask={}
for r in range(118,W,360):
    m=sum(1<<i for i,a in enumerate(C) if gcd((a<<r)+1,M)==1)
    if m in (47,55,63): mask[r]=m
assert Counter(mask.values())=={47:14,55:14,63:28}
assert len(mask)==len(J)
with open("packets.txt","w") as out:
    for (r,m),j in zip(mask.items(),J):
        n=r+W*j
        for i,a in enumerate(C):
            for h,b in enumerate(C[:i]):
                if (m>>i)&(m>>h)&1:
                    d=abs(a-b)
                    assert gcd(a*pow(2,n,d)+1,d)==1
        print(n,m,file=out)
print("packet data OK")
```

Compile the following C++17 check with assertions enabled and give it packets.txt on standard input. Products fit in unsigned 64 bits: the largest coefficient is less than 9·10¹⁰ and each residue below 10⁷. Trial here means a direct test modulo every odd prime up to the cap, from an Eratosthenes sieve.

```cpp
#include <cassert>
#include <cstdint>
#include <iostream>
#include <vector>
using namespace std;
using U=uint64_t;
int main(){
    const U A[]={21181ULL<<22,22699,24737ULL<<9,55459,55459ULL<<12,67607ULL<<13};
    constexpr int B=10000000;
    vector<bool> composite(B+1);
    vector<int> primes;
    for(int i=2;i<=B;i++) if(!composite[i]){
        if(i!=2) primes.push_back(i);
        if(i<=B/i) for(int j=i*i;j<=B;j+=i) composite[j]=true;
    }
    int t,mask,rows=0;
    while(cin>>t>>mask){
        for(int p:primes){
            U z=1,b=2;
            for(int j=t;j;j>>=1,b=b*b%p) if(j&1) z=z*b%p;
            for(int i=0;i<6;i++) if((mask>>i)&1)
                assert((A[i]*z+1)%p!=0);
        }
        rows++;
    }
    assert(rows==56 && primes.size()==664578);
    cout<<"PASS\n";
}
```

The two blocks were run on the displayed data. The lower bound on span for actual prime witnesses is unconditional because every term is larger than 331. The upper construction is for finite avoidance, **not** primality. A method forcing five prime terms in one such packet would be much stronger than needed for minimality, which allows completely independent exponents.

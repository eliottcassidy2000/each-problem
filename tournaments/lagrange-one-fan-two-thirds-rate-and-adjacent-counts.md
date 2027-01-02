# A single rooted fan hides a two-thirds-rate Hamilton spectrum and consecutive pairs

For every sufficiently large n there is **one** rooted, unlabelled even-graph shadow in the [fixed-spine convention](https://github.com/eliottcassidy2000/each-problem/blob/4170ca1633e239bf95ff53ec218bf80e6a3213f1/tournaments/even-graph-smoothing-confluence-and-single-triangle-H-spectrum-20270102.md) which smooths to empty and conceals at least
$$
\Omega(2^{2n/3}/n^2)
$$
**distinct individual Hamilton path counts on strong tournaments**. Within that same shadow, exponentially many disjoint pairs differ by exactly two, the smallest possible gap. With a different fan size one can get $2^{\lfloor(n-2)/2\rfloor-4}$ disjoint pairs at each $n\ge10$. Neither bound says all odd numbers occur.

## 1. One cut and two integers

Take m=n−1 increasing base vertices, append the apex, and let bit $w_i$ say the apex beats base vertex i. Start with 1 and end with 0, so the spine and closing arc give a Hamilton cycle. A one-bit in position i (zero based) adds the triangle $(0,i+1,m)$ over GF(2). At fixed weight the shadow is always the same fan: all leaves see 0 and m, the hub edge occurs iff the weight is odd, and the unused vertices are isolated. Smoothing the leaves toggles that last edge to zero.

Use $C(w)=H(w)-1$. For completeness the [weighted inversion formula](https://github.com/eliottcassidy2000/each-problem/commit/6e0b5282010bb8e3d25deed46c7e03be6c6e84c1) counts every 1 before a 0 at distance d with weight $2^{d-1}+[d=1]$. To see it, split the increasing base into the portions before and after the apex. In the inverted case the two points next to the apex force all outside positions and leave the d−1 interior points free. Conventional insertions contribute one plus the number of adjacent 10s. In particular $0\le C(w)<2^{|w|}$ since each path is determined by its before-set. Reversing and complementing, denoted by a star, preserves C.

For a fixed bit length r let $[x]$ denote the binary word of x, padded on the left. Let $L=2^r$. Choose odd $x,y$ strictly between $L/2$ and L. For $g\ge1$ make the fan
$$
 w(x,y)=[x]\;0^g\;[y-1]^*.
$$
It starts with 1 and ends with 0. If x and y have equal popcount the weight is exactly $r+1$, since subtracting one from odd y removes one bit. By [concatenation](https://github.com/eliottcassidy2000/each-problem/commit/55a9750987472399488ef6bc12c44d1076626a12) or directly summing the crossing inversions,
$$
 H(x,y)=2^gxy + 2 + C([x])+C([y-1])-x. \tag{1}
$$
Indeed the left block contributes crossing weight $x(2^g-1)$ into the zeros and $2^g x(y-1)$ into the right block. The last bit of x adds the adjacent bonus one at the first zero. The remaining constant one is from H itself.

## 2. One count, not differences of probes

Set $r=\lfloor(n-4)/3\rfloor$ and $g=n-1-2r\ge r+3$. The error after $2^gxy$ in (1) has absolute value below $2L$ for $r\ge4$. Thus rounding $H/2^g$ to the nearest integer gives **the exact product**. It need not give the ordered factors.

There are $M=\sum_j\binom{r-2}j^2=\binom{2r-4}{r-2}\gg L^2/\sqrt r$ ordered choices with equal popcount. The number of quadruples $xy=x'y'$ in the entire positive box of side L is at most $2L^2(1+\log L)$. Indeed write $x/x'=y'/y=a/b$ in lowest terms. At $s=\max(a,b)$ there are at most $2s$ reduced ratios, and at most $(L/s)^2$ choices of the two scale factors. Sum over s. By Cauchy–Schwarz the restricted choices give at least
$$
\frac{M^2}{2L^2(1+\log L)}\gg \frac{2^{2r}}{r^2}
$$
distinct products, hence at least this many H values. The argument does not rely on independence of the two ends, nor on an unproved multiplication-table heuristic.

## 3. A movable low part with the high product fixed

For odd $z=2a+1$, appending 1 to the binary word for a adds no inversion, while appending 0 adds $a+(a\bmod2)$. Thus
$$
 C([z])-C([z-1])-z=-3a-1-(a\bmod2).
$$
The difference $H(x,y)-H(y,x)$ is the difference of these expressions at x and y. Take $x\equiv3\bmod8$ and $y=x+2$. The endings 011 and 101 have the same weight; a is odd for x and the next a is even for y. Consequently
$$
 H(x,x+2)-H(x+2,x)=2
$$
for **every** spacer length $g\ge1$. Only four apex comparisons change. The common product is preserved before rounding, not just asymptotically. The original one-sided sum of binary place values is not preserved; that sum alone would determine the whole word.

For $r\ge4$ there are $2^{r-4}$ choices. Successive x differ by eight, so the leading terms differ by $2^g(16x+80)$, greater than the full possible error spread. Hence the pairs are disjoint. The long spacer gives the pairs inside the two-thirds-rate shadow. Taking $r=\lfloor(n-2)/2\rfloor$, hence g=1 or 2, gives the larger family of pairs alone. Example for r=4, g=1: words 101101100 and 110101010 give 289 and 287.

All directed cycles touch the apex. Thus the two counts in each pair also realize adjacent odd-cycle **counts**, since the number of odd cycles equals $(H-1)/2$ (choose an even subset of the interior of each inversion). This is a local gap statement, not a density theorem; the [one-apex ceiling](https://github.com/eliottcassidy2000/each-problem/commit/f9a4212a8638600aad1962868f456de8d27f4453) still applies.

## Exact replay

Python 3. Independent last-vertex DP checks all 255 trimmed words of lengths 2 through 9 and the displayed pair. The arithmetic tests check 87,376 product reads and 20,475 gap pairs. At r=10 with g=13 there are 6,516 distinct products and 12,869 distinct H values among 12,870 equal-weight inputs: the product lower bound deliberately ignores further separation.

```python
from itertools import product
def bits(x,r): return format(x,'0%db'%r)
def rc(w): return w[::-1].translate(str.maketrans("01","10"))
def word(x,y,r,g): return bits(x,r)+'0'*g+rc(bits(y-1,r))
def C(w):
    S=s=0; prev=0
    for b in map(int,w):
        if not b: s+=S+prev
        S=2*S+b
        prev=b
    return s
def Hdp(w):
    m=len(w); n=m+1
    edges=[[] for _ in range(n)]
    for i in range(m):
        edges[i].extend(range(i+1,m))
        if w[i]=='1': edges[m].append(i)
        else: edges[i].append(m)
    dp=[[0]*n for _ in range(1<<n)]
    for i in range(n): dp[1<<i][i]=1
    for S in range(1,1<<n):
        for i,a in enumerate(dp[S]):
            if a:
                for j in edges[i]:
                    if not (S>>j)&1: dp[S|1<<j][j]+=a
    return sum(dp[-1])
cnt=0
for m in range(2,10):
    for mid in product("01",repeat=m-2):
        w='1'+''.join(mid)+'0'
        assert Hdp(w)==1+C(w)
        cnt+=1
print('DP',cnt)
allpairs=0
for r in range(4,11):
    L=1<<r
    g=r+3
    products=set(); hits=set()
    for x in range(L//2+1,L,2):
        for y in range(L//2+1,L,2):
            w=word(x,y,r,g)
            h=1+C(w)
            assert h==2**g*x*y+2+C(bits(x,r))+C(bits(y-1,r))-x
            assert (h+(1<<(g-1)))>>g==x*y
            if x.bit_count()==y.bit_count():
                assert w.count('1')==r+1
                products.add(x*y);hits.add(h)
            allpairs+=1
    print('r,products,H',r,len(products),len(hits))
print('spacer tests',allpairs)
pairs=0
for r in range(4,16):
    for g in (1,2,3,4,r+3):
        last=0
        for x in range((1<<(r-1))+3,1<<r,8):
            u,v=word(x,x+2,r,g),word(x+2,x,r,g)
            h,j=1+C(u),1+C(v)
            assert u.count('1')==v.count('1')==r+1
            assert h==j+2 and j>last
            assert sum(a!=b for a,b in zip(u,v))==4
            if r==4 and g==1: print('example',u,h,v,j,Hdp(u),Hdp(v))
            last=h; pairs+=1
print('gap-two pairs',pairs)
```

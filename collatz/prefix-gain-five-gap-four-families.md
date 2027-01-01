# Prefix gain changes the leading Collatz collision from gap two to gap four

In the [unrestricted equal-clock count](https://github.com/eliottcassidy2000/each-problem/commit/f3a89e9e1ff6e5ded71956bf0e7c744e0313b91d) almost every colliding pair at sparse excess comes from the four-extra core. Here require **every prefix on both routes to have multiplicative gain at least one**. A different leading law results. The finite replay below independently checks the twelve-extra threshold and adds a necessary off-diagonal carry test.

## Statement

Use $r$ accelerated odd steps, with $e$ extra halvings ($r+e$ total shortcut steps). Encode each word by its nondecreasing extra positions $1\le t_1\le\cdots\le t_e\le r$. The prefix condition is exactly
$$3^{t_i}\ge2^{t_i+i}\quad(1\le i\le e),$$
since gain increases at odd shortcuts and falls at even ones. Call such words legal. A pair consists of distinct legal words with a common odd endpoint, unordered, with the given clocks. Depth of first join means the earliest common state at equal cumulative odd and halving counts after whole accelerated steps. It is the last index where the valuations differ.

There are no pairs below twelve extras. At twelve the exact pair count for $r\ge28$ is $5r-88$.

Uniformly for $12\le e\le c r^{3/7}$, c a sufficiently small absolute constant, as $r\to\infty$, write $\eta=e/r$ and $M=\binom{r+e-11}{e-11}$. Then:

* The pair count is $5M(1+O(\eta))$.
* The fraction of legal words admitting a legal partner is
$$10\,\frac{e(e-1)\cdots(e-10)}{r^{11}}\,(1+O(\eta)).$$
Of these ambiguous words, all but an $O(\eta)$ fraction have exactly one partner and the corresponding starts differ by **four**.
* For a uniformly chosen pair the first join depth J satisfies $J/r\Rightarrow\mathrm{Beta}(1,e-11)$ at fixed e. If e tends to infinity in the indicated range, $(e-11)J/r$ tends in law to a mean-one exponential.

The probabilities are on finite word banks. This is a necessary gain test, not a sufficient condition for a least-score escape, nor an assertion that a specified integer trajectory is typical.

## 1. The finite certificate

By the [extra-position identity](https://github.com/eliottcassidy2000/each-problem/commit/b8225f922f4f22685f8eaa4ddbfcd5003c86af5d) two equal-clock words pair precisely when the difference of
$$B=\sum_i 2^{i-1}(2/3)^{t_i}$$
is integral. Indeed the normalized affine constant differs from B by a term depending only on the clocks. Any common allowed odd endpoint class modulo $2\cdot3^r$ supplies positive integer starts for sufficiently large endpoints; the absolute difference of the two B values is their separation.

Read positions from high to low. With remaining counts a,b and carry h, choose new remaining counts $u\le a,v\le b$. The next carry is
$$h'=2(h+2^a-2^u-2^b+2^v)/3.$$
Require it integral. This is Horner evaluation: a denominator of three introduced at a step cannot disappear under subsequent integral additions and multiplications by $2/3$. Before processing position k require $3^k\ge2^{k+\max(a,b)}$. This is necessary even if neither word spends a mark there, and sufficient when tested at each position. Terminal counts must both vanish and $h>0$ orients the pair. Different equal-clock words cannot have identical B: the same affine map and common endpoint would force identical starts and hence identical itineraries.

Use a common dividing level 20 since at position 21 all counts at most 12 are allowed. On levels above 20, remove the idle self-loops at zero carry. There is no other cycle: counts decrease on paid steps and an unpaid nonzero carry contracts. Each path with m nonloop high transitions and s visited zero states (including the state where one enters the low part) contributes $z^m/(1-z)^s$ to the depth series with depth measured **above 20**. The low part is counted by 20 exact guarded transitions.

The code certifies:

1. Starting at $(a,b,0)$ with both counts at most ten, **even if unequal**, no path ends with positive carry. By symmetry none ends with negative carry either. This applies also to shorter depths, by padding at the top with zero placements. The same holds for $(11,11,0)$.
2. From $(12,12,0)$ the series in excess depth is
$$\frac{3z^2+10z^3+5z^4+z^6+z^8}{1-z}
  +\frac{2z^2+3z^3}{(1-z)^2}.$$
At depths below 21 twelve extras are impossible. This gives five pairs at 22 and $5r-88$ for $r\ge28$.
3. Starting with $(11,10,0)$ on the bottom 21 positions, five solutions have positive carry. They all have carry 4 and ten distinct individual position lists.

## 2. Why higher fresh budgets lose another power

A fresh core ends in different valuations. Every pair factors uniquely into such a core with budget K and a common suffix. A return from zero carry to zero carry using at least one mark must spend marks on **both** sides: the two sums of positive powers must coincide. Each such segment therefore costs at least one mark per side.

For a fresh core let L count the visited zero states after the first step, with repeated idle loops suppressed. By part 1, the remaining counts at the last such state have maximum at least eleven. Thus $L\le K-11$. For $K>12$ we have the strict improvement
$$L\le K-12.$$

Indeed equality in the first bound would give at least two segments between zeros, with one side spending exactly one mark in **every** segment. Call it the first side. Suppose a segment starts with counts $a\ge b$, spends one on the first side at position t, and spends j marks on the second, the smallest position being v. Vanishing of the net carry says the first term $2^{a-1}(2/3)^t$ equals their sum. The term with the least index on the second side uniquely has smallest 2-adic valuation, even when positions tie. Hence
$$v=t+a-b+j-1.$$
The ratio of the second sum to the first is at most
$$2^{1+b-a}(1-2^{-j})(2/3)^{a-b+j-1}.$$
For $a>b$ this is strictly below one. Starting tied, one mark each would require identical positions, contradicting freshness in the first segment. Thus the first segment must spend at least two on the second side, leaving $a>b$ at the start of the next one. This is impossible.

The [forced-idle estimate](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/hadamard-collatz-forced-idle-growing-budget-and-joint-triple-checks.md) bounds the number of loop-erased cores by $(CK)^K$. Ignoring legality for loop lengths only enlarges the count. Thus at depth j and $K\ge13$ the legal fresh count is at most
$$(CK)^K\binom{j+D}{D},\qquad D=\min(K-13,\lfloor(K-2)/4\rfloor),$$
using also the [unrestricted seam bound](https://github.com/eliottcassidy2000/math/commit/037572256010ca52de613969235a0eb5049f2408). When L is zero take one choice. Here only loop-erased paths admitting some legal lengths are used.

The common suffix has $e-K$ extras. Even ignoring its gain guard, convolution over j bounds the contribution by
$$(CK)^K\binom{r+e-K+D+1}{e-K+D+1}.$$
Dividing by M costs at most $(CK)^K\eta^{K-12-D}$ by canceling factorials. The exponent is at least one for $13\le K<18$, and at least $1+3(K-18)/4$ thereafter. For $e\le c r^{3/7}$ choose c so $Ce\eta^{3/4}\le1/2$. The tail is bounded by $\eta\sum_{K\ge18}(CK)^{18}2^{18-K}=O(\eta)$. This is a bound on *all* larger fresh budgets after adding their suffixes.

## 3. The five dominant families

To each of the five bottom lists in part 1 append a mark at $j-1$ on the first side and two marks at j on the second, for any $j\ge23$. They balance exactly because $2^{11}(2/3)^{j-1}=(2^{10}+2^{11})(2/3)^j$. They are legal and fresh. The five families are a matching even after arbitrary common suffixes: the first 21 positions identify the side and template, and the twelfth mark then identifies j. The core has gap four and suffixing does not change that displacement. All other fresh twelve-budget pairs occur at only finitely many j: the difference of successive all-pair counts at budget twelve is exactly the fresh count, since a common final valuation can only have zero extras by the lower threshold. It is five for $j\ge29$. Those finitely many other cores, after arbitrary suffixing, contribute $O(M\eta)$ (one fewer free index).

For one dominant family and $b=e-12>0$, before the suffix guard, the count is $\binom{r-23+b}{b+1}=M(1+O(\eta))$ by summing weak compositions. For $b=0$ it is $r-22$, with the same estimate. More explicitly the free-index register is the weakly increasing list
$$j,\quad t_{13}-1,\ldots,t_e-1$$
in $[23,r-1]$ when $b>0$. If the h-th suffix mark violates the gain bound, then its position is less than $(12+h)/\log_2(3/2)$. The first $h+1$ free indices therefore lie in a range of length $O(h+1)$. There are at most $C_1^{h+1}$ weakly increasing prefixes there; after fixing them the remaining count divided by the original unrestricted count is at most $(C_2 e/r)^{h+1}$ by the binomial ratio. Summing over $h\ge1$ loses $O(\eta^2)$. The same argument on the original e positions, with threshold $h/\log_2(3/2)$, loses only $O(\eta)$ of the $\binom{r+e-1}{e}$ words. This proves both counting claims by the matching property, since each exceptional pair spoils at most two incidences.

The first free index is the minimum of the weakly increasing list. For $b>0$ its tail at $j\ge23$ is $\binom{r-j+b}{b+1}/\binom{r-23+b}{b+1}$, before an $O(\eta)$ total variation error. For $b=0$ use the uniform list of j. Taking the product of the $b+1=e-11$ ratios gives the two claimed limits.

## Exact replay (Python 3)

```python
from functools import lru_cache
def ceiling(e):
    k=0
    while 3**k<2**(k+e): k+=1
    return k
@lru_cache(None)
def suffix(a,b,h,k):
    if k==0:return int(not a and not b and h>0)
    if max(a,b)>0 and 3**k<2**(k+max(a,b)):return 0
    return sum(suffix(u,v,2*g//3,k-1) for u in range(a+1) for v in range(b+1) if (g:=h+(1<<a)-(1<<u)-(1<<b)+(1<<v))%3==0)
def calculate(e):
    from collections import Counter
    l=ceiling(e)-1
    @lru_cache(None)
    def high(a,b,h):
        poly=Counter()
        z=suffix(a,b,h,l)
        if z:poly[0,int(h==0)]=z
        for u in range(a+1):
            for v in range(b+1):
                g=h+(1<<a)-(1<<u)-(1<<b)+(1<<v)
                if g%3 or (a,b,h)==(u,v,2*g//3):continue
                for (m,s),n in high(u,v,2*g//3).items():
                    poly[m+1,s+int(h==0)]+=n
        return poly
    return high
T=calculate(12)
for a in range(11):
    for b in range(11):assert not T(a,b,0)
assert not T(11,11,0)
assert T(12,12,0)=={(3,1):10,(4,1):5,(2,1):3,(3,2):3,(2,2):2,(8,1):1,(6,1):1}
def gen(a,b,h,k,A,B):
    if k==0:
        yield tuple(sorted(A)),tuple(sorted(B)),h
        return
    for u in range(a+1):
        for v in range(b+1):
            g=h+(1<<a)-(1<<u)-(1<<b)+(1<<v)
            if g%3==0 and suffix(u,v,2*g//3,k-1):
                yield from gen(u,v,2*g//3,k-1,A+[k]*(a-u),B+[k]*(b-v))
V=list(gen(11,10,0,21,[],[]))
assert len(V)==5 and all(h==4 for x,y,h in V)
assert len({a for x,y,h in V for a in (x,y)})==10
print("OK")
```

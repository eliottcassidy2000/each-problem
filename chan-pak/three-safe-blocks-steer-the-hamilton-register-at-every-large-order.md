# Three safe blocks steer the actual Hamilton register at every sufficiently large order

**Theorem.** Fix any odd modulus $m>1$. There is a family of strong tournaments, built from one triangle and three blocks of sizes 3, 5 and 6, whose two consecutive marked Hamilton path counts $(F,P)$ realize **every** primitive residue vector modulo $m$ at **every sufficiently large order**. Primitive here means $\gcd(F,P,m)=1$. Each realized input pair is coprime over the integers. Among encoding words of a given order the limiting distribution on these vectors is uniform, with exponentially small error for fixed $m$.

This gives simultaneous local control, not a realization of every odd integer. We classify the universally safe zero gaps, show that all possible odd gcd losses really occur, and produce a 74-site prefix for a compulsory seven-prime obstruction below. The arithmetic seed in the [earlier clock cover](https://github.com/eliottcassidy2000/each-problem/commit/708f2ab9a70668355d95ffaa2d4baa047d693f41) is the literal tournament seed.

## Physical encoding

Take a linearly ordered list of anchors $v_0,\ldots,v_j$, with $w_i\ge0$ ordinary spacer vertices between $v_{i-1}$ and $v_i$. Direct edges forward except that consecutive anchors point backward. The word starts empty; appending digit $w$ adds $w+1$ vertices. An initial digit 1 makes a triangle, and every further board is strong: there is a spanning cycle down the anchors and back up the spacer list. For each prefix let $F_j$ count directed Hamilton paths, and $F_{-1}=F_0=1$.

For completeness, the [odd-cycle packing rule](https://github.com/eliottcassidy2000/proven-conjectures/commit/4e644f541ca493ee7fbd16d49e8c4891be14cb5c) follows in the ring of commuting square-zero vertex variables. With their diagonal $X$, adjacency $A$, all-ones matrix $J$, the path series including the empty path is
$$1+\mathbf1^t(I-XA)^{-1}X\mathbf1
=\frac{\det(I-XA+XJ)}{\det(I-XA)}
=\frac{\det(I+XA^t)}{\det(I-XA)}.$$
In the last determinant numerator factor off $I+X$ using $J-A=I+A^t$ and $X^2=0$; its determinant supplies unused vertices. The log of the final ratio is twice the sum of odd directed cycle monomials, since square-zero variables kill repeats and transpose preserves trace weights. Thus the full coefficient counts disjoint odd-cycle packs weighted by 2 per cycle.

A cycle uses a contiguous interval of anchors $v_i,\ldots,v_j$ and some of their intervening spacers. Each cut between its extremes has just one possible backward edge, so the entire descending anchor chain is mandatory; the return path goes forward through the selected spacers. With $W=w_{i+1}+\cdots+w_j$, the weighted odd choices count $2^W$ if $W>0$, and $1+(-1)^{j-i}$ otherwise (also correct for adjacent anchors with no spacers). The rest of a pack lies on earlier anchors if we select its rightmost cycle. Write
$$ S_j=\sum_{i<j} F_{i-1}2^{w_{i+1}+\cdots+w_j},\qquad C_j=F_j-F_{j-1}-S_j,\quad S_0=C_0=0.$$
Then $C_j$ is exactly the alternating correction from intervals with zero spacers. So $S_{j+1}=2^w(F_{j-1}+S_j)=2^w(F_j-C_j)$, and $C_{j+1}=-(F_{j-1}+C_j)$ for $w=0$, zero otherwise. On $(F,P,C)=(F_j,F_{j-1},C_j)$, starting from $(1,1,0)$, the two rules are
$$ M(F,P,C)=(2F-P-2C,F,-P-C),\quad W_w(F,P,C)=(F+2^w(F-C),F,0)\quad (w>0).$$

As a separate finite check I counted paths directly by subset and last vertex for all 422 words with at most seven digits in $\{0,1,2,3\}$ and order at most 10. All agree with the recurrence.

## Safe and unsafe gaps, including all lengths

From a primitive pair after a positive digit ($C=0$), insert $k$ zeros, obtaining $(F_k',P_k',C_k')$, then a positive digit. Both path counts are odd, hence the new gcd is exactly $\gcd(F_k',C_k')$. The matrix $R_k$ from $(F,P)$ to $(F_k',C_k')$ uses rows 1 and 3 and columns 1 and 2 of $M^k$. Its integer content is one: otherwise modulo some prime two independent rows of an invertible matrix would lie on the third axis. Thus its Smith diagonal is $1,|D_k|$ where $D_k=\det R_k$.

As in the [two-reset compiler](https://github.com/eliottcassidy2000/each-problem/commit/5fe74b24eeaf92df0d0103ea0bfbf559c67fdadd), exterior squaring gives the reciprocal characteristic polynomial, here
$$ D_{k+3}=-D_{k+2}-D_{k+1}+D_k,\quad (D_0,D_1,D_2)=(0,-2,3).$$
Thus $D_k=-T_{-k-4}$ for bilateral Tribonacci $T_0=0,T_1=T_2=1$. The [jet minor](https://github.com/eliottcassidy2000/each-problem/commit/6cf8a02b56cd640fe81b546132dfa22ed4a5dc8e) at gap $k+1$ specializes to the very same determinant, though formal jet precision is a different question.

* Zeros are exactly $k=0,13$ by the bilateral zero theorem, or the elementary calculation below. The former repeats $F$ as a factor; the latter gives $(F_{13}',C_{13}')=(47,-9)(56F-9P)$, with $F\ge P>0$.
* A nonzero determinant has no odd prime divisor **exactly at $k=1,3,4,5$**. This is a direct application of [Alahmadi–Luca, JIS 26 (2023), Theorem 2, p. 2](https://cs.uwaterloo.ca/journals/JIS/VOL26/Luca/luca52.pdf#page=2): every power of two in absolute value is a product of copies of $2!$ (use $1!$ for 1). The only allowed indices $\le-4$ are $-5,-7,-8,-9$, and the four determinants are $-2,-1,-4,8$.
* If $D_k\ne0$, **every divisor of its odd part**, including 1, is attainable as the exact next gcd at all sufficiently large input orders. Indeed the gcd divides $D_k$ by the adjugate. In Smith coordinates modulo the odd part $m$ prescribe $(d,1)$ for any $d\mid m$. The resulting gcd with $m$ is $d$, and the integral gcd is odd. Invert the coordinate change and apply the steering theorem below; $m=1$ needs no steering. So the above list is exhaustive even when restricting to reachable primitive inputs, not just formal vectors.

## Steering with no parity obstruction

Start at the triangle $(3,1,0)$. Use a block consisting of $k$ zeros then digit 1 for $k=1,3,4$. The respective matrices on the pair are
$$ A=\begin{pmatrix}6&-1\\2&-1\end{pmatrix},\quad
 B=\begin{pmatrix}20&-3\\6&-1\end{pmatrix},\quad
 J_*=\begin{pmatrix}37&-6\\11&-2\end{pmatrix},$$
with determinants $-4,-2,-8$, physical costs $3,5,6$. Every block preserves integral primitivity. Work modulo $m$. The positive semigroup is a group since it consists of permutations of a finite set. With $L(t),U(t)$ unit lower and upper shears, direct multiplication gives
$$ B^{-1}J_*=2L(1/2),\qquad A^{-1}BJ_*^{-1}A=\tfrac12 U(1/4).$$
Thus projectively we have all shears, since 2 is a unit. Shears generate $\mathrm{SL}_2$ over $\mathbb Z/m$: a shear makes the top entry of a primitive column a unit by avoiding at most one value at each prime and using CRT, then eliminate below; unit diagonal pairs are shear products since $U(u)L(-1/u)U(u)$ is antidiagonal with entries $u,-1/u$.

In particular the projective reflection $R=\operatorname{diag}(-1,1)$ is available: $2RA^{-1}$ has determinant one. Conjugation by any scalar multiple of $R$ negates each shear parameter. Taking commutators with the displayed scaled shears therefore gives the **unscaled** $L(-1),U(-1/2)$, generating the full special linear group. This proves transitivity on primitive vectors, not merely on lines.

For the order constraint let $d$ be the gcd of costs of positive words returning the initial vector to itself. Every positive identity word costs zero modulo $d$. The costs therefore define a group homomorphism to $\mathbb Z/d$: append a common positive inverse to compare two words with identical matrix. Commutators have cost zero, so all special linear matrices cost zero. After each generator we can restore the initial vector by such a matrix. Thus $d$ divides 3, 5 and 6, hence $d=1$. A finite selection of return costs already has gcd one, so concatenation fills all sufficiently large orders. In particular both parities work **without singleton padding**.

For the frequency statement put a weighted directed edge of each cost out of every primitive vector to its corresponding image and subdivide into unit edges with private interior vertices. The finite graph is strongly connected and aperiodic by the preceding proof. The initial-to-terminal path counts at length $n-3$ have the Perron asymptotic with exponentially small relative error. On the original vertices the left Perron vector is constant: the eigenvalue $\lambda>1$ solves $\lambda^{-3}+\lambda^{-5}+\lambda^{-6}=1$, each block permutes those vertices and the intermediate weights propagate by $\lambda^{-1}$ per edge. Thus the limiting terminal vector is uniform for uniform fixed-size words, not necessarily for uniform isomorphism classes. For example a fixed odd prime $p$ divides $F$ with limiting probability $1/(p+1)$, independently over a fixed finite set by CRT.

## Two physical seven-prime barriers

Write a string of digits from $1,3,4,5$ for blocks of that many zeros followed by 1, always after the initial triangle. Append one extra zero to the block prefix, then an **arbitrary** positive digit $w$, then $k$ zeros and any positive digit. Take $N=3\cdot5\cdot7\cdot13\cdot19\cdot37\cdot73=70050435$.

|block prefix|vertices before extra zero|$k$|$(F-C)/F$ mod $N$ just before $w$|
|---|---:|---:|---:|
|414454344351141|81|1678382160|78557|
|351511144434311|74|26977440|36681487|

In **both** examples, for each of the seven primes the next gcd is divisible by that prime exactly when it divides $1+78557\cdot2^w$. Those seven conditions together cover every $w$ but each is individually avoidable. Thus the obstruction survives as a permanent factor in every extension. In the first example the value immediately after $w$ is already covered. The second changes the input ratio to account for rotation of the bad line under $M^k$; it does not need $M^k$ to be scalar. The replay tests all 36 exponent classes, not an asymptotic sampling. The construction explains why controlling the whole prefix is stronger than changing one final positive digit. It gives neither a prime-value theorem nor minimality of 78557 as a Sierpiński number.

~~~python
from math import gcd,prod
primes=[3,5,7,13,19,37,73]
N=prod(primes)
def Z(v):
    a,b,c=v
    return 2*a-b-2*c,a,-b-c
def W(v,w):
    a,b,c=v
    return a+(a-c)*2**w,a,0
def state(s):
    v=W((1,1,0),1)
    for j in s:
        for _ in range(int(j)):v=Z(v)
        v=W(v,1)
    print(3+sum(2+int(j) for j in s),v)
    assert gcd(*v)==1
    a,b,c=Z(v)
    assert gcd(a,N)==1
    return a,b,c
def check(s,k,coeff):
    v=state(s)
    assert (v[0]-v[2]-coeff*v[0])%N==0
    for p in primes:
        assert pow(2,36,p)==1
    def mul(A,B):
        return [[sum(x*y for x,y in zip(r,c))%N for c in zip(*B)] for r in A]
    M=[[2,-1,-2],[1,0,0],[0,-1,-1]]
    T=[[1,0,0],[0,1,0],[0,0,1]]
    while k:
        if k&1:T=mul(T,M)
        M=mul(M,M);k//=2
    print(T)
    for w in range(1,37):
        x,y,z=W(v,w)
        (a,),(b,),(c,)=mul(T,[[x],[y],[z]])
        assert all((a%p==c%p==0)==((1+78557*2**w)%p==0) for p in primes)
        assert gcd(a,c,N)>1
check("414454344351141",1678382160,78557)
check("351511144434311",26977440,36681487)
~~~

## Elementary zero check

Extend $D$ backwards. Let $V$ be its unimodular recurrence matrix. Since $V^4=I$ mod 2, $V^8=I$ mod 4. In the falling-factorial expansion of $D_{8q+r}$ the coefficient of $(q)_j$ is $\Delta_8^j D_r/j!$, with 2-adic valuation at least $2j-v_2(j!)\ge j+1$ for $j\ge1$. This follows by expanding $(I+(V^8-I))^q$ and converges also at negative integer $q$.
For $r=0,4$ the constant and linear coefficients are $(0,20),(-4,-52)$, respectively. After dividing by four the reductions are $q,q+1$, with exact roots $0,-1$. For $r=5$ the first three coefficients are $8,-8,-520$; after dividing by eight the reduction is $1+q^2$, with exact roots $\pm1$ from $D_{-3}=D_{13}=0$. Factoring the indicated monic linear or quadratic polynomial leaves a unit at every integer: divide finite truncations, whose remainders tend to zero by evaluation at the root(s), and whose quotients are 1 mod 2. For $r=1$ the constant has valuation one and all other coefficients higher; remaining classes are odd. Thus with $v=v_2$ and $v(0)=\infty$,
$$v(D_k)=\begin{cases}v(k)+v(k+4)-3& k\equiv0\pmod4,\\ v(k-13)+v(k+3)-3& k\equiv1\pmod4,\\0&\text{otherwise}.\end{cases}$$
This gives the zero assertion without any analytic lower bound; it does not by itself classify the powers of two.

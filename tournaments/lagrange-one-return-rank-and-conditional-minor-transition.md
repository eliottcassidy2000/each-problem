# A single return across two tournaments: exact interaction rank and the full three-chord sign test

In the spirit of the [S28 mixed-chord questions](https://github.com/eliottcassidy2000/math/commit/2960a2a515c189c0129a5383eb2e3c42eab00f24), write H for the number of directed Hamilton paths. The distinction here is between a **mixed difference** of H and a **minor** of four H values. The latter can have either sign even with disjoint marked endpoints. The key is an exact low-rank formula valid on arbitrary tournaments, not just on a transitive baseline.

## 1. The one-return law, including a common-end fan

Start with an ordered sum $L\to C\to R$ with $L\to R$, allowing C empty. Fix $p\in L$ and a nonempty set $Q\subset R$. Reverse each arc between p and Q, and no other cross-arc. Use these counts:

* $U_L(p)$ counts ordered two-path covers of L in which the second path starts at p; the first may be empty. Write $E_L(p)$ for spanning paths ending at p.
* $V_R(Q)$ counts ordered two-path covers of R whose first path ends in Q; the second may be empty. Write $S_R(Q)$ for spanning paths starting in Q.
* $D_C$ counts ordered two-path covers of C with either or both paths allowed empty. $H_\emptyset=D_\emptyset=1$.

Then
$$
H=H_L H_C H_R + U_L(p)D_C V_R(Q) - [C=\emptyset]E_L(p) S_R(Q).
$$

A path using no reversed arc is an ordinary concatenation unless it loses its direct forward seam from p into Q. Such a loss is possible only without a middle block. A path using a return uses exactly one, since all returns enter p. Its unique order is
$$L_1,C_1,R_1,\quad L_2,C_2,R_2,$$
where the last vertex of $R_1$ is the return source and the first vertex of $L_2$ is p. Only those two pieces must be nonempty. No other contact can touch p from L to R, so the three cover choices are independent. This proves the identity. Reversing all arcs gives the common-source version.

Across **arbitrary lists** of left and right inputs (including their marks), with C fixed, the count matrix has rank at most two if C is present and three otherwise. Both bounds are sharp: take singleton Q, the right inputs dual to the left, and on the left a transitive triple with p in positions 1,2,3. The three columns $(H,U,E)$ have rows $(1,4,0),(1,2,0),(1,1,1)$, so are independent. The right columns are identical under duality. A nonempty C gives a positive weighted Gram matrix of the first two columns; removing C gives the invertible three-column form with signs $+,+,-$.

For a nonempty middle block divide by $H_L H_R$. The normalized matrix is $H_C+D_C(U_L/H_L)(V_R/H_R)$. Thus *all* two-by-two minors become nonnegative by sorting the two sides by those respective ratios. Their signs in any given orders depend only on the two ratio differences, not the size or internal structure of C.

## 2. Three disjoint chords, with a variable background

Start with all arcs forward in integer order. Let $x=(a,b)$ and $y=(c,d)$ be two separated chords with $a<b<c<d$, and $z=(p,q)$ a third, $p<q$. All six labels are distinct; each chord spans at least two steps. Write $H_{ij}(t)$ for the expected Hamilton count with x,y reversed according to bits i,j and z independently reversed with probability $0\le t\le1$. Define
$$\Delta(t)=H_{00}(t)H_{11}(t)-H_{10}(t)H_{01}(t).$$
This is the minor of counts, **not** the expectation of a random minor. A positive sign means failure of log-submodularity.

* $\Delta(0)=0$. If $p>b$ or $q<c$, the minor is identically zero: a transitive cut separates one of x,y from the other two.
* Otherwise $p<b<c<q$. For all $t>0$ the sign is strictly positive, **except** in this one configuration:
$$c=b+1,\qquad p=b-1,\qquad q=c+1,\qquad p-a\ge2,\qquad d-q\ge2.$$
In that configuration the sign is positive below $t=3/4$, zero there, negative above. In particular for the literal reversal $t=1$, there is exactly one negative family and no zero in the bridging regime. This includes both placements where z encloses one or both complete old chords.

### Arm calculation

Take L through b, R from c onward and a transitive middle of $g=c-b-1$ sites. Put $A=2^{b-a-1}, B=2^{d-c-1}, Z=2^{q-p-1}$. The two arm counts are $1+iA,1+jB$ by assigning internal sites before or after the one backward edge. A forward spanning path through a nonconsecutive chord does not exist on the transitive arm, so no such path is lost.

On L write $U_L=U_0+iL_1$ and $E_L=iE$. Then $U_0=2^{b-p}$ and
$$
\begin{array}{c|c|c}
 &L_1&E\\\hline
p<a,\ w=b-a-1 &2^{a-p}(3^w-1)&0\\
a<p<b,\ h=p-a-1,\ v=b-p-1&2^{h+1}3^v-[h=0]&2^h.
\end{array}
$$
For $p<a$, either path may contain the backward step. The sites strictly between a,b have three choices (before the step, after the step, other path), and those between p,a have two. To subtract the old forward uses, the sites strictly between a,b must all be on the other path. For $a<p<b$, again the backward step may lie in either path. Sites between a,p have two choices, those between p,b have three. In the second path, if it contains the step, all intermediate sites below p assigned there must follow a. A lost forward use is possible only on the first path with $h=0$ and then there is exactly one. For a spanning path ending at p all sites between a,p can go on either side of the backward step and all sites above p except b must precede it. This gives E. The right arm has analogous data $(V_0,R_1,S)$ by applying the left recipe to $(-d,-c,-q)$.

Set $u=L_1/U_0,\ v'=R_1/V_0$. The law in §1, $D_C=2^g$, and $2^g U_0V_0=Z$ give
$$
H_{ij}(t)=(1+iA)(1+jB)+tZ(1+iu)(1+jv')-t[g=0]ijES.
$$
Consequently
$$
\Delta(t)=tZ(A-u)(B-v')-t(1+tZ)[g=0]ES.
$$
This factorization avoids a census of signed block orders.

In the enclosing case $u=(3^w-1)/2^{w+1}<A$ and $E=0$. In the crossing case
$$u/A\le\tfrac12(3/4)^v,\qquad E/A=2^{-v-1}.$$
Thus $E/(A-u)$ is at most $1/2$ for $v\ge1$, equals $2/3$ for $v=h=0$, and equals 1 for $v=0,h>0$. Apply the same statement on the right. Since $Z\ge4$, a product of ratios at most $2/3$ makes the minor strictly positive for all $0<t\le1$. The only remaining case that can subtract has no middle, both ratios 1 and $Z=4$. Then $\Delta(t)=tES(3-4t)$.

For instance on labels starting at zero, $(x,y,z)=((0,2),(3,5),(1,4))$ gives counts $5,9,9,17$ at full reversal, with minor 4. The first negative example $((0,3),(4,7),(2,5))$ gives $5,17,17,57$, with minor $-4$. Only the negative example has both exterior gaps nonempty.

## 3. Literal replay

The following checks every allowed separated pair and third chord through order ten by enumerating paths via subsets, not by the block formulas. Counts (negative, zero, positive) at n=6 through 10 are (0,0,1), (0,4,9), (1,32,42), (4,143,143), (10,469,396). The proof above covers all sizes.

```python
from itertools import combinations
def H(n,E):
    dp=[[0]*n for _ in range(1<<n)]
    for i in range(n):dp[1<<i][i]=1
    for S,h in enumerate(dp):
        for i,a in enumerate(h):
            if a:
                for j in range(n):
                    if S>>j&1:continue
                    if (i<j)^((min(i,j),max(i,j)) in E):
                        dp[S|1<<j][j]+=a
    return sum(dp[-1])
def arm(a,b,p):
    if p<a:
        w=b-a-1
        return 2**(a-p)*(3**w-1),0
    t,v=p-a-1,b-p-1
    return 2**(t+1)*3**v-(t==0),2**t
def test(n):
    E=[e for e in combinations(range(n),2) if e[1]>e[0]+1]
    count=[0]*3
    for (a,b),(c,d) in combinations(E,2):
        if b>=c:continue
        for p,q in E:
            if len({a,b,c,d,p,q})<6:continue
            A=1<<(b-a-1); B=1<<(d-c-1); Z=1<<(q-p-1)
            h=[H(n,{(p,q)}|({(a,b)} if i else set())|({(c,d)} if j else set()))
               for i in range(2) for j in range(2)]
            D=h[0]*h[3]-h[1]*h[2]
            if p>b or q<c: sign=0
            else:
                L,U=arm(a,b,p); R,V=arm(-d,-c,-q)
                g=c-b-1
                assert h==[(1+i*A)*(1+j*B)+(1<<g)*((1<<(b-p))+i*L)*((1<<(q-c))+j*R)-(g==0)*i*j*U*V for i in range(2) for j in range(2)]
                sign=-1 if g==0 and p==b-1 and q==c+1 and p-a>=2 and d-q>=2 else 1
            assert (D>0)-(D<0)==sign,(n,a,b,c,d,p,q,D,h,sign)
            count[sign+1]+=1
    print(n,count)
for n in range(6,11):test(n)
```

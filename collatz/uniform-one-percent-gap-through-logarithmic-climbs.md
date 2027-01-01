# A uniform one-percent incoming-gain gap through a growing physical climb

Use the positive odd return $U(a)=(3a+1)/2^{v_2(3a+1)}$. A history of $i$ returns using total exponent $S$ has gain $3^i/2^S$. Compare **all finite histories from positive odd 3-units**, not merely histories of a prescribed length.

Use the two rows of the [fixed-join theorem](https://github.com/eliottcassidy2000/each-problem/commit/e09ff05aac4fb0e490c1336b7f963c43506465b8). Explicitly, put $r=23,L=35,G=3^r/2^L$ and $y=(3^r x+c)/2^L$. The choices $(c,x\bmod 3\cdot2^{36})$ are
$$ (488690627959,156991847419),\qquad (500767495543,131989134331). $$
The two designated routes start at $x,x+4$ and meet at $y$. Put $\lambda=99/100$.

**Theorem.** In each shell $X\le x<2X$, take any integer $0\le H\le(\log_2 X)/40$. In addition to the row progression require $2^{H+1}\mid y+1$, i.e. the next $H$ exponents are all one. This is one class modulo $3\cdot2^{36+H}$ by the odd coefficient of $x$. Among those starts the fractions with the following property are at least **0.1164** and **0.1383**, respectively, for all sufficiently large $X$, uniformly in $H$:

* For each $0\le h\le H$, at $y_h=(3/2)^h(y+1)-1$, the two designated arrivals have gain $G_h=G(3/2)^h$. Every other unit history has gain at most $\lambda G_h$.

Thus even at $H=\lfloor(\log_2 X)/40\rfloor$ there are $\Omega(X^{39/40})$ actual pairs in each family. This is not one pair that works forever. It is not a conclusion about membership in the basin of 1, or a counterexample to convergence. It is enough to check $h=H$: continuing a rival through the prescribed suffix preserves its gain ratio and cannot turn an undesignated history into a designated one.

## Compressing every finite suffix with the negative fixed point

This uses the [negative-reference method](https://github.com/eliottcassidy2000/proven-conjectures/commit/96f1ebd11cdc2c0b9493afd88a874b796886c08d), but allows changes of total clock **and** number of odd steps. A rival of at most $H$ steps cannot enter the forbidden range since $(3/2)^H<\lambda G_H$. Reverse the first $H$ steps of a longer rival from $y_H$. Their excess above $H$ is $b$. The resulting site is
$$2^b(y+1)-m.$$
Here $m$ starts at 1 and has successive moves $m\mapsto(2^a m+1)/3$, adding $a-1$ to $b$. Indeed the lift term before each of these inverse steps is divisible by 3. Each $m$ is positive odd and $m\le2^b$ by induction. Suppress the self-loop at 1: all non-loop steps of cost zero strictly decrease $m$, so for bounded $b$ this gives a finite enumeration covering every $H$ at once. Padding with initial loops realizes any listed branch once $H$ is large enough.

Now reverse $k$ further steps of cumulative exponent $S_k$ from that site. Put $h=b+S_k$. The site has form $(2^h y-A)/3^k$ with initial $A=m-2^b$ and update $A\mapsto2^a A+3^k$. The ratio to the designated gain is $3^k/(2^hG)$. Through $k<r$ the residue modulo 3 is fixed. A zero residue is not a unit and cannot continue. Replay below checks that all other such sites have ratio $\le\lambda$. No dangerous prefix is pruned: $3^k/(2^hG)>\lambda$ implies $h+(r-k)\le L$ for $k<r$. This also puts all earlier truncations of that branch inside the clock budget.

At $k=r$ we obtain $z=2^d x+a$ with $d=h-L\ge0$. For every $H$ the shifts are contained in a common set $B_d$ obtained by allowing arbitrary paddings. The only zero-cost shifts are $0,4$; both are realized, with histories unique by forward determinism at the specified length. Any longer threat must now have a **nonempty** inverse tail from $z$ crossing the gain threshold $\lambda 2^d$.

For $d>12$, there is a bound uniform even for the union over all $H$. In fact the final site is
$$
2^d\left(x+\frac{c+2^L}{3^r}\right)
-\frac{2^d}G\left(\frac m{2^b}+\frac13\sum_{i=1}^r\frac{3^i}{2^{b+S_i}}\right).
$$
The summands in the sum are at most $G$ by the short check and $d\ge0$. Thus the shifts range over an interval of length at most $2^d(1/G+r/3)$ and have one parity, so $|B_d|\le5\cdot2^d$ for $d>12$.

## Uniform ternary mass

Use Haar $x\equiv1\bmod3$. As in the fixed-join proof, a first nonempty crossing at length $i$ costs at most $2/3^i$ per shift. Nonunit crossings cannot extend. The word probability with step weights $3/4^a$ exceeds $3^{-i}\lambda^2 4^d$ on a crossing. Hence the union for $d>12$ costs at most $10\cdot2^{-12}/\lambda^2$, and we use actual sizes times $2\cdot4^{-d}/\lambda^2$ for $8\le d\le12$. The bank sizes beginning at $d=0$ are
~~~text
2 2 3 4 5 11 22 41 61 105 187 342 596
2 2 2 3 4  7 21 36 61 108 181 331 591
~~~
For smaller $d$ mark crossings through 14 on $x=1+3t$ modulo $3^{15}$; count first-crossing word tails through 300 by prefix sums. Beyond 300, positive compositions of length $i$ with total at most $i\log_2 3+1$ number at most $3(2.85)^i$: use success probability $5/8$ in the binomial bound and $\log_2 3<46/29$, $(8/15)(8/3)^{17/29}<19/20$. Thus the remaining sum of word counts divided by $3^i$ is at most $60(19/20)^{301}$. The rational lower bounds in the replay exceed 0.11645 and 0.13833. No independence is used between any tests.

## Uniform transfer to actual integers

Write $K_0=\lfloor0.6\log_2 X\rfloor$, $A_H=(3/2)^H$. At length at most $K_0$ every threatening word has total exponent at most $i\log_2 3+1$. Integrality and the final unit test impose at most two classes modulo $3^{i+1}$ on the terminal site. Pull back to the progression parameter for $x$. Each gives either the empty set or one ternary residue class, possibly the full set. The designation of the two exempt words is fixed throughout this progression. Discard nested repeats; the rounding loss is $O(2.85^{K_0})$ sites. The conditioned distribution is precisely the preceding Haar test, since the dyadic constraints are independent of each finite ternary modulus.

Here is why longer threats cost little even though the cutoff is below some possible clocks. We detail the modifications to [the band restart](https://github.com/eliottcassidy2000/each-problem/commit/e09ff05aac4fb0e490c1336b7f963c43506465b8).

Choose a shortest undesignated threat. If a proper terminal segment is designated, its remaining initial segment is a nonempty unit arrival at $x$ or $x+4$ with gain $>\lambda$. Take a shortest such arrival instead. It still yields a threat on concatenation. Thus for targets with no short threat, in all cases we have a path of length $>k=K_0-r-H$, either into $y_H$ with threshold $T=\lambda G_H$ or into a root with $T=\lambda$. All **proper nonempty suffixes** have gain at most $T$, and all proper nonempty forward prefixes have gain $>1$. This reduction is needed: one cannot just apply a first-crossing argument that counts the exempt ties.

Call the path's target $v$. We have $v/T\asymp X$, $v=O(A_H X)$ and $T>1/2$. Work in a band $[c_1X,c_2A_H X]$ with sufficiently small and large fixed positive constants. If the path never falls below $v/(2T)$, its start is in the band and has no physical drop through $k$ steps. Otherwise its last visit below $v/(2T)$ lies in the band by the one-step growth bound $U(z)\le(3z+1)/2$. Its remaining path has more than $k$ steps: a shorter proper suffix would have height ratio $>2T$ but gain at most $T$ and affine correction factor $\exp(O(k/X))$. So that last low site has no physical drop through $k$ steps either. Thereafter no site is below the band.

Let $\delta_k=\min_{1\le i\le k}\|i\log_2 3\|$. We only need $\delta_k\gg k^{-C}$ with some absolute constant: apply [Matveev, Corollary 2.3](https://www.mathnet.ru/eng/im314) to $i\log3-j\log2$ over the rationals, $j$ nearest to $i\log_2 3$, with fixed heights and coefficient bound $2k$. It is nonzero by unique factorization.

The number of band sites with no drop for $k$ steps is
$$O(A_H X(0.95)^k+2.85^k).$$
Indeed their valuation sum is at most $\lfloor k\log_2 3\rfloor$ by the correction bound and $\delta_k$. Count input classes for each composition as in the fixed-join proof, summing the weighted and unweighted binomial terms (both increase geometrically up to the cutoff). From the last such preterminal site in the band, the next band visit is determined. Then each strict drop takes at most $k$ steps unless we meet the target first. Each completed drop costs at least $\delta_k/2$ in log-height because its intermediate sites stay at or above its launch. There are at most $O(1+(1+H)/\delta_k)$ blocks and at most $k$ possible targets per block, plus the first return itself. All three target functions of $x$ are injective. This gives at most a polylogarithmic multiplier on the displayed estimate.

Dividing the resulting counts by $\asymp X2^{-H}$, the total error is at most a polylogarithmic factor times
$$ 3^H(0.95)^{K_0-r-H}+2^H\,2.85^{K_0}/X = o(1). $$
Indeed the first exponent of $X$ is at most $\log_2(3)/40+(0.6-1/40)\log_2(0.95)<-0.002$; the second is $1/40+0.6\log_2(2.85)-1<-0.06$. The slack in the Haar bounds gives the claim.

## Rational replay (Python 3)

~~~python
from collections import defaultdict
from fractions import Fraction as F
r,L,K,D=23,35,14,12
def test(c):
 B=defaultdict(set)
 def rec(k,h,A):
    if k==r:
        d=h-L
        assert d>=0
        a,rem=divmod(2**d*c-A,3**r)
        assert rem==0
        B[d].add(a)
        return
    z,rem=divmod(2**h*c-2**L*A,3**k)
    assert rem==0
    if z%3==0:return
    assert 100*3**k*2**L <= 99*2**h*3**r,(k,h,A)
    for b in range(1 if z*(-1)**L%3==2 else 2,L+D-h-(r-k)+2,2):
        rec(k+1,h+b,2**b*A+3**k)
 def branch(b,m):
    rec(0,b,m-2**b)
    if m%3:
        for a in range(1 if m%3==1 else 2,L+D-r-b+2,2):
            if a==1 and m==1:continue
            branch(b+a-1,(2**a*m+1)//3)
 branch(0,1)
 assert B[0]=={0,4}
 print([len(B[d]) for d in range(D+1)])
 keep=bytearray([1])*(3**K)
 tail=F(0)
 for d in range(8):
    C=[a for a in B[d] if (2**d+a)%3]
    def mark(i,h,A):
        M=3**(i+1)
        if i and 100*3**i>99*2**(h+d):
            inv=pow(2**h,-1,M)
            for u in (1,2):
                z=(A+u*3**i)*inv%M
                for a in C:
                    x=(z-a)*pow(2**d,-1,M)%M
                    if x%3==1:
                        base=(x-1)//3
                        keep[base::3**i]=bytes(3**(K-i))
            return
        if i==K:return
        for b in range(1,(3**K).bit_length()+1-d-h-(K-i)+1):
            mark(i+1,h+b,2**b*A+3**i)
    mark(0,0,0)
    T=300
    cap=(3**T).bit_length()+1
    v=[1]+[0]*cap
    t=F(0)
    for i in range(1,T+1):
        s=0
        for h in range(cap+1):
            old=v[h]
            if i and 100*3**i>99*2**(h+d):
                if i>K and s:t+=F(s,3**i)
                v[h]=0
            else:v[h]=s
            s+=old
    tail+=2*len(C)*(t+60*F(19,20)**(T+1))
    print(d,len(C),sum(keep),float(t),float(tail))
 tail+=F(10000,9801)*(sum(F(2*len(B[d]),4**d) for d in range(8,D+1))+F(10,2**D))
 lb=F(sum(keep),3**K)-tail
 print(float(lb),float(F(sum(keep),3**K)))
 assert lb>F(11645 if c==488690627959 else 13833,100000)
for c in (488690627959,500767495543):test(c)
~~~

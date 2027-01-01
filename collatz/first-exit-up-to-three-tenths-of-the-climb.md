# A uniform 1% gap through an exit whose exponent grows with the climb

Take the notation of the [logarithmic climb theorem](https://github.com/eliottcassidy2000/each-problem/commit/4e43b078237a0e81d61ed8c5feb72b47e703e66a). In either specified row take $X\le x<2X$ with
$$y=(3^{23}x+c)/2^{35},\qquad G=3^{23}/2^{35},\qquad y_H=(3/2)^H(y+1)-1.$$
Impose $H$ consecutive exponent-one odd returns from $y$, followed by one return of **exact** exponent $e$ to $z=(3y_H+1)/2^e$. The two designated arrivals from $x,x+4$ have gain $T=G(3/2)^H 3/2^e$ at $z$. Require $x\equiv1\bmod3$ as in the original rows.

**Theorem.** Let $H\to\infty$, $H\le(\log_2 X)/40$, and $2\le e\le3H/10$. Uniformly in this range, at least **11.57%** in row one and **13.05%** in row two of the conditioned starts, for sufficiently large $X,H$, retain both maximizers and a gap of at least one percent from every other unit history at every common stage **through the exit**. In particular at the upper endpoints (rounded down) this gives $\Omega(X^{387/400})$ pairs in each row. These are finite trajectories varying with the scale, not infinite escapes or an assertion of convergence.

The gain of a word of $i$ positive exponents with sum $S$ is $3^i2^{-S}$. The allowed starts for rivals are positive odd integers prime to 3. Write $\lambda=0.99$ exactly. As before, an unmarked threat of relative gain $>\lambda$ at any earlier common stage would continue to the same kind of threat at the exit. We work there.

## 1. Why all deeper negative seeds become cheap

This is the extra step beyond the [exponent-three replay](https://github.com/eliottcassidy2000/each-problem/commit/45628a6bb1be9016565c556cab21eff68376b00e). The first inverse exponent $a$ from $z$ has the parity of $e$. Write
$$b=a-e,\quad m=(2^{b+1}+1)/3.$$
The predecessor is $2^b(y_H+1)-m$. On peeling $j$ further letters it has form $2^{b_j}(y_{H-j}+1)-m_j$ with update
$$b'=b+a'-1,\qquad m'=(2^{a'}m+1)/3.$$
Before all $H$ letters are peeled the lift term contains a factor 3, so at each move the displayed numerator for $m'$ must be zero mod 3 in the dyadics. The relative gain so far is exactly
$$G^{-1}(2/3)^{H-j}2^{-b_j}.$$
For $b\ge0$ this branch belongs to the old padded bank, starting with the move of exponent $b+1$ at the negative fixed point. For $b=-2$ the seed is $1/2$ and the next move must be even, producing an odd integer $m'$ and $b'\ge-1$. In both cases the short ratios are harmless for large $H$: at $j=0$ at most $4(2/3)^H/G$ and subsequently at most $2/G$. The empty arrival is harmless as $T\to\infty$.

**All other seeds.** Write $b=-2s$ with $s\ge2$, $2s\le e-1$. Then $1/3<m<1/2$. No subsequent $m_j$ can equal 1: the preceding value would be $2^{1-a'}$, hence 1 or $1/2$ since all values exceed $1/3$. To obtain $1/2$ requires a preceding value $2^{-1-a'}\le1/4$, also impossible. Each inverse step removes at least one denominator bit until the value is integral; one more step makes it odd. Thus by $j_0=2s$ a surviving branch has an odd integer, different from 1, and every such site that can continue is at least 5 (3 is sterile).

Put $R_j=m_j2^{-b_j}$. Initially and throughout, $R_j\le2^{2s}$ by $R'=(2/3)R+2^{-b'}/3$. From $j_0$ on, each legal move satisfies
$$R'/R=(2+2^{1-a'}/m_j)/3\le11/15.$$
Consequently at every $j\le H$ the short relative gain is at most
$$\frac{3}{G}\,2^{2s}(11/15)^{H-2s}.$$
For earlier $j$ use $b_j\ge-2s$ and $2/3<11/15$; for later $j$ use the contracted $R_j$ and $m_j>1/3$. The bound tends to zero uniformly, since $2^3(11/15)^7<1$. Moreover $R_H\le 2^{2s}(11/15)^{H-2s}=O(2^{-\gamma H})$ with $\gamma=0.7\log_2(15/11)-0.3>0$. Hence $b_H\ge\gamma H$.

After this, even 23 more steps multiply the relative gain by at most $(3/2)^{23}$, a fixed factor. At depth $H+1+23$ put $d=b_H+S_{23}-35$ where $S_i$ now counts exponents of those final $i$ reverse moves. Then $d\ge\gamma H-12$. For each $d$ every integral site is $2^d x+u$. Even pooling all deeper seeds, there are at most $5\cdot 2^d$ such shifts for sufficiently large $H$: the site equals
$$2^d\left(x+\frac{c+2^{35}}{3^{23}}\right)
-\frac{2^d}G\left(R_H+\frac13\sum_{i=1}^{23}3^i2^{-b_H-S_i}\right).$$
Here $R_H\le1$ eventually, each summand is at most $G$ by shortness, and all shifts have the same parity at a given $d$. As in the climb proof, a nonempty further tail must first cross $\lambda 2^d$. On ternary Haar $x\equiv1\bmod3$ this costs at most $2\lambda^{-2}4^{-d}$ per shift by the stopped word probability with step law $3/4^a$. Thus all these branches together cost $O(2^{-\gamma H})$, not a bound multiplied by an uncontrolled number of negative seeds.

## 2. Replay of the two surviving seed types

The pooled low bank retains the old initial state $(0,1)$, and after the first compulsory even step $j$ of the $-2$ seed adds $(j-3,(2^{j-1}+1)/3)$. The initial letter of a padded $m=1$ loop may always be suppressed. At most 24 units of $b$ are needed to compute all $d\le12$ or test a short threat. We double the affine numerator to allow $b=-1$. At 23 reverse steps the shifts are integral since at least one factor of two has cleared that denominator. For $d>12$ apply the same $5\cdot2^d$ bound with $R_H\le2$ (width at most $(2/G+23/3)2^d$ and common parity).

The two rows of bank sizes from $d=0$ to $12$ are
~~~text
2 2 3 4 5 11 23 43 66 115 202 375 677
2 2 2 4 5  8 24 41 71 130 230 412 737
~~~
The only $d=0$ shifts are 0 and 4. All shorter unit branches pass the strict gap test. The following is a full pooled replay of the fixed climb paper's first-crossing and tail calculation, not a sum of two separate survivor estimates. It retains both conditional residue overlaps and the actual sign of the shift. At small $d$ mark 14 further odds, price all first crossings through 300, and bound the rest by $60(19/20)^{301}$ in the word-count series as in that proof. The lower fractions exceed 0.11578 and 0.13060.

## 3. Uniform physical transfer

The extra exit imposes exactly $e$ dyadic bits beyond the $H$-ones condition: the coefficient of the free progression parameter in $y_H$ is twice an odd number. The new progression has spacing $3\cdot 2^{36+H+e}$ in $x$. Its ternary law remains unchanged. The short-test rounding error in [the band-restart argument](https://github.com/eliottcassidy2000/each-problem/commit/4e43b078237a0e81d61ed8c5feb72b47e703e66a) remains $O(2.85^{K_0})$ for $K_0=\lfloor0.6\log_2 X\rfloor$, since $T$ is large and every short threat lies in the same composition envelope. The map to $z$ on the progression is affine of nonzero integer slope.

For the long-test part remove any designated terminal segment from a shortest threat if present, testing a shortest nonempty arrival at its original root with gain $>\lambda$ instead. This loses at most $H+24$ steps in the lower bound on length. Set $k=K_0-H-24$. The band now has lower scale proportional to $X$ and upper scale proportional to $X(3/2)^H 2^{-e}$, since $z/T\asymp X$ and $(3/2)^H 2^{-e}\ge1$. All constants in the short-drop estimates are unchanged up to fixed factors. The count of sites without a drop through $k$ steps is bounded by a constant times
$$X(3/2)^H 2^{-e}(0.95)^k+2.85^k.$$
The same last-exception first-return rule gives at most a polylogarithmic multiplier. Dividing by the progression size gives the relative error, up to that factor,
$$3^H(0.95)^{K_0-H-24}+2^{H+e}2.85^{K_0}/X=o(1).$$
The first exponent of $X$ is less than $-0.002$ and the second less than $-0.060$ even at the extreme ratios. This proves the stated bounds with slack. It does not price a second exit.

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
        a,rem=divmod(2**(d+1)*c-A,2*3**r)
        assert rem==0
        B[d].add(a)
        return
    z,rem=divmod(2**(h+1)*c-2**L*A,3**k)
    assert rem==0
    if z%3==0:return
    assert 100*3**k*2**(L+1) <= 99*2**(h+1)*3**r,(k,h,A)
    for b in range(1 if z*(-1)**(L+1)%3==2 else 2,L+D-h-(r-k)+2,2):
        rec(k+1,h+b,2**b*A+2*3**k)
 def branch(b,m):
    rec(0,b,2*m-2**(b+1))
    if m%3:
        for a in range(1 if m%3==1 else 2,L+D-r-b+2,2):
            if a==1 and m==1:continue
            branch(b+a-1,(2**a*m+1)//3)
 branch(0,1)
 for j in range(2,28,2):branch(j-3,(2**(j-1)+1)//3)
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
 assert lb>F(11578 if c==488690627959 else 13060,100000)
for c in (488690627959,500767495543):test(c)
~~~

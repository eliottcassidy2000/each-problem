# Both true odd-unit minima four apart: positive density, empty interior

Use $U(x)=(3x+1)/2^{v_2(3x+1)}$ on positive odd integers. A unit is odd and not divisible by three. For an odd unit target $y$, let $m(y)$ be the **least positive unit ever reaching $y$**, including $y$ itself. There is no bound on the number of odd returns or the intervening valuations. This is not a claim about subsequent convergence.

**Theorem.** Among $z\equiv1\bmod6$, the event
$$
m(z)<z,\qquad m(z+4)=m(z)+4
$$
has a natural relative density **greater than $1/100000$**. Its frequency through $X$ differs from the limit by $O(X^{-0.020})$. The first expanding equal-clock template with positive-density success has nine odd returns. There are exactly eight expanding equal-clock templates of positive-density success through thirteen returns. For each, more than 16.6% and less than 23.3% of the targets in its progression give **both** individual minima. Yet no fixed template wins throughout any subprogression.

Keeping the marked pair unit but allowing arbitrary odd competitors makes simultaneous minimality impossible: since the two starts are units, $x\equiv1\bmod3$ and $(2x+7)/3$ always gives a smaller odd arrival into $x+4$. But this competitor is a multiple of three precisely for $x\equiv1\bmod9$. In particular along the [two depth-13 records](https://github.com/eliottcassidy2000/each-problem/commit/26f4acc49f0b470f70e3f073dde11c2bd148b777), the increment $6291456$ is 6 modulo 9. The prepend is unavailable to unit rivals for $t=1,2\bmod3$, respectively (one class in each family). Thus the prepend alone discards only two of three lifts.

## 1. Ordering arbitrarily many competing words

A word of $r$ odd returns with positive exponents of sum $L$ gives $y=gx+b$ with $g=3^r/2^L$, $b=C/2^L$ and $0<b<(3/2)^L$. For odd $y$, inverse integrality gives exactly the prescribed valuations, and positive odd inverse sites, since each inverse step is $(2^e y-1)/3$. Being a unit is one additional ternary digit.

Use [the last-visit bound and marked-register transfer, §§1–4](https://github.com/eliottcassidy2000/each-problem/commit/58cde9ff494c997192dc5d072b9c5c9176d3954a). We need one refinement: the complete register of gain $>1$ words at both targets determines the **height ordering** up to a set of relative size $O(X^{-0.020})$.

Indeed take $K=\lfloor0.61\log_2 X\rfloor$. An incoming history from a smaller start of at least $K$ shortcut steps puts the endpoint in the last-visit bound with $S=[1,X+4]$, costing $O(K2^{-.0345K}+K(3/2)^K/X)$ fraction. For shorter words with unequal gains $g_1>g_2$ we have $g_1/(g_1-g_2)\le1+2^K$: the reduced ratio is either at least 2 or a ratio between a power of 2 at most $2^K$ and a power of 3. The winner by gain is the smaller inverse height unless
$$
y\le (g_1 b_2-g_2 b_1)/(g_1-g_2)\le (1+2^K)(3/2)^K .
$$
Include the identity in this comparison. Ties of gain go to larger $C$, since the two clocks then agree. Thus for $y>2\cdot3^K$ sort by decreasing $(g,C)$, including the identity, and take the first word. The omitted small-target fraction is $O(X^{-.033})$. This reasoning also holds inside any fixed progression of positive relative density.

By the unequal-clock argument of the linked §4, outside the same error order two smaller starts four apart must have equal gains. Hence their selected words must have the same $r,L$ and
$$C'-C=4(2^L-3^r).$$
Conversely this identity for the winning words gives the required shift. These are tests solely on the ternary register. It is almost surely finite by the summable gain tail; the total-variation bound of the linked §3 transfers the test and gives the asserted error. On a fixed template take the event that these two words win, rather than any matched pair. No assumption of independence between shores is involved.

## 2. The short templates

For each pair of words as above with $g>1$, solve $2^L z\equiv C+3^r\bmod 3^{r+1}$ and impose oddness. Then $z=z_0+2\cdot3^{r+1}t$ and $x=x_0+6\cdot2^L t$, $t\ge0$. Through $r=13$ the counts at $r=7,\ldots,13$ are $8,1,21,5,56,308,175$, none earlier. Exclude any template admitting strictly higher gain at either target from a unit in $\le r$ returns. The unit test through this length is constant on the target progression. Since a fixed higher gain beats the candidate for all sufficiently large targets, the excluded templates have zero density of success. Here are **all** survivors. The final two columns are the exact surviving residue count in §3 and a rounded-down lower bound numerator with denominator 10000.

|r|L|C|x₀|z₀|keep|lower|
|---:|---:|---:|---:|---:|---:|---:|
|9|14|34447|91291|109675|1113734|1690|
|11|17|387815|31483|42553|1113666|1710|
|11|17|395015|721051|974521|1113070|1675|
|12|19|987797|305947|310123|1113436|1668|
|13|20|3803935|2820091|4287853|1113076|1663|
|13|20|3967519|4449019|6764581|1113342|1705|
|13|20|4114975|3613435|5494105|1113664|1706|
|13|20|4235071|5562523|8457625|1113045|1670|

The progressions are disjoint already modulo $2\cdot3^{10}$. Their total relative weight times $.166$ is $.166(3^{-9}+2\cdot3^{-11}+3^{-12}+4\cdot3^{-13})>10^{-5}$. In the recursion checking shorter competitors, an improving length $i\le r$ needs $h<L-(r-i)\log_2 3$, so pruning at $h+(r-i)>L$ misses none.

## 3. The infinite competitor test

Use the [fixed-depth shift reduction](https://github.com/eliottcassidy2000/each-problem/commit/e09ff05aac4fb0e490c1336b7f963c43506465b8), now for **two targets** with a single variable $x$. Use $c=C,C+4\cdot2^L$, respectively, to write the targets $(3^r x+c)/2^L$. Reverse $r$ returns. If the inverse exponents so far have sum $h$, update the subtraction numerator by $A\gets2^eA+3^i$ from depth $i$, starting at zero. At depth $r$ put $d=h-L$. A unit arrival requires $d\ge0$ by the short test, and has the form
$$2^d x+a,\qquad a=(2^d c-A)/3^r.$$
Pool these shifts in $B_d$, testing units before extension. At $d=0$ the two banks separately are exactly $\{0\}$ and $\{4\}$: no other equal-gain rivals can occur. Every new strict improvement must now cross gain $2^d$ from some such site. A first crossing at a nonunit cannot continue; unit crossings are exact witnesses. The variable $x$ is Haar on $1+3\mathbb Z_3$ when taking the ternary limit along the progression.

For $0\le d\le7$ mark all these crossing cylinders through 14 further odd returns on the **same** grid of $3^{14}$ residues of $(x-1)/3$. The recursion prunes a partial sum $h$ at depth $i$ if $h+(14-i)+d>\lfloor14\log_2 3\rfloor$, which precludes any crossing by 14. The column keep counts the unmarked grid. It gives the upper bound. For the lower bound subtract:

* For $d\le7$, compute the sum of $3^{-i}$ over later first-crossing words through depth 300 by clock prefix sums, zeroing paths on crossing. Beyond 300 use $\binom{\lfloor i\log_2 3\rfloor}{i}/3^i<(19/20)^i$ (binomial parameter $5/8$, $\log_2 3<46/29$, $(8/15)(8/3)^{17/29}<19/20$). Multiply the combined bound by **twice the larger of the two unit-residue populations** of the shifts: each word forces the site mod 3 by its first exponent; each compatible shift costs at most $2/3^i$ conditionally by the two possible final unit lifts. Summing both populations would pay for incompatible first letters.
* For $8\le d\le13$ subtract $2|B_d|4^{-d}$. Indeed, give exponent $e$ probability $3/4^e$. First-crossing words are prefix-free and have probability $3^{-i}(3^i/2^h)^2>3^{-i}4^d$.
* For $d>13$ each shore has $\le3\cdot2^d$ shifts. In fact at cumulative clocks $S_j$, all intermediate gains are $\le g$ by §2 (a nonunit cannot continue), and the depth-$r$ gain is $\le g$. Hence $A/3^r=2^d\sum_{j=1}^r(3^j/2^{S_j})/(3g)\le r2^d/3$. The shifts on each shore have fixed parity, giving at most $1+r2^d/6$. Sum the preceding first-crossing bound to get $12/2^{13}$.

## 4. No finite congruence certifies a winner

Fix any unit target class mod $3^m$, $m\ge1$. Pick $e>0$ with $2^e y\equiv-2\bmod3^m$, possible since 2 generates these unit groups (induct from $v_3(4^{3^j}-1)=j+1$ by cubing). Refine the same congruence to modulus $3^{n+2}$, $n\ge m$. The exponent-$e$ inverse is then $-1\bmod3^{n+1}$, so $n$ more inverse exponents 1 are legal with unit result. Gain $3^{n+1}/2^{e+n}$ can exceed any fixed bound. This gives a subprogression defeating the candidate for all sufficiently large targets, also compatible by CRT with any prescribed prime-to-three progression data. Thus each fixed-template ternary winning set is closed (exclude open rival cylinders) with empty interior despite positive measure. This does not assert that the union over unbounded templates is closed.

## Replay (Python 3, exact bounds)

~~~python
from itertools import combinations
def cs(r,h):
    for a in combinations(range(1,h),r-1):
        C=0
        for j in (0,)+a:C=3*C+2**j
        yield C
def good(y,r,L):
    def rec(z,i,h):
        if z%3==0:return True
        if 3**i*2**L>2**h*3**r:return False
        if i==r:return True
        for b in range(1 if z%3==2 else 2,L-h-r+i+2,2):
            if not rec((2**b*z-1)//3,i+1,h+b):return False
        return True
    return rec(y,0,0)
rows=[]
for r in range(1,14):
    p=3**r;cnt=0;vals=[]
    for L in range(r,p.bit_length()):
        w=set(cs(r,L))
        for c in sorted(w):
            if c+4*(2**L-p) not in w:continue
            cnt+=1
            z=(p+c)*pow(2,-L,3*p)%(3*p)
            if z%2==0:z+=3*p
            x=(2**L*z-c)//p
            if good(z,r,L) and good(z+4,r,L):
                vals.append((L,c,x,z));rows.append((r,L,c,x,z))
    print(r,cnt,len(vals),vals[:12])
from collections import defaultdict
from fractions import Fraction as F
K,D=14,13
def test(r,L,c,x0,z0):
 assert 2**L*z0==3**r*x0+c and x0%6==z0%6==1
 B=defaultdict(set)
 def rec(k,h,A):
    if k==r:
        d=h-L
        if d<0:
            assert (2**h*(3**r+c)-2**L*A)%(3**(r+1))==0
            return
        a,rem=divmod(2**d*c-A,3**r)
        assert rem==0
        B[d].add(a)
        return
    z,rem=divmod(2**h*c-2**L*A,3**k)
    assert rem==0
    if z%3==0:return
    assert 3**k*2**L <= 2**h*3**r
    for b in range(1 if z*(-1)**L%3==2 else 2,L+D-h-(r-k)+2,2):
        rec(k+1,h+b,2**b*A+3**k)
 rec(0,0,0)
 assert B.pop(0)=={0}
 c+=4*2**L
 rec(0,0,0)
 assert B[0]=={4}
 B[0].add(0)
 keep=bytearray([1])*(3**K)
 tail=F(0)
 for d in range(8):
    C=[a for a in B[d] if (2**d+a)%3]
    def mark(i,h,A):
        M=3**(i+1)
        if 3**i>2**(h+d):
            inv=pow(2**h,-1,M)
            for u in (1,2):
                z=(A+u*3**i)*inv%M
                for a in C:
                    x=(z-a)*pow(2**d,-1,M)%M
                    if x%3==1:
                        base=(x-1)//3
                        keep[base::3**i]=bytes(3**(K-i))
            return
        for b in range(1,(3**K).bit_length()-d-h-(K-i)+1):
            mark(i+1,h+b,2**b*A+3**i)
    mark(0,0,0)
    T=300
    cap=(3**T).bit_length()
    v=[1]+[0]*cap
    t=F(0)
    for i in range(1,T+1):
        s=0
        for h in range(cap+1):
            old=v[h]
            if 3**i>2**(h+d):
                if i>K and s:t+=F(s,3**i)
                v[h]=0
            else:v[h]=s
            s+=old
    mult=max(sum((2**d+a)%3==u for a in C) for u in (1,2))
    tail+=2*mult*(t+20*F(19,20)**(T+1))

 tail+=sum(F(2*len(B[d]),4**d) for d in range(8,D+1))+F(12,2**D)
 lb=F(sum(keep),3**K)-tail
 assert lb>F(166,1000) and F(sum(keep),3**K)<F(233,1000)
 print(c-4*2**L, sum(keep), lb*10000//1)
for row in rows:test(*row)


~~~

# A last-visit image bound and the physical density of joint shift-four repairs

The question is about actual smaller *pairs*, not only a finite congruence table. Use the positive shortcut $T(n)=n/2$ on evens and $(3n+1)/2$ on odds; $U$ goes from an odd site to the next odd site. A unit means odd and prime to 3. A positive exponent word $w$ of $a$ odd returns and total clock $k$ has affine expression
$$F_w(x)=(3^a x+C_w)/2^k.$$
Call $g_w=3^a/2^k$ its gain.

**Theorem.** Among $1\le z\le X$ with $z\equiv1\bmod6$, the fraction with a positive $x<z$, $x\equiv1\bmod6$, such that $x$ reaches $z$ and $x+4$ reaches $z+4$ under $U$, has a limit $\rho$. The arrival clocks and return counts need not agree. The same limit holds if both clocks and both return counts are required to agree and both gains must exceed one. In fact
$$0.005494<\rho<0.24603.$$
The error for the first fraction is $O(X^{-0.020})$, and for the second $O(X^{-0.034})$. The limit is the ternary Haar probability of the equal-clock positive-gain union, conditional on $z\equiv1\bmod3$. It is effectively approximable to arbitrary precision. No prefix ballot condition, finite stopping rule, descent conjecture, or Diophantine approximation bound is used.

This is a density of reachable target pairs. It neither proves that one predecessor wins over all individual competitors nor asserts that the targets reach 1.

## 1. A deterministic image lemma

For any self-map $T$, finite set $S$ and $k\ge1$,
$$
\left|S\cap\bigcup_{\ell\ge k} T^\ell(S)\right|
\le k\,|T^k(S)|.
$$
For a path $v_0,\ldots,v_\ell$ with both ends in $S$, take the **last** $i\le\ell-k$ with $v_i\in S$. From $w=v_{i+k}\in T^k(S)$ follow the map until its first visit to $S$, allowing time zero. This visit is after $\ell-k$ by the choice of $i$. It is determined by $w$ alone, and $v_\ell$ is one of its first $k$ forward sites including itself. This also handles arbitrary overshoots and repeats. It is essential to take the last visit *before the protected final window*, not simply the last visit before the endpoint.

This removes the need for a shortest history or a descending record at the target, in contrast with the earlier [physical ancestor proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/454a499f9ae389de41cb01d0d8eeded51d6035b6) and [best-gain band restart](https://github.com/eliottcassidy2000/each-problem/commit/e09ff05aac4fb0e490c1336b7f963c43506465b8).

## 2. Compressing the shortcut image

Let $S=[1,Y]\cap\mathbb Z$, $1\le k\le\log_2 Y$. Each length-$k$ shortcut parity string comes from one input class mod $2^k$: after $j$ shared letters a shift of $2^j$ in the input changes the current value by an odd power of three, flipping the next parity. For $a$ odd letters the output is at most
$$Y3^a/2^k+(3/2)^k-1,$$
by composing the affine steps (all odd maximizes the additive part). Let $H_2$ denote binary entropy and take $p=609/1000$.

* For $a\le pk$ count **outputs**, bounded by $Y2^{-(1-p\log_2 3)k}+(3/2)^k$.
* For $a>pk$ count **inputs**, bounded by $(Y/2^k+1)2^{kH_2(p)}$ via the binomial tail.

Since $p\log_2 3<.966$ and $H_2(p)<.966$, this gives $|T^k(S)|=O(Y2^{-.034k}+(3/2)^k)$. More precisely one may replace .034 with .0345, since both constants are below .9655. These comparisons follow also by raising to the 2000th power and comparing integers.

## 3. Whole-register transfer, not just a single event

For the two targets $z,z+4$ record the sets of **all nonempty words of gain $>1$** realizing unit predecessors. Each such predecessor is strictly smaller than its target. For an odd target $y$ a word represents an actual positive odd predecessor precisely when $2^k y-C_w\equiv0\bmod3^a$: invert in reverse order by $(2^b y-1)/3$. Integrality at the end forces all divisions, and every integral step from a positive odd is positive odd. The predecessor's residue mod 3 is a further single trit. Record that trit too. In the Haar model use these congruences with one shared ternary $z$.

The laws of the entire pair of marked word sets differ in total variation by $O(X^{-.034})$. This applies unchanged to any fixed finite list of even shifts with positive targets, and to any preselected sublanguage. Proof:

1. Truncate before $k=\lfloor\log_2 X\rfloor$. Longer physical histories reach a target in the image lemma with $Y=X+4$, so the discarded target proportion is $O(kX^{-.0345})$.
2. At length $j$, words with $g>1$ inject into parity strings with more than $j/\log_2 3$ odd letters. There are at most $2^{.95j}$ of them since $H_2(1/\log_2 3)<.95$. One rational way to check the latter inequality is to use $1/\log_2 3>63092/100000$ (compare $3^{63092}$ with $2^{100000}$) and check $H_2(63092/100000)<.95$ by powers. Each cylinder has conditional mass at most $3\cdot3^{-a}<3\cdot 2^{-j}$, so the Haar tail is $O(2^{-.05 k})$.
3. Through the cutoff only $O(2^{.95 k})$ ternary balls occur. They are laminar, including after translating each by its own shift. Take the inclusion forest, adjoining the conditioning ball. An atom described by a node minus its children has counting error at most one plus its number of children, since each single-ball frequency among the progression has count error at most one. Sum over nodes and divide by the progression length. This costs $O(2^{.95k}/X)$ for **any** event on the truncated register, without a product of the periods.

## 4. Why arbitrary clocks give the same limit

Require $x<z$ but allow arbitrary clock lengths $k,k'$ and positive odd-return counts $a,a'$. The targets having either clock at least $K=\lfloor .61\log_2 X\rfloor$ contribute $O(X^{-.020})$ proportion by §§1–2, since $.61\cdot.0345>.020$. Below $K$, put both affine expressions over the same denominator $2^h$, $h=\max(k,k')$. Write them as
$$2^h z=D x+E,\qquad 2^h(z+4)=D'(x+4)+E'.$$
Here $D,D'$ are positive integers at most $3^h$ and $0\le E,E'<3^h$. If $D\ne D'$, subtract $D'$ times the first equation from $D$ times the second:
$$2^h(D-D')z=4DD'+DE'-D'E-4D2^h.$$
A sharper direct estimate divides by the larger slope first. Suppose $D\ge D'$; divide the two original equations by $D,D'$ respectively. Equivalently, from the determinant identity,
$$z\le \frac{10\cdot 3^h}{2^h}\,\frac{\max(D,D')}{|D-D'|}.$$
The slope ratio in lowest terms has numerator and denominator dividing products of $2^{|k-k'|}$ and $3^{|a-a'|}$. In fact
$$\frac{\max(D,D')}{|D-D'|}\le 1+2^{|k-k'|}.$$
If exponents reinforce, the ratio of the larger to smaller is at least two. Otherwise the two reduced integers are $3^{|a-a'|}$ and $2^{|k-k'|}$; their smaller is at most the latter and the gap is at least one. Hence unequal clocks give $z=O(3^K)$, a proportion $O(X^{-.033})$.

If slopes agree, the clocks and odd counts agree by unique factorization. When gain is less than one, $x<z$ gives $(2^h-D)z<E$, again $z<3^K$. Gain one is impossible. This proves that the exceptional targets just discarded account for every discrepancy between literal descent and the positive-gain equal-clock event. In the latter case
$$ C_{w'}-C_w=4(2^k-3^a) $$
is necessary and sufficient for the identity, provided the first predecessor is a unit of residue 1 mod 3. It is therefore a test on the marked register of §3. Truncating its Haar union at length $k$ costs at most $3\sum_{j\ge k}2^{-.05j}$ if lengths $j\ge k$ are omitted.

## 5. Exact enclosure

For the lower bound, list all matched words of gain $>1$ through 14 odd returns and take their literal union mod $3^{15}$ on the $3^{14}$ choices of $z\equiv1\bmod3$. This extends the [eight-return-pair alphabet at depth seven](https://github.com/eliottcassidy2000/each-problem/commit/3fa0e1cf012eabd9931e8ae1daedd0976df347f8). There are 26,279 qualifying target residues.

For the upper bound each target must admit a higher-gain unit ancestor **separately**. Stop each inverse history the first time $3^i>2^h$, with $h$ the cumulative inverse exponent. A multiple of three there cannot be extended, so unit first crossings suffice. Through 14 odds both tests pass on 1,094,215 residues, counted on the same $z$, not by multiplying proportions. For each later crossing word the target residue is fixed mod $3^i$, hence only one of $z,z+4$ can carry it. Its two unit lifts cost at most $2/3^i$ conditionally. The DP counts those words through 300. Beyond that $\binom{\lfloor i\log_2 3\rfloor}{i}/3^i<(19/20)^i$ by the binomial bound with parameter $5/8$ and $\log_2 3<46/29$, since $(8/15)(8/3)^{17/29}<19/20$.

~~~python
from fractions import Fraction as F
from itertools import combinations
Q=14
M=3**Q
single=bytearray(3*M)
joint=bytearray(M)
def cross(i,h,A):
    if 3**i>2**h:
        p=3**i
        for u in (1,2):
            z=(A+u*p)*pow(2,-h,3*p)%(3*p)
            single[z::3*p]=bytes([1])*(M//p)
        return
    if i==Q:return
    for b in range(1,(3**Q).bit_length()-h-(Q-i)+1):
        cross(i+1,h+b,A*2**b+3**i)
cross(0,0,0)
both=sum(single[z] and single[(z+4)%(3*M)] for z in range(1,3*M,3))
print("both",both,M,both/M)
def execs(r,L):
    for seq in combinations(range(1,L),r-1):
        C=0
        for t in (0,)+seq:C=3*C+2**t
        yield C
for r in range(1,Q+1):
    p=3**r;count=0
    for L in range(r,(3**r).bit_length()):
        T=set(execs(r,L))
        for C in T:
            if C+4*(2**L-p) not in T:continue
            z=(C+p)*pow(2,-L,3*p)%(3*p)
            assert z%3==1
            count+=1
            joint[(z-1)//3::p]=bytes([1])*(M//p)
    print(r,count,sum(joint),sum(joint)/M)
# tail of first crossings
T=300
cap=(3**T).bit_length()
v=[1]+[0]*cap
t=F(0)
for i in range(1,T+1):
    s=0
    for h in range(cap+1):
        old=v[h]
        if 3**i>2**h:
            if i>Q and s:t+=F(s,3**i)
            v[h]=0
        else:v[h]=s
        s+=old
t+=20*F(19,20)**(T+1)
print(float(t),float(F(both,M)+2*t))
assert F(sum(joint),M)>F(5494,10**6)
assert F(both,M)+2*t<F(24603,10**5)
~~~

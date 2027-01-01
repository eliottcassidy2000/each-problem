# Two physical families with a tied best incoming gain, even against arbitrary lengths

Use the odd accelerated map $U(m)=(3m+1)/2^{v_2(3m+1)}$. A unit is a positive odd integer prime to 3. A history with $j$ odd steps, exponent sum $h$, has **gain** $3^j/2^h$, not the actual height ratio. We compare all finite histories starting at a unit. This is not a convergence or unboundedness assertion.

**Theorem.** In each row take $x$ in the indicated positive progression. Set $r=23$, $L=35$, $G=3^{23}/2^{35}$, and $y=(3^{23}x+c)/2^{35}$.

| $c$ | $x$ mod $3\cdot 2^{36}$ | lower and upper bounds on relative natural density |
|---:|---:|---:|
|488690627959|156991847419|0.1189 to 0.2301|
|500767495543|131989134331|0.1407 to 0.2327|

The event being counted is: **the greatest incoming gain at $y$ is $G$, attained by exactly two histories, from $x$ and $x+4$**. In particular no strict improvement is possible at any intermediate marked point on either route: concatenation would improve the terminal gain. The same implication holds at intermediate shortcut times if arrivals are compared from odd units using the same clock and the fixed suffix.

These are two of the [five twelve-extra patterns](https://github.com/eliottcassidy2000/each-problem/commit/8f079c0be6cafe97cdc52d7749f011340d8ebf2e), here at **fixed first join 23**. This addresses every length of competing history, not every join time or continuation beyond the join.

## 1. Why the infinite ternary test has the correct physical density

We extend the [restart at descending records](https://github.com/eliottcassidy2000/proven-conjectures/commit/454a499f9ae389de41cb01d0d8eeded51d6035b6). We need a change: the terminal site need **not** be a physical descending record. Restart at the first return to a fixed height band after its last exceptional site instead.

For any fixed $G\ge1$, the event that some unit history into an odd $y$ has gain $>G$ has relative natural density in each fixed progression of odd integers equal to its ternary Haar probability conditioned on that progression. The ternary event tests integrality and the final inverse unit condition, not an Archimedean approximation. Indeed, one inverse step of exponent $b\ge1$ is $(2^b y-1)/3$, positive odd whenever integral at positive odd $y$. A fixed inverse word of $j$ steps contributes two classes mod $3^{j+1}$ by testing the final unit; divisibility at the end forces all earlier divisions. With bounded $j$ and gain $>G$, the exponent sum is bounded too. CRT therefore gives the assertion at every fixed cutoff. We prove tightness on the physical side.

Put $\alpha=\log_2 3$, $\delta_k=\min_{1\le i\le k}\|i\alpha\|$, $R=\alpha^\alpha/(\alpha-1)^{\alpha-1}<3$. Work on a shell $X\le y<2X$ at fixed $k$, with $X$ sufficiently large. In the band $[X/(4G),2X]$ call $z$ exceptional if its first $k$ iterates are all at least $z$. There are
$$O_G((X(R/3)^k+R^k)/\sqrt{k})$$
such integers. In fact the log-height change over those steps equals $k\alpha-h+O_G(k/X)$ since all inputs are large. Thus $h\le\lfloor k\alpha\rfloor$ for large $X$. Each positive composition into $k$ parts specifies one odd input class mod $2^{h+1}$ (iterate the affine numerator congruence with odd final quotient). Sum $\binom{h-1}{k-1}O(X/2^h+1)$ up to that limit. Both sums are dominated geometrically by their final terms for large $k$ since $2(\alpha-1)/\alpha<1$; Stirling gives the estimate.

Suppose a shortest winning history into $y$ has length $>k$. Every proper nonempty terminal segment has gain $\le G$, as every intermediate odd output is a unit. Hence every nonempty forward prefix has gain $>1$, and the initial site is smaller than $y/G$ and strictly below all later sites.

* If the path never visits a point below $y/(2G)$, its initial point is exceptional in the band.
* Otherwise let $z$ be the **last** point below $y/(2G)$. Since $U(z)\le(3z+1)/2$ and $U(z)\ge y/(2G)$, we have $z\ge X/(4G)$ for large $X$. The remaining path has length $>k$: if shorter or equal it is a proper suffix, with height ratio $>2G$ but gain $\le G$ and correction factor $\exp(O_G(k/X))$. Hence $z$ is exceptional. No later point on the path is below the band.

In either case take the **last exceptional occurrence in the band strictly before the target**, starting with that witness. Its next visit to the band is determined by this integer alone, even if it takes an arbitrarily long time. From this next visit, at any preterminal band point, the first strict drop occurs within $k$ steps. The target either occurs within these steps or the drop ends in the band and decreases log-height by at least $\delta_k/2$ (all pre-drop inputs are at least the current site). Repeat deterministically. There are at most $1+2\log_2(8G)/\delta_k$ such blocks. Allow the next visit itself as a possible target as well. Thus each exceptional integer accounts for only $O_G(k/\delta_k)$ possible terminal values. This counts sites, not paths.

Along $k=\lfloor q/2\rfloor$ for unbounded reduced approximants $|q\alpha-a|<1/q$, we have $\delta_k\ge1/(2q)$. First take $X$ large, then these $k$ to infinity. The shell proportion missed by the finite test tends to zero since the polynomial loss multiplies $(R/3)^k$. Dyadic summation and restriction to a fixed progression cost at most constant factors. The Haar unions increase to the desired union. This proves the transfer. The same argument permits finitely many affine target progressions of positive slopes by union bounding their errors, not by assuming independence.

## 2. The exact competing branches

The extra positions, with repetitions indicating extra halvings beyond one at that step, are respectively
~~~text
2 4 6 7 10 11 12 14 16 18 20 22  | 10 12 15 17 18 20 20 20 21 21 23 23
2 4 6 7  9 11 13 14 16 18 19 22  | 10 13 13 13 18 18 20 20 20 20 23 23
~~~
The forward constant is updated by $C\leftarrow3C+2^h$ before increasing $h$ by each exponent. The left constants are $c$; right constants are $c-4\cdot3^{23}$. The stated progressions make $y$ odd and $x\equiv1\bmod3$, and reverse integrality proves both words literal. Moreover $y$ runs through a fixed progression of difference $2\cdot3^{24}$, so §1 applies exactly with $x$ Haar conditional on $1\bmod3$.

After $k$ inverse steps write the site as $(2^h y-A)/3^k$. Updating by $b$ replaces $A$ by $2^b A+3^k$. Through $k<r$ its residue mod 3 is known, so only one parity of $b$ can continue, and residue zero cannot continue. Direct recursion below excludes a strictly higher-gain unit arrival at $k\le r$: any such length $k$ requires $h<L-\alpha(r-k)$, thus survives the pruning $h+(r-k)\le L+13$. A proper intermediate site of any longer word is a unit too.

At $k=r$ put $d=h-L$. All branches have $d\ge0$ and the possible sites are
$$z=2^d x+a,\quad a=(2^d c-A)/3^r\in B_d.$$
For $d=0$ the only shifts are 0 and 4, each with unique forward path by determinism. Equality of gains forces exactly these clocks. For $d>0$ a further inverse word must cross gain $2^d$ to win; the same holds with threshold 1 for $d=0$. This is an exact reduction, since any marked unit arrival at this new threshold can be concatenated. In particular the ancestral tests on just $x,x+4$ omit entire competitors, already at $d=1$ where $B_1=\{1,9\}$.

For large $d$ an exponential branch count is enough. If $S_i$ are the accumulated inverse exponents, then
$$0<A/3^r=\frac{2^d}{3G}\sum_{i=1}^r 3^i2^{-S_i}\le r2^d/3.$$
Each summand is at most $G$ by the short test. Possible shifts have the same parity at fixed $d$, since all inverse sites are odd. Thus $|B_d|\le 1+23\cdot 2^d/6\le4\cdot2^d$ for $d\ge14$.

## 3. Tail and replay

For a branch $z$ coming from the conditioned $x$, disregard $z\equiv0\bmod3$. A word crossing $2^d$ for the first time at $i$ contributes at most $2/3^i$ conditional probability. We can stop at that first crossing: a nonunit then cannot precede any further inverse step. By the [tilted first-crossing calculation](https://github.com/eliottcassidy2000/each-problem/commit/4930107cf606e3b9ee9ed4a604476b5e452146d6), or directly by putting probability $3/4^b$ on each positive step $b$, the sum of $3^{-i}$ over such words is at most $4^{-d}$. Indeed the word probability is $3^{-i}(3^i/2^{S_i})^2$, and stopped words are prefix-free. Thus $d>13$ costs at most $8/2^{13}$ in total, and $8\le d\le13$ uses the actual bank sizes.

For $d=0,\ldots,7$ mark the union through 14 additional odds exactly on $x=1+3t$ mod $3^{15}$. The counts surviving after each successive $d$, out of $3^{14}$:
~~~text
1337304 1130491 1127019 1105608 1104880 1101225 1100271 1100195
1337304 1130491 1128763 1118482 1117752 1114122 1112954 1112862
~~~
Count later first crossings exactly through 300 by prefix sums of paths not yet crossed. Beyond 300 use $\binom{\lfloor i\alpha\rfloor}{i}/3^i<(19/20)^i$, by the binomial theorem at success probability $5/8$ and $\alpha<46/29$, since $(8/15)(8/3)^{17/29}<19/20$. The resulting upper counts and union-bound lower fractions give the displayed intervals. This is an arithmetic obstruction to eliminating these two finite templates by strict incoming gain, not a bound on near-ties below $G$ or on an infinite future.

~~~python
from collections import defaultdict
from fractions import Fraction as F
r,L,K,D=23,35,14,13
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
    assert 3**k*2**L <= 2**h*3**r
    for b in range(1 if z*(-1)**L%3==2 else 2,L+D-h-(r-k)+2,2):
        rec(k+1,h+b,2**b*A+3**k)
 rec(0,0,0)
 assert B[0]=={0,4}
 print([len(B[d]) for d in range(D+1)])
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
    tail+=2*len(C)*(t+20*F(19,20)**(T+1))
    print(d,len(C),sum(keep),float(t),float(tail))
 tail+=sum(F(2*len(B[d]),4**d) for d in range(8,D+1))+F(8,2**D)
 lb=F(sum(keep),3**K)-tail
 print(float(lb),float(F(sum(keep),3**K)))
 assert lb>F(1189 if c==488690627959 else 1407,10000)
 assert F(sum(keep),3**K)<F(2301 if c==488690627959 else 2327,10000)
for c in (488690627959,500767495543):test(c)
~~~

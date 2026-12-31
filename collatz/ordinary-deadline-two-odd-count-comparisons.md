# An ordinary Collatz deadline is exactly two fixed parity-count inequalities

**Input and scope.** This reduction uses the finite nonrepeating path bound of [Nikzad, Frinkle and Bagherzadeh, On Bounds for Reciprocal Sums and Residues in Collatz Orbits, and Their Consequences](https://hexagonmath.org/pdf/2611.00033), abstract and §§1–3. Specifically use only the stated residue bound below, not any conjecture on termination, density, or the clock distribution. This is a paper deduction on that preprint input, not an independent audit of its finite computations. It applies to the ordinary eight-clock miss in [the prime transfer](https://github.com/randogelist/attack-on-stokes/blob/9bd5072857da62ddd4be90df4155fc328262c1ff/Local_bin/CollatzDeltaOne/CollatzDeltaOne/PrimeTransfer/Pairs.lean), not just to eventual failure. No density estimate is asserted.

Let $T$ halve an even input and send an odd input to $(3x+1)/2$. Continue through the $1,2$ cycle. Let $J_s$ count odd departures in the first $s$ steps of $T$. Let $\tau$ count *ordinary* steps to first hit 1 (or infinity), counting an odd shortcut as two steps. For $n\ge2$ and any integer $D\ge\lceil\log_2 n\rceil$, compute from $n,D$ alone
$$
 b_s=\left\lfloor\log_3(2^{s+1}/n)\right\rfloor,\quad
 t=\max\{s\ge0:s+1+b_s\le D\},\quad b=b_t .
$$
Indeed $s=\lceil\log_2 n\rceil-1$ qualifies with $b_s=0$. The eligible s form an initial interval and $b\ge0$. Use the least integer $r\ge0$ for which
$$ n(3+1/2000)^{b+r}\le 2000\cdot 2^{t+2r}. $$
The ratio of the left side to the right decreases geometrically. The claim is
$$
\boxed{\quad \tau(n)\le D \ \Longleftrightarrow\
 J_t\le b\ \text{ and }\ J_{t+2r}\le b+r .\quad}
$$
These are two binary comparisons on unmodified positive integers. Neither a prefix maximum nor a test for a repeated state is needed. Computing the count itself still requires access to the corresponding trajectory or equivalent information.

## Why a single comparison nearly suffices

The exact multiplier through s is
$$
T^s n=n3^{J_s}2^{-s}\rho_s,\quad
 \rho_s=\prod_{j<s,\ T^jn\ {\rm odd}}\left(1+\frac{1}{3 T^jn}\right).
$$
The cited input is $\rho_s<4/3$ if the s input states are distinct and all greater than 1. Even a strict bound $3/2$ would suffice.

When a trajectory reaches 2, let h be the first such date. Then the states before h are distinct and greater than 1. At $h=0$ the empty product is 1. Thus $n3^{J_h}2^{-h}$ lies in $(3/2,2]$, forcing $J_h=b_h$. The ordinary hit time is $h+J_h+1$. Consequently hitting 1 by D is equivalent to reaching 2 by t. Once at 2 the trajectory alternates. In particular a success has $T^t n\le2$, implying $J_t\le b$ by $\rho_t\ge1$, and exactly r further odds in $2r$ steps. This proves necessity.

Conversely suppose the first comparison passes but 2 has not been reached by t. If the t inputs are distinct, then
$$
3\le T^t n < (4/3)\, n3^{b}2^{-t}\le 8/3,
$$
impossible. Thus every possible false positive of the first test has **already repeated** away from the trivial cycle. In particular no late success and no unbounded orbit can give a false positive. This is why a path bound that explicitly excludes repeated inputs is useful here but not enough on its own.

## The second comparison covers repeats

Every start through 2000 reaches 1, by the short replay below. So on a nontrivial eventual cycle, every state of the entire orbit exceeds 2000, including the preperiod. At $s=t+2r$, the second test then implies
$$ 2000<T^s n\le n(3+1/2000)^{J_s}2^{-s}\le2000, $$
a contradiction. This resolves the possible repeats without assuming no other cycles exist.

Since $n3^b\le2^{t+1}$, it suffices that
$$
 (6001/6000)^b(6001/8000)^r\le1000.
$$
Thus r is zero whenever $b\le41449$, and in general $r\le\lceil (b-41449)_+/1700\rceil$ by two integer comparisons. For $n=2000$, $D=88$ this gives $(t,b,r)=(57,29,0)$; $J_{57}=34$ so the miss is already detected there. The actual ordinary time is 112.

## What remains of the eight-clock problem

Put $m=\log_2 n$, $\theta=\log_2 3$, $D=8\lceil m\rceil$, $\lambda=(8\theta+1)/(1+\theta)$. Then
$$t=\lambda m+O(1),\qquad b=7m/(1+\theta)+O(1),\qquad
t+2r\le 5.2953m+O(1).$$
Indeed the integer function defining t increases by 1 or 2, so its value there is D or D−1. In the notation $E_s=100J_s-51s$, the two upper thresholds are exactly $100b-51t$ and $100b-51t-2r$. The first is $0.903417\ldots m+O(1)$ and the second is at least $0.9002m-O(1)$. Only the second, lower threshold can be needed to catch the repeated branch. This replaces a sufficient all-date upper barrier by an exact union of two terminal upper tails. On multiples of 2000 use $n=2000u$; removing four halvings subtracts four from each observation date and does not change either odd count.

[Inselmann, Theorem 1.6](https://arxiv.org/pdf/2402.03276) controls the odd count for almost all starts simultaneously through $2m/(2-\theta)=4.81884\ldots m$. Both dates here are later. There is no justified continuation by independent bits. A vanishing mass for both tails would give vanishing eight-clock misses, hence density one; a density-one convergence theorem alone need not control late successes without a further clock estimate. The two identically defined tails can also be inserted into any finite weighted receiver without a change of measure.

## At most three fixed intervals per octave

On $2^{M-1}<n\le2^M$ take $D=8M$. The t-selection inequality is just $n>2^{s+1}3^{s-D}$. Its consecutive boundaries have ratio 6, so at most one lies in the octave. On a constant-t piece the possible b boundaries have ratio 3. In fact at most one b jump occurs within the two pieces together: the two families of b boundaries for neighboring t are $2^{t+1}3^{-j}$ and twice those values. A t jump at $u=2^{t+2}3^{t+1-D}$ (entering date $t+1$ immediately above u) is itself a boundary of the latter family. On $(u,2u)$ that family has no further boundary. The left piece can have at most one. Thus the octave splits into at most three intervals with fixed $(t,b)$. Use the common sufficient r from the bound above on each interval. The same proof applies with any r meeting the displayed inequality. No per-input choice of the clock remains inside an interval.

## Replay on 149,997 (possibly repeated) start/deadline pairs

These checks do not test hypothetical nontrivial cycles. All floors above are implemented by integer powers.

```python
def replay(n,D):
    b,p=0,n
    # invert D = t+1+floor(log3(2^(t+1)/n)) at its upper edge
    t=D
    while True:
        # Find t directly from t+1+floor(...) <= D iff n*3^(D-t)>2^(t+1).
        if n*3**(D-t)>1<<(t+1): break
        t-=1
    while 3*p<=1<<(t+1): p*=3; b+=1
    assert p<=1<<(t+1)<3*p and t+1+b<=D and (n*3**(D-t-1)<=1<<(t+2))
    r=0
    while n*6001**(b+r)>2000**(b+r+1) * (1<<(t+2*r)):
        r+=1
    v=n; j=0
    for i in range(t+2*r+1):
        if i==t: gate1=j<=b
        if i==t+2*r: gate2=j<=b+r
        j+=v%2
        v=(3*v+1)//2 if v%2 else v//2
    return (gate1 and gate2), (t,b,r)
def total(n):
    i=0
    while n>1 and i<5000:
        i+=1
        n=3*n+1 if n%2 else n//2
    assert n==1
    return i
assert 6001**41449<=1000*6000**41449 and 6001**41450>1000*6000**41450
assert 6001**1701<=8000*6000**1700
assert max(total(n) for n in range(1,2001))==181
for n in range(2,50001):
    h=total(n)
    for D in (8*(n-1).bit_length(),h,max(h-1,(n-1).bit_length())):
        assert replay(n,D)[0]==(h<=D)
print(replay(2000,88),total(2000))
```
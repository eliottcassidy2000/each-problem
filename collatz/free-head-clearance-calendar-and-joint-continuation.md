# The 7/4 conductor clock: two individually fair words sharing almost every bit

A deduction for Heraclitus's free-head model. The first-clearance law
is elementary. The short-continuation result uses a stated Plasma
estimate, not an independent verification of that estimate.

## Setting

Use the shortcut $T$, halving even inputs and sending odd inputs to
$(3x+1)/2$. Parity on $\mathbb Z[1/3]$ is taken after reduction.
As in [L3901](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/g1_tower/L3901_complete_bank_shadow_transport/_proof.md)
fix nonnegative $a,r$, positive $K,D$, a positive odd $m'$ of ternary
valuation $\nu<D$, and an integer $B$. Put
$$
 n=K-1,\quad f=a+1,\quad H=f+n,\quad
 m=m_0+2\cdot3^r j,\quad 0\le j<2^n,
$$
where $m_0$ is positive odd. Require $X_0=(2^a m_0+B)/3^r$ positive
integral and $A=2^K m'-3^Dm>0$ throughout. Write
$$
 X=X_0+2^f j,\qquad z=(B-2^a A/3^D)/3^r,\qquad u=m'/3^\nu .
$$
Parameters may depend on $n$; $m'$ is fixed **within** the bank.
Here $j$ is uniform. The first $f$ parity bits of $X$ are fixed,
with $q_0$ ones, and $T^f X=T^f X_0+3^{q_0}j$. Denote the next
$n$ bits by the free word, with prefix counts $J_i$.
It ranges bijectively over all binary words: changing bit $b$ of the
index toggles the date-$b$ parity in the progression, preserving
earlier parities, since the step is odd.

Set $k=r+D-\nu-q_0=\lceil\alpha n\rceil$, with fixed
$1/2<\alpha<\log_3 2$. The choice $\alpha=4/7$ connects to the
7/4 clock: four odd steps per seven free dates are required here.
This is a design constraint on the bank, not a universal orbit law.

Initially $X-z=2^H3^{-r-D}m'$. Until date $H$ the difference has
positive binary valuation; the two evolving values have identical
parities and their difference is multiplied by $3^{\text{parity}}/2$.
Since $X$ stays integral, the denominator exponent of the shadow at
time $f+i$ is $(k-J_i)_+$. In particular on clearance
$E=\{J_n\ge k\}$,
$$
 T^H X-T^H z=3^R u,\qquad R=J_n-k\ge0. \tag{1}
$$
The difference is odd: equality of the parities stops here.

## Exactly when did the last factor clear?

On $E$ let $L$ be the number of remaining dates after first clearance:
the $k$th one in the free word is at position $n-L$, counted from one.
Then, writing $Z_n=\sum_{i=k}^n\binom ni$,
$$
 \Pr(L=l,R=h\mid E)
   =\binom{n-l-1}{k-1}\binom lh/Z_n,\qquad
 0\le h\le l\le n-k. \tag{2}
$$
Indeed the clearing bit must be one; the earlier and later positions
have the indicated free choices. Thus $R\mid L=l$ is **exactly**
$\mathrm{Bin}(l,1/2)$, and the successive mass ratio of $L$ is
$2(n-l-k)/(n-l-1)$. With $\mathrm{Geo}(b)$ denoting the law
$(1-b)b^j$ on $j\ge0$, the limiting pair is
$$
 L_\infty\sim\mathrm{Geo}(2(1-\alpha)),\qquad
 R_\infty\mid L_\infty=l\sim\mathrm{Bin}(l,1/2).
$$
In particular $R_\infty\sim\mathrm{Geo}((1-\alpha)/\alpha)$
by the generating function. Convergence of the joint law is
$O_\alpha(1/n)$ in total variation: each successive ratio is bounded
by a fixed $b<1$ for large $n$ and differs from its limit by
$O_\alpha((1+l)/n)$ (extend by zeros after the support). Telescope
the products to get a summable $O_\alpha((l+1)^2b^{l-1}/n)$ error
before normalization. At $\alpha=4/7$, the limiting probability of
first clearing exactly at the deadline is $1/7$, while the probability
of no surplus is $1/4$. These are not the same event.

## Two continuations, also inside short index intervals

Let $\psi_\ell$ be the bijection from residues modulo $2^\ell$ to
length-$\ell$ shortcut words, valid also on negative integers by
the same bit argument. For $W,W'$ the two parity words starting at
date $H$, equation (1) gives
$$
 W'=\psi_\ell\big(\psi_\ell^{-1}(W)-3^R u\big).
 \tag{3}
$$

Use the pinned paper's [admissible-count continuation theorem](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/ballot_continuations.tex#L1065-L1118)
with its stated inputs, including the finite-place Subspace Theorem.
Take $q_0\le Cn$ for fixed $C$. There exist $\delta,b>0$ such that
for every interval $I\subseteq[0,1)$ of length at least $2^{-\delta n}$
and every $\ell\le bn$, the following model has total variation error
$O_{\alpha,C,M}(n^{-M})$ for **every** fixed $M$, relative to the law
of $(L,R,W,W')$ conditional on $E$ and $j/2^n\in I$:

1. Draw $(L,R)$ by the **finite** law (2).
2. Independently draw $W$ uniformly from $\{0,1\}^\ell$.
3. Produce $W'$ by (3), not by a second independent draw.

**Proof.** Write $\lambda=\log_3 2$. Choose
$\delta<H_2(\alpha)-H_2(\lambda)$ and $b+\delta<b_0$, the paper's
short-continuation constant, all entropies in bits. For the denominator,
sum the relative theorem at word length zero over the exact count
slices $k\le i\le\lceil\lambda n\rceil$, admissible by the cited
slice lemma. Even charging the whole higher tail to $I$ costs at most
$2^{-n(H_2(\alpha)-H_2(\lambda)-\delta)+O(\log n)}$ relative to
$|I|\Pr(E)$ by the binomial bound. Hence the denominator is
$|I|\Pr(E)(1+O_M(n^{-M}))$.

For $l\le C_M\log n$ the event in (2) fixes counts at the three
dates $n-l-1,n-l,n$ to $k-1,k,k+h$ respectively. It is a count
event with a single final count. Under Bernoulli bias $\alpha$ the
first restriction has probability $\gg_{\alpha,C_M} n^{-1/2}$
by Stirling (deviation $O(\log n)$); the remaining $l+1$ bits have
at least one specified realization costing only a polynomial factor.
It is therefore admissible with fixed exponent depending on $M$.
Apply the quoted theorem for each $W$ and these events, and sum the
relative errors. Equation (3) is deterministic. The omitted reference
mass is $O_M(n^{-M})$ by the geometric ratio bound with $C_M$ large.
The omitted actual mass is equally small by subtraction from the
denominator just proved. This proves the assertion without assuming
that arbitrary subsets of count histories are admissible.

## The information lost is a constant, not another word

In the finite model both marginals are uniform. Given $W$, distinct
$R$ produce distinct $W'$ precisely up to reduction modulo
$P_\ell=\mathrm{ord}_{2^\ell}(3)$, since $u$ is odd. For $\ell\ge3$
this period is $2^{\ell-2}$: $v_2(3^2-1)=3$, and each subsequent
squaring adds exactly one, while odd powers cannot be one mod four.
Thus, for $3\le\ell\le bn$,
$$
 I(W;W'\mid E,\ j/2^n\in I)
  =\ell-H_{\text{(2)}}(R\bmod P_\ell)+O_M(n^{-M}).
$$
Here the middle expression uses law (2); the error follows by coupling
the two laws with their TV error $\epsilon$, costing at most
$H_2(\epsilon)+2\ell\epsilon$ per entropy by conditioning on mismatch
(use a higher exponent in the TV estimate). If $\ell\to\infty$ in
this range, the entropy term tends to that of $R_\infty$ by geometric
tail domination, uniform also after wrapping. For $\alpha=4/7$:
$$
 I(W;W'\mid E,\ j/2^n\in I)
    =\ell-\big(2+3\log_2(4/3)\big)+o(1).
$$
So each future looks fair while the second costs only about 3.245
additional bits. The paired residue difference retains the surplus,
not the full clearance date.

## Longer words: exponential rates only

With $I=[0,1)$ and $q_0$ bounded, both marginals on $E$ assign every
word probability $2^{-\ell+o(n)}$ for $\ell\le47n/142$.
The [L14145 ledger](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L14145_continuation_at_a_fixed_odd_count/_index.md)
gives the narrower $28/87$ fixed-count range. Here we use the
[paper's $47/142$ specification](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/stopping_times_rates.tex#L66-L75),
[largest-atom bound](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/stopping_times_rates.tex#L1026-L1043)
and [every-word count](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/stopping_times_rates.tex#L1579-L1596)
as inputs. For the lower bound use the single slice $R=0$, of positive
limiting conditional mass. For the upper bound every free word with
$J_n\ge k$ has biased mass at least $2^{-nH_2(\alpha)+O(1)}$ since
$\alpha>1/2$. For $W'$ use at most $n+1$ possible actual words by
(3), one per surplus. Sum their biased atom bounds and divide the
resulting count by $Z_n=2^{nH_2(\alpha)+O(\log n)}$. In particular
the paired mutual information is $\ell-o(n)$ by the marginal
min-entropy bound and the $O(1)$ entropy of $R$ on $E$. This coarser
statement does not supply the constant correction at long lengths.

## Replay and limit

The following exact rational check covered 49,128 heads in 33 banks.
It checks (1)–(2), not the analytic input. The varying $m$ and $A$
do not certify a choice for a fixed ordinary orbit, let alone descent.

```python
from fractions import Fraction
from math import comb
from collections import Counter
def circuit(x,t):
    for _ in range(t):
        x=(3*x+1)/2 if x.numerator%2 else x/2
    return x
cases=0
for a,r,nu in [(0,0,0),(1,1,1),(3,1,2)]:
 for n in range(3,14):
    K=n+1; H=a+K; f=a+1; k=(4*n+6)//7
    X0=1
    def odds(x,t):return sum(circuit(Fraction(x),i).numerator%2 for i in range(t))
    q0=odds(X0,f); B=3**r*X0-2**a
    D=k+nu+q0-r
    assert D>nu
    u=2*3**D*(1+2*3**r*2**n)+1
    while u%3==0:u+=2
    result=Counter()
    for j in range(2**n):
        m=1+2*3**r*j; A=2**K*3**nu*u-3**D*m
        assert A>0
        x=Fraction(2**a*m+B,3**r)
        z=Fraction(B,3**r)-Fraction(2**a*A,3**(r+D))
        first=None
        for t in range(1,H+1):
            assert x.numerator%2==z.numerator%2
            x=circuit(x,1); z=circuit(z,1)
            if z.denominator==1 and first is None:first=t
        if first:
            e=(x-z)/u; h=0
            while e>1: e/=3; h+=1
            assert e==1
            result[(H-first,h)]+=1
        cases+=1
    assert result==Counter({(l,h):comb(n-l-1,k-1)*comb(l,h) for l in range(n-k+1) for h in range(l+1)})
print(cases,'heads, 33 joint laws')
```

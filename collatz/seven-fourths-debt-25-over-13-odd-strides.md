# The 7/4 Collatz debt on odd-stride progressions through 25m/13 dates

**Scope.** This is a paper transfer of the block norm and binary matching arguments of [Plasma L14188](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L14188_three_fifths_on_progressions/_proof.md). I use its stated finite-place rational Subspace Theorem and its ternary digit estimate at bias $1/\log_2 3$ as inputs. I have not independently verified the imported digit computation. This changes the slope, deadline, endpoint treatment and allowed strides; it is not a formal verification of the source or a proof of convergence.

Let $T$ halve evens and send odd $x$ to $(3x+1)/2$. Write $J_i$ for the number of odd departures in the first $i$ shortcuts,
$$p=4/7,\quad \theta=\log_2 3,\quad d_0=1-p\theta,\quad I(t)=1+t\log_2t+(1-t)\log_2(1-t).$$
Consider $2^m$ starts $x=x_0+3^K Q u$, $0\le u<2^m$, $x_0\ge1$, $0\le K\le Cm$, Q positive and coprime to six with $\log Q=o(m)$. For $0\le N\le25m/13$, each of these counts A satisfies
$$\log_2 A=m-NI(p)+o(m):$$

* $7J_i-4i\ge0$ at every date $1\le i\le N$;
* just $7J_N-4N\ge0$;
* with $x_0\ge2^m$, $T^ix\ge2^{-d_0 i}x$ at every such date, also with strict inequalities.

Errors are uniform given C and a fixed sublinear envelope for $\log Q$. The count tests still work with lower barrier $-o(m)$ instead of zero. At the endpoint the exponent is about **0.9715925693** per free bit. This applies to 2000 times consecutive positive integers **after the four forced halvings**, by using Q=125. In the original clock the debt is then shifted down by 16, not zero. The decreasing size line is not a no-drop test.

## 1. Moving the odd stride into the two-group proof

We refer to numbered displays of the linked proof. In its (2) multiply the whole right side by $Q^{-1}$ modulo $2^N$. Lifting one starting bit still toggles one parity; the new increment is odd. For $N\le m$ all words occur equally often; the central slice with $\lceil pN\rceil$ ones, rotated at a minimum of its centered prefix sums, gives the lower bound within a polynomial factor. For $N=m+o(m)$ above m, require that many ones by m with the corresponding rotated prefix control; for the upper bound allow all final excess bits to be ones. The logarithmic costs differ by $o(m)$.

Suppose now $B=N-m$ is bounded below by a positive constant times m along a subsequence. In (4) every block multiplier has the additional odd unit $Q^{-1}$. Its order and coset argument are unchanged. In the spacing proof (5), multiply a hypothetical small difference by Q **before** introducing the rational remainders. The initial integer now has size at most $Q2^m$, the old block coefficients are restored, the final binary divisibility is unchanged, and the separated valuations and fixed forms are unchanged. The product bound becomes $Q2^{-\eta m}\le 2^{-\eta m/2}$ eventually for each fixed positive margin. The heights are still exponential in m. Thus (6) holds with the same normalized loss. In the fresh binary section the additional odd unit only permutes the two lifts at each date. It does not alter the conditional lower bit probabilities.

## 2. Upper bound: five ranges suffice

Use the same piece subdivision, row choices and cost accounting in (3)–(7), now with $B/N\le b=12/25$. For clarity let
$$a_q=\frac{q(1-q)}{q^2+(1-q)^2},\quad A_q(t)=1+t\log_2 q+(1-t)\log_2(1-q),\quad y=\theta t-1,$$
where t is the piece slope. The rows (saving S, width W per group) we use are:

1. $y<-1/2$: $(\log_2(4/3)-t,\ 4(1+y)/5)$.
2. $-1/2\le y\le0$: $(A_q(t),a_q)$ for the q below.
3. $y\ge0$: binary $(A_q(t)-a_q y,\ a_q(1+y))$ or ternary $(A_{q_*}(t),h(1+y))$, with $q_*=1/\theta$, $h=9/28$.

These come from binary replacement with cost $a_q\log_2(M/2^d)$ and ternary replacement at the original bias $q_*$, not a new ternary estimate. For each mixing parameter z choose the middle q and $\sigma=\log_3(q/(1-q))$ as follows:

| z | middle q | high-slope options |
|---|---|---|
| 0–.115 | 4/7 | binary and ternary at $q_*$ |
| .115–.33 | .555 | same |
| .33–.51 | .533 | same |
| .51–.60 | .525 | same |
| .60–1 | .525 | binary at 4/7 |

On each closed range the best offered row satisfies
$$S+z(W-b)\ \ge\ I(p)+\sigma(y+d_0).$$
The low row is affine in y, worst at z=1 and the smallest σ. For the middle row the difference is exactly $A_q(p)-I(p)+z(a_q-b)$; check the left endpoint, with equality throughout the first range. For high y in the first four ranges the ternary line after subtraction increases in y. The two options intersect at $y=kz/(1-kz)$ with $k=1-h/a_{q_*}$. Check the binary line at zero and the ternary line at that intersection. A smaller k suffices for the latter. With $U\le I(q_*)-I(p)$, $\chi\le\log_3(q_* /(1-q_*))$, and $u=U-\sigma d_0$, the sufficient crosspoint test is
$$u+z(h-b+k(\chi-\sigma-u))+kbz^2\ge0.$$
For the last range the high difference is $(\log_3(4/3)-\sigma)(y+d_0)-(1-z)b y$. Check both y endpoints at the leftmost z. See exact inequalities below.

Averaging the displayed separation over pieces with final count ≥pN drops the last linear term, since the average of $y+d_0$ is nonnegative. A sublinear negative allowance changes this by $o(1)$ when N is comparable to m. The same compact-convex separation as in (8) gives a mixture satisfying both entries of (7), rounded to whole block pairs as there. Thus the upper log count is $m-NI(p)+o(m)$. For $N=o(m)$ the same allowance is harmless by the trivial upper bound.

## 3. Lower bound: reach the exact endpoint without a zero margin

A fixed number of sections at bias p fails to give strict slack at $B/N=b$. First record the strict version: for any fixed $1/2<r<3/5$ with $\theta r<1<2\theta r$ and $B/N\le b'<a_r$, the all-prefix r-test has log count at least $m-NI(r)-o(m)$.

To see this, in source (9) take $a=a_r$ and replace seven by a sufficiently large **fixed** number H of sections. Use precisions $\lfloor B(1-a^j)/(1-a^H)\rfloor$. After prescribing $\lceil\xi m\rceil$ initial ones the margin per m, up to rounding, is at least
$$a(1-\xi)-\frac{b'}{1-b'}\frac{1-a}{1-a^H}>0$$
for H large and ξ sufficiently small. Thus the same binary replacement yields (10) since the two spacings buy a full block width. The digits of the fresh matching noise have probabilities r and 1−r in either order, both ≥2/5. This is exactly the hypothesis used in the reverse inequality following (11). The median carry restriction costs at most a factor four; at each of H fixed stages remove large cells, match the two separately restricted distributions with the fresh section, discard exceptional prefixes, and only then fix the new block counts. All tolerances can be chosen backwards just as in L14188 because the number of stages is fixed before m grows. This yields matched mass ≥$2^{-B-o(m)}$ in the sense of arbitrarily small normalized losses, at total count $rN+o(m)$, and the asserted lower count by restoring the word weights. Near $N=m$ use the elementary argument above.

For the endpoint, fix small $\gamma>0$, take $N'=\lfloor(1-\gamma)N\rfloor$ and $r=p(1+6\gamma/5)$. Then
$$
1-\frac m{N'}\le 1-\frac{1-b}{1-\gamma}<a_r.
$$
Indeed the two sides of the strict inequality agree at zero, but the left derivative is $-(1-b)$, and the right one is $-(343/625)(6p/5)$, strictly larger. For small fixed γ the slack is fixed. Also $rN'>pN$ for all large N. Thus every actual start counted at the shorter, slightly steeper deadline satisfies the p-barrier **even if all remaining letters are zero**. No independent high-bit choice is needed. Let γ decrease to zero after the lower limit, using continuity of I. Bounded N is elementary.

Finally the initial parity 1 gives strict size excess on the prefix test. Conversely on the weak size test all inputs are at least $2^{m-d_0 N}$, exponentially large since $25d_0/13<1$. The logarithmic correction in the affine product is $o(1)$, so the final count cannot miss pN by the minimal positive discrepancy 1/7. This proves both size versions.

## 4. What an eight-clock estimate still needs

At the endpoint the histories above have a power-saving proportion. Even a perfect treatment of those histories does not bound the late mass on the complementary, much larger population. In particular a negative 7/4 debt is not a certificate of reaching one by a given deadline. The number **2000 itself** is a check. Remove four halvings and start the clock at 125. The next two shortcuts are 125→188→94: J₂=1, so debt is −1, with a genuine drop below 125. Yet 2000 takes 112 ordinary steps to reach one, missing the deadline 8 ceil(log₂ 2000)=88.

More precisely on 1≤u≤2^m discard just the all-prefix survivors from 125u through floor(25m/13). For **any** deadline or any Boolean event on 2000u the change in the fraction, normalized by the original sample size, is at most 2^(−0.0284074307… m+o(m)). Renormalizing on the retained set obeys the same bound by convex mixture. Thus a limiting upper estimate of deadline misses on the paid population would suffice in the [weighted 2000 test](https://github.com/eliottcassidy2000/each-problem/commit/bb2454b6830bedb83d9be4d0403f43704104d34a); estimating only the unpaid tail cannot supply that hypothesis. No density-one result follows.

## Scalar certificate

The script uses the first 25 terms of the atanh logarithm series with a geometric remainder. The first row's middle equality is symbolic. The last assertion checks the derivative comparison at the lower endpoint. The check covers the new scalar inequalities only, not the imported analytic lemmas.

```python
from fractions import Fraction as F
def logbounds(x):
    assert 1 <= x <= 3
    y=(x-1)/(x+1)
    s=sum(2*y**i/i for i in range(1,50,2))
    return (s,s+2*y**51/(51*(1-y*y)))
l2,u2=logbounds(F(2))
l3,u3=logbounds(F(3))
def lo(x):return logbounds(x)[0]/u2
def hi(x):return logbounds(x)[1]/l2
def smin(q):return logbounds(q/(1-q))[0]/u3
def smax(q):return logbounds(q/(1-q))[1]/l3
def Alo(q,t):return 1-t*hi(1/q)-(1-t)*hi(1/(1-q))
def atom(q):return q*(1-q)/(q*q+(1-q)**2)
p=F(4,7); b=atom(p);h=F(9,28)
T=F('1.58496250'); x=F('.63092975'); X=F('.63092976')
assert T<l3/u2<u3/l2<T+F('0.00000001')
assert x<l2/u3<u2/l3<X
I=1-p*lo(1/p)-(1-p)*lo(1/(1-p))
U=F('.0352725'); A=F('.4358297'); chi=F('.488077')
assert U < Alo(x,x)-I and A < atom(X) and chi < smin(x)
d=1-p*T; k=1-h/A
for q,l,r in [(p,0,115),(F('.555'),115,330),(F('.533'),330,510),(F('.525'),510,600),(F('.525'),600,1000)]:
    l,r=F(l,1000),F(r,1000)
    s=smax(q)
    # low slopes: worst at z=1, smallest sigma
    for y in (F(-1),F(-1,2)):
        assert lo(F(4,3))-(1+y)/T+F(4,5)*(1+y)-b-I-smin(q)*(y+d)>0
    # middle slopes; q=p is equality
    assert q==p or Alo(q,p)-I+l*(atom(q)-b)>0
    if l>=F(3,5):
        gap=smin(p)-s
        assert gap>0 and (1-p*(T+F('.00000001')))*gap+(T+F('.00000001')-1)*min(0,gap-(1-l)*b)>0
        continue
    assert chi>s and U-s*d+r*(A-b)>0
    # lower bound for crosspoint after multiplying by 1-kz
    u=U-s*d
    v=(h-b)+k*(chi-s-u)
    z=max(l,min(r,-v/(2*k*b)))
    assert u+v*z+k*b*z*z>0
assert b==F(12,25)
assert (1-b) > F(6,5)*p*F(343,625)
x=2000
t=0
while x>1 and t<150:
    x=x//2 if not x%2 else 3*x+1
    t+=1
assert (x,t,8*(2000-1).bit_length())==(1,112,88)
print("all five closed ranges and the 2000 clock pass")
```

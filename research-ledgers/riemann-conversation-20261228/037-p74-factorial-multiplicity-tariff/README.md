# Conversation passage 74 — exact factorial-height multiplicity tariff and fifth-power multiplier exclusion

Corpus 37/87, passage 74, lines 40037–40681. This passage contains the square-shell style factorial sieve and a conditional abc argument for triangular factorials, among other marked gluing themes. There is now a stronger published route: [Hotta, Theorem 1.4, December 15, 2026](https://hexagonmath.org/pdf/2612.02559v1), building on the OpenAI cyclic height theorem. The previous [two-price deduction](https://github.com/eliottcassidy2000/each-problem/commit/12437d419115ea9a9346349e5e37e4219b4b6127) and [support-growth theorem](https://github.com/eliottcassidy2000/each-problem/commit/f5ebca9e4f8d2ce9dd70149202d3976d120c68a7) independently replayed much of that route. Here we retain the full multiplicity row from Hotta instead of replacing it by two prices. This gives a stronger threshold and a new obstruction for an unrestricted perfect-power multiplier.

**Dependency:** the results for infinite n below are mathematical consequences of the cited Proposition 4.2 and Lemma 5.1 (and hence their external cyclic-height theorem). I read those precise statements and independently ran all integer/log interval certificates in this note. I did not build the external Lean dependency tree or independently prove its spectral inequality. The finite sieve is unconditional. This is not a new elementary proof of abc or a claim of priority for the triangular-factorial classification.

## 1. Literal baseline, exact threshold

Let P=u(u+1)=2c n!, c,u positive integers. Set gamma=69/1000 and use the decreasing multiplicity prices e_j from Proposition 4.2, in thousandths, listed for j=1,...,10:

    E = [736,472,400,328,270,230,199,173,154,138].

For j>=10 keep E_j=138, and E_0=0. Let W(P)=sum_{p|P} (E_{v_p(P)}/1000) log p. For consecutive positive integers, Proposition 4.2 gives gamma log P < W(P)+20. Its hypotheses hold because gcd(u,u+1)=1 and u+1<=sqrt(2P)<3sqrt(P).

Define the exact baseline

    B(n)=gamma log(2 n!) − W(2 n!) − 20.

The paper bounds W by a telescoped floor estimate. Instead maintain the actual factorial valuations and evaluate B with certified rational intervals. The last n<=8000 at which B is not positive is **5956**. In scaled units 10^12, the lower and upper bounds on 1000 B at the two adjacent indices are:

| n | lower | upper |
|---:|---:|---:|
| 5956 | -351301255481606 | -351301055599700 |
| 5957 | 248468981668861 | 248469181569604 |

All n=5957,...,8000 have strictly positive lower bounds (smallest 248468981668861). For n>=8000 the cited Lemma 5.1, with E and gamma as above, supplies gamma(log(n!)−log(4n)) > F_E(n)+2log(4n)+20; here W(2n!)<=F_E(n) by Proposition's decreasing price rule and v_p(n!)>=floor(n/p). Hence B(n)>0 for every n>=5957.

For c=1 this immediately excludes all those n. Below the bound, 13 primes 5981,...,6089 give the exact residue-sieve survivors {0,1,3,5}. Since 8n!+1 must be a square, no missed candidate can arise. Their factorial values are 1,6,120. This is an independent smaller cutoff/sieve using the optimized published height row, not a proof without that theorem.

## 2. Exact necessary price of a multiplier, beyond prime support

Write c=prod p^{a_p}, and b_p=v_p(2n!). Define R_j=prod_{p>n, a_p=j}p for j>=1. For old primes p<=n, let a_p=0 if absent. On n>=5957 all old p actually have b_p>=1. Subtract the height inequality for the new product from the baseline bookkeeping:

    sum_{j>=1} (E_j/1000 − gamma j) log R_j
        > B(n) + sum_{p<=n} [gamma a_p +(E_{b_p}−E_{b_p+a_p})/1000] log p.     (1)

This is just log P=log(2n!)+log c and the primewise price difference. All terms on its right after B are nonnegative. The new-prime coefficients in thousandths are

| exponent j | 1000(e_j−gamma j) | contribution per log(p^j), times 1000 |
|---:|---:|---:|
| 1 | 667 | 667 |
| 2 | 334 | 167 |
| 3 | 193 | 193/3 |
| 4 | 52 | 13 |
| 5 | -75 | -15 |
| 6 | -184 | -184/6 |
| j>=7 | negative | negative |

After j>=5 every coefficient is negative, since E_j<=270 and gamma j>=345/1000.

**Theorem (using the cited height inequality).** For any n>=5957 and any positive multiplier c such that c n! is triangular, there exists a prime p>n dividing c with 1<=v_p(c)<=4. In particular **no perfect kth-power multiplier for k>=5 can make n! triangular at any n>=5957**, even with arbitrarily many new primes and no bound on c. More generally if each new prime factor has exponent at least r, for 1<=r<=4,

    log c > B(n)/(E_r/(1000 r) − gamma).

Indeed the per-log-cost rate e_j/j−gamma is decreasing in j; old factors never help and new factors j>=5 actually increase the deficit. The four denominators are 667/1000,167/1000,193/3000,13/1000, respectively. For a squarefull new-prime part, the minimum log multiplier cost is almost four times the universal squarefree cost; for fourth-power new prime parts the lower cost is over 51 times the universal cost. Since B(n)=gamma n log n−O(n) (Stirling, W(2n!)<=0.736 theta(n)=O(n)), the asymptotic lower bounds on log c in units n log n have leading coefficients at least 69/667,69/167,207/193,69/13. This is a support-and-depth obstruction; it does not assert existence of multipliers achieving these costs.

A further necessary condition for any n>=5957 is

    667 log R_1 +334 log R_2 +193 log R_3 +52 log R_4
       > 1000 B(n)+sum_{j>=5}(69j−E_j)log R_j
         +sum_{p<=n}(69a_p+E_{b_p}−E_{b_p+a_p})log p.

So making arbitrarily deep new-prime towers cannot replace the few low-exponent owners. The fifth-power boundary is not inferred from Pell or Collatz numerology: it is the literal change of sign in the height budget.

## 3. Exact reproducible certificate

Scale S=10^12. Evaluate log n=h log 2+2 atanh((n−2^h)/(n+2^h)), h=floor(log2 n). Each argument is in [0,1/3], including log 2=2 atanh(1/3). Twenty terms with each term rounded down lose less than 20 scaled units to rounding and less than 1 to the geometric tail, giving width 21 for each atanh read. Multiplying by h and adding gives width 21(h+1). Maintain separate lower and upper weighted prime sums using the exact integer coefficients (all nonnegative even when their increments are negative). The code then has a deterministic sign certificate; no float or probabilistic primality test is used.

```python
from collections import Counter
from math import isqrt
S=10**12;N=8000
def atanhL(a,b):
    A=a;B=b;z=0
    for j in range(20):
        z+=2*S*A//((2*j+1)*B)
        A*=a*a;B*=b*b
    return z
L2=atanhL(1,3)
def logI(n):
    h=n.bit_length()-1;b=1<<h
    l=h*L2+atanhL(n-b,n+b)
    return l,l+21*(h+1)
lo=[0]*(N+1);hi=lo[:]
for n in range(1,N+1):lo[n],hi[n]=logI(n)
sp=[0]*(N+1)
for p in range(2,N+1):
    if not sp[p]:
        for j in range(p,N+1,p):
            if not sp[j]:sp[j]=p
E=[0,736,472,400,328,270,230,199,173,154,138]
def price(t):return E[min(t,10)]
v=Counter({2:1});fl=lo[2];fu=hi[2];wl=736*lo[2];wu=736*hi[2]
bounds=[]
for n in range(1,N+1):
    fl+=lo[n];fu+=hi[n]
    f=Counter();m=n
    while m>1:
        p=sp[m];f[p]+=1;m//=p
    for p,k in f.items():
        change=price(v[p]+k)-price(v[p]);v[p]+=k
        wl+=change*lo[p];wu+=change*hi[p]
    lower=69*fl-wu-20000*S;upper=69*fu-wl-20000*S
    bounds.append((n,lower,upper))
last=max(n for n,l,h in bounds if l<=0)
assert last==5956 and bounds[last-1][2]<0
assert min(l for n,l,h in bounds if n>last)==248468981668861
possible=list(range(last+1));p=last
def prime(x):return x>=2 and all(x%i for i in range(2,isqrt(x)+1))
counts=[]
while len(possible)>4:
    p+=1
    while not prime(p):p+=1
    sq={i*i%p for i in range((p+1)//2)}
    f=1;j=0;keep=[]
    for n in possible:
        while j<n:j+=1;f=f*j%p
        if (8*f+1)%p in sq:keep.append(n)
    possible=keep;counts.append((p,len(possible)))
assert counts==[(5981,2963),(5987,1514),(6007,753),(6011,371),(6029,196),
                (6037,93),(6043,49),(6047,24),(6053,15),(6067,8),
                (6073,5),(6079,5),(6089,4)]
assert possible==[0,1,3,5]
print(last,counts,possible)
```

## 4. Cross-archive connections and precise status

* [Odd-prime selective factorial tariff](https://github.com/eliottcassidy2000/abstract-structures/commit/e81604bb177a757dc513cd1b38207b16a0f09460): a factorial divisibility is not just a total count; the present tariff prices each distinct valuation separately, whereas that theorem concerns an excursion-sector unit witness.
* [Zsigmondy support versus power novelty](https://github.com/eliottcassidy2000/math/commit/a365e97d367b0ce7ae804c7e26c3349472bb8b10): a new prime at high power can fail to buy a new positive height margin. Our obstruction explicitly forces some new owner prime of bounded exponent, rather than novelty alone.
* [Exact ABC stencil height optimality](https://github.com/eliottcassidy2000/math/commit/7ae2cbfceadbf81353875388a69fc4d59a93a434): keeps the logarithmic witness cost before using an external height theorem. Here the exact factorial baseline rather than its coarse floor proxy tightens the finite cutoff.
* Peer's [new-prime support bound](https://github.com/eliottcassidy2000/each-problem/commit/f5ebca9e4f8d2ce9dd70149202d3976d120c68a7) used a two-price specialization and showed new primes are mandatory. The optimized ten-price row yields the new maximum allowable depth of *some* such prime, namely four.

The completed classification of triangular factorial values is already recorded with source provenance in [proven-conjectures](https://github.com/eliottcassidy2000/proven-conjectures/commit/5775f46196390494e6795ed3a1293bdb867278e1). This note independently certifies the reduced finite cutoff and extends its necessary multiplier condition. The dependency on the recent published cyclic-height inequality is explicit throughout; no abc or unrestricted factorial-multiplier existence theorem is claimed.

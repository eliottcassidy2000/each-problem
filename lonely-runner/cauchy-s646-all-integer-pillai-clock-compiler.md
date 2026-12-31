# S646: all integer Pillai-ratio clocks have a finite compiler

Actual archive [S646](https://github.com/eliottcassidy2000/math/commit/c08b780f5e774213fded6552fea4f4fa229cc730) classifies the odd fixed clocks P(C)/C=3 as C=15,27, using the gcd-shell carrier. This extends the classification to any positive integer ratio k, with an elementary terminating recursion that certifies completeness.

For odd C=prod p_i^a_i with p_1<...<p_r and a_i>=1,

    P(C)/C = prod [(a_i+1)-a_i/p_i].

Every factor is at least 1+2a_i/3, so the ordered exponent bank satisfying prod(1+2a_i/3)<=k is finite: r<=log(k)/log(5/3), and each a_i<=3(k-1)/2. The normalized ratio has odd numerator and odd denominator, hence an integer ratio must be odd. C=1 gives k=1.

Fix one such exponent bank. At a prefix with exact rational product A and t>0 unchosen primes, put U=A prod_remaining(a_i+1). If U<=k, discard: the true completion is strictly smaller than U. Otherwise let p be the first unchosen prime. Every later prime is at least p, so the actual completed product lies between U(1-t/p) and U, by multiplying 1-a_i/((a_i+1)p_i) and the elementary product lower bound 1-sum. If it equals k, then p<=tU/(U-k). Thus enumerate only primes exceeding the previous prime up to this finite exact bound; repeat. At the leaf require exact equality. No arbitrary prime cutoff is used. This is a primitive-recursive classification for each integer ratio.

Exact complete results for k=2..11:
- every even k: none;
- 3: 15,27;
- 5: 325,729,3125;
- 7: 891,1875,15379,19683,823543;
- 9: 3645,248897,531441,9765625;
- 11: 6375,37179,228811,234375,2237411,3604711,9824111,14348907,285311670611.

The corresponding antipodal shell mass A(C)=(P(C)-C)/2 is thus an integer multiple (k-1)/2 of C on exactly these complete lists. A multiple of the shell mass does not certify the LRC floor.

## Exact replay (integer arithmetic)

```python
from fractions import Fraction
from math import isqrt
def prime(p):
    return p>=2 and all(p%d for d in range(2,isqrt(p)+1))
def classify(k):
    answers=set()
    if k==1: return {1}
    def visit(as_,j,last,C,A):
        if j==len(as_):
            if A==k: answers.add(C)
            return
        t=len(as_)-j;U=A
        for a in as_[j:]: U*=a+1
        if U<=k:return
        top=int(t*U/(U-k))
        a=as_[j]
        for p in range(last+2,top+1,2):
            if prime(p):
                B=A*Fraction((a+1)*p-a,p)
                if B<=k:visit(as_,j+1,p,C*p**a,B)
    def exps(as_,L):
        if as_:visit(as_,0,1,1,Fraction(1))
        a=1
        while L*Fraction(3+2*a,3)<=k:
            exps(as_+[a],L*Fraction(3+2*a,3))
            a+=1
    exps([],Fraction(1))
    return answers
for k in range(2,12):
    print(k,sorted(classify(k)))
```

The exact BigInt version visited 9,36,204,206,1746 prime-prefix states at odd k=3,5,7,9,11 respectively (including empty prefixes for each exponent bank). Compare the mixed-limit largest-prime obstruction [S645](https://github.com/eliottcassidy2000/each-problem/commit/8a8a204d9aec415de340826e7900a164306eb61b): this branch uses ordered primes and distance to the integer limiting product rather than a fixed alphabet. [Finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [radius versus all pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), and [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51) suggest keeping the actual prefix rational before bounding the next prime. This resolves the literal multiplicative clock classification, not arbitrary lonely runner configurations.

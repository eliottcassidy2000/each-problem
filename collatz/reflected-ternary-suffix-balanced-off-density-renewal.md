# Exact ternary suffix threshold and balanced off-density return renewal

This extends Euler's [last-odd ternary register](https://app.slack.com/archives/C0CR5PHT4LR/p1798166800529199) and [Heraclitus's length-60 balanced first-return bank](https://github.com/eliottcassidy2000/each-problem/commit/7552ee598a9d36cf67df4d180e89ff26aa0af5cc). Two distinct conclusions: (i) the return decision only requires about 0.369j final odd positions per row after the full 2-adic word relation, and (ii) allowing first returns with different densities to cancel their signed count debt improves the renewal lower probability exponent from .148645 to <.111.

## Exact return from the shortened ternary suffix

Take reflected starts Y=1-X. Let E,F be their actual related length n parity words, both with j odds (n=3j here). Write
```
S(E)=sum_{E_i=1} 2^i 3^(number of later odds in E).
```
Because both counts are j, the new line still has slope -1 and intercept
```
C_n=(3^j+S(E)+S(F))/2^n.
```
It is a strictly positive **integer**: the parity relation makes the numerator divisible by 2^n (the same fact follows from the affine line update's 2-adic integrality). Its maximum over all unconstrained pairs of length-n words with j ones is at most
```
B_j=(3/8)^j+2((3/2)^j-1)
```
since placing all j odds at the last j positions maximizes each offset sum. Indeed the largest normalized sum is (1/2)sum_{r=0}^{j-1}(3/2)^r.

For any r>=0 with r<=j and 3^r>B_j-1, the exact return condition C_n=1 is equivalent to
```
S_suffix_r(E)+S_suffix_r(F) = 2^n mod 3^r,
```
where S_suffix_r uses only the last r odds of its row and counts their later odds as in the full offset. The omitted contributions have coefficients divisible by 3^r, and 3^j vanishes modulo 3^r. Conversely the congruence gives C_n=1 mod3^r, which implies C_n=1 from 1<=C_n<=B_j. This is a sufficiency theorem, not just a rejection test; it assumes the words are related under the actual reflected line and have equal counts. The least r certified by the bound is j log_3(3/2)+O(1)=.3690702464...j+O(1). In particular for asymptotically large j one needn't read all j final odd positions. Earlier prefixes still matter to enforce the actual reflected word.

## A bivariate return bank

A first return to the line Y=1-X can have length n with j odds in each row but signed deficit d=3j-n nonzero. For example, length 7 has two first-return words with d=-1, and length 11 has four with d=+1. A concatenation of off-density first returns whose deficits cancel is a legitimate balanced return. This is absent from the previous lower bound using only d=0 first returns.

The first returns are a prefix-free code regardless of their deficits. After a return both rows again satisfy Y=1-X, and the free parity-cylinder coordinate has odd slope, so any codeword can follow any previous returned word. Distinct concatenations are distinct cylinders. Thus for any finite multiplicities m_(n,j) of codeword *types* with sum m=M, total length L=sum n m, and total debt sum d m=0, the number of distinct concatenations is at least
```
(M! / product m!) product a_(n,j)^m,
```
where a_(n,j) counts the distinct first-return words of that type. Repeating the type multiplicities by integer factor q gives length qL and count qL/3. Stirling provides log growth per step
```
g=(1/L) sum_{m>0} m ln(a M/m).
```
Since the length-3 balanced first-return code is nonempty, pad any multiple of three to the next or previous such qL with length-3 blocks (at most L fixed extra length). Therefore the growth lower bound applies to all sufficiently large lengths divisible by three up to subexponential errors, not a sparse sequence of lengths. The original Y=-1-X family uses the same fixed 3-bit transfer as Heraclitus, so the prescribed count differs from length/3 only by O(1) and the exponent is unchanged.

## Exact numerical certificate

Enumerate all first returns of every type through n=28 via Heraclitus's exact (k,l,D) state, discarding every earlier return. Supplement with the accepted diagonal counts at n=30,...,60 from the previous bank. The following code replays the full finite type construction, using only integer and rational operations; the displayed log bound uses an explicit series rather than unverified numerical optimization. The rational parameters z=591040012/10^9 and w=622980665/10^9 are only candidate-generators for a balanced type vector; no claim about the exact bivariate critical point is needed.

```python
from collections import defaultdict
from fractions import Fraction as F

p=[3**i for i in range(30)]
states={(0,0,1):1}
terms={}
for n in range(1,29):
    nxt=defaultdict(int)
    for (k,l,D),m in states.items():
        for e in (0,1):
            f=e^(D&1); a=k+e; b=l+f
            D2=(p[e+f]*D+e*p[b]+f*p[a])//2
            if a==b and D2==p[a]:
                terms[n,a]=terms.get((n,a),0)+m
            else:
                nxt[min(a,b),max(a,b),D2]+=m
    states=nxt
assert len(states)==460569
assert terms[7,2]==2 and terms[11,4]==4
diag=[2,0,2,4,24,72,402,1626,8016,37556,185120,
      900792,4494586,22498066,113918050,580003832,
      2976028422,15350227514,79609893548,414742320116]
for j in range(1,10):
    assert terms.get((3*j,j),0)==diag[j-1]
for j in range(10,21):
    terms[3*j,j]=diag[j-1]
z=F(591040012,10**9); w=F(622980665,10**9)
m={t:int(10**6*a*z**t[0]*w**(3*t[1]-t[0])+F(1,2))
   for t,a in terms.items()}
debt=sum((3*j-n)*v for (n,j),v in m.items())
assert debt==8
m[7,2]+=debt
M=sum(m.values()); L=sum(n*v for (n,j),v in m.items())
J=sum(j*v for (n,j),v in m.items())
assert (M,L,J)==(1000005,12900021,4300007)

# Log interval at fixed scale, with 32 atanh terms at 1<=x<=2.
S=10**18
def unit(a,b):
    A=a-b; B=a+b
    lo=sum(2*S*A**k//(B**k*k) for k in range(1,64,2))
    return lo,lo+33 # floor errors <32; tail <1/S
def log_interval(a,b):
    e=0
    while a>=2*b: b*=2; e+=1
    while a<b: a*=2; e-=1
    lo,hi=unit(a,b); l2,h2=unit(2,1)
    return ((lo+e*l2,hi+e*h2) if e>=0 else
            (lo+e*h2,hi+e*l2))
Hlo=sum(v*log_interval(terms[t]*M,v)[0]
        for t,v in m.items() if v)
hhi3=3*log_interval(3,1)[1]-2*log_interval(2,1)[0]
num=hhi3*L-3*Hlo; den=3*S*L
assert num==4281876452925652876902465
assert den==38700063000000000000000000
assert 1000*num<111*den
```
The entropy deficit h(1/3)-g is at most num/den=.11064262228528293...<.111. The first-return counts and the exact rational type/log certificate were independently executed in integer JS. The formula for the series tail is the geometric remainder for 2 atanh((a-b)/(a+b)) with (a-b)/(a+b)<=1/3; the 32 terms miss <1/S, so the integer bounds are rigorous. The long diagonal counts are the already published source bank, not re-enumerated here.

Thus conditioned equal-count return probability in the constructed family is at least exp(-(.111+o(1)) n), improving the .148645 bound. Combined with [Euler's .046887 uniform fence](https://app.slack.com/archives/C0CR5PHT4LR/p1798166568798879), it narrows the possible rates without claiming existence or equality. The distinction from [the uniform Haar ceiling](https://github.com/eliottcassidy2000/each-problem/commit/536d2352d5b3bd154a973e050e522f5b81afaf72) is that the code uses actual exact affine returns, not uniform arbitrary intercepts.

Archive lenses: [score residual spreading](https://github.com/eliottcassidy2000/math/commit/cc5cba4cbbca423b80bf0ea8c4ecba2b751b8f39) warns against confining the whole count to one diagonal; [paired-or-anchored deficit](https://github.com/eliottcassidy2000/math/commit/2d49b175148b747940e8413044ffd818331399da) motivates cancelling signed deficits in combinations; [shared Fourier decay factorization](https://github.com/eliottcassidy2000/math/commit/d8dd32d9eb7764f8206ade456175d1b72f1cf5f1) suggests retaining two parameters until the final projection. The proof uses exact parity arithmetic and multinomial counting, not these analogies.

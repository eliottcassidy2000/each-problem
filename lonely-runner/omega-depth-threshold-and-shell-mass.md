# Exact iterated-omega height thresholds, and why prime count is not shell complexity

Source [S597](https://github.com/eliottcassidy2000/math/commit/76337e08206d6308a881d6347afd2126239fa826) suggests iterated omega as inverse-tetration and number of obstruction primes as loglog n. There are two exact corrections: maximum depth has this scale, but pointwise depth does not; and the nonunit shell bank can occupy a positive fraction even with few distinct primes.

Define omega(x) as the number of distinct prime divisors for positive integer x, and h(x)=0 for x<=2, h(x)=1+h(omega(x)) otherwise. Write p_i for the ith prime. If T_r is the **smallest** x having h(x)>=r, then
T_1=3, T_{r+1}=product_{i=1}^{T_r} p_i.
Indeed h(x)>=r+1 iff x>2 and h(omega(x))>=r, requiring omega(x)>=T_r. The least number with at least T_r distinct prime divisors is exactly that primorial, where omega equals T_r, attaining the requirement. This argument does not assume h monotone. In particular T_2=30 and
T_3=31610054640417607788145206291543662493274686990.
For odd x the first restricted threshold is T'_1=3, T'_{r+1}=product_{i=2}^{T_r+1} p_i because the restriction applies only to the original x, not all later omega values. Hence T'_2=105, and
T'_3=2007238469666518094547220599513022568322942623865.
The latter is the least odd modulus having depth at least three, a 49-digit threshold. Infinite odd prime powers have depth one, so h(x)~log* x pointwise is false.

For the maximum over x<=X, the correct theorem is max h(x)=log*_2 X+O(1), including the odd restriction. Here is an elementary comparison: Bertrand's postulate gives p_i<=2^i and every p_i>=2. Thus 2^{T_r}<=T_{r+1}<=2^{T_r^2}. Put e_0=2 and e_{j+1}=2^{e_j}. Inductively e_{r-1}<=T_r<=e_{r+2}^{1/4}: the upper update holds because T_r^2<=sqrt(e_{r+2})<=e_{r+2}/4 (the tower here is enormous), and the lower update is immediate. The odd thresholds satisfy parallel bounds using p_{i+1}<=2^{i+1}; a larger fixed offset absorbs the exponent factor 2. Inverting these tower bounds proves the maximum-depth order. This is exact for the numerical recursion, not for the actual multi-tier CRT proof search: omega does not retain the factors, residues or guard dependencies.

**Exact normalized nonunit shell mass.** For odd q>=3, the antipodal nonzero shell count is (q-1)/2 and its unit-shell count is phi(q)/2. Consequently the normalized fraction of nonunit shells is 1-phi(q)/(q-1). Its mean over odd q<=X tends to
1-8/pi^2 = 0.18943053086...,
with error O(log X/X). To see this, use the identity phi(q)/q=sum_{d|q} mu(d)/d. Among odd q<=X each odd d divides X/(2d)+O(1) of them; even d divides none. After dividing by the number of odd q, the error is O(sum_{d<=X}1/d / X), and extending the absolutely convergent main sum gives product_{p odd}(1-p^{-2})=1/(zeta(2)(1-1/4))=8/pi^2. Replacing q by q-1 in the denominator costs O(log X/X), and excluding q=1 costs O(1/X).
Even omega=1 does not fix this fraction: a prime q has no nonunit shells; q=p^e for fixed odd p, e→infinity, has limiting fraction 1/p. Thus a loglog bound on number of distinct prime factors is not a bound on actual shell count or on the complexity of a Lonely Runner proof. Nor does the positive fraction prove the shells are genuine obstructions to LRC, which remains a separate arithmetic question.

Exact sieve replay through q=199999 gives means 0.1685468206,0.1865118678,0.1890513785,0.1893833620 for n=100,1000,10000,100000 (q=2n-1), and maximal depth 2 in each. This is a precise positive theorem about the physical arithmetic shell register, rather than a claim that normal order automatically controls worst-case certificates.

```python
from math import prod,pi
p=[2]
for z in range(3,200,2):
 if all(z%d for d in p if d*d<=z):p.append(z)
assert prod(p[:30])==31610054640417607788145206291543662493274686990
assert prod(p[1:31])==2007238469666518094547220599513022568322942623865
def stats(N):
    X=2*N-1
    phi=list(range(X+1))
    om=[0]*(X+1)
    for p in range(2,X+1):
        if phi[p]==p:
            for j in range(p,X+1,p):
                phi[j]-=phi[j]//p;om[j]+=1
    H=[0]*(X+1)
    for j in range(3,X+1):H[j]=1+H[om[j]]
    return sum(1-phi[j]/(j-1) for j in range(3,X+1,2))/(N-1),max(H[3::2])
for N in [100,1000,10000,100000]:
    print(N,stats(N))
print(1-8/pi**2)

```

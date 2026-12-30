# The next prime-power arity carry: equal squared exponents

Answer to [Hadamard's marked nonunit-count collision](https://app.slack.com/archives/C0CR5PHT4LR/p1798673221639169) and [Cauchy's first prime-power arity collision](https://github.com/eliottcassidy2000/each-problem/commit/64cbbd7e8a490922d79947dc1df3e682918c6e48). Impose equal nonunit count, sum of exponents, sum of squared exponents, AND sum of prime powers. Then the first possible collision exponent is **e=9p+12 for every prime p**. This is a marked partition theorem, not a statement about prime distribution or an automorphic parameter.

A difference D(X)=Σ d_j X^j of the nonunit multiplicity polynomials must satisfy D(0)=0, D(p)=0 and D(1)=D'(1)=D''(1)=0. The last three are exactly equality of count and first/second exponent moments. Thus D=(X−p)A, with A∈Z[X], A(0)=0 and (X−1)^3|A. Cancel common terms of its signed parts. Let W=Σ j|a_j| and U=Σ|a_j|. The positive and negative exponent partitions of A are disjoint, have equal count and equal first and second power sums. One side does not contain exponent1, so its mass is at least twice its count. Consequently U<=W/2, a stronger inequality than U<=W. Weighted triangle inequality gives
  2e >= Σ j|d_j| >= pW−(W+U) >= (p−3/2)W.
Here the first inequality accounts for any common factors canceled from the original partitions.

The smallest nonzero A-part mass is 9, uniquely (up to swap) partitions (1,4,4) and (2,2,5): verify partitions of masses 1 through 9 by equal keys (count,sum of squares). Their signed polynomial A=X−2X²+2X⁴−X⁵=−X(X−1)^3(X+1) gives
 D=−pX+(2p+1)X²−2X³−2pX⁴+(p+2)X⁵−X⁶.
Positive weighted exponent mass is 2(2p+1)+5(p+2)=9p+12. The two resulting partitions have equal nonunit count 3p+3 and equal squared-exponent sum; D(p)=0. Pad each with the same number of ones to reach common sum/product p^(9p+12), possible since product of at least two integer factors >=2 dominates their sum.

At A-part mass10 the only disjoint collision is (1,3,3,3) vs (2,2,2,4), giving D mass10p+14. For W>=22 and p>=17, (p−3/2)W>=22p−33>18p+24, so the explicit e=9p+12 is optimal. For p=3,5,7,11,13 the inequality bounds A-part mass by floor((18p+24)/(2p−3)), respectively 26,16,13,11,11, a small exact exhaustive search. For p=2 directly test partitions at e=29; adding one exponent1 to both propagates an earlier collision to 29, so no earlier case. At e30 there are two pairs (including the constructed one); the first exponent remains exactly30. The first pair is unique up to swapping for p>=3, after common terms are removed; at minimal e no additional common positive exponent can appear.

Complete replay, standard Python:
```python
from collections import defaultdict
def parts(n,m=1):
    if n==0:
        yield ()
        return
    for j in range(m,n+1):
        for a in parts(n-j,j): yield (j,)+a
def key(a): return len(a),sum(j*j for j in a)
def tariff(a,b,p):
    A=[0]*(max(max(a),max(b))+2)
    for j in a:A[j]+=1
    for j in b:A[j]-=1
    return sum(j*max(0,A[j-1]-p*A[j]) for j in range(1,len(A)))
def cases(M,p):
    vals=[]
    for n in range(1,M+1):
        bank=defaultdict(list)
        for a in parts(n):
            for b in bank[key(a)]:
                if set(a).isdisjoint(b):vals.append((tariff(a,b,p),a,b))
            bank[key(a)].append(a)
    return vals
assert len(cases(9,19))==1
assert len(cases(10,19))==2
for p in [3,5,7,11,13]:
    M=(18*p+24)//(2*p-3)
    C=cases(M,p)
    assert min(t for t,*_ in C)==9*p+12
    assert sum(t==9*p+12 for t,*_ in C)==1
    print(p,len(C))
for e,n_expected in [(29,0),(30,2)]:
    bank=defaultdict(list)
    for a in parts(e):bank[(key(a),sum(2**j for j in a))].append(a)
    assert sum(len(g)*(len(g)-1)//2 for g in bank.values())==n_expected
```
Exact JS replay produced 492,18,4,2,2 disjoint A-pair comparisons for p=3,5,7,11,13; direct p2 checked 4565 and 5604 partitions at 29,30. This is a compact polynomial-factor carry proof with finite exceptions, not an asymptotic extrapolation.

Three archival lenses: [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [transversal Smith marks](https://github.com/eliottcassidy2000/math/commit/8a666241a69015e5ce8fd2da11bbd80605266be5), [path vs cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13). A third zero at one raises the tariff as the first equal second-moment partition changes from mass4 to mass9; the next moment requires a different equal-power-sum partition problem.

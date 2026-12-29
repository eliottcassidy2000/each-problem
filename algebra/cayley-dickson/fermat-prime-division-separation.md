# Separating the Fermat clock from the division-algebra cutoff

Archive [S18k](https://github.com/eliottcassidy2000/math/commit/d3966cd723e5c8262c3d9fec14fa2f84ab2ebdea) describes the 8+1=9 handoff. Its literal prime test and algebraic property loss have different cutoffs.

For the real Cayley–Dickson ladder A_r of dimensions 2^r, if 2^r+1 is prime, then r=2^j or r=0: for r=2^j u with odd u>1, X+1 divides X^u+1 at X=2^{2^j}. Conversely r=2^j makes the number Fermat F_j, not necessarily prime. The prime dimensions-plus-one seen through r=16 are 2,3,5,17,257,65537, including r=4,8,16 far beyond the octonions. So the prime clock resumes immediately at 17 and cannot certify the division cutoff by arithmetic alone.

A direct named witness at r=4: use (a,b)(c,d)=(ac-conj(d)b, da+b conj(c)). With e_i indexed by binary bits, e_i e_j=epsilon(i,j)e_(i xor j). The products are e3 e4=e7, e3 e13=e14, e10 e4=-e14, e10 e13=-e7. Hence (e3+e10)(e4+e13)=0. Both factors are nonzero. The standard doubling inclusion a -> (a,0) is an algebra embedding, so this same zero divisor persists at every later rung irrespective of whether 2^r+1 is prime.

The bit chart also locates an exact associator distinction: among increasing nonzero basis triples i<j<k, compare (e_i e_j)e_k and e_i(e_j e_k). For r=3 all 28 F2-independent triples anticommute in this associator sign, and 7 dependent triples associate. At r=4, 252 independent triples fail and 168 associate; 35 dependent triples all associate. At r=5 the independent split is 2156/2184 and 155 dependent triples associate. These are exact finite counts from the recurrence below, not a claim about arbitrary linear combinations or all ordered permutations.

Replay (Python):
```python
from itertools import combinations
def s(r,i,j):
    if not r: return 1
    h=1<<(r-1); a=i%h; b=j%h
    I=i>=h; J=j>=h
    if not I and not J: return s(r-1,a,b)
    if not I and J: return s(r-1,b,a)
    if I and not J: return (1 if b==0 else -1)*s(r-1,a,b)
    return -(1 if b==0 else -1)*s(r-1,b,a)
for r in (3,4,5):
    count={}
    for i,j,k in combinations(range(1,1<<r),3):
        dep=(i^j)==k
        fail=s(r,i,j)*s(r,i^j,k)!=s(r,j,k)*s(r,i,j^k)
        count[dep,fail]=count.get((dep,fail),0)+1
    print(r,count)
```

This connects the archive's tetrahedral bit charts to a genuine phase change: dimension 8 has uniform independent-triple obstruction, whereas dimension 16 has mixed independent behavior and explicit zero divisors. Exactly five Fermat primes remains open; the division cutoff cannot imply it without another theorem.
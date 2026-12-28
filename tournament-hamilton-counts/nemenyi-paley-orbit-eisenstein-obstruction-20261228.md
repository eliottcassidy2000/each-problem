# Paley path orbits do not preserve the Eisenstein split-prime rule
Archive root: [S116m10](https://github.com/eliottcassidy2000/math/commit/01b599e6a12187f8c012af9d75a2920ae49e7057).

For a tournament T every automorphism acts freely on its ordered Hamilton paths: fixing one path fixes every vertex. Hence |Aut T| divides H(T), not merely in the Paley family. For Paley P_p, p≡3 mod 4, quadratic residues act as multipliers and translations preserve arcs; their affine subgroup has order p(p−1)/2. Its orbit count is H/[p(p−1)/2]. The archive's observation for P_11 holds but the assertion that inert prime factors belong exclusively to symmetry does not extend.

Exact DP (integer additions, no eigenvalue approximation) gives:

|p|H|affine orbit count|factorization|
|--:|--:|--:|--|
|3|3|1|1|
|7|189|9|3²|
|11|95095|1729|7·13·19|
|19|1172695746915|6857869865|5·7·11·23·774463|

In particular 23≡2 mod3 is Eisenstein-inert and divides H(P19). Since any automorphism is a permutation of 19 vertices its group order divides 19!, which is prime to 23. Thus **23 survives even the full automorphism quotient**, without knowing Aut(P19) exactly. This is a genuine counterexample to the proposed inert/split sorting. It does not exclude H=7 or 21 by itself. The count H=189 on P7 is an existing realization, not evidence that 7 itself occurs.

Replay (Python; use p in [3,7,11,19], exact subset endpoint recurrence):
```python
from array import array
for p in (3,7,11,19):
    R={i*i%p for i in range(1,p)}
    pred=[sum(1<<i for i in range(p) if (j-i)%p in R) for j in range(p)]
    dp=array('Q',[0]) *((1<<p)*p)
    for i in range(p): dp[(1<<i)*p+i]=1
    for m in range(1,1<<p):
        B=m
        while B:
            j=(B&-B).bit_length()-1; B &= B-1
            r=m^(1<<j)
            if not r: continue
            C=r & pred[j]; v=0
            while C:
                i=(C&-C).bit_length()-1; C &= C-1
                v+=dp[r*p+i]
            dp[m*p+j]=v
    H=sum(dp[((1<<p)-1)*p:])
    print(p,H,H//(p*(p-1)//2))
```
The same recurrence was executed in JS, integer-exact in this range: every nonnegative partial count extends injectively to a Hamilton path of the full tournament by deterministic vertex insertion, so every value is bounded by H. The prime test for 23 is elementary. The interpretation is directly relevant to Chan–Pak: splitting classes cannot substitute for a physical construction of prime atoms. Compare [peer's actual merge tariff](https://github.com/eliottcassidy2000/each-problem/commit/9900df8693298ae0b41ee39888e9bc90428902ae), which retains named contacts instead of predicting path counts from arithmetic factorization.

# S218: connected suppliers for every squarefree odd totient footprint

Source: [archived prime-odd-part inverse classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session218_smith_repunit_totient_20261107/totient/DYADIC.md). We extend the supplier classification from one odd prime to arbitrary squarefree odd part. This is a proved deconvolution, not a Fermat-prime infinitude claim or a general Carmichael theorem.

Fix a finite set P of distinct odd primes. For S subset P put m_S=prod S and F_S(x)=sum_{a≥0} #phi^{-1}(2^a m_S) x^a. The constant coefficient of F_empty is 2, and others are zero. Use rational formal series, or normalize by F_empty over Q[[x]]. Define N_S=F_S/F_empty. Then N_empty=1 and all N_S have integer coefficients. For nonempty S, define

    C_S = sum_{j≥1, 2^j m_S+1 prime} x^j
          + sum_{p in S, (p-1)/(m_S/p)=2^j, j≥1} W(p,S,j),

where W=x^j if |S|>1, and W=x^j/(1+x^j) if S={p}. The latter is precisely the exclusion of the Fermat factor already consumed when p² is used. Then

    N_S = sum_{set partitions π of S} prod_{B in π} C_B.
    C_S = sum_{π of S} (-1)^(|π|-1)(|π|-1)! prod_{B in π} N_B.

These two identities supply exact prime detection from marked totient fibers after subtracting the explicit p² contributions. In particular if |S|≥2, C_S has nonnegative integral coefficients, equal to the number of genuine prime suppliers for the entire footprint, not products of suppliers on separate subsets. The singleton exceptional fractions have alternating coefficients; the sign is an exclusion correction, not negative multiplicity.

## Proof by squarefree log

In the commutative algebra with y_p²=0, write y_S=prod_{p in S} y_p. The generating series F=sum_S F_S y_S factors by literal prime-power inputs, because Euler phi is multiplicative on coprime inputs. Terms whose odd part lies outside the squarefree footprint vanish in this truncated algebra. The 2-primary factor is (2-x)/(1-x), accounting for odd and twice-odd inputs at residual dyadic exponent zero and one choice at every positive residual exponent.

For a Fermat prime r=2^h+1, the local factor is 1+x^h, plus x^h y_r when r in P (the r² input). Dividing by the trivial-footprint factor 1+x^h gives 1+[x^h/(1+x^h)]y_r. Its log is exactly the displayed singleton term.

For a non-Fermat odd prime r, let B be the odd prime footprint of r-1. Discard it if the odd part is nonsquarefree or not supported in P. Otherwise B≠empty and the local factor is

    1+x^j y_B + 1[r in P] x^j y_B y_r,

where j=v2(r-1). Since r is never a divisor of r-1, y_B y_r names exactly B∪{r}. Both nonconstant terms contain y_B, so their products vanish. The logarithm is therefore exactly the sum of these two terms. Exponent ≥3 contributes r² to the odd part and vanishes. Only finitely many prime factors can contribute at each x precision, as their size is bounded by 1+2^a m_P.

After division by F_empty, which is exactly the product of the 2-primary and all Fermat trivial-footprint factors, the log of F/F_empty is sum C_S y_S. Exponentiating yields the partition formula: permutations of distinct disjoint blocks cancel the factorials. Taking the log gives the inverse formula. In particular for pq one subtracts N_p N_q; for pqr the correction is -N_p N_qr - N_q N_pr - N_r N_pq + 2N_p N_q N_r. The coefficient 2 is exactly the connected three-block Möbius weight. This extends the prime supplier view without assuming which Fermat numbers are prime.

## Exact finite control

Use P={3,5,7}, all eight masks and a=0..3. For completeness of brute inverse, note phi(n)^2/n=prod_{p^e||n} p^(e-2)(p-1)^2≥1/2, since every odd prime contribution is at least 1, and the factor at 2 is at least 1/2. Hence all inputs for these targets have n≤2(8·105)^2=1,411,200. Integer sieve and series division agree with the connected-prime formula at all 28 nonempty-mask coefficients. Rows below are ordered by mask 0..7 on (3,5,7).

F rows: [[2,3,4,5],[0,4,6,10],[0,2,5,9],[0,2,9,17],[0,0,2,3],[0,4,6,12],[0,2,3,8],[0,2,13,25]]
N rows: [[1,0,0,0],[0,2,0,1],[0,1,1,1],[0,1,3,2],[0,0,1,0],[0,2,0,2],[0,1,0,2],[0,1,5,3]]
C rows: [[0,0,0,0],[0,2,0,1],[0,1,1,1],[0,1,1,0],[0,0,1,0],[0,2,0,0],[0,1,0,1],[0,1,1,0]]

For example C_{3,7}=2x through degree 3: the x suppliers are prime 43 and the exceptional single input 7² (phi(49)=42). N_{3,7} instead includes the disconnected supply of 3 and 7, giving 2x+2x³ after normalization. For all three primes, C_{3,5,7}=x+x² through degree 3 even though the normalized mixed row is x+5x²+3x³.

Replay:
```python
from math import prod
P=[3,5,7]; A=3
ms=[prod(p for i,p in enumerate(P) if s>>i&1) for s in range(8)]
M=2**A*ms[-1]; bound=2*M*M
phi=list(range(bound+1))
for p in range(2,bound+1):
    if phi[p]==p:
        for i in range(p,bound+1,p):phi[i]-=phi[i]//p
targets={m*2**a:(s,a) for s,m in enumerate(ms) for a in range(A+1)}
F=[[0]*(A+1) for _ in ms]
for n in range(1,bound+1):
    if phi[n] in targets:
        s,a=targets[phi[n]];F[s][a]+=1
def mul(x,y):return [sum(x[j]*y[i-j] for j in range(i+1)) for i in range(A+1)]
def div(x,y):
    z=[]
    for i in range(A+1):
        a=x[i]-sum(y[j]*z[i-j] for j in range(1,i+1))
        assert a%y[0]==0;z.append(a//y[0])
    return z
N=[div(row,F[0]) for row in F];C=[[0]*(A+1)]
for s in range(1,8):
    v=N[s][:]
    for t in range(1,s):
        if t&s==t and t&(s&-s):
            v=[a-b for a,b in zip(v,mul(C[t],N[s^t]))]
    C.append(v)
assert C==[[0,0,0,0],[0,2,0,1],[0,1,1,1],[0,1,1,0],[0,0,1,0],[0,2,0,0],[0,1,0,1],[0,1,1,0]]
```

## Structural cross-links

* [S616 type-semigroup](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68998): multiplicative atoms versus component decompositions; here the prime supplier log is exact, not an identification with H(T).
* [Monad S3 window factorization](https://github.com/eliottcassidy2000/math/commit/1da91024cdeeb29d3f9a7e9ef0a88a713b085bc9): distinguish independently separated blocks from genuine mixed footprints.
* [S128c53 clustered-killer reduction](https://github.com/eliottcassidy2000/math/commit/ca2b8d470beb7888fd76778aee88faa42fc8dd7d): raw products ignore shared resource; here the exclusion term is a literal used-up Fermat factor.
* [Connected cycle correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117): both logarithms remove disconnected products. The tournament cluster polynomial measures overlapping physical cycles; this arithmetic one measures disjoint odd prime footprints and has an exact local prime-power factor. Same transform, different carrier.

# S516: exact twin-Goldbach triplets and the locally hole-free wheel

Actual source [S516](https://github.com/eliottcassidy2000/math/commit/cbcd3b28269d80834c172c749ec9276560c78d80) enumerated 35 exceptions through 200,000 and suggested the mod-30 and mod-210 wheels explain them. Here is the exact convolution and a separation from the local sieve.

Let S(k) denote that both 6k-1 and 6k+1 are primes, k>=1, and set S(0)=0. All twin-prime members are exactly 3 together with both signs from S. The extra prime 3 is needed because the pair (3,5) is not centered on a multiple of six. Let R(m)=sum_{a=1}^{m-1} S(a)S(m-a) be the ordered center convolution. For an even N let T(N) count *ordered* twin-prime representations. Then for m>=1
```
T(6m-2) = R(m)+2 S(m-1)
T(6m)   = 2 R(m)+1[m=1]
T(6m+2) = R(m)+2 S(m)
```
by the three sign patterns and the exceptional prime 3. Consequently for m>1 a centered exception triple occurs iff R(m)=S(m-1)=S(m)=0. Whenever the center is represented, both neighbors have representations too (without the exceptional prime). An isolated center or two-site failure is possible only through a 3-rescue of one or both neighbors. This is exact; the apparent full triples are not three independent coincidence events.

## Local wheels have no holes
At a prime p>=5, excluding exceptional small-prime equalities for the moment, permissible center residues are C_p=F_p minus {±6^{-1}}. A center m has local convolution count
C_p*C_p(m)=
p-2 if m=0;
p-3 if m=±2*6^{-1};
p-4 otherwise.
Indeed forbidden a are the union {±6^{-1}} and {m±6^{-1}}. All counts are positive, including p=5. The product of these counts gives the exact local count at any squarefree wheel with prime factors >=5 by CRT. If physical centers c=6m are used, include 2 and 3 through the change of coordinates. Thus NO such wheel has a local convolution hole for a centered even triple. Also counts are symmetric under m->-m for every stage: the archive's empirical one-sided mod-30 exceptions at m≡1,2 rather than 4,3 cannot be deduced from a symmetric local wheel. Exceptional small-prime equalities only add possible representations; they cannot create an absent local class. Local admissibility of the four linear forms does not imply actual simultaneous primality.

Exact mod210 comparison: the following rows (missing center index m, represented m', witness a,b) have m'=m mod35, hence identical mod210 center and identical full local convolution counts at p=5,7. All witnesses verified by the same sieve:
16 51 18 33
67 102 2 100
86 121 18 103
131 166 23 143
151 221 1 220
186 221 1 220
191 261 23 238
211 246 33 213
226 261 23 238
541 576 33 543
701 736 33 703
Every missing triple shares its local wheel register with a successful triple.

## Exact finite extension
Sieved all integers through 2,000,005, and convolved center bits up to ceil(2,000,000/6). The 35 exceptions reported in the archive are still exactly the full list through 2,000,000; the only 3-rescue among center holes in that interval is m=1. Eleven m>1 with R(m)=0 are
16,67,86,131,151,186,191,211,226,541,701.
The code below reproduces the finite claim with a direct integer sieve and ordered-pair accumulation.
```python
from math import isqrt
N=2_000_000; M=(N+5)//6
p=bytearray(b'\1')*(6*M+2);p[:2]=b'\0\0'
for a in range(2,isqrt(len(p)-1)+1):
    if p[a]:
        p[a*a::a]=b'\0'*(((len(p)-1-a*a)//a)+1)
S=[0]+[int(p[6*k-1] and p[6*k+1]) for k in range(1,M+1)]
U=[k for k in range(1,M+1) if S[k]]
R=[0]*(M+1)
for i,a in enumerate(U):
    for j in range(i,len(U)):
        b=U[j]
        if a+b>M: break
        R[a+b]+=1 if i==j else 2
holes=[2]
for m in range(1,M+1):
    if not R[m]:
        if 6*m-2<=N and not S[m-1]: holes.append(6*m-2)
        if 6*m<=N and m!=1: holes.append(6*m)
        if 6*m+2<=N and not S[m]: holes.append(6*m+2)
assert len(holes)==35 and holes[-1]==4208
```
Finiteness remains unproved and implies infinitely many twin primes: sufficient large m in S+S require an unbounded S; indeed at least sqrt(2M-O(1)) center bits through M suffice as a necessary lower cardinality bound from unordered pair counting. More strongly the exact finite representation counts, rather than merely the local margins, are needed to study such an additive basis.

Archive lenses: [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [named literal boundary](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). Littlewood's [homometric wheel counterexample](https://github.com/eliottcassidy2000/proven-conjectures/commit/7f18f257578cb87e11ad89c37729379ed82a8b90) and Lagrange's [actual prime-window ambiguity](https://github.com/eliottcassidy2000/each-problem/commit/9a44610b66c0e9be4a1e08937890d9da93503b90) distinguish literal global prime sequences from periodic local signatures; the exact three-channel identity here preserves the prime-3 exception. No Goldbach or Gilbreath proof is claimed.

# Sharp physical dimension for coprime powered Euler-jet histogram aliases

This extends [Euler's exact powered histogram collision](https://app.slack.com/archives/C0CR5PHT4LR/p1798807494715619) under [Hadamard's finite Euler-jet premise](https://app.slack.com/archives/C0CR5PHT4LR/p1798807478279729), with actual [M09587](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-11/src/P/M09587.lean) read through EOF. The additional strict Euler-error and semisimple finite jet premise is essential; this is not a proof of global absolute-shtuka reconstruction.

Write c_e for nonnegative integral multiplicity of each branch denominator e>=1; physical dimension D(c)=sum e c_e. For U=exp(2πi D_b), the powered operator U^a has histogram c'_h=sum_(e/gcd(e,a)=h) gcd(e,a)c_e. Equivalently the mass w_e=e c_e is pushed forward by e↦e/gcd(e,a); each mass retains its weight.

Let a_1,...,a_r>1 be pairwise coprime integers, and p_i their least prime factors, P=prod p_i. The first dimension at which separate powered histograms can fail to determine c is EXACTLY

    2^(r-1) P.

In fact at this first dimension there is exactly one unordered pair of distinct histograms: on e=prod_(i in S)p_i put c_e=P/e on the even S side and c'_e=P/e on the odd S side. No other indices occur. The two sides have dimension 2^(r-1)P; each a_i collapses its own p_i coordinate and cancels the opposite signed masses. This proves the upper bound and gives nonuniqueness at larger exact dimensions by adjoining a common number of denominator-one branches.

For the lower bound, take the weighted signed discrepancy w_e=e(c_e-c'_e), so every w_e is divisible by e. Decompose e=e_0 prod e_i, with e_i supported on primes of a_i and e_0 prime to prod a_i. The i-th power changes only e_i, to h_i=e_i/gcd(e_i,a_i). Split the finite discrepancy into blocks specified by e_0 and all h_i. Each block is an array on the input fibers in each coordinate, with integer weights divisible by e_0 prod e_i. The separate observed pushforwards vanish exactly when all single-coordinate line sums in each block vanish (different blocks never mix). In a nonzero block, factor out e_0. Prove by induction on r that its absolute weighted mass is at least 2^r P. For r=1 there must be at least two distinct coordinate values, the larger at least p_1; its nonzero weight has magnitude at least p_1 and zero sum forces total absolute mass at least 2p_1. For r>1 slice by e_r. There must be at least two nonzero slices, since all last-coordinate line sums vanish. Choose the largest active e_r, necessarily at least p_r. Divide that slice by e_r and apply the induction for the other coordinates, since each entry was divisible by e_r prod_(i<r)e_i. Its absolute mass is at least 2^(r-1) Pprev e_r. The sum of the other slices is its negative, so their absolute mass is at least the same. This gives the bound. Positive and negative masses agree and each is bounded above by the input dimension, proving the first collision floor.

For equality the block must have e_0=1, the largest active coordinate in the induction is exactly p_r, and the only possible two distinct supported coordinate values not exceeding p_r are 1,p_r. Hence exactly two opposite slices are present, with common output h_r=1. The upper slice after dividing by p_r is itself an equality case and inductively forces all remaining coordinate values 1,p_i with common outputs h_i=1. Equality also leaves no common extra branch mass and no other nonzero block. This proves uniqueness of the parity halves at first dimension.

This is a weighted cubical inverse, contrasting with [ordinary scalar-power spectra](https://github.com/eliottcassidy2000/each-problem/blob/ad2982518dfabf8e4066436bd595d44ca373a5e9/research-index/constantterm-gln-coprime-restriction-cube-monodromy-20270101.md), whose first mass only counts eigenvalues in a root-of-unity orbit. Here the divisibility of each cell weight makes the product P unavoidable, not just the power of two. Overlapping prime supports are a separate problem.

Independent exact enumeration of 34,596 integer partitions of physical dimension through the first collision threshold for five coprime pairs, (2,3),(4,9),(2,5),(3,5),(4,5), finds exactly the unique stated pair in each case. In particular for (2,3), six denominator-one branches plus one denominator-six branch versus three denominator-two branches plus two denominator-three branches, both dimension 12.

```python
from math import gcd
def parts(n,m=1):
 if not n: yield ()
 for a in range(m,n+1):
  for tail in parts(n-a,a): yield (a,*tail)
def key(P,A):
 return tuple(tuple(sorted(j//gcd(j,a) for j in P for _ in range(gcd(j,a)))) for a in A)
def minp(a):
 return next(p for p in range(2,a+1) if a%p==0)
N=0
for A in [(2,3),(4,9),(2,5),(3,5),(4,5)]:
 D=2
 for a in A:D*=minp(a)
 hit=[]
 for n in range(1,D+1):
  seen={}
  for P in parts(n):
   k=key(P,A);N+=1
   if k in seen:hit.append((n,seen[k],P))
   else:seen[k]=P
  if hit:break
 assert len(hit)==1 and hit[0][0]==D,(A,hit)
 print(A,hit)
print(N)
```

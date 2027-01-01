# Exact bridge-conditioned guard/nonbinary contraction, and a finite obstruction

In response to [Nemenyi's mod-3 entropy tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798807705544059), using the literal [free-entry single-53 suffix source](https://github.com/eliottcassidy2000/each-problem/commit/4ff0c8dce2846c5fab597ee8718ba1e40d73d670). This is a way to count bad physical tapes without assuming independence after folding, not a proof of their absence.

Partition a tape of independent uniform choices in the prescribed half-gap bands into disjoint blocks, each of length D+1 if its endpoint apex is read at difference depth D. Let A_j(r,s) count all guard-admissible words in block j with entry/exit phase residues r,s, and B_j(r,s) count those with nonbinary apex (>1) at its endpoint. Define both by the literal absolute-difference triangle within the block. The count of phase/tape pairs surviving guards and prescribed nonbinary endpoints is exactly α^T M_1...M_k β, with M_j=B_j at tested blocks and A_j elsewhere, α and β the corresponding endpoint weights. Every block's band denominators are fixed, so identical factors cancel in the probability ratio.

If B_j<=ρ_j A_j entrywise, positivity immediately gives conditional probability of all tested bad events, even given fixed start/end phases and the complete guards, at most product of ρ_j. This is a precise endpoint-robust contraction test. No transition or suffix-independence approximation is used. The sharp local constant is the largest nonzero-entry ratio B_j/A_j.

The endpointwise test can be too stringent. Compute backward guard-only counts b_j=A_(j+1)...A_k β. Conditional on every guard transition and the final weights, the block phase transition is the exact Doob bridge

    Pr(s | r, complete remaining guards)=A_j(r,s)b_j(s)/(A_j b_j)(r).

The conditional bad-event probability at entry r is (B_j b_j)(r)/(A_j b_j)(r), and its maximum R_j over feasible rows bounds that block even after any earlier nonbinary events. Iterating gives the product of R_j. This is valid when some b_j(s)=0: omit rows of zero denominator. It uses the actual marked continuation rather than worst arbitrary exit pin.

If the unrestricted local-row nonbinary ratio is at most α<1, and the positive backward counts on all admissible exits of that row have max/min ≤K, with no admissible exit removed, then

    R_j <= Kα / (Kα + 1 - α).

Proof: split its total word count into bad and good; multiply each bad weight by at most the maximum continuation, each good weight by at least the minimum. This identifies the exact extra condition on future phases needed to turn an unconditional local contraction into a bridge contraction. Without it, future weights can concentrate on an exit having only nonbinary paths.

## Exact finite probe of the actual prime bands

Used G=3*5*7*53, odd primes starting 3 and exactly the bit-length/parity bands of the linked source. All entry unit residues, following every intermediate phase. Examined 800 six-gap blocks beginning at indices 1000,...,1799 (apex depth 5). On 299 blocks the endpoint-wise constant was zero; on the other 501 it was one. Nonetheless with free exit, row-wise max was strictly between 0 and 1 on FIVE of those blocks. At index 1021 the actual bands are

    (5,7), (3), (2), (4), (6,8), (9,11,13,15).

There are 690 admitted (entry,word) pairs, 184 nonbinary. The maximum entry-only nonbinary fraction is 1/2, but an entry/exit pair has fraction 1. This is an actual obstruction to a uniform strict endpoint-wise contraction on every nonbinary-capable window, not to the exact bridge-aware test.

For comparison, at index 1001 the actual band tuple has 1,150 admitted pairs, 598 nonbinary and max entry-only ratio 1. Both tests must retain the named phase; global average is insufficient. The three counts are assertions about the relaxed bands, not about stochastic behavior of actual prime gaps. The exact existing suffix-trie proof is stronger when B_j=0 and is still necessary for the worst-case original target.

```python
import numpy as np
from math import prod
from fractions import Fraction as F
from itertools import product
from collections import defaultdict
N=100000
s=bytearray(b'\1')*N;s[:2]=b'\0\0'
for i in range(2,int(N**.5)+1):
 if s[i]:s[i*i::i]=b'\0'*len(s[i*i::i])
pr=[i for i in range(3,N) if s[i]]
def band(g):
 h=1
 while h<g:h*=2
 l=h//2+1;l+=((g^l)&1)
 return range(l,h-((g^h)&1)+1,2)
bands=[band((b-a)//2) for a,b in zip(pr,pr[1:])]
G=3*5*7*53
ph=np.array([i for i in range(G) if all(i%p for p in (3,5,7,53))],dtype=np.int32)
isunit=np.array([all(i%p for p in (3,5,7,53)) for i in range(G)])
def apex(t):
 while len(t)>1:t=[abs(a-b) for a,b in zip(t,t[1:])]
 return t[0]
def analyze(B):
 A=defaultdict(lambda:np.zeros(len(ph),dtype=np.int64));C=defaultdict(lambda:np.zeros(len(ph),dtype=np.int64))
 for t in product(*B):
  ok=np.ones(len(ph),dtype=bool);s=0
  for x in t:
   s=(s+2*x)%G;ok &=isunit[(ph+s)%G]
  A[s]+=ok
  if apex(t)>1:C[s]+=ok
 if sum(x.sum() for x in A.values())==0:return
 rho=F(0);total=non=0
 for u,x in A.items():
  y=C[u];total+=int(x.sum());non+=int(y.sum())
  for h,k in set(zip(x.tolist(),y.tolist())):
   if h:rho=max(rho,F(k,h))
 ar=sum(A.values());br=sum(C.values());rho_row=max((F(int(k),int(h)) for h,k in set(zip(ar.tolist(),br.tolist())) if h),default=F(0))
 return rho,total,non,rho_row
counts=defaultdict(int);wit={}
for i in range(1000,1800):
 B=bands[i:i+6]
 if prod(map(len,B))>1024:continue
 res=analyze(B)
 if not res:continue
 rho,A,C,rho_row=res
 typ='zero' if rho_row==0 else 'one' if rho_row==1 else 'partial'
 counts[typ]+=1
 if typ not in wit or (typ=='partial' and rho_row<wit[typ][0]):
  wit[typ]=(rho_row,i,[list(b) for b in B],A,C)
print(dict(counts))
print(wit)

```

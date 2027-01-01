# A readable bit at each padding depth in one strong reflected tournament fiber

Use the [reflection-fixed descending-spine convention](https://github.com/eliottcassidy2000/each-problem/commit/db0c65d87d1db6f71f1dc047daf3f357ac253e29) and the [triangle wrapper](https://github.com/eliottcassidy2000/math/commit/5ab41b1aa5e672f641aaa3b2945a488cde8b23c2). The construction below uses the two eight-site resolvent founders independently checked below. The extraction uses one prime throughout; neither the size nor independence of auxiliary prime factors is needed.

**Theorem.** For k>=6 and n>=k²+19k+2 there is one common named score vector, full skew spectrum and all-ones resolvent on which strong reflected tournaments of order n attain at least binom(k,floor(k/2)) distinct Hamilton path counts. In particular the base-two logarithm of this ambiguity is at least sqrt(n)-O(log n) at every sufficiently large order.

For a tournament let H be its directed Hamilton path count, C₂ its ordered two-nonempty-path cover count and D=2H+C₂ the two-slot count allowing empty paths. In an ordered join (earlier blocks dominate later ones), H and D both multiply: restrict each slot and concatenate its restrictions in forced order. A singleton contributes (1,2), and D is even for any nonempty tournament by swapping slots. In W(T) with T→x→y→T, H becomes H+D: either y first and x last, or x immediately followed by y with a T path on each side, possibly empty. W is strong, and if T is given a Hamilton ordering then y,T,x gives one for W.

Use founders A,B below with (H,D)=(329,5168),(261,4608). At site m=0,...,k-1 take either founder, join m singletons transitively to it, and wrap the result once. The two possible H counts are

    A_m=329+5168·2^m,  B_m=261+4608·2^m.

Join the k gadgets in order, then n-(k²+19k+2) singleton blocks, then the reflected converses of the gadgets in reverse order. Wrap this entire board once more. Label in descending Hamilton order with reversed orders on the paired gadgets. This guarantees reflection-converse literally on the labels even though an individual gadget need not be reflected. Both the middle singleton chain and the last wrapper respect the reflection.

For the common analytic register let U have the module indicator columns and C be the quotient skew matrix. The skew matrix of a substitution is diag(S_i)+U C Uᵀ. With R=diag(1ᵀ(zI-S_i)^(-1)1), the new determinant is the product of the module determinants times det(I-CR), and the scalar resolvent is 1ᵀR(I-CR)^(-1)1 by matrix elimination over rational functions. This applies at every join and wrapper, and converse preserves the two scalar functions by transposition. Each named score is the internal score plus an unchanged module contribution.

## Decoding

Restrict to words selecting A at exactly floor(k/2) sites. Write P for the product of their k counts. The final H equals P² modulo 2^(2k) since the outer D contains at least 2k even factors. In the ring of rational numbers with odd denominator normalize the A/B ratio by its constant:

    q_m=(A_m/B_m)(261/329),  v₂(q_m-1)=m+4,

since 5168·261-4608·329=-167184 has valuation four. For two words the constant ratios cancel. If m is the first site of disagreement, the ratio of the products differs from 1 by valuation exactly m+4: inversion preserves this valuation and all later ratios are 1 modulo 2^(m+5). Squaring adds exactly one since each ratio is 1 modulo 4. Thus the two final H counts differ by valuation exactly m+5, strictly below 2k. No two such words collide. In fact their low k+5 bits suffice.

This is an image-size lower bound in a highly constrained fiber, not an unrestricted Chan–Pak theorem.

## Independent seed checks and low-bit replay

Zero-based row masks, bit j for the out-neighbor j. Traces through degree 8 give the characteristic polynomial by Newton, and the first eight moments starting with 8 determine the rational resolvent by Cayley–Hamilton. An ordering with b failed adjacencies admits binom(n+k-1-b,n) assignments to k weakly increasing slots with a strict jump at every failed adjacency. The third slot count is only a cross-check.

~~~python
from itertools import permutations
from math import comb
def P(a):
 n=len(a);d=[0]*3
 assert all(a[i]>>(i-1)&1 for i in range(1,n))
 for i in range(n):
  for j in range(n):
   assert (a[i]>>j&1)+(a[j]>>i&1)==(i!=j)
   assert (a[i]>>j&1)==(a[n-1-j]>>(n-1-i)&1)
 for t in permutations(range(n)):
  b=sum(not(a[i]>>j&1) for i,j in zip(t,t[1:]))
  for k in range(b+1,4):d[k-1]+=comb(n+k-1-b,n)
 s=[[2*(a[i]>>j&1)-(i!=j) for j in range(n)]for i in range(n)]
 t=s;z=[]
 for k in range(1,n+1):
  z.append((sum(t[i][i] for i in range(n)),sum(map(sum,t))))
  t=[[sum(t[i][j]*s[j][k] for j in range(n)) for k in range(n)]for i in range(n)]
 return d,list(map(int.bit_count,a)),z
A=[80,129,3,135,14,31,62,117];B=[24,17,3,198,140,31,55,103]
u,v=P(A),P(B)
print(u,v);assert u[1:]==v[1:]
assert u[0][:2]==[329,5168] and v[0][:2]==[261,4608]
from itertools import combinations
from math import prod
for k in range(6,17):
 vals={pow(prod((329+5168*2**m if m in S else 261+4608*2**m)
        for m in range(k)),2,2**(k+5)) for S in combinations(range(k),k//2)}
 assert len(vals)==comb(k,k//2)
~~~

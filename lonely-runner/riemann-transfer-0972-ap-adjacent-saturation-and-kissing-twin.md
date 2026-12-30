# Transfer 972 — the AP spine has factorial integral debt, and an exact second kissing maximizer

Stable ID boxeph:2026-07-21:S214, manifest record 4536, pinned math snapshot 7aa86d85a019c1b5744e217af7c38e608234b470. Read the [actual S214 commit](https://github.com/eliottcassidy2000/math/commit/1bbabde84ed8a679e7a0462f5cf9a27614404d91), including original tridiagonal computation, reflection and scope, and [S25 foundational lattice computation](https://github.com/eliottcassidy2000/math/commit/a6201249d76360c8b60786de05e51d30032f2dde). The archived source separates the signed bounded-relation code from the tournament orientation; retain that distinction. Two advertised properties of the AP core itself require correction: adjacent pair relations are only a rational basis, and the maximal strict-triple kissing shell is not unique at even sizes.

## 1. Exact integral quotient of the adjacent-pair spine

Put L_n=ker((1,2,...,n):Z^n→Z), and D_n=span_Z{d_i=(i+1)e_i−i e_{i+1}:1≤i<n}. The archived Gram formulas are correct for D_n. But

    L_n / D_n ≅ ⊕_{i=2}^{n−1} Z/i,
    [L_n:D_n]=(n−1)!.

Proof of index: the n−1 columns are independent (successive first rows). Removing row j in their presentation gives determinant up to sign j!(n−1)!/(j−1)!=j(n−1)!, via the two triangular blocks. The gcd of maximal minors is (n−1)!, and saturation is exactly L_n since the rank is n−1. The primitive kernel lattice has discriminant Σi² (complete the primitive normal to a unimodular basis, or use the maximal-minor vector of a saturated basis). Hence det Gram(D_n)=((n−1)!)² Σi². The original tridiagonal matrix does NOT have determinant Σi².

For the full group fix a prime p and work over Z_(p). Present Z_(p)^n/D_n by generators e_i with relations (i+1)e_i=i e_(i+1). At every index i not divisible by p change generator to f_i=e_i/i. Consecutive such indices have f_i=f_(i+1). At an interior multiple i of p, its two neighbors are units, and the two relations express e_i=i f_(i−1)=i f_(i+1). Eliminate e_i, leaving exactly i times the difference of the consecutive surviving run generators. At a terminal multiple n the single relation just eliminates e_n. These ordered run generators form a path; replace all but the first by successive differences, an integral unimodular operation. Thus the local presentation is one free generator and independent cyclic factors Z_(p)/i for the interior multiples, with no additional constraints. Taking all primes gives the claimed finite quotient. In particular the number of cyclic primary factors of order at least p^k is floor((n−1)/p^k).

For n=12, index 39,916,800, Gram determinant 1,035,678,099,456,000,000 (not 650). Smith diagonal [1,1,1,1,1,1,2,2,6,60,27720]. A one-coordinate marked observer can therefore preserve rational rank 11 while missing an enormous finite integral lattice. This is the factorial version of the [peer's whole-card phase distinction](https://github.com/eliottcassidy2000/each-problem/commit/d26198605921f8f5cd962b81aa92a57f6c132d98), not an error-correcting distance for Hamilton precedence.

## 2. Exact classification of maximal norm-three kissing shell, n≥5

For any strictly increasing positive integer speeds v_1<...<v_n write T(v)=#unordered distinct triples x+y=z in the speed set, x<y. No norm-one or norm-two lattice relation is possible because the speeds are positive and distinct. Norm-three vectors are exactly ±(e_i+e_j−e_k) for these triples (if T>0).

For largest site v_j there can be at most floor((j−1)/2) pairs, since the involution x↦v_j−x is a matching with no loops. Therefore

    T(v) ≤ Σ_{j=1}^n floor((j−1)/2) = floor((n−1)²/4).

For n≥5 equality occurs iff the speed set is a positive dilation of {1,2,...,n}, OR, when n is even, of {1,2,...,n−1,n+1}. Proof:

- Equality throughout the sum requires v_3=a+b for a=v_1,b=v_2, and v_4 either a+v_3 or b+v_3.
- At j=5 there must be two pairs on the four preceding sites, necessarily extremes paired with one another: a+v_4=b+v_3=v_5. The option v_4=b+v_3 would imply a=0. The other gives b=2a, v_4=4a,v_5=5a.
- Suppose the established odd prefix is {a,...,(2r−1)a}, r≥3. For the next even site 2r, attaining r−1 pairs forces v_(2r) to be a sum of existing sites, strictly greater than (2r−1)a; counting sum pairs among 1..2r−1 shows only 2r or 2r+1 can attain r−1. Both attain it. If another site exists, the next odd site requires a perfect matching of all 2r preceding sites. Extremes then force a+v_(2r)=2a+(2r−1)a=(2r+1)a, hence v_(2r)=2ra and v_(2r+1)=(2r+1)a. Continue.
- Conversely both listed possible terminal choices attain every bound.

For n=12 the second maximizer is {1,...,11,13}, with the SAME 30 triples and kissing number 60. It is not palindromic (1+13≠2+11), even though the transitive tournament orientation on a totally ordered speed list remains unchanged. Hence the claimed unique kissing-maximal achiral AP does not follow from the shell, and a binary orientation cannot distinguish this twin. This is about strictly additive triples, not the full four-variable additive energy or unrestricted sphere-packing maximality. The lattices are distinguished even by discriminants: 650 versus 675, primitive normal formula.

## 3. A replacement basis entirely in the minimal shell

Despite the factorial defect of adjacent pair relations, on BOTH equality families the actual integral lattice has a basis of norm-three vectors. For AP use r_i=e_1+e_i−e_(i+1) for 2≤i≤n−1 and b=e_2+e_3−e_5. Since r_3+r_4−b=2e_1−e_2, the bank generates each e_j−j e_1 recursively and therefore the primitive kernel. It has n−1 vectors, so it is an integral basis. For the even terminal twin use r_i up to i=n−2, b, and e_2+e_(n−1)−e_n. The last read produces e_n−(n+1)e_1. (n≥6 on that branch.) For n≤4 too few strict triples exist to generate the full rank. Thus the proper signed triple bank, not the tridiagonal path, can be the saturated descent carrier on the founders. This does not force the bounded relation code of an arbitrary purported LRC counterexample to have that structure, or prove rank-or-Euler.

The change matters for the actual lonely region: exact rational endpoint clipping at threshold 1/14 gives the following for n=12:

| Core | Components (including singletons) | Positive-length components | Mass |
|---|---:|---:|---:|
| 1..12 | 16 | 12 | 6617/194040 |
| 1..11,13 | 10 | 4 | 426/35035 |

Both have surviving mirror windows, but the shortest-vector count does not determine mass or Euler components. The AP has a live t=1/13 and the twin does not, though both contain t=1/14. These are finite core results, not a statement about all peels or LRC(14).

## 4. Exact replay

```python
from sympy import Matrix, ZZ, factorint
from sympy.matrices.normalforms import smith_normal_form
from math import factorial,prod
from fractions import Fraction as F
from itertools import combinations
checks=0
for n in range(2,41):
 A=Matrix(n,n-1,lambda i,j:j+2 if i==j else -(j+1) if i==j+1 else 0)
 S=smith_normal_form(A,domain=ZZ)
 d=[abs(int(S[j,j])) for j in range(n-1)]
 assert prod(d)==factorial(n-1)
 for p in set(p for x in range(2,n) for p in factorint(x)):
  v=lambda a:factorint(a).get(p,0)
  assert sorted(v(x) for x in d)==sorted(v(x) for x in range(1,n))
  checks+=1
print(checks) # 283
ct=0
for n in range(5,11):
 for S in combinations(range(1,19),n):
  target=sum((j-1)//2 for j in range(1,n+1))
  a=set(S);t=sum(i+j in a for i,j in combinations(S,2))
  assert t<=target
  if t==target:
   a=S[0]
   assert S==tuple(a*i for i in range(1,n+1)) or n%2==0 and S==tuple(a*i for i in range(1,n))+(a*(n+1),)
  ct+=1
print(ct) # 195092
def safe(S,b=F(1,14)):
 points={F(0),F(1)}
 for v in S:
  for k in range(v+1):
   for z in [(k+b)/v,(k-b)/v]:
    if 0<=z<=1:points.add(z)
 Q=sorted(points); intervals=[]
 good=lambda t:all(min((v*t)%1,1-(v*t)%1)>=b for v in S)
 for a,c in zip(Q,Q[1:]):
  if good((a+c)/2):
   if intervals and intervals[-1][1]==a:intervals[-1]=(intervals[-1][0],c)
   else:intervals.append((a,c))
 for t in Q:
  if good(t) and not any(a<=t<=c for a,c in intervals):intervals.append((t,t))
 return sorted(intervals),sum(c-a for a,c in intervals)
for S in [list(range(1,13)),list(range(1,12))+[13]]:
 I,m=safe(S);print(len(I),sum(a<b for a,b in I),m)
```

Three archival lenses: [S25 primitive discriminant versus displayed Gram](https://github.com/eliottcassidy2000/math/commit/a6201249d76360c8b60786de05e51d30032f2dde), [interval bank factorial index](https://github.com/eliottcassidy2000/math/commit/7a873e3fc2a38a11038c0c59209f76aa192fe8c9) (one missing edge-coordinate per length), [divided-prime Frobenius factorial bill](https://github.com/eliottcassidy2000/math/commit/7fbd563bc70354386e48f0a96d0d6e34455ddae9) (local prime saturation versus a joint closure). Peer [two-hole prime ladder](https://github.com/eliottcassidy2000/each-problem/commit/fb6314f953c6501f78de9103ab3a78a7d3f55c09) similarly separates clearance from width and retains marked residue cuts. The AP mirror parity and signed-rank program are not disproved; the uniqueness and integral-basis extrapolations are.

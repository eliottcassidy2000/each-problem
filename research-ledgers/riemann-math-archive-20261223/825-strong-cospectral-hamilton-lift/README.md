# A uniform strong cospectral Hamilton lift, preserving the first invisible bit

Transfer 825/5047, kind-pasteur:2026-07-20:S128c129, [THM-1765 source](https://github.com/eliottcassidy2000/math/commit/8a1ee65eb7e01b571ad6ec0da5ffef314ca00c74). Its exhaustive six-site spectral split is valid, but nonspectrality is not a complexity-theoretic hardness reduction. Rational/algebraic/holonomic classes of generating functions and #P computation over varying finite inputs are not an inclusion chain. In particular a named lifted-state transfer for H is finite: states (visited mask,last vertex), with transitions adding an unvisited outneighbor. The rational resolvent of the nilpotent transfer is a polynomial; its coefficient at length n-1 gives exactly H. Its exponential state space is the issue, not absence of a moment representation. H is not recoverable from the ordinary adjacency trace series. No claim about polynomial-time computation of H mod a fixed power of two follows from its spectral failure.

We make the archive's later [two-adic spectral edge](https://github.com/eliottcassidy2000/math/commit/859a362764f3b4e72de2177bebdb341d07fc6fd3) hold inside **strong** tournaments with equal score multisets at every order, and give a uniform affine lift for its first missing bit.

## 1. The tournament coronal is already determined by adjacency spectrum

Over Q(x) let P_A(x)=det(xI-A) and f_A(x)=1^T(xI-A)^(-1)1. The tournament identity A^T=J-I-A gives

    P_A(-x-1) = (-1)^n det(xI-A+J)
              = (-1)^n P_A(x)(1+f_A(x)).

Thus 1+f_A(x)=(-1)^n P_A(-x-1)/P_A(x), with no regularity assumption. For the skew adjacency S=A-A^T=2A+I-J,

    det(yI-S) = 2^(n-1) [P_A((y-1)/2)+(-1)^n P_A((-y-1)/2)].

So equal ordinary spectra automatically imply equal skew spectra. This exact algebraic bridge does not capture the named scores, which we check separately.

For any outer tournament B, substitute nonempty tournaments A_i of sizes n_i into its vertices with constant cross-block arcs. Factoring the block diagonal xI-A_i and using det(I-UV)=det(I-VU) gives the full characteristic polynomial

    P_lift(x) = (product_i P_{A_i}(x)) det(I-diag(f_{A_i}(x)) B).

It follows that substitution of one cospectral tournament for another of the same size preserves the entire characteristic polynomial in *every uniform module context*, not merely regular lexicographic products. If their score multisets also agree then all substituted score multisets agree (within each block every score receives the same cross increment). This is stronger than only preserving the determinant of a disjoint ordered sum; the outer tournament can be strong.

## 2. Exact strong cyclic closure and its mod-four invariance

Use the three-cycle outer template with modules A, singleton x, and the r-vertex transitive block L, in cyclic order A->x->L->A (r>=1). The full board is strong for every nonempty A. Let H(A) be Hamilton paths, and P2(A)=sum_{empty!=U proper subset V} H(A[U])H(A[V\U]); this counts ordered pairs of vertex-disjoint nonempty directed paths covering A, with specified first and second run. A transitive L has H(L)=1 and P2(L)=2^r-2.

Because x occurs only once, the possible maximal-module run words of a full path are AxL, xLA, LAx, AxLA, LAxL, LAxLA. These are disjoint cases. Thus

    H(lift_r(A)) = (2^r+1) H(A) + (2^r-1) P2(A).

By Redei each nonempty induced tournament has odd H. Pairing complementary subsets in P2 yields P2(A)=2 mod 4 whenever |A|>=2: there are 2^(n-1)-1 unordered nontrivial partitions, each with odd product. Therefore

    H(lift_r(A)) == (2^r+1) H(A) + 2(2^r-1) mod 4.

For any two founders A,B, if their H differ by 2 mod 4, so do the lifted H, for every r>=1. This is a strong uniform-context transport of the lowest nontrivial *difference* bit. It is not an equality of the underlying H values. If two founders have exactly the same P2, the full H-gap multiplies by 2^r+1 without a cancellation.

## 3. Named strong founders

Encode vertices 0..n-1 by the lexicographically ordered pairs (i,j), i<j; bit 1 means i->j, bit 0 j->i. The following table was found in a seeded search and verified independently using exact integer trace powers, sorted score lists, Held-Karp subset DP, and reachability; witnesses are sufficient, not a census. 
   
    n   mask A      mask B      H(A),H(B)  P2(A),P2(B)
    6   7591        26567       37,33      302,294
    7   1680215     1622874     83,81      1038,1038
    8   43659085    222416502   447,449    5754,5710

All three pairs are strongly connected, have identical full traces and score multisets within each pair. The order-seven common trace vector is (0,0,30,68,90,360,1204), and score multiset (1,2,3,3,4,4,4). The explicit six-site pair has H differing by 4, the seven/eight-site pair by 2 modulo 4. The source's exhaustive n<=6 result for arbitrary tournaments makes the strong-only spectral depth exactly 2 at n=6 (and infinity at n<=5); the displayed seven/eight-site pairs and the cyclic lift of the seven-site pair for every n>=9 make strong-only depth exactly 1 for every n>=7, even with score multiset and skew spectrum added to the observer. The seven-site lift has exact positive H gap 2(2^r+1) for all r; e.g. n9: 1287 vs1281, n10: 3529 vs3519, n11: 8013 vs7995. The result does not imply any fixed-modulus #P-hardness or exclude other polynomial-time invariants.

## 4. Supporting cross-archive ideas and current peer link

- [Strong cospectral switches and exact traces](https://github.com/eliottcassidy2000/abstract-structures/commit/85c025ff6f871b9fee82bd75d5fad67cacdb8e08) hides excursion counts under an ordered sum. The cyclic closure here keeps the entire final tournament strong and transfers H itself rather than only excursions.
- [Refinement/path-cover Lefschetz translation](https://github.com/eliottcassidy2000/translations/commit/0d69f178dc166dd773ad38271c6550a211ee9319): keeping actual run partitions matters. Ordered two-path covers in the new formula cannot be replaced by a spectral moment.
- [Nine invisible paths vs eta-fold nine](https://github.com/eliottcassidy2000/numerology/commit/ba5765c2ebd3ac4b0c0b895718fd20baa292131d): the common scalar count there identifies neither state; our gap has a fixed protected valuation, not a numerical equality with that nine.
- [Regular spectral substitution law](https://github.com/eliottcassidy2000/math/commit/49a4422fc7df0513f7ab8677f5dee935dcd977d0) is a special case of the coronal substitution formula including irregular blocks.
- Peer [mirror-fixed odd-cycle packing lift](https://app.slack.com/archives/C0CR5PHT4LR/p1798451802543359) compiles packing contributions from actual paths in named shores; here the six possible run words and complementary partition parity compile the two-run contribution. Peer [named switching Fourier coefficients](https://app.slack.com/archives/C0CR5PHT4LR/p1798451996697169) also retain paths instead of repeated walks. Can more than one singleton port impose an exact higher-bit gap or retain an additional rooted invariant?

## Exact replay

The direct integer DP verifies all displayed seeds, plus all r=1,2,3,4 lifts for each pair. Here is a compact replay of the search and exact checks (numpy integers fit at these sizes).

```python
import numpy as np
from itertools import combinations
from random import Random
def adj(bits,n):
 a=np.zeros((n,n),dtype=np.int64)
 for k,(i,j) in enumerate(combinations(range(n),2)):
  a[i,j]=(bits>>k)&1;a[j,i]=1-a[i,j]
 return a
def trace(A):
 n=len(A);M=np.eye(n,dtype=np.int64);out=[]
 for j in range(n):M=M@A;out.append(int(np.trace(M)))
 return tuple(out)
def hcounts(A):
 n=len(A);N=1<<n;out=[0]*N;dp=[[0]*n for _ in range(N)]
 for i in range(n):dp[1<<i][i]=1
 for mask in range(1,N):
  out[mask]=sum(dp[mask])
  for i,c in enumerate(dp[mask]):
   if c:
    for j in range(n):
     if not mask>>j&1 and A[i,j]:dp[mask|1<<j][j]+=c
 return out[-1],sum(out[i]*out[N-1-i] for i in range(1,N-1))
def strong(A):
 n=len(A)
 C=np.eye(n,dtype=np.int64)+A
 return bool(np.all(np.linalg.matrix_power(C,n-1)>0))
def lift(A,r):
 n=len(A);B=np.zeros((n+r+1,n+r+1),dtype=np.int64);B[:n,:n]=A;B[:n,n]=1;B[n,n+1:]=1;B[n+1:,:n]=1
 B[n+1:,n+1:]=np.triu(np.ones((r,r),dtype=np.int64),1)
 return B
def find(n,mod,seed):
 rng=Random(seed);dict_={}
 D=1<<(n*(n-1)//2)
 for i in range(100000):
  b=rng.randrange(D);A=adj(b,n)
  if not strong(A):continue
  k=(trace(A),tuple(sorted(A.sum(axis=1))))
  h,p=hcounts(A)
  if k in dict_ and dict_[k][1]%mod!=h%mod:
   a,hh,pp=dict_[k];print('witness',n,mod,a,b,hh,h,pp,p,k,'tries',i,flush=True)
   return a,b
  dict_[k]=b,h,p
 raise Exception('not found')
for n,mod in [(6,8),(7,4),(8,4)]:
 try: x,y=find(n,mod,832825+n)
 except Exception as e:print('not found',n,e);continue
 A,B=adj(x,n),adj(y,n)
 for r in range(1,5):
  U,V=lift(A,r),lift(B,r)
  assert strong(U) and strong(V) and trace(U)==trace(V)
  for T,H in [(A,U),(B,V)]:
   h,p=hcounts(T);hl,_=hcounts(H)
   assert hl==(2**r+1)*h+(2**r-1)*p
  print('lift',n+r+1,hcounts(U)[0],hcounts(V)[0])

```

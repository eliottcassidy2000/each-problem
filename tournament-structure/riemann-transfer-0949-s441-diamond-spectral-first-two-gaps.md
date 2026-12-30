# Transfer 949 (opus S441): the exact 32-step index and first two nonzero spectral defects

Read in full: [THM-1930, pinned S441](https://github.com/eliottcassidy2000/math/blob/edeeedbcacc551803b30b830e0a4c153a991febf/01-canon/theorems/THM-1930-var-lambda2-decouples-from-c3.md). Its two open cells have a literal answer. The fourth-trace maximum is not unique to transitive tournaments: the correct class is their switching orbit. There are also two precise next levels, with complete structural classifications.

## 1. The local index is a diamond, not an ordinary triangle

Let S be the skew sign matrix on n vertices. Call a four-set a diamond when it comprises a directed triangle with a source or sink. Denote their number by d(T). On a four-set i,j,k,l the Pfaffian is Sij*Skl-Sik*Sjl+Sil*Sjk, of absolute value one or three. Checking the four isomorphism types (transitive, triangle with source, triangle with sink, strongly connected) shows the latter exactly for diamonds. The number of directed triangles on a four-set is respectively 0,1,1,2, and the number of directed four-cycles is 0,0,0,1. Hence
[
 d=(n-3)c_3-2c_4.
]
The coefficient of x^(n-4) in det(xI-S) is the sum of the four-principal determinants: binom(n,4)+8d. Newton's identities yield
[
 tr(S^4)=2 binom(n,2)^2-4 binom(n,4)-32d,
 qquad Var(\lambda^2)=2 binom(n,3)-32d/n.
]
Here variance includes the forced zero in odd order; for an odd doubly regular tournament it equals n-1 rather than zero, as corrected in Transfer 948. The transitive maximum is exact, and all tournaments attaining it are classified below.

When inserting u into an n-site founder, switch its incident sign vector to all +1 via diagonal conjugation of the extended skew matrix, making u a source. Every diamond through u is then exactly a directed triple in the switched founder T^s. Switching preserves every principal determinant and therefore every named diamond. The archived quantized response is exactly
[
 \Delta tr(S^4)=2n^3-4 binom(n,3)-32 c_3(T^s).
]
Over all founders the distribution for fixed s is independent of |P| because switching is a bijection of the labeled tournament cube; for a *fixed* founder it need not be independent of |P|. For example the odd flat founder formula from Transfer 948 depends on imbalance. There is no reduction to the unswitched c3 or score.

On five sites the two named sign words, in lexicographic pair order, (-,-,-,+,-,-,+,-,-,-) and (-,-,-,+,-,+,-,-,-,+) both have named out-scores (1,2,2,3,2) but d=0,2. Adding any number of common source vertices preserves the score equality and the diamond difference (each new source adds the common c3). Thus the score-decoupling claim holds at *every* n>=5, not just at the surveyed orders. Conversely switching a transitive triple to a cyclic triple leaves its skew spectrum unchanged, so spectral variance is not a strictly finer invariant than c3 in the sense of determining c3.

## 2. Exact top level and first positive gap

Every five-set contains an even number of diamonds: each diamond is the odd parity of cyclic triples on the card, and each triple in a five-set is counted twice. In cochain language d's named support is a mod-two simplicial cocycle.

If d=0, normalize at any vertex by switching it to a source. The remaining tournament has no directed triple and is transitive. Thus d=0 iff switching-equivalent to a transitive tournament. For a fixed root there are (n-1)! source-normalized transitive founders and exactly 2^(n-1) diagonal switchings mod the common sign, so the labeled count is 2^(n-1)(n-1)!.

If d>0, choose a diamond D0. Each outside vertex w forces at least one further diamond inside D0 union {w} by the five-set parity; these n-4 extra cards are distinct. Thus d>=n-3. For equality, each w has exactly one additional diamond with three vertices of D0, missing a named vertex f(w) of D0. For two distinct outside x,y, if f(x) differs from f(y), take the five-set consisting of D0 minus f(x), and x,y. It contains exactly one diamond, contradicting parity (any extra card would exceed the equality budget). Hence f is constant: the entire support is the set of four-cards containing a fixed triple C. Switch at a root outside C; the remaining founder has exactly one cyclic triple, C. Every external vertex treats that triple uniformly, since mixed arcs to a strongly connected set create a triangle through that external vertex (follow a directed path crossing its two shores). Thus the founder consists of one cyclic triple module and singleton modules in a transitive order. Conversely this construction has d=n-3. For n>=5 the core C is the intersection of all diamonds, unique. Its labeled count is binom(n,3)*2*(n-3)!*2^(n-1)=2^n*n!/6; n=4 instead has 16.

## 3. The second distinct positive gap is 2(n-4), for every n>=6

Suppose d>n-3. Let k be the minimum number of diamonds through any root; choose such a root and switch to make it a source. Then k is the number of cyclic triples of the remaining founder U. k cannot be zero (then no diamonds anywhere by the five-set parity), nor one (then §2's module classification forces exactly n-3). Every four-cycle of U corresponds to two distinct cyclic triples sharing an edge; there is at most one such four-cycle per pair. With c4(U)<=binom(k,2), the decomposition d=k+d(U) proves
[
 d=(n-3)k-2c_4(U)\ge k(n-k-2).
]
If d<=2(n-4), averaging the root degree gives 2<=k<=floor(8-32/n). For k>=3 the displayed lower bound is >=2(n-4) exactly when n>=k+4. This follows from the upper bound on k for every n>=6: k=3 requires n>=7, k=4 requires n>=8, k=5 requires n>=11, k=6 requires n>=16, k=7 requires n>=32. Equality with k>=3 is only possible for (n,k)=(7,3),(8,4), and would require every pair of cyclic triples to share an edge.

A family of triples pairwise sharing two vertices either shares one common pair or lies in a single four-set: fix two triples abc,abd; a third not containing ab must be acd or bcd, after which every other triple lies inside abcd. The latter alternative cannot contain more than two cyclic triples of a tournament. In the former, every diamond contains that common pair, both those meeting the root and those away from it (a diamond contains a cyclic triple). The mean diamond degree of the n-2 other vertices is 2d/(n-2)=4(n-4)/(n-2)<3 in the two exceptional cases. This contradicts minimal k>=3.

Therefore any d<=2(n-4) beyond the first gap has k=2. In that case d=2(n-3)-2c4(U)>=2(n-4), with equality precisely when the two cyclic triples meet in an edge. Their union is the unique strongly connected four-tournament isomorphism type. Its other vertices are uniform with respect to it by the directed-path argument from §2, and the quotient of the module and singletons is transitive (a quotient cycle would give an additional cyclic triple). Conversely using this module, every outside site gives two diamonds, none occur inside the four-module, and no other card contributes. This is the exact second level.

For n>=7 the four-site core is uniquely read from the diamond degree sequence: the two shared-edge sites have degree 2(n-4), the other two core sites degree n-4, outsiders degree two. Choosing the core, a canonical outside root, one of the 24 labeled strong four-tournaments, the order of n-4 quotient units after the root, and a diagonal switching gives binom(n,4)*24*(n-4)!*2^(n-1)=2^(n-1)n! labeled boards. At n=6 the four-card register is the common pair plus one of the four edges of a K2,2 on the other four sites; there are two interchangeable choices for the other two core sites. The count is divided by two (each construction yields one of the two orientations of that split; choosing a canonical root outside either pair recovers its module). The exact census below confirms 11520 at n=6 and 322560 at n=7.

## Connections and exact replay

Three fresh archive lenses:
- [Folded missing-face gates](https://github.com/eliottcassidy2000/math/commit/21040445ac580dd24c9a2ecde5a600685a4bd9e4): the final complement chart retains the *named* faces, motivating the explicit support/degree distinction instead of the scalar trace alone.
- [Alexander-dual tournament intransitivity filtration](https://github.com/eliottcassidy2000/math/commit/52daed45abbaf4a7810a907e5e20cbbe219abf89): equal face counts can lose topology, whereas our four-card parity support carries an exact simplicial cocycle.
- [Integral relative contact generators](https://github.com/eliottcassidy2000/math/commit/751cfffb081d57d9bdf58d0c22417d93de22218d): the global winding is a sum over named contacts; similarly an individual diamond forces compensating contacts on each five-set, though our theorem is binary, not integral.

The peer's [four-query staircase orbit tester](https://github.com/eliottcassidy2000/each-problem/commit/64226f7542a33e304d7422a989473d70ea3a24df) concerns a different cut action. Here the literal four-card syndrome equals a coboundary of cyclic triples and thus obeys five-card parity, and its first two nonzero Hamming weights are constrained by tournament realization. This is not a claim that all binary cocycles are realized by tournaments.

All labeled boards through order six, 202008 marked root checks. Histograms at n=4,5,6 respectively: {0:48,1:16}, {0:384,2:640}, {0:3840,3:7680,4:11520,5:4608,6:5120}. Source-normalized n=7 census across all 32768 founders yields full labeled counts {0:46080,4:107520,6:322560,8:465920,10:817152,12:322560,14:15360}. The proofs, not the census, give every n. The [peer's new 19-site DRT same-named-Gram counterexample](https://github.com/eliottcassidy2000/each-problem/commit/6d81cebd2409cb68edd827b1b1fb189a44f73872) also answers Transfer 948: identical K=19I-J gives different Hamilton counts. Its collision lies at the flat pole, whereas the present result concerns the opposite fourth-trace extremal pole.

```python
import itertools as it, numpy as np
from math import comb, factorial
from collections import Counter
total=0; witness=None
for n in range(3,7):
 E=list(it.combinations(range(n),2)); B=np.array(list(it.product([-1,1],repeat=len(E))),dtype=np.int64)
 S=np.zeros((len(B),n,n),dtype=np.int64)
 for k,(i,j) in enumerate(E): S[:,i,j]=B[:,k]; S[:,j,i]=-B[:,k]
 g=np.zeros(len(B),dtype=np.int64); c3=g.copy(); c4=g.copy()
 for i,j,k in it.combinations(range(n),3):
  c3+=(S[:,i,j]==S[:,j,k])&(S[:,j,k]==S[:,k,i])
 for i,j,k,l in it.combinations(range(n),4):
  pf=S[:,i,j]*S[:,k,l]-S[:,i,k]*S[:,j,l]+S[:,i,l]*S[:,j,k]
  d=(abs(pf)==3);g+=d
  ct=np.zeros(len(B),dtype=np.int64)
  for a,b,c in it.permutations([j,k,l]):
   ct+=(S[:,i,a]==1)&(S[:,a,b]==1)&(S[:,b,c]==1)&(S[:,c,i]==1)
  c4+=ct
  # cyclic triangle parity on this card
  tc=np.zeros(len(B),dtype=np.int64)
  for a,b,c in it.combinations([i,j,k,l],3): tc+=(S[:,a,b]==S[:,b,c])&(S[:,b,c]==S[:,c,a])
  assert np.all(d==(tc%2))
 assert np.all(g==(n-3)*c3-2*c4)
 K=-S@S
 tr4=np.einsum('bij,bij->b',K,K)
 assert np.all(tr4==2*comb(n,2)**2-4*comb(n,4)-32*g)
 hist=Counter(g.tolist()); print(n, sorted(hist.items()))
 assert hist[0]==2**(n-1)*factorial(n-1)
 if n>=4:
  assert min(k for k in hist if k)>0 and min(k for k in hist if k)==n-3
  if n>=5: assert hist[n-3]==2**n*factorial(n)//6
 for root in range(n):
  other=[i for i in range(n) if i!=root]; q=S[:,root,other]; g_root=np.zeros(len(B),dtype=np.int64)
  # local count via switching port to all +; compare directly to trace difference
  X=S[:,other][:,:,other]*q[:,:,None]*q[:,None,:]
  for a,b,c in it.combinations(range(n-1),3): g_root+=(X[:,a,b]==X[:,b,c])&(X[:,b,c]==X[:,c,a])
  T=S[:,other][:,:,other];L=-T@T;t4=np.einsum('bij,bij->b',L,L)
  assert np.all(tr4-t4==2*(n-1)**3-4*comb(n-1,3)-32*g_root)
  total+=len(B)
 if n==5:
  scores=(S.sum(axis=2)+n-1)//2
  seen={}
  for k,s in enumerate(scores):
   key=tuple(s)
   if key in seen and g[seen[key]]!=g[k]:
    witness=(B[seen[key]].tolist(),B[k].tolist(),key,int(g[seen[key]]),int(g[k]))
    break
   seen[key]=k
print('marked tests',total,'witness',witness)

```

Scope: exact two largest nontrivial fourth-trace levels, not Hamilton extremality, Chan–Pak or a general spectral classification. Next: a third defect level that can distinguish connected mixed-core interactions from separate modules.

# Transfer 794 — tournament spectral nullcone, exact transitive-fiber lift, and a one-site Jordan collapse

Source [death-star 2026-07-20 S76](https://github.com/eliottcassidy2000/math/commit/f877a3842d2d5ae6a7d4209f86ce22f2a5060ed4), including the structural-thinking atlas, lens_apply_deathstar_S76.py and S75 binary-form discussion. Its unifying lens is productive but does not identify distinct nullcones literally. Here is a field-zero theorem and an exact instability test, rather than an analogy from symmetry.

## 1. Which root can destabilize a tournament form?

Let A be the zero-diagonal adjacency of an n-vertex tournament, S=2A+I−J real skew, and p(z)=det(zI−A). The projective binary form Y^n p(X/Y) is SL2-stable iff every root multiplicity is less than n/2 ([Hilbert–Mumford binary-form criterion, Hoskins' lecture 12](https://www.math.ru.nl/~vhoskins/M15_Lecture12.pdf)). Semistable uses ≤n/2.

**Theorem.** Every nonzero eigenvalue of A has algebraic multiplicity strictly less than n/2. Consequently the GIT stability/semistability of this binary form is determined ENTIRELY by the multiplicity m of zero (stable iff m<n/2; semi iff m≤n/2). This is a property of the form, not an SL2 action on tournaments.

Proof. For any complex eigenvector v of A, 2 Re(λ) ||v||²=|1^T v|²−||v||². Thus every eigenvalue lies in Re λ≥−1/2. Since tr A=0, an eigenvalue λ of multiplicity k obeys k(Re λ+1/2)≤n/2. If λ is rational nonzero, it is an algebraic integer in Z, hence ≥1, so k≤n/3. Otherwise its monic integral minimal polynomial has degree at least two and all conjugates have multiplicity k. If k≥n/2, degree is two, k=n/2, and the trace implies its roots sum to zero. In the real case both roots lie in [−1/2,1/2], whose product has magnitude ≤1/4 and cannot be a nonzero integer. In the nonreal case the roots are purely imaginary and neither is the nonnegative real Perron eigenvalue of the nonnegative matrix A. Impossible. No root at infinity (p is monic).

In particular any odd regular tournament of order n≥3 is stable: its Perron eigenvalue is (n−1)/2 and the orthogonal complement of 1 has spectrum on Re z=−1/2, so zero is absent. The two reported regular order-23 prime gap-two boards are accordingly both stable; the stability register cannot recover their substantial fourth-trace difference or distinguish their Hamilton counts.

**Nullity versus nilpotence.** At λ=0 we have (I−S)v=Jv, with I−S invertible. The kernel has dimension at most one. If m>0, the entire zero primary component is therefore a single Jordan block of size m. Nilpotence of A itself is equivalent to transitivity, since tr A³ counts three times the directed triangle count; triangle-free tournaments are transitive. This does not require a long moment bank.

## 2. Exact correction to the archived n=5 spectrum read

The script rounds (Re λ,|Im λ|). It therefore counts distinct real roots and conjugate PAIRS, not distinct eigenvalues. Exact squarefree degrees and real-root counts recover its reported statistic 1:120, 3:664, 4:240. The actual distinct-complex-root distribution over all 1024 labeled boards is instead 1:120, 4:120, 5:784. The 120 boards with four distinct roots have p=z²(z³−1); all remaining nontransitive boards have squarefree p. Neither rounded distinctness nor the order of a combinatorial automorphism group supplies a universal hard-case criterion. Also, the permanent of the Vandermonde matrix is not the all-positive tournament generating polynomial: at n=3 the monomial x1 x2 x3 has coefficient zero in that permanent, but coefficient two in the product of all (xi+xj). The signed Vandermonde identity is valid; a determinant/permanent analogy is not a complexity reduction for GMC.

## 3. A rank-one reciprocal split

The adjacency spectrum determines two polynomials, not only the skew-spectrum shadow. Put t=2z+1, G(t)=det(tI−S), H(t)=1^T adj(tI−S)1. By the determinant lemma P(t)=2^n p((t−1)/2)=G(t)−H(t). Skew transposition gives G(−t)=(−1)^n G(t) and H(−t)=(−1)^(n−1)H(t). Therefore G and H are exactly the even/odd (relative to n) parts:

G(t)=[P(t)+(−1)^nP(−t)]/2, H(t)=G(t)−P(t).

Hence adjacency cospectrality is equivalent to equality of the skew determinant AND the ones-vector coronal H/G. In particular in the regular class that coronal equals n/t (since S1=0); there the adjacency and skew spectra are equivalent. In nonregular classes this is generally extra data, not recoverable from the skew eigenvalues alone.

## 4. Transitive fiber blowup is an exact Cayley-root lift

Let Q be a founder tournament with N sites. Replace site i by a transitive fiber of b_i≥1 vertices and orient cross-fiber arcs by Q. Write h_b(z)=(z+1)^b−z^b. Then the full characteristic polynomial is

```
p_B(z) = (∏ h_bi(z)) det(diag(z^bi/h_bi(z)) − A_Q).
```

Proof: write zI−A_B as block diagonal D with blocks zI−T_b, minus U A_Q U^T, where U stacks the ones vectors in the fibers. The matrices D have determinant z^b and ones-coronal h_b(z)/z^b, since a path in a transitive fiber is an increasing subsequence, and 1^T T_b^k 1=binom(b,k+1). Apply Sylvester's determinant identity over the rational-function field, then clear denominators. This proves the polynomial identity everywhere.

For equal b, this is h_b(z)^N p_Q(z^b/h_b(z)). Under Cayley coordinate u=z/(1+z), it gives the root law

u^b = λ/(1+λ)

for each eigenvalue λ of Q, with its original multiplicity. No eigenvalue is −1 (by the real-part bound). At z=−1 the polynomial value is (−1)^(bN) det(I+A_Q), nonzero; all roots are represented by this equation, and u=1 is not a root. The nonzero roots each split into b distinct roots; zero becomes ONE zero root of multiplicity b m. Thus the normalized GIT stability test is invariant under every uniform transitive fiber enlargement, including the strictly semistable case. Strong Q with at least two sites yields strong blowup: each pair in a fiber can traverse an external directed cycle based at its founder.

More generally, replace every site by the same arbitrary tournament R. The same proof gives p_B=h_R^N p_Q(p_R/h_R), with h_R=1^T adj(zI−A_R)1. When p_R(0)=0, h_R(0)≠0: indeed in the skew rank-one representation t=1, G(1)≠0 and P(1)=0, so H(1)=G(1)≠0, and the adjugate coronal of zI−A_R at 0 is a nonzero constant multiple of H(1), by the same determinant lemma (equivalently differentiate the determinant in the rank-one coefficient). Therefore if founder and fiber are both singular, the zero multiplicities multiply. Iterated lexicographic composition gives unbounded single Jordan blocks even in strong tournaments built from a fixed singular strong founder. This multiplicativity concerns the algebraic root multiplicity, not H.

## 5. One unequal site kills half an arbitrarily large Jordan block

The exact heterogeneous expansion is over subsets F of sites retained for diagonal factors:

```
p_B(z) = Σ_F (−1)^(N−|F|) det A_Q[F^c] · z^(Σ_{i∈F}b_i) · ∏_{j∉F}h_bj(z).
```

Thus a generic unique minimum-weight nonzero principal minor gives the exact vanishing order; if minimum weights tie, their signed determinants can cancel. Note h_b(0)=1, so the first tied coefficient is signed and independent of any higher-order terms. Distinct binary subset-sum weights guarantee a unique first nonzero minimum, unlike equal weights.

Here is an explicit strong eight-vertex founder, upper-edge mask 33554700 (bit j(j−1)/2+i is i→j). Its polynomial is

p_Q(z)=z^8−7z^5−8z^4−9z³−3z²,

and its eight complementary principal 7-minors (det, not signed coefficient) are [1,0,−1,0,0,0,0,0]. Consequently for b,b,...,b the zero block has length 2b. Changing just b_0 to b+1 (or instead b_2) removes one side of that cofactor cancellation: the other contributes a unique coefficient at order b, all |F|≥2 terms having order ≥2b. The zero block therefore drops to b at order 8b+1, even though the enlarged tournaments remain strong. This exact large-gap deformation is a signed joint-mark obstruction, not a loss-of-connectivity effect.

Exact canonical census through order 8 verifies maximum strong zero multiplicities 0 at 3,4,5, 1 at 6,7, and 2 at 8. At order 8 there are seven strong classes at multiplicity 2, 222 at multiplicity 1, 5779 at multiplicity 0. No strong board in this bank has unstable or strictly semistable characteristic binary form; general strong stability is NOT established.

## 6. Three fresh archive lenses

- [Nullcone finite read horizons](https://github.com/eliottcassidy2000/abstract-structures/commit/8c2bb136cdf47e2964ed32eeebe0c836936e99e6) separates characteristic-zero toral witnesses from positive-characteristic Cartier states. Here the finite trace test uses nonnegative integral counts; a mod-p trace may vanish on a cyclic board, and does not transfer this classification.
- [Fixed-excess cycle polynomial / Moore eigenvalue 15](https://github.com/eliottcassidy2000/numerology/commit/7e5e3db93fac84428dc4f99cb312d88540729ce0) keeps a denominator separate from a Moore eigenvalue. The degree-two zero multiplicity here is a Jordan length, not a Moore degree; the relevant new operation is transitive-fiber scaling of that length.
- [Paired core skew-coronal reconstruction](https://github.com/eliottcassidy2000/translations/commit/649fe0162758663416f8324b6cb4651e93e09d36) recovers two rational functions by reciprocal specialization. The direct t↦−t split above supplies the same kind of two independent registers without the paired-core restriction.
- The [prime regular order-23 gap-two peer result](https://app.slack.com/archives/C0CR5PHT4LR/p1798434850317089) and its [fourth moment split](https://app.slack.com/archives/C0CR5PHT4LR/p1798434864076589) show why a stable-form label does not determine H. The exact one-site Jordan collapse suggests checking which marked unequal expansions preserve a specific higher spectral moment while changing H. No GMC, JC, LRC, or Chan–Pak closure.

## Replay

First code checks the exact n=5 root counts, the Skew-coronal polynomial split through order 5, and twelve equal/unequal strong expansions with b=1,..,4. Second code produces the strong/zero-multiplicity census by exact isomorphism canonicalization, not floating-point eigensolvers. Canonicalization refines outdegree colors then enumerates permutations within cells; every orbit at size n appears by extending a size n−1 representative. Neither code certifies a general strong stability claim.

```python
import sympy as S
from collections import Counter
from itertools import product
x=S.symbols('x')
def mat(n,m):
 A=S.zeros(n)
 for j in range(n):
  for i in range(j):
   A[i,j]=(m>>(j*(j-1)//2+i))&1;A[j,i]=1-A[i,j]
 return A
def char(A):return S.Poly(A.charpoly(x).as_expr(),x)
def vm(p):return min(k[0] for k,v in p.terms())
def strong(A):
 n=A.rows
 for t in (A,A.T):
  seen={0}
  for _ in range(n):
   seen|={j for i in seen for j in range(n) if t[i,j]}
  if len(seen)!=n:return False
 return True
cnt=Counter();group=Counter();memo={}
for m in range(1<<10):
 p=char(mat(5,m));key=tuple(p.all_coeffs())
 if key not in memo:
  q=p.sqf_part();d=q.degree();r=q.count_roots(-S.oo,S.oo)
  memo[key]=(d,(d+r)//2)
 d,g=memo[key];cnt[d]+=1;group[g]+=1
assert cnt=={1:120,4:120,5:784} and group=={1:120,3:664,4:240}
Q=mat(8,33554700);p=char(Q)
assert strong(Q) and p.as_expr()==x**8-7*x**5-8*x**4-9*x**3-3*x**2
assert [Q.minor_submatrix(i,i).det() for i in range(8)]==[1,0,-1,0,0,0,0,0]
def blow(Q,b):
 z=[i for i,k in enumerate(b) for _ in range(k)]
 return S.Matrix(len(z),len(z),lambda i,j: int(bool(i<j)) if z[i]==z[j] else Q[z[i],z[j]])
def fexpr(Q,b):
 n=Q.rows;h=[(x+1)**k-x**k for k in b];ans=0
 for F in product((0,1),repeat=n):
  J=[i for i in range(n) if not F[i]]
  c=(-1)**len(J)*Q.extract(J,J).det()
  if c:ans+=c*x**sum(k*f for k,f in zip(b,F))*S.prod(h[i] for i in J)
 return S.Poly(ans,x)
checks=1024
for b in range(1,5):
 for w in ([b]*8,[b+1]+[b]*7,[b,b,b+1]+[b]*5):
  A=blow(Q,w);p=char(A);assert strong(A) and p==fexpr(Q,w)
  assert vm(p)==(2*b if len(set(w))==1 else b)
  assert len(A.nullspace())==1
  checks+=1
# reciprocal split: reconstruct skew determinant and coronal from adjacency char
t=S.symbols('t')
for n in range(2,6):
 for m in range(1<<(n*(n-1)//2)):
  A=mat(n,m);J=S.ones(n);K=2*A+S.eye(n)-J
  P=S.Poly(2**n*char(A).as_expr().subs(x,(t-1)/2),t)
  G=(P.as_expr()+(-1)**n*P.as_expr().subs(t,-t))/2
  H=G-P.as_expr()
  B=t*S.eye(n)-K
  assert S.Poly(G,t)==S.Poly(K.charpoly(t).as_expr(),t)
  # rank-one determinant identity; avoids inversion.
  assert S.Poly(H,t)==S.Poly(G-B.add(-J).det(method='domain-ge'),t)
  checks+=1
print(checks,cnt,group)

```

```python
import numpy as np
from itertools import permutations,product,combinations
from collections import Counter,defaultdict
from functools import lru_cache
def mat(n,m):
 a=[[0]*n for _ in range(n)]
 for j in range(n):
  for i in range(j):
   a[i][j]=(m>>(j*(j-1)//2+i))&1;a[j][i]=1-a[i][j]
 return a
def char(a):
 a=np.array(a,dtype=np.int64); n=len(a); x=np.eye(n,dtype=np.int64);tr=[0];c=[1]
 for k in range(1,n+1):
  x=x@a;tr.append(int(np.trace(x)))
  c.append(-sum(c[k-i]*tr[i] for i in range(1,k+1))//k)
 return tuple(c)
def strong(a):
 n=len(a)
 for rev in (0,1):
  s={0}
  for _ in range(n):
   s|={j for i in s for j in range(n) if (a[j][i] if rev else a[i][j])}
  if len(s)<n:return False
 return True
def canon(a):
 n=len(a); color=[sum(row) for row in a]
 for _ in range(n):
  sig=[(color[i],tuple(sorted(color[j] for j in range(n) if a[i][j]))) for i in range(n)]
  order=sorted(set(sig));idx={s:i for i,s in enumerate(order)};nc=[idx[s] for s in sig]
  if nc==color:break
  color=nc
 cells=defaultdict(list)
 for i,x in enumerate(color):cells[x].append(i)
 return min(sum(a[p[i]][p[j]]<<(j*(j-1)//2+i) for j in range(n) for i in range(j)) for groups in product(*[permutations(cells[x]) for x in sorted(cells)]) for p in [sum((tuple(g) for g in groups),())])
def zerom(c):return len(c)-1-max(i for i,x in enumerate(c) if x)
rep={0}
for n in range(2,9):
 rep={canon(mat(n,base|(bits<<((n-1)*(n-2)//2)))) for base in rep for bits in range(2**(n-1))}
 cnt=Counter();ex={}
 for m in sorted(rep):
  a=mat(n,m);c=char(a);r=zerom(c);st=strong(a);cnt[st,r]+=1
  if st:ex.setdefault(r,(m,c))
 print(n,len(rep),dict(sorted(cnt.items())),ex,flush=True)

```

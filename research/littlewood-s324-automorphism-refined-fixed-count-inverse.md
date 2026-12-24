# S324 extension: simultaneous SCC inverse for count, automorphisms and anti-involutions

Source [FIXED_COUNT_FIBER](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session324_busch_inverse_and_gap_structure_20261113/FIXED_COUNT_FIBER.md). Pass 233, actual index 5382. December 24, 2026.

The source counts ordered SCC skeletons at fixed H, and folds the singleton gaps under converse. There is a more complete inverse: from the global ordinary and self-converse tables, refined by Hamilton count and automorphism order, recover the strong core tables EXACTLY by three formal divisions. A third series counts actual anti-involutions rather than just self-converse objects.

Let the ring consist of formal power series in order variable z with coefficients in the monoid ring of pairs (h,a) of positive integers under componentwise multiplication. Write X_(h,a) X_(k,b)=X_(hk,ab). At each z-degree all sums are finite. For each tournament class T set h=H(T), a=|Aut(T)|, and j(T) equal to the number of orientation-reversing involutions, using the identity on singleton and empty tournaments. The three aggregate series are
* A: one monomial z^n X_(h,a) per ordinary class (including empty).
* B: the same sum restricted to self-converse classes.
* J: the same sum but with coefficient j(T).
Let C,C_s,C_j respectively be the corresponding series restricted to strong classes of order at least three. The z monomial by itself represents the singleton (h=a=1). Define two monomial substitutions
Psi(z^n X_(h,a))=z^(2n) X_(h²,a²);
Psi_w(z^n X_(h,a))=a z^(2n) X_(h²,a²).
Both are multiplicative and extend coefficientwise.

**The exact identities and inverses are**
```
A = (1-z-C)^(-1),       C = 1-z-A^(-1)
B = (1+z+C_s) Psi(A),   C_s = B/Psi(A)-1-z
J = (1+z+C_j) Psi_w(A), C_j = J/Psi_w(A)-1-z
```
All denominators have constant term 1 and hence inverses exist as formal series. These are exact over the integers; inverse coefficients in the displayed core series necessarily nonnegative.

## Proof

Every ordinary class is uniquely an ordered word of singleton SCCs and nontrivial strong SCCs. H multiplies by path concatenation; |Aut| multiplies because order of components is invariant. Thus A is the ordinary sequence construction (1-z-C)^-1, with no unlabelled permutation division inside the word.

For a self-converse class, exactly one of two descriptions applies: an arbitrary first half of the SCC word, followed by its reverse converse, or the same with one central self-converse SCC between. Central options are absent, singleton, or a strong self-converse block. The first-half word uniquely determines its mirrored half, giving Psi(A) times (1+z+C_s). For an anti-involution each opposite pair of components permits exactly a choices: choose any anti-isomorphism from the first to its converse, and the opposite map is forced to be its inverse. A center contributes j(C), or 1 if absent or a singleton. This multiplies across pairs. The weighted substitution Psi_w precisely supplies the product over first-half automorphism orders, proving the third identity. Distinct anti-isomorphisms without the involution constraint would instead contribute a² per mirrored pair and a at the central self-converse block; globally their count is |Aut| times B, not J.

## Fixed-count consequences

For squarefree h>1 the self-converse series at h can pair only SCC words of h=1, since paired h values square; these words consist only of singletons. Hence B_(h,a)(z)=C_s,(h,a)(z)/(1-z²), and J_(h,a)(z)=C_j,(h,a)(z)/(1-z²). In particular all nonzero count and involution profiles at that target are repetitions in a single even gap, with exact finite core numerator. For prime h, the ordinary series is C_(h,a)/(1-z)^2 and the same inverses reduce to finite differences. For general h, extracting coefficients of Psi(A) turns the inversion into a descending divisor recursion (only proper square divisors of h matter), together with the h=1 singleton denominator. Thus the global table determines strong core counts without searching labelled adjacency boards. It does not recover individual core graphs or show how many of them achieve some prescribed H.

## Literal controls

Direct enumerate every labelled tournament n=0..5, mark its orbit using all permutations, calculate H by spanning permutations, |Aut| by orbit stabilizer and j by involutive anti-maps. Test the three identities in the refined (n,h,a) cells using integer convolution. Verified ordinary/self-converse/anti-involution total counts:
0:1/1/1; 1:1/1/1; 2:1/1/1; 3:2/2/4; 4:4/2/2; 5:12/8/16. There are 16 occupied ordinary cells, 14 self-converse cells and 14 weighted anti-involution cells through n5. The three tables agree exactly. Reproducer:

```python
from itertools import combinations,permutations
from collections import Counter
A,B,J,C,Cs,Cj=[Counter() for _ in range(6)]
for n in range(6):
 P=list(permutations(range(n))); E=list(combinations(range(n),2))
 idx={e:k for k,e in enumerate(E)}; full=(1<<len(E))-1
 def arc(m,i,j):
  return (m>>idx[i,j])&1 if i<j else 1-((m>>idx[j,i])&1)
 visited=set()
 for m in range(full+1):
  if m in visited: continue
  a=j=h=anti=0
  for p in P:
   x=sum(arc(m,p[i],p[k])<<l for l,(i,k) in enumerate(E))
   visited.add(x)
   a+=x==m
   if x==full^m:
    anti+=1; j+=all(p[p[i]]==i for i in range(n))
   h+=all(arc(m,p[i],p[i+1]) for i in range(n-1))
  def reach(s):
   R={s}; Q=[s]
   for i in Q:
    for k in range(n):
     if k!=i and k not in R and arc(m,i,k): R.add(k); Q.append(k)
   return len(R)==n
  k=(n,h,a); A[k]+=1
  if anti: B[k]+=1
  if j: J[k]+=j
  if n>=3 and all(reach(s) for s in range(n)):
   C[k]+=1
   if anti: Cs[k]+=1
   if j: Cj[k]+=j
def mul(A,B):
 R=Counter()
 for (n,h,a),v in A.items():
  for (m,i,b),w in B.items():
   if n+m<=5: R[n+m,h*i,a*b]+=v*w
 return R
def psi(A,weighted=False):
 return Counter({(2*n,h*h,a*a):v*(a if weighted else 1)
                 for (n,h,a),v in A.items() if 2*n<=5})
one=Counter({(0,1,1):1}); z=Counter({(1,1,1):1})
assert A==one+mul(z+C,A)
assert B==mul(one+z+Cs,psi(A))
assert J==mul(one+z+Cj,psi(A,True))
```

Three archival roots: S324 fixed-count gap dimension, S318 cyclic reflection/anti-involution counts, S315 paired-site class tilt. Cauchy's fixed-depth Burnside excess ladder uses literal named cycles rather than collapsing by order; this adds an independent aggregate inverse retaining automorphism and involution weights. The new H3 deletion classes are a different homology theory: SCC sequence is exact for this particular enumerator, and does not imply path-homology reconstruction. Chan–Pak remains open.

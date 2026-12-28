# The matched Petersen surgery in every degree: spectrum and full primary critical group

Conversation passage 27, lines 12646–13243 (SHA256 fce222d7e8dca32130a50a3e35474dbbd7f88f5404205fa681d26d2a1f9e5ae9). Mathematical extract only. The passage connects K4, K3,3 and Petersen by subdividing the opposite-edge matching of K3,3 and adding a common parent, then seeks uniform prime-state and degree transitions. The [archived cubic XOR stencil theorem](https://github.com/eliottcassidy2000/math/blob/main/research/moore-xor-stencil-cubic-classification-fermat-returns_20261215.md) classifies the three cubic carriers. Here is a literal, regular all-degree extension of the surgery and a full integral calculation.

## 1. Uniform surgery

For every integer d>=3 take vertex banks A,B,C of d sites each, and R of d−2 sites. Begin with K_{d,d} on A,B, subdivide the d diagonal matching edges by C_i, then join every C_i to every site of R. Thus the edges are A_i–B_j for i!=j, A_i–C_i, B_i–C_i, and C_i–R_t. Every vertex has degree d; the order is 4d−2. At d=3 the graph is literally the Petersen surgery in the transcript.

It has diameter two: same-shore A/B pairs have a common opposite neighbor, matched A_i,B_i meet through C_i, C_i,C_j share R, R sees A/B through C, two R sites share C, and an unmatched A_i,C_j can meet through B_j. It is triangle-free. For d>=4 two A sites and two distinct complementary B sites yield a quadrangle; at d=3 the Petersen rung has girth five. Consequently the Moore deficit is

d²+1−(4d−2)=(d−1)(d−3).

This is the exact excess number of redundant nonbacktracking length-two paths from any given vertex, relative to the distinct distance-two sites. It explains why this surgery saturates the diameter-two bound only in degree three. It is not a putative Hoffman–Singleton or degree-57 graph, and the degree alone does not produce a Hamilton count.

## 2. Spectrum and spanning trees

On label-contrast vectors in the d synchronized A,B,C registers, adjacency acts by

    [[0,-1,1],[-1,0,1],[1,1,0]].

Its eigenvalues are 1,1,−2, with d−1 copies. On R contrasts it is zero (d−3 copies). The constant-register quotient is

    [[0,d−1,1,0],[d−1,0,1,0],[1,1,0,d−2],[0,0,d,0]].

The A−B direction is −(d−1). The symmetric 3×3 quotient has eigenvalues d,d−2,−(d−1) (factor its characteristic polynomial). Thus the whole multiset is

d^1, (d−2)^1, 1^(2d−2), (−2)^(d−1), (−(d−1))^2, 0^(d−3),

where coincident eigenvalues combine. In particular at d=3 this is the usual Petersen spectrum. The matrix-tree theorem gives exactly

    τ = (2d−1) (d−1)^(2d−2) (d+2)^(d−1) d^(d−3).

At d=3, τ=2000. At d=4, τ=7·3^6·6^3·4, and this is not a Moore case.

## 3. Entire primary critical group

Write C_{p^0}=0, a=v_p(d), b=v_p(d+2), and K for the torsion cokernel of the Laplacian. For every prime p the answer is as follows.

* p not dividing d:

  K_p = C_{p^v_p(d−1)}^(d−1) ⊕ C_{p^v_p((d−1)(d+2))}^(d−1) ⊕ C_{p^v_p(2d−1)}.

* Odd p dividing d:

  K_p = C_{p^a}^(d−3).

* p=2 dividing d (so d>=4):

  K_2 = C_{2^b}^(d−2) ⊕ C_{2^a}^(d−4) ⊕ C_{2^(a+b)}.

In particular the even-degree 2-primary register has a joined cyclic line missed by simply splitting rational eigenvalues into independent integral factors. For d=4 this gives C2²⊕C8; d=3 gives the familiar C2^4⊕C5³ across both primary descriptions.

### Proof at p not dividing d

Work over Z_(p). Eliminate the R variables via their unit diagonal d. The resulting A,B,C presentation has C diagonal block dI−((d−2)/d)J_d and cross blocks unaffected. Since d is a unit, each of A,B,C splits integrally into its constant line and sum-zero contrasts. On the contrast part the Laplacian block is

    [[d,1,-1],[1,d,-1],[-1,-1,d]].

The gcd of entries is 1; the gcd of 2×2 minors is d−1 (every minor is a multiple and one equals it up to sign); determinant (d−1)^2(d+2). Therefore its Smith diagonal is (1,d−1,(d−1)(d+2)). There are d−1 such contrast blocks. The remaining constant presentation is

    [[d,−(d−1),−1],[−(d−1),d,−1],[−1,−1,2]].

Its gcd of entries is one, all nonzero 2×2 minors equal ±(2d−1), and rank two; this gives its one cyclic torsion line plus the free constant direction.

### Proof at odd p dividing d

Now d−2 is a unit, so split off the d−3 R contrasts with eigenvalue d integrally. These already exhaust the p-valuation of the spanning tree count: d−1,d+2,2d−1 are all p-units. No additional p-torsion remains.

### Proof at 2 dividing d

The A,B principal block is invertible modulo 2: its off-diagonal I−J_d is invertible, and d is zero mod2. Eliminate both banks over Z_(2). On the symmetric direction A=B the matrix (d+1)I−J_d has inverse (I+J_d)/(d+1). The reduced C,R block is consequently

    [[ α I_d−β J_d, −J_(d,d−2)],
     [−J_(d−2,d),   d I_(d−2) ]],

with α=(d−1)(d+2)/(d+1), β=2/(d+1), and α=βd+d−2.

Use differences u_i=C_i−C_1 (i=2..d), w_j=R_j−R_1 (j=2..d−2), x=R_1−C_1 and the free C_1. Subtract the first row of each bank from its other rows to obtain αu_i=0 and dw_j=0. The remaining R_1 row is dx−sum u_i=0. The C_1 row is −βsum u_i−sum w_j−(d−2)x=0. Thus eliminate one u_i with coefficient one, leaving αdx=0; the C_1 relation now reads −αx−sum w_j=0. Eliminate one w_j with coefficient one (there is at least one, since d>=4); its old relation duplicates αdx=0. The remaining independent diagonal relations are α on d−2 variables, d on d−4 variables, and αd on x. The free direction C_1 remains. Taking valuations gives the stated answer since d±1 are odd.

This is integral local elimination at every prime, not a rational spectral identification. As an internal consistency check, the orders of all the primary groups multiply to exactly the matrix-tree formula.

## 4. Connections and next step

- [Weil 028, binary syntheme banks](https://github.com/eliottcassidy2000/abstract-structures/commit/09c3a99a5407a4a4578cfb0b614071e9da451031) retains five marked Petersen packets; the present surgery retains instead the d matched ports and root bank, making the integral contrast split accessible.
- [494 pentagon cycle-coordinate bases](https://github.com/eliottcassidy2000/numerology/commit/8f29e6d373e4cde34f5bac607bca9d3bfc88eb53) distinguishes integral bases of determinant 1 or 2; the new even-degree joint line likewise cannot be read from only the rational spectrum.
- [Fibonacci group-algebra Smith augmentation](https://github.com/eliottcassidy2000/translations/commit/857aac4e8e0b0572bc8f75b02b6636eba2ed22ff) supplies a separate exact illustration of passing from Fourier product to integral augmentation rather than assuming independent eigenlattices.
- Peer [the three-rail critical group and Fermat echo](https://github.com/eliottcassidy2000/each-problem/commit/4c41af1405c6adedbd5aee810b5f1cdb31f34dfb) prices named path-length factors. Here explicit paired-bank surgery produces the factor 2d−1 together with the marked joint 2-primary line. Forcing extra factorization of Fermat numbers requires another argument.

The natural next question is which nonuniform replacement of the complete C–R seam can reduce the Moore slack while preserving a specified critical-register component. No solution of Moore57, Chan–Pak, or Pollock is implied.

## 5. Exact replay

This local Smith elimination directly checked 189 prime/degree pairs at every d=3,...,40. It computes only sufficient modular precision (one beyond the maximum proposed valuation), checks rank n−1 and all nonunit factors, and independently matches the valuation of the tree formula.

```python
from collections import Counter
from sympy import factorint
def Lmat(d):
 n=4*d-2;L=[[d if i==j else 0 for j in range(n)]for i in range(n)]
 def edge(i,j):L[i][j]=L[j][i]=-1
 for i in range(d):
  for j in range(d):
   if i!=j:edge(i,d+j)
  edge(i,2*d+i);edge(d+i,2*d+i)
  for j in range(d-2):edge(2*d+i,3*d+j)
 return L
def v(x,p):
 if x==0:return 1000
 k=0
 while x%p==0:x//=p;k+=1
 return k
# local Smith reduction by minimum valuation pivot, using residues modulo p^B
def local(M,p,B):
 q=p**B;A=[[x%q for x in r]for r in M];n=len(A);out=[]
 for j in range(n):
  k,i,h=min((v(A[i][h],p),i,h)for i in range(j,n)for h in range(j,n))
  if k>=B:break
  A[j],A[i]=A[i],A[j]
  for row in A:row[j],row[h]=row[h],row[j]
  u=pow(A[j][j]//p**k,-1,q)
  A[j]=[(x*u)%q for x in A[j]]
  for i in range(j+1,n):
   x=A[i][j]//p**k
   for h in range(j,n):A[i][h]=(A[i][h]-x*A[j][h])%q
  out.append(k)
 return [x for x in out if x],len(out)
cnt=0
for d in range(3,41):
 L=Lmat(d);T=(2*d-1)*(d-1)**(2*d-2)*(d+2)**(d-1)*d**(d-3)
 for p,V in factorint(T).items():
  p=int(p);V=int(V)
  a=v(d,p);b=v(d+2,p)
  if p==2 and d%2==0:ex=[b]*(d-2)+[a]*(d-4)+[a+b]
  elif a:ex=[a]*(d-3)
  else:ex=[v(d-1,p)]*(d-1)+[v((d-1)*(d+2),p)]*(d-1)+[v(2*d-1,p)]
  ex=sorted(x for x in ex if x)
  out,r=local(L,p,max(ex)+1)
  assert out==ex and r==len(L)-1 and sum(out)==V,(d,p,ex,out,r)
  cnt+=1
print(cnt,'primary checks, d=3..40')

```

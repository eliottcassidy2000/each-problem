# Eight-prime crossed shells: one reset and a three-profile kernel split

The seven-prime [one-late-reset proof](https://github.com/eliottcassidy2000/each-problem/commit/287d5e4132233d1ad3d49df8d666a54c8d2bd675) extends to 19 without a new founder bank or a second reset. All compatible residues modulo arbitrary powers of 2,3,5,7,11,13,17,19 are represented by actual strong self-converse tournaments. Compatibility means odd on the odd shore and 1 modulo gcd(4,2^a) on the even shore. This is modular coverage, not exact Chan–Pak realization.

## A single joint reset

Use 13 weighted slots modulo N=2·256·27·25·7·11. The factorial truncation still holds (N divides 13!), with the same integer shift coefficients. Put U=∏_(p^a||N) p^(169a)|GL₁₃(F_p)| and L_p=|GL_((p−1)/2)(F_p)| for p=13,17,19. Each reset replacement is E←(EGE)^(U L₁₃ L₁₇ L₁₉), with the usual two generators for its shore. Direct CRT replay verifies precisely the recipes A,S3 and A,B,A, idempotence, and order dividing U on the old stable image. The entire 13-slot matrix reduces to the existing late reset modulo the old N/3, not just its three final reads. The reset fixes all three steering profiles and all ten raw physical operations are invertible on both F₁₉ profiles. The existing founder words are therefore all nonzero there, as well as at 13 and 17.

The named prime orders 157, 41761, 523 divide just their own L_p once, and none divides U. For instance the orders of 19 modulo 157 and 41761 both exceed 9 (39 and 41760), and the orders of 13 and 17 modulo 523 are 261 and 87. In each existing order-q witness replace the exponent with
```
U (product of L_r for the other two fields) (L_p/q) k,
```
choosing k modulo q to reproduce the original q-order element on F_p. This makes it identity on the other two fields and on the old stable image. The same is true of its conjugates, with inverses represented as positive powers on the finite stable domain. The prior F₁₃ orbit and F₁₇ transvections thus remain available without disturbing F₁₉. The replay below checks the F₁₉ witness, rank-eight covectors and rank-nine centers after changing its isolation exponent, on both shores. The rank-one commutator gives every shear along the first center; conjugation by the order-523 witness cycles that center through a basis, giving SL₉. The separate matrices act on profiles of the same single physical tournament.

## The original bank already has the additional ternary phase

Use the seven-prime base witness at exponent e mod 240, with the same choice of founder, preliminary A, and final shell. On its eventual 3-adic phase the shell read is A+B4^s modulo 27. The step 240 maps to a nontrivial element of order 3 in the mod-27 kernel of reduction to mod 9 (4 has order 9 modulo 27). Since B is a unit at 3, the three choices e+240j, j=0,1,2 give all extensions of the old ternary target. They preserve every older base residue, including the 13 and 17 phase classes. These computations are on the phase after the 2-adically or 3-adically vanishing term has been dropped; at the end one takes a large enough physical exponent in the class.

At 19 the two bases 4 and 9 have order 9. With the resulting phase fixed, steer the 19 profile to f(2)=1, f(3)=0 and choose f(1) for the target mod 19 (all five shell coefficients of f(1),f(2) are units). The step-9 derivative is 3B4^e+18C9^e and is a unit. Thus 19-adic lifting adds only the independent factor 19^(h−1) to the exponent congruence on that phase. Existing prime-power lift conditions are unchanged, including the 3-adic condition now started at 27; none uses a factor of 19. CRT combines them, then a large simultaneous representative eliminates the vanishing terms. The final strong shell is an actual tournament operation.

## Replay

The independent modular replay used the publicly documented `matrix` and `data17` from the seven-prime note, with its original slot ordering. The new short words and indices here independently reproduce the order-523 and rank identities in the attached composition certificate (archive SHA-256 `46e4bdc4b2174affc837dc7d0592ab112f240c570283d6a7efcd1c08d9a87e2d`). Its nested weighted-read comparison is not used. Save the following as `eight.py` next to those generated files and run `python eight.py`. NumPy products have tiny entries (in this CRT replay at most 511) with dimension at most 13, so no int64 overflow is possible.

```python
from math import factorial, prod, lcm, gcd
from pathlib import Path
import numpy as np
base=Path('.')
raw=list(map(int,(base/'matrix').read_text().split()))
old=list(map(int,(base/'data17').read_text().split()))
D=13
P=[(2,9),(3,3),(5,2),(7,1),(11,1)]
M=prod(p**a for p,a in P)
assert factorial(D)%M==0
def c(o,r,j): return raw[(o*115+r-1)*6+j+3]
def gl(p,n):return prod(p**n-p**i for i in range(n))
def eye(n):return [[int(i==j) for j in range(n)] for i in range(n)]
def mul(A,B,m):return ((np.asarray(A,dtype=np.int64)@np.asarray(B,dtype=np.int64))%m).tolist()
def powm(A,k,m):
 Z=eye(len(A))
 while k:
  if k%2:Z=mul(Z,A,m)
  A=mul(A,A,m); k//=2
 return Z
def rank(A,p):
 A=[a[:] for a in A];r=0
 for j in range(len(A[0])):
  i=next((i for i in range(r,len(A)) if A[i][j]%p),None)
  if i is None:continue
  A[i],A[r]=A[r],A[i]
  s=pow(A[r][j]%p,-1,p)
  for i in range(r+1,len(A)):
   t=A[i][j]*s
   A[i]=[(x-t*y)%p for x,y in zip(A[i],A[r])]
  r+=1
 return r
def weighted(o,m):
 A=[[0]*D for _ in range(D)]
 for i in range(D):
  for d in range(-3,3):
   j=i+d
   if j<0:continue
   k=c(o,i+1,d)*factorial(i)
   assert k%factorial(j)==0
   if j<D:A[i][j]=k//factorial(j)%m
 return A
def small(o,p,side):
 n=(p-1)//2;A=[[0]*n for _ in range(n)]
 for i in range(n):
  for d in range(-3,3):
   j=(i+1+d)%p;k=c(o,i+1,d)
   if j>n:j=p-j;k*=(-1)**side
   if j:A[i][j-1]=(A[i][j-1]+k)%p
 return A
U=prod(p**(a*D*D)*gl(p,D) for p,a in P)
primes=[13,17,19];qs=[157,41761,523]
L=[gl(p,(p-1)//2) for p in primes]
for i,q in enumerate(qs):
 assert U%q and all(k%q for j,k in enumerate(L) if i!=j) and L[i]%q==0 and L[i]%(q*q)
for side,gen,w,tw,inds in [(1,5,'101110001001100','5205033351',[0,12,18,26,38,40,55,143]),(2,1,'01010010000110','50110113534341',[0,19,34,63,71,96,97,128])]:
 gs=[0,gen];K=U*prod(L)
 Es=[]
 for p,a in P:
  m=p**a; W=[weighted(o,m) for o in gs]
  E=eye(D)
  for j in ([0,1] if side==1 else [0,1,0]):
   F=powm(mul(mul(E,W[j],m),E,m),K,m)
   assert mul(F,F,m)==F and mul(F,E,m)==F and mul(E,F,m)==F
   E=F
  assert all(powm(mul(mul(E,A,m),E,m),U,m)==E for A in W)
  d=gcd(2*256*9*25*7*11,m)
  z=(10+side-1)*D*D
  assert all((E[i][j]-old[z+i*D+j])%d==0 for i in range(D) for j in range(D))
  Es.append(E)
 print('full projection and reset stable',side,flush=True)
 assert all(rank(small(o,19,side),19)==9 for o in range(10))
 assert all(rank(small(o,p,side),p)==(p-1)//2 for o in gs for p in primes)
 p,q=19,523;I=eye(9);G=[small(o,p,side) for o in gs]
 refU=prod(r**(a*17*17)*gl(r,17) for r,a in [(2,8),(3,3),(5,2),(7,1),(11,1),(13,1),(17,1)])
 e=U*L[0]*L[1]; k=refU*pow(e%q,-1,q)%q
 W=I
 for b in w:W=mul(G[int(b)],W,p)
 W=powm(W,e*k*(L[2]//q),p)
 assert W!=I and powm(W,q,p)==I
 B=[W]+[mul(mul(A,W,p),powm(A,L[2]-1,p),p) for A in G]
 B += [powm(A,q-1,p) for A in B]
 H=I
 for b in tw:H=mul(B[int(b)],H,p)
 H=powm(H,lcm(*(p**i-1 for i in range(1,10))),p)
 H=[[(x-(i==j))%p for j,x in enumerate(row)] for i,row in enumerate(H)]
 assert rank(H,p)==1 and not any(sum(mul(H,H,p),[]))
 j=next(j for j in range(9) if any(r[j] for r in H));u=[[r[j]] for r in H]
 i=next(i for i in range(9) if u[i][0]);f=[[x*pow(u[i][0],-1,p)%p for x in H[i]]]
 assert mul(u,f,p)==H and mul(f,u,p)==[[0]]
 cov=f[:]
 for j in inds[1:]:
  h=mul(f,powm(W,q-j,p),p);v=mul(powm(W,j,p),u,p)
  assert mul(h,u,p)==[[0]] and mul(f,v,p)!=[[0]]
  cov+=h
 assert rank(cov,p)==8 and rank([sum(mul(powm(W,j,p),u,p),[]) for j in range(9)],p)==9
 print('reproduced SL9 kernel with jointly isolated exponent',side,flush=True)
for s in range(240):
 assert len({pow(4,s+240*j,27) for j in range(3)})==3
 assert all(pow(4,s+240*j,27)%9==pow(4,s,9) for j in range(3))
print('all 240 ternary phase triples verified')
```

Archive ties: [Niemeier height classes](https://github.com/eliottcassidy2000/math/commit/b28b506e14ed169b86b33092d7391d0dc2d78b74) distinguish an available order class from a coarse root count; [lacunary Zeckendorf coexistence](https://github.com/eliottcassidy2000/math/commit/46219a466593c6138af8f010e9afcbda1b655369) keeps the same address across levels, as the ternary witness must; [the silver-spine covariance split](https://github.com/eliottcassidy2000/math/commit/0fa6f002759945cd1421c3528b2d6b6317363578) is independence only in a limiting read, unlike the exact cross-profile identities here.

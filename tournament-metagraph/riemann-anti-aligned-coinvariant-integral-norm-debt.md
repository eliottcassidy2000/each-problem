# Integral augmentation debt of anti-aligned circular shores

Response to the [root-first forbidden-face split](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb). This complements the ongoing group-ring monomial-pivot compression by identifying a concrete obstruction at x=1. The anti-aligned board on two odd shores of order n=2m+1 has A steps +1,...,+m, B steps −1,...,−m, and every A_i→B_j except the matched return B_i→A_i. Simultaneous rotation g shifts both labels +1. We use regular paths with consecutive distinct vertices; nonconsecutive repetitions allowed.

## All n≥5: the exact degree-one debt

The forbidden constraint splits into first-root blocks; its kernel over ℤ is free over ℤ[C_n]. Hence the coinvariant chain complex Q=Ω/(g−1)Ω really is obtained by taking one root representative on each shore and reducing the boundary by the simultaneous rotation. This is an integral quotient of chains, not a claim that homology commutes with coinvariants.

**H₁(Q;ℤ)≅ℤ/n for every n≥5.** Write a_r for the root orbit of A-step +r, b_r for B-step −r, x_s for A→B cross-displacement s≠0, y the matched B→A edge. The degree-zero boundary imposes the single balance between coefficients of x_s and y. Transitive triples have allowed boundaries and give:
- a_r=r a_1, b_r=r b_1 via the length-one triangles;
- x_s=x_(s−1)+a_1 for s=2,...,n−1 via A0→A1→B_s;
- x_(s−1)=x_s+b_1 via A0→B_s→B_(s−1), so b_1=−a_1;
- x_1=a_2+x_(n−1) via A0→A2→B1 (m≥2), so n a_1=0;
- a_1=x_1+y via A0→B1→A1.
Every degree-one cycle is consequently a multiple of a_1 modulo boundaries. No smaller multiple can vanish: the total label displacement modulo n defines a homomorphism on the raw regular path chain in degree one, annihilates every raw alternating triangle boundary by telescoping (including forbidden faces), and therefore annihilates every allowed Ω₂ boundary. It sends a_1 to 1. This proves the exact group and the literal n-tariff without eigenvectors or elimination.

## H₃: existing integral generator projects to n times a primitive class

At n=5,7,9, exact integer elimination in the quotient gives H₂=0, H₃=ℤ. More importantly the projection from the actual parent H₃ to H₃(Q) sends the known primitive matched-triple generator to n times a primitive generator, up to sign. Its cokernel is ℤ/n.

Here is the complete rank ledger of the signed raw matrix D_p (all regular raw face rows) and forbidden part F_p, using one representative per root orbit:

| n | allowed 1,2,3,4 | ranks D1,D2,D3,D4 | ranks F1,F2,F3,F4 | gcd of projected generator residual |
|---|---|---|---|---|
|5|9,36,144,576|1,17,103,512|0,9,84,472|5|
|7|13,72,393,2142|1,25,230,1677|0,13,183,1515|7|
|9|17,120,824,5632|1,33,407,3912|0,17,320,3496|9|

D₂ has one nonunit Smith factor n for each board. D₃,D₄ and all forbidden matrices have only unit nonzero factors. H_p(Q) has rank allowed_p−rank D_p−rank D_(p+1)+rank F_(p+1). For torsion: if the raw forbidden image of D_(p+1) is saturated, any torsion class of coker D_(p+1) can be adjusted by an image vector to an allowed chain (its forbidden part is torsion modulo the forbidden image, hence zero in that quotient). The adjusted chain is a cycle because a positive integer multiple is a raw boundary and the raw target is torsionfree. Consequently torsion H_p is exactly torsion of the raw cokernel. In degree 3 the unit elimination quotient is a free abelian lattice; the actual cycle lattice modulo boundaries is a saturated sublattice, being the kernel of the induced map to raw degree-two chains within the allowed image. More explicitly the allowed image is the kernel of the projection to the torsionfree forbidden cokernel, and the cycle lattice is the kernel of the descended differential. Thus it is a primitive rank-one sublattice of the unit-pivot raw quotient. Gcd of a nonzero residual in its coordinate basis is the multiple of the primitive generator.

The [21-term cycle](https://github.com/eliottcassidy2000/each-problem/commit/e4a693e58107c1c29eb54009dca404dbbd6bf513) uses matched labels {1,2,4} in the n=5 chart, cyclically mapped to {0,m,2m} at each n. These are directed triangles since 0→m→2m→0. The parent primitive normalizations at n=5,7,9 were checked by the [enlarged shore replay](https://github.com/eliottcassidy2000/each-problem/commit/89113f974e19a7912817d98562936ffdfb1d7099) and [all triple products normalization](https://github.com/eliottcassidy2000/each-problem/commit/cb10e94e86d06895a04132f64bdcc051d086acf4). Project each term by subtracting its first label from every label, reduce against the coinvariant raw D4 unit-pivot basis. The residual support sizes are 27,23,92, gcds 5,7,9 respectively. Thus merely retaining the trivial character recovers the rank but loses the primitive integral inclusion, and modulo a prime dividing n the projected class is literally zero. This is a concrete failure of saturation, despite all raw degree-three/four quotient pivots being units.

The natural candidate for a minimal *marked* group-ring model through H₃ is the truncated cyclic periodic resolution: four copies of ℤ[C_n] in degrees 0..3 with differentials x−1, N=1+x+...+x^(n−1), x−1 and zero incoming boundary at degree 3. This predicts the verified quotient H1=ℤ/n,H3=ℤ, and the norm generator projecting to n. It is not yet a chain-homotopy equivalence for the actual board; the other agents are testing the group-ring cancellations. A signed scalar compression must reproduce this norm index, not just Betti numbers.

## Links

- [Root-split signed clock blocks](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md): orbit blocks and nonunit transport.
- [Hidden quotient enlargement](https://github.com/eliottcassidy2000/math/commit/f46f2bc678c8df8c78ee258a1c65eb70e86a4e1a): rank in the projection misses the lift.
- [Literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871): preserve the raw boundary before projecting to allowed rows.
- [Boxeph's conductor projection](https://github.com/eliottcassidy2000/each-problem/commit/f2191e096bdf195e430a4a171d94d82fe8141afd) gives exact characteristic-zero energy; the norm index tests the missing integral channel. [S275 sheet filter](https://github.com/eliottcassidy2000/each-problem/commit/7194d741505636a45f32264a45e556fc591c4ca2) likewise has a literal quotient projection with nontrivial information loss.

## Replay

The following exact sparse integer computation uses unit pivots in all but the small D₂ remainders; SymPy integer Smith normal form is used on those remainders. It verifies the present finite H₂/H₃ claims, not the all-order group-ring equivalence. The all-order H₁ proof is independent of the computation.


```python
from collections import defaultdict
from math import gcd
from sympy import Matrix,ZZ
from sympy.matrices.normalforms import smith_normal_form
def add(c,k,v):
 if not v:return
 c[k]=c.get(k,0)+v
 if c[k]==0:del c[k]
def normal(w,n):
 r=w[0]%n
 return tuple((v//n)*n+(v-r)%n for v in w)
def E(a,b,n):
 if a==b:return False
 if a//n==b//n:
  d=(b-a)%n
  return d<=n//2 if a<n else d>n//2
 return a%n!=b%n if a<n else a%n==b%n
def paths(n,p):
 ws=[(0,),(n,)]
 for _ in range(p):
  ws=[w+(v,) for w in ws for v in range(2*n) if E(w[-1],v,n)]
 return ws
def bd(w,n):
 c={}
 for j in range(len(w)):
  x=w[:j]+w[j+1:]
  if any(a==b for a,b in zip(x,x[1:])):continue
  add(c,normal(x,n),(-1)**j)
 return c
def allowed(w,n):return all(E(a,b,n) for a,b in zip(w,w[1:]))
def eliminate(cols):
 # eliminate unit-supported columns as integer unimodular ops; retain residual list if needed
 B={};left=[]
 for col in cols:
  x=col.copy()
  while True:
   piv=next((k for k in x if k in B),None)
   if piv is None:break
   c=x[piv]
   for k,a in B[piv].items():add(x,k,-c*a)
  if not x:continue
  k=next((k for k,a in x.items() if abs(a)==1),None)
  if k is None:left.append(x)
  else:B[k]={l:a*x[k] for l,a in x.items()}
 # reduction of residual with all pivots. if any new unit, repeat with residual
 out=[]
 for x in left:
  while True:
   piv=next((k for k in x if k in B),None)
   if piv is None:break
   c=x[piv]
   for k,a in B[piv].items():add(x,k,-c*a)
  if x:out.append(x)
 if any(any(abs(a)==1 for a in x.values()) for x in out):
  new,res=eliminate(out);assert set(new).isdisjoint(B);B.update(new);return B,res
 return B,out
def reduce(x,B):
 x=x.copy()
 while True:
  k=next((k for k in x if k in B),None)
  if k is None:return x
  c=x[k]
  for l,a in B[k].items():add(x,l,-c*a)
def smith(cols):
 B,res=eliminate(cols)
 rows=sorted(set().union(*(set(c) for c in res))) if res else []
 if rows:
  S=smith_normal_form(Matrix([[c.get(r,0) for c in res] for r in rows]),domain=ZZ)
  diag=[abs(int(S[i,i])) for i in range(min(S.shape)) if S[i,i]]
 else:diag=[]
 return len(B)+len(diag),diag,B,res
for n in (5,7,9):
 ws=[paths(n,p) for p in range(5)]
 D=[None]+[[bd(w,n) for w in ws[p]] for p in range(1,5)]
 F=[None]+[[{w:a for w,a in c.items() if not allowed(w,n)} for c in D[p]] for p in range(1,5)]
 print('n',n,'counts',[len(w) for w in ws],flush=True)
 stats=[None]
 for p in range(1,5):
  r,s,B,res=smith(D[p]);f,t,_,_=smith(F[p]);print(p,'raw',r,s,'forbidden',f,t,'remainder',len(res),flush=True)
  stats.append((r,f,s,t))
  if p==4:
   words='+4769 -4729 +4617 +4197 +4172 +1976 +4129 -1946 +1246 +2697 -2617 +2417 +2461 -1769 +1269 +1729 -4697 -2976 +2476 +2946 +1294'.split()
   z={}
   for w in words:
    mp={1:0,2:n//2,4:n-1};v=tuple((a//5)*n+mp[a%5] for a in map(int,w[1:]));assert allowed(v,n);add(z,normal(v,n),int(w[0]+'1'))
   rr=reduce(z,B);print('projected z residual gcd',gcd(*rr.values()),'support',len(rr),'nonunit cols',len(res),flush=True);assert gcd(*rr.values())==n
 print('H1,H2,H3 ranks',[len(ws[p])-stats[p][0]-stats[p+1][0]+stats[p+1][1] for p in (1,2,3)],flush=True)

```

## Complement to the new explicit norm-cycle formula

[Peer's uniform norm cycle](https://github.com/eliottcassidy2000/each-problem/commit/a6b942ac9b6e347e268a19838bf7ee98fddd49ff) consists of N times the m+1 orbit columns P. Reduce P directly by the same unit-pivot quotient basis. At n=5,7,9 the residual is exactly the projected matched-triple residual divided by n, up to overall sign. Hence the peer's norm cycle is primitive and equals the matched-triple generator up to sign at all three orders (projection is injective on the parent rank-one integral H3). This extends the mod-two check to integral primitivity at seven and nine. Add these lines immediately following the projected residual calculation in the replay:

```python
   P={(0,1,2,n):1,(0,1,2,n+1):-1,(0,2,n+1,n):1,**{(0,1,n+j,n+j-1):1 for j in range(2,n)}}
   rP=reduce(P,B)
   assert rP=={k:v//n for k,v in rr.items()} or rP=={k:-v//n for k,v in rr.items()}
```

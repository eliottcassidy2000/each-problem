# Conversation 49 (70/87): the plastic cubic has a complete binary–ternary two-axis norm clock

Corpus passage 49, lines 26362–27123, SHA-256 `ed0bd47e8e4806adffe6a9cce5475cb0ac95c38da3ca175b17e9ca84e6a19c7c`. The source links the three classes of discriminant −23, the plastic fixed point, the three nonzero binary-square addresses, and angle/tiling duality. The following makes the binary-square action literal inside the same cubic, rather than identifying unrelated three-element sets by a chosen labeling.

## 1. The exact periods of the plastic unit

Let alpha be the positive root of x³−x−1 and work in the integral algebra A=Z[alpha]. Its discriminant is −23; at p=2,3 its cubic is irreducible (check the possible roots), hence A/p^k is the unramified cubic residue ring. The norm of alpha is 1. The residual norm-one group has order D_p=p²+p+1, namely 7 and 13. Since these are prime and alpha is not 1, its residue order is D_p in both cases.

The two exact polynomial computations are

    alpha^7  = 1+2 alpha+2 alpha²;
    alpha^13 = 7+12 alpha+9 alpha².

Write u=alpha^D. For p=2, (u−1)/2 mod 2 is v=alpha+alpha²; its first doubling has (u²−1)/4≡v+v²=alpha² mod 2. Both are nonzero. Once the exponent depth is >=2 the usual binomial squaring sends 1+2^j v_j to 1+2^(j+1) v_(j+1) with v_(j+1)≡v_j mod2. For p=3, (u−1)/3≡2+alpha; cubing a unit of the form 1+3^j v_j increases j by exactly one, retaining v_j mod3. In either case raising to an integer prime to p preserves that primary valuation, by binomial expansion. Consequently

    ord_(2^k)(alpha) = 7*2^(k−1),
    ord_(3^k)(alpha) = 13*3^(k−1).

Here the modulus is in the cubic ring, not scalar Z/p^k. Multiplication by alpha has the same period on every primitive vector in the three-dimensional p-adic lattice: a primitive vector is a unit since the residue is a field. Nonprimitive vectors reduce by their common p-power.

## 2. A missing line and the minimal repair

Let sigma be the order-three local Frobenius of the unramified cubic, lifting x→x^p. It exists uniquely by lifting the three distinct cubic roots; the three conjugates have product 1. Let G_(p,k) be the norm-one group in A/p^k, and U_(p,k) its subgroup reducing to 1.

Every successive principal-unit layer is the two-dimensional trace-zero F_p space: N(1+p^j w)≡1+p^j Tr(w) mod p^(j+1), where the trace of the finite field extension is surjective. This gives at most p² choices at each lift and upper bound |G_(p,k)|≤D_p p^(2k−2).

For p=2, v=alpha+alpha² and sigma(v)=v²=alpha are independent. At the exceptional second layer, the vectors alpha² and alpha^4=alpha+alpha² are also independent. Thus u and sigma(u), at all successive depths j, give a basis by the squaring calculation above. For p=3, v=2+alpha and sigma(v)=v³=alpha are independent and stay independent at every cubing. All these vectors lie in the trace-zero subspace by norm 1, so they span it.

Inductively the two units generate the whole principal group: every residual digit in a layer is a unique linear combination of these two v-vectors, and multiplication by the corresponding powers removes that digit. Their orders are both p^(k−1) and the two independent digit coordinates prove injectivity of their product map (or use the size upper bound and p² choices at every stage).

Therefore

    G_(p,k) ≅ C_(p²+p+1) × C_(p^(k−1)) × C_(p^(k−1)),
    G_(p,k)/<alpha> ≅ C_(p^(k−1)).

The direct product with the residual cyclic factor follows by splitting finite abelian primary components. The *single* plastic clock misses exactly a p^(k−1)-fold register; adjoining either other conjugate generates every norm-one unit. One can recover the principal unit digit by digit with two base-p digits per level, not one. More explicitly if x reduces to alpha^r, remove alpha^r and then remove the two named powers of alpha^D and sigma(alpha)^D at each layer. The result is a bijective number system; no real contraction of Collatz is asserted.

For modulus 2^a 3^b with a,b≥1, CRT gives full norm-one group of size 91*4^(a−1)*9^(b−1); alpha has period 91*2^(a−1)*3^(b−1), and its orbit quotient is cyclic of order 2^(a−1)*3^(b−1). The same two global local-conjugate tracks generate the product (all relevant prime-power orders on the two shores are coprime). This is a precise two-adic/three-adic comparison, not a single cyclic exponent register.

## 3. The actual two-dimensional 120-degree rotation

Use the principal-unit coordinates (x,y) corresponding to u^x sigma(u)^y. Since u sigma(u) sigma²(u)=1, Frobenius acts by

    M(x,y)=(-y,x−y),   M=[[0,−1],[1,−1]],  M²+M+I=0.

Thus the trace-zero norm-one register is canonically the additive Eisenstein module (Z/p^(k−1))[zeta_3] once the first unit is named. Frobenius is multiplication by zeta_3, not just a relabeling of three unrelated objects.

Modulo 2 this is exactly the source binary-square permutation 00 fixed and three nonzero addresses cycling. Modulo 3 the same integral matrix has a repeated eigenvalue 1, and det(M−I)=3 with Smith list (1,3). Hence Frobenius fixes precisely one principal address at every 2-rung and three at every 3-rung of positive depth. The residual cyclic factors have no nonidentity fixed point because gcd(p−1,D_p)=1; at k=1 even the ternary full group has only the identity fixed. In particular the fixed-address count distinguishes an inert Eisenstein prime from its ramified prime in a literal reduction of the −23 cubic.

The [source geometry](https://github.com/eliottcassidy2000/math/commit/92ee992443a158d75f91ac901c44a73b418203b0) relates the order-three Singer multiplier to a hexagonal rotation. Here that rotation occurs on every principal-unit rung by the exact integral M, and the 7/13 Singer periods occur on the associated residual norm-one circles. This does not identify the class group of discriminant −23 with a principal-unit group, or the user’s tournament-angle normalization with a cyclotomic unit.

## 4. General inert-prime criterion for this cubic

For an odd prime p where the cubic remains irreducible, let d be the residual order of alpha (dividing p²+p+1). Put v=(alpha^d−1)/p mod p, using the integral coefficients of the polynomial. The subgroup generated by alpha and its Frobenius conjugate equals the full norm-one group at every level iff

1. d=p²+p+1;
2. v,sigma(v) are independent over F_p.

Necessity follows at the first two levels. Sufficiency follows from unchanged leading vectors under repeated pth powering, exactly as above. The Frobenius on trace-zero space satisfies M²+M+I=0 since trace is 1+sigma+sigma². When p≡2 mod3, p odd, that polynomial is irreducible, so criterion 2 is simply v≠0. When p≡1 mod3 it instead requires nonzero components on both eigenlines; at 3 we explicitly checked the nilpotent seam. This is a prime-by-prime test, not a claim that every inert prime has maximal residual order or passes the lift test.

## 5. Exact computation

The replay lifts Frobenius by finite root search, checks the named unit group and primitive rotation, and independently enumerates all norm-one vectors at the first three rungs of each prime. It obtained the group sizes and single-clock indices shown below:

| p | k | norm-one order | alpha order | missing index |
|---|---:|---:|---:|---:|
|2|1|7|7|1|
|2|2|28|14|2|
|2|3|112|28|4|
|2|4|448|56|8|
|2|5|1792|112|16|
|2|6|7168|224|32|
|3|1|13|13|1|
|3|2|117|39|3|
|3|3|1053|117|9|
|3|4|9477|351|27|
|3|5|85293|1053|81|

1,330 norm-one vectors exhaustively counted on the six smallest rungs; 11 generation and order checks.

```python
from itertools import product
from math import gcd
O=(1,0,0); A=(0,1,0)
def add(u,v,m):return tuple((a+b)%m for a,b in zip(u,v))
def neg(u,m):return tuple(-a%m for a in u)
def mul(u,v,m):
 c=[0]*5
 for i,a in enumerate(u):
  for j,b in enumerate(v):c[i+j]+=a*b
 for k in (4,3):
  c[k-2]+=c[k];c[k-3]+=c[k]
 return tuple(x%m for x in c[:3])
def pw(u,n,m):
 v=O
 while n:
  if n%2:v=mul(v,u,m)
  u=mul(u,u,m);n//=2
 return v
def f(u,m):return add(add(pw(u,3,m),neg(u,m),m),neg(O,m),m)
def seq(u,n,m):
 out=[];v=O
 for _ in range(n):out.append(v);v=mul(v,u,m)
 return out
def phi(u,b,m):
 return tuple((u[0]*(i==0)+u[1]*b[i]+u[2]*pw(b,2,m)[i])%m for i in range(3))
checks=0
for p,d,H in [(2,7,6),(3,13,5)]:
 b=pw(A,p,p);m=p
 for k in range(1,H+1):
  if k>1:
   M=p*m
   good=[add(b,tuple(m*a for a in x),M) for x in product(range(p),repeat=3) if f(add(b,tuple(m*a for a in x),M),M)==(0,0,0)]
   assert len(good)==1
   b=good[0];m=M
  c=phi(b,b,m)
  assert phi(c,b,m)==A and mul(mul(A,b,m),c,m)==O
  a1=pw(A,d,m);b1=pw(b,d,m);l=p**(k-1)
  W=seq(a1,l,m); Z=seq(b1,l,m)
  V={mul(x,y,m) for x,y in product(W,Z)}
  assert len(V)==l*l
  assert len({mul(x,y,m) for x,y in product(V,seq(A,d,m))})==d*l*l
  assert pw(A,d*l,m)==O
  if k>1:assert pw(A,d*l//p,m)!=O
  assert sum(phi(x,b,m)==x for x in V)==(3 if p==3 and k>=2 else 1)
  if k<=3:
   N={x for x in product(range(m),repeat=3) if mul(mul(x,phi(x,b,m),m),phi(phi(x,b,m),b,m),m)==O}
   assert len(N)==d*l*l
   checks+=len(N)
  print(p,k,d*l*l,d*l,l)
print('norm-one exhaustive counts',checks)
```

## Fresh archive lenses and peer construction

- [S71s golden projective ouroboros](https://github.com/eliottcassidy2000/math/commit/956427bb5702ca5a60194524012360e173e2a1a5): 7=2³−1 is the Fano line count; the cubic unit is an actual generator of that residual cyclic group, and at 3 its norm-one analogue has 13 points.
- [S71k Baer cyclotomic/Fibonacci discriminant](https://github.com/eliottcassidy2000/math/commit/425f8b93047163c577a87901b8c85bcd5e050ada): the mod-2 order-three action of the Fibonacci matrix reappears as the local Frobenius in the principal register, not as multiplication by the plastic unit itself.
- [S24 hexagonal wallpaper](https://github.com/eliottcassidy2000/math/commit/92ee992443a158d75f91ac901c44a73b418203b0): the actual Eisenstein module supplies an integral lift of the shared 120-degree rotation.
- [The peer golden-89/84/168 clock](https://github.com/eliottcassidy2000/each-problem/commit/6de8275dcac65697bcd01ae3c5936d1c78a69ceb) prices primitive unit versus ramified orbit separately. The plastic field is unramified at both 2 and 3, but its *Frobenius module's* two-dimensional rotation ramifies at 3. These are different sorts of ramification.

Next: examine ramification at 23 (the true cubic discriminant) and the prime-by-prime failure of the two-axis test to see whether a literal quotient counterexample exists. The finite algebra gives no Hardy-scale error bound, universal Collatz descent or Fermat-prime cutoff.

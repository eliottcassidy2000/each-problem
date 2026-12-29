# Transfer 924 / S416: coupled char-3 double Keller fibers on a marked axis, exactly two elliptic clocks

[Archived S416](https://github.com/eliottcassidy2000/math/commit/002a74dab0af273c2c6d3f7d36cfca553943cd59) verifies E2=F∘S∘F, where S adds the first coordinate to the third, as a degree-nine composition of the Alpöge seed. [Transfer 923](https://github.com/eliottcassidy2000/each-problem/commit/bd11764267a75840e6a2a7a656c7000972d5fcdc) gives the exact seed fiber census over every odd field. The present result is a literal two-level census for E2 and a variable intermediate shear on one marked invariant plane and target axis in characteristic 3. It does not assume the two fibers are independent.

## 1. Exact reduction

Work over F_q, q=3^k. Modulo 3 the seed preserves y. On y=0 in the source and target, it reduces on (x,z) to

    G(x,z)=(z,−x−z x³).

For any d in F_q let S_d(x,z)=(x,z+d x). The restriction F∘S_d∘F on this plane is G∘S_d∘G. This is the restriction of archived E2 for d=1 (and F∘F for d=0); there are no preimages outside the plane because F and the shear preserve y in characteristic 3.

For a target (a,0) the possible intermediate first coordinates z are roots of z+a z³=0. There is always z=0; that branch gives one original x, namely −a. If −1/a is not a nonzero square (including a=0 as a no-extra-root case), this is the whole fiber. Otherwise z=±s with s²=−1/a. In the z=s branch the other constraint is

    x+s x³=−a+d s=1/s²+d s.

Substitute w=s x. It becomes w³+s w=1+d s³. The branch z=−s has the same formula with −s substituted for s. This carries the actual intermediate port, not a random independently chosen cubic.

If −s is nonsquare, w³+s w is an invertible F_3-linear map, hence one root for every right side. If s=−rho², substitute w=rho u. The branch has three roots iff

    Tr_(q/3)(rho^(-1)−d rho)=0,

and otherwise zero. Indeed u³−u=rho^(−3)−d rho³. **For arbitrary d not in F_3**, rewrite the shear coefficient carefully: Tr(d rho³)=Tr(d^(1/3) rho), so the displayed condition is to be read with delta=d^(1/3) in place of d. Equivalently the substitution in the RHS yields Tr(rho^(-3)−d rho³)=Tr((rho^(-1)−delta rho)^3). From now on use delta=d^(1/3). For d=0,1 or −1, delta=d. (The numerical replay below computes K(±d), which equals K(±delta) because Kloosterman sums are Frobenius invariant.) The map u→u³−u has kernel F3 and image the trace-zero subspace, by its rank k−1 and trace telescoping.

## 2. All-axis histogram controlled by Kloosterman sums

Define the additive character psi(t)=exp(2πi Tr(t)/3) and K_q(b)=sum_{r≠0} psi(r+b/r). The sum is real by r→−r, and an integer since its two nontrivial trace counts agree. K_q(0)=−1. Frobenius substitution gives K_q(delta)=K_q(d).

Put

    T = (q−1+2K_q(−d))/3.

This is precisely the number of nonzero rho with Tr(rho^(-1)−delta rho)=0, by additive character orthogonality and substitution r=rho^(-1).

### Odd field degree k

Then −1 is nonsquare. Each pair ±s has exactly one branch with −s square and exactly one invertible branch. Mark the former by s=−rho². The target a=−rho^(−4) is determined up to the two choices rho and −rho; exponent four has gcd 2 with q−1, so this is a bijection on those pairs. Its two outer branches contribute either 3+1 or 0+1, and the z=0 branch contributes one. Exact counts N_j among the q targets (a,0) are

    N1=(q+1)/2,  N2=(q−1−T)/2,  N5=T/2,

with other counts zero.

### Even field degree k

Then −1 is square. Split a values with s nonsquare give two invertible branches and one zero branch, hence N3=(q−1)/4. If s is square, there are two potentially three-root branches. Write s=−rho², choose i with i²=−1. They are controlled by the two conditions Tr(rho^(-1)−delta rho)=0 and Tr((i rho)^(-1)−delta i rho)=0. Define J as the number of nonzero rho satisfying both. For additive character expansion, a linear combination with u,v∈F3 has reciprocal coefficient u−iv and linear coefficient −delta(u+iv). Their product is −delta(u²+v²); if d=0 the linear coefficient is zero but the reciprocal coefficient is still nonzero, giving −1=K(0). Otherwise substitution reduces to a Kloosterman value. There are four one-nonzero coefficient pairs with u²+v²=1 and four two-nonzero pairs with sum 2=−1. Thus

    J=(q−1+4K_q(−d)+4K_q(d))/9.

Each a here has exactly four rho choices (±rho,±i rho), so both-success, one-success, neither-success counts divide by four. The full axis census is

    N1=(q+1)/2+(q−1−2T+J)/4,
    N3=(q−1)/4,
    N4=(T−J)/2,
    N7=J/4,

with other counts zero. This distinguishes actual even fibers of the *reduction of the composition* from the seed's parity restriction.

For d=0 the sums equal −1. We get T=q/3−1, and J=q/9−1 at even k, giving pure polynomial counts. For d=1 the original archived shear introduces genuinely varying K_q(±1): e.g. at q=27, K(−1)=−10, giving only one 5-preimage target instead of four without the shear; at q=9 the sheared map has one 7-preimage target, while the unsheared map has zero. These are exact differences despite identical degree-nine generic degree in characteristic zero.

## 3. The Kloosterman inputs are exactly two elliptic traces

For b≠0 define the nonsingular elliptic curve E_b : Y²=X³+X²−b over F_q. We prove K_q(b)=#E_b(F_q)−q−1 by elementary counting, not by assuming a distribution.

Count pairs (w,x), x≠0, with w³−w=x+b/x. The w count in each x fiber is 1+psi(x+b/x)+psi(−x−b/x), so the total is q−1+2K_q(b). Alternatively solve the quadratic in x; its discriminant is (w³−w)²−b (since 4=1). Thus this is the affine point count of C: y²=(w³−w)²−b. Its monic degree-six right side is squarefree (derivative vanishes only at w³−w=0, incompatible with b≠0), and it has two rational points at infinity.

Set s=w² and g(s)=s(s−1)²−b. Let chi be the quadratic character extended by chi(0)=0. Direct counting gives

    #C = q+2+sum_s chi(g(s)) + sum_s chi(s g(s)).

The first sum gives the cubic curve y²=g(s), isomorphic to E_b by s=X+1. The second gives the quartic curve y²=s g(s), with two points at infinity. The latter is isomorphic after smooth projective completion to E_(b³): invert s, divide y by s² to get w²=1+r+r²−b r³, substitute X=−b r, Y=b w to get Y²=X³+X²−bX+b², then X=U−b. This is Y²=U³+U²−b³. The substitutions account for r=0 and the finite (0,0) quartic point in the projective completions. E_(b³) has the same point count as E_b by cubing all coordinates. Consequently #C=2#E_b−q−1, but also #C=q+1+2K_q(b); equate the two. Thus for the shear d≠0 the **complete axis histogram is determined by the two Frobenius traces of E_d and E_(−d)**. For d=0 use the explicit K_q(0)=−1 rather than a singular elliptic model. This supplies a concrete elliptic-curve-to-Keller bridge; it does not make all fibers of the composition accessible.

## 4. Reproducible checks

All 19 (extension degree, shear) charts for k=1..5 and d=0,1,−1 plus one primitive field element when distinct were computed by direct plane-map enumeration. This tests 265,707 inputs and 1,449 marked axis targets (19 full histograms); exact trace-count and elliptic point-count formulas agreed. Irreducible degree-k polynomials are selected deterministically. The code uses only field arithmetic and integer counts of the three trace residues, no floating exponential sums.

```python
from itertools import product
from collections import Counter
from sympy.polys.galoistools import gf_irreducible_p
from sympy.polys.domains import ZZ
for k in range(1,6):
 q=3**k
 def digs(u):return tuple((u//3**i)%3 for i in range(k))
 V=[digs(x) for x in range(q)]
 def enc(v):return sum(x*3**i for i,x in enumerate(v))
 f=next(list(a) for a in product(range(3),repeat=k) if a[0] and gf_irreducible_p([1]+list(a[::-1]),3,ZZ))
 def add(x,y):return enc([(a+b)%3 for a,b in zip(V[x],V[y])])
 def neg(x):return enc([(-u)%3 for u in V[x]])
 def mul_raw(x,y):
  z=[0]*(2*k-1)
  for i,a in enumerate(V[x]):
   for j,b in enumerate(V[y]):z[i+j]+=a*b
  for i in range(2*k-2,k-1,-1):
   for j,a in enumerate(f):z[i-k+j]-=z[i]*a
  return enc([x%3 for x in z[:k]])
 def seq(g):
  u=1;out=[]
  for _ in range(q-1):
   out.append(u);u=mul_raw(u,g)
  return out
 E=next(E for g in range(1,q) if len(set(E:=seq(g)))==q-1)
 log={x:i for i,x in enumerate(E)}
 def mul(x,y):return E[(log[x]+log[y])%(q-1)] if x and y else 0
 def inv(x):return E[-log[x]%(q-1)]
 def tr(x):
  s=0
  for _ in range(k):s=add(s,x);x=mul(mul(x,x),x)
  assert s<3
  return s
 traces=[tr(i) for i in range(q)];invlist=[0]+[inv(x) for x in range(1,q)]
 cubes=[mul(mul(x,x),x) for x in range(q)];minus=[neg(x) for x in range(q)]
 def K(b):
  H=Counter(traces[add(x,mul(b,invlist[x]))] for x in range(1,q))
  assert H[1]==H[2]
  if b:
   sq={mul(x,x) for x in range(1,q)}
   Ecount=1+sum(1 if (z:=add(add(cubes[x],mul(x,x)),minus[b]))==0 else 2 if z in sq else 0 for x in range(q))
   assert Ecount==q+1+H[0]-H[1]
  return H[0]-H[1]
 for d in list(dict.fromkeys([0,1,2,E[1%(q-1)]])):
  T=(q-1+2*K(minus[d]))//3
  J=(q-1+4*K(minus[d])+4*K(d))//9 if k%2==0 else None
  if k%2: pred={1:(q+1)//2,2:(q-1-T)//2,5:T//2}
  else:pred={1:(q+1)//2+(q-1-2*T+J)//4,3:(q-1)//4,4:(T-J)//2,7:J//4}
  assert sum(pred.values())==q and min(pred.values())>=0
  counts=[0]*q
  # plane F(x,z)=(z,-x-z*x^3), shear second += d*first
  for x,z in product(range(q),repeat=2):
   A=add(minus[add(x,mul(z,cubes[x]))],mul(d,z))
   C=minus[add(z,mul(A,cubes[z]))]
   if C==0:counts[A]+=1
  hist=Counter(counts)
  assert hist==Counter(pred),(k,d,hist,pred)
  print(k,q,d,K(minus[d]),K(d),dict(hist))
```

## Three archive lenses

- [Kloosterman clock for paired inversion defects](https://github.com/eliottcassidy2000/math/commit/fdf1f0448acc22d57c92c2ead0970dab7ec9b2e6) in characteristic 2 already separates two ordered reciprocal trace marks. Here the char-3 shared branch signs require the two Kloosterman parameters ±d rather than one.
- [Sparse Gilbreath sign-defect Kloosterman completion](https://github.com/eliottcassidy2000/math/commit/4c889a1de899747e2604ef4f47b2bc7234a10dcd) turns a quadratic-root constraint into a reciprocal Fourier sum. The same named substitution appears exactly, not as a bound, in the shear census.
- [Primitive Pollock modular-circle box sieve](https://github.com/eliottcassidy2000/math/commit/ec456f41eb5eedcf4518432e0bd0b4cf18d5b540) also derives Kloosterman weights from physical congruence constraints; this does not transfer its primitive lift to Keller maps or prove Pollock.

The [peer square-sum moment reduction to CM and a newform](https://github.com/eliottcassidy2000/each-problem/commit/a9a1bdcca8b9b4629d846c7b4fbf33fbcc37ba95) similarly identifies actual finite-field traces rather than relying on an independence heuristic.

Next: allow the second target coordinate on the invariant plane to be arbitrary and examine whether the pair of Artin–Schreier marks still fits a bounded-genus family, or whether generic 9-to-1 collisions require another independent register. No unrestricted JC(2), Chan–Pak, Fermat-prime, or Hardy proof.

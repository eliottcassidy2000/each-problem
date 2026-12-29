# Transfer 907 — fixed-locus congruences and the exact marked cubic fiber zeta

Source [opus S399, THM-1350](https://github.com/eliottcassidy2000/math/commit/b13cfd8e455bddf82ac2cdb7ad17ca00e1c369c7). This is a scope correction plus a complete exact point-count upgrade for the literal polynomial formula in that archive. Prior [S323](https://github.com/eliottcassidy2000/math/commit/63055ce03d2117655cc14e9c7a037ab89ed086b4) numerically observed cubic fiber asymptotics and no double fibers; credit also to [S128c97](https://github.com/eliottcassidy2000/math/commit/995362047bdc55e1ec9ebc5d2cef162de45d340f) for the archived symmetry. This note makes no claim about outside acceptance of the source's larger conjectural assertions.

## 1. General fixed-locus theorem

Let a finite group G act linearly on source and target over an algebraically closed field of characteristic not dividing |G|, and let F be an equivariant polynomial map with constant nonzero Jacobian. For each subgroup H, the derivative at every H-fixed point is an invertible H-intertwiner. It preserves the invariant spaces and their invariant complements (averaging projectors). In fixed bases its determinant factors into two polynomial determinants on the source fixed linear space; their product is a nonzero constant. Each is therefore a unit. The restriction F:Fix_s(H)→Fix_t(H) is Keller of equal dimensions. If dim Fix_s(H)<=1 it is bijective.

In particular, if all nontrivial subgroups of nontrivial G have fixed dimension <=1, then over a G-fixed target the unique G-fixed input is the unique input fixed by any nontrivial subgroup. Every other preimage is free, giving |fiber| ≡ 1 mod |G|. Fibers are finite because a Keller map is etale/quasifinite. More generally the same argument applies to the stabilizer H of a target when the conditions hold for its nontrivial subgroups. This strengthens the source's Z/2 result but does NOT give parity of arbitrary fibers over nonfixed targets from equivariance alone. The prime-order case yields collision size >=p+1 for a nontrivial fiber over a fixed target. No general JC implication inferred.

## 2. The archived cubic map has a global projective root chart

Over any field of odd characteristic or characteristic zero, consider exactly the archived formula (u=1+xy):
a=u^3 z+y^2 u(4+3xy),
b=y+3x u^2 z+3xy^2(4+3xy),
c=2x-3x^2y-x^3z.

On u!=0 set t=x/u. Direct algebra gives b=y+3at and
c=2t-bt^2+2at^3, 1/u=1-bt+3at^2.

Thus any simple finite root t of the cubic Q(X)=2aX^3-bX^2+2X-c gives exactly one preimage: y=b-3at, u=(1-bt+3at^2)^(-1), x=tu, z=(a-y^2u(4+3xy))/u^3. Conversely every preimage in u!=0 gives such a root because Q'(t)=2/u. The inverse formula verifies all of a,b,c by substitution. When u=0, xy=-1, then a=0,b=-2y!=0,c=5x-x^3 z; exactly one preimage with x=2/b,y=-b/2,z=(5x-c)/x^3. This is precisely the case where infinity is a simple root of the binary cubic 2aX^3-bX^2Y+2XY^2-cY^3. Otherwise no preimage in u=0. Hence the fiber is naturally in bijection with the simple PROJECTIVE roots over the base field, including the missing affine chart.

Independent determinant verification: on u!=0 transform (x,y,z)→(t,y,z) with determinant u^-2, then to (a,b,t) with determinant -u^3 (subtract 3t times the first row of the derivative from the second), then to (a,b,c) with determinant 2/u. Product -2 is the polynomial determinant identity on the dense open, hence globally. This calculation concerns the literal formula above.

## 3. Exact finite-field counts at every odd prime power

For F_q, q odd, projective binary cubics with the stated nonzero coefficient have simple-root fiber size 0,1,3 only: a separable cubic of degree three on P^1 has 0,1,3 rational roots, a double+simple cubic has one simple rational root, a triple root has none.

Let T=q-1 if char!=3 and 0 in char3. Then the exact counts among all q^3 targets by projective splitting type are

- three distinct rational roots: A=(q^3-q^2+2T)/6
- one rational + irreducible quadratic: B=(q^3-q^2)/2
- irreducible cubic: C=(q^3-q^2-T)/3
- double + simple: D=q^2-T
- triple root: T.

Here the irreducible case denotes no rational root on P^1. In particular the complete actual fiber histogram is N3=A, N0=2A, N1=q^3-3A, N2=0; the full discriminant locus has exactly q^2 targets. Asymptotic proportions (missing, singleton, triple) are (1/3,1/2,1/6). This upgrades S323's finite census to exact formulas. We give the counting proof to retain the characteristic-three exception.

For a!=0, three distinct ordered finite roots r,s,t determine (a,b,c) uniquely iff rs+rt+st!=0, by normalizing the coefficient of X to 2. There are q(q-1)(q-2) ordered distinct triples. For rs+rt+st=0 and r+s!=0, t=-rs/(r+s). When r+s=0 (r!=s), rs!=0 excludes a vanishing pair-sum. The (q-1)^2 ordered pairs r!=s,r+s!=0 leave out cases t=r and t=s. The former means r(r+2s)=0, giving 2(q-1) when char!=3 and q-1 when char3; similarly for the latter, disjoint within distinct pairs. Thus zero pair-sum triples number (q-1)(q-5) or (q-1)(q-3) respectively. Divide by 6 to count split cubics with a!=0. For a=0,b!=0 there is always the simple root infinity; two distinct finite roots occur exactly when 1-bc is a nonzero square, giving (q-1)^2/2 targets. Add these to obtain A, including its exceptional characteristic.

For a!=0 double roots t must be nonzero, and b=(1+3at^2)/t, c=2t-bt^2+2at^3. There are (q-1)^2 choices (a,t), with no duplicates. A triple requires a=1/(3t^2) in char!=3, and is impossible in char3, proving T. For a=0 add the q-1 targets with bc=1 and q with a=b=0 (double infinity). This gives q^2 discriminant targets exactly, D=q^2-T. Since the total number of rational preimages is q^3 (the source is affine space), N1=q^3-3A, N0=2A, hence B=N1-D, C=N0-T as displayed. This completes the entire splitting-type ledger. No asymptotic Chebotarev assumption was used.

On fixed target line (a,0,0) the finite equation is 2t(1+at^2)=0. Exactly (q-1)/2 targets have size3 (nonzero a with -a a square), the others all have size1. This makes the fixed-locus 1+2 orbit arithmetic literal.

## 4. Ordered collision surface and zeta

Let V_2 be the constructible variety of ordered *distinct* preimage pairs with the same target for the archived F; let V_3 be the ordered distinct triple incidence. For all odd q and all r>=1, both counts are exactly 6A(q^r). Indeed rational fibers have size <=3, and only size3 contributes, with six ways for either ordered pair or ordered triple. Thus over F_q their zeta functions coincide. From Z(t)=exp(sum_{r>=1} #V(F_{q^r}) t^r/r),

Z_{V2}(t)=Z_{V3}(t) =
 (1-q^2 t)(1-t)^2 / ((1-q^3 t)(1-qt)^2)  when char!=3,
 (1-q^2 t)/(1-q^3 t) when char3.

This is an exact point-count/zeta law, not an assertion that two arbitrary quasi-finite fibers are isomorphic. It isolates the bad characteristic exactly. Moreover over a base-field target on the separable locus, the extension sequence is determined by the type: A gives three at every extension; B gives 1+2*1[2|r]; C gives 3*1[3|r]. Singular D gives one and T gives zero at every extension. In characteristic zero one likewise has geometric fiber sizes 3,1,0 (the triple-root locus is omitted); this conclusion for this specific formula comes from the projective root chart, not from the general involution alone.

Three archive lenses read:
- [S90cr Egyptian fraction/Chebotarev](https://github.com/eliottcassidy2000/math/commit/38853da6ebc723146174b8b8e33ae59b893c0653): distinguishes Frobenius labels from actual decompositions; here exact factor-type counts replace a heuristic density.
- [S590 orbit sheaf audit](https://github.com/eliottcassidy2000/math/commit/80808dc6db1fc5162468c8acad354eb5e2b4559a): a projected class cannot recover a lost physical incidence; finite-root chart alone loses the infinity sheet.
- [S20 Lefschetz marked parity](https://github.com/eliottcassidy2000/math/commit/4660de9fd914a12fcbe364bac175c671637eb5c3): ordinary parity does not see all orbit types; fixed-subgroup restrictions and the full cubic ledger separate them.
- Peer [rational-deck Euler debt](https://github.com/eliottcassidy2000/each-problem/commit/7af4679b418554a762909e597ece65dfb69ad70c) distinguishes geometric and arithmetic orbit sizes. Here the three-root factorization gives the actual extension-level visibility without an assumption on a deck action.

## Replay

Literal direct polynomial enumeration on 11 prime fields 3..37 and F9,F25,F27,F49, 286,481 actual source points, reproduces the fiber histogram and fixed-target-line counts. The characteristic-three formulas are checked at q=3,9,27; the extension-field arithmetic is implemented directly in the replay rather than using a modular integer surrogate.

```python
from collections import Counter
from itertools import product
def test(p,f=None):
 k=1 if f is None else len(f)
 q=p**k
 if k==1:
  add=lambda x,y:(x+y)%p
  mul=lambda x,y:x*y%p
 else:
  vec=list(product(range(p),repeat=k))
  # little endian enumeration
  d=[tuple((i//p**j)%p for j in range(k)) for i in range(q)]
  def enc(v):return sum((v[i]%p)*p**i for i in range(k))
  A=[[enc([a+b for a,b in zip(v,w)]) for w in d] for v in d]
  B=[]
  for v in d:
   row=[]
   for w in d:
    c=[0]*(2*k-1)
    for i,a in enumerate(v):
     for j,b in enumerate(w):c[i+j]+=a*b
    for j in range(2*k-2,k-1,-1):
     for i in range(k):c[j-k+i]-=c[j]*f[i]
    row.append(enc(c))
   B.append(row)
  add=lambda x,y:A[x][y]
  mul=lambda x,y:B[x][y]
 def plus(*xs):
  r=0
  for x in xs:r=add(r,x)
  return r
 def times(*xs):
  r=1
  for x in xs:r=mul(r,x)
  return r
 def scalar(a):return a%p
 C=Counter()
 for x in range(q):
  for y in range(q):
   bxy=times(x,y);u=add(1,bxy);v=plus(scalar(4),times(scalar(3),bxy))
   for z in range(q):
    a=plus(times(u,u,u,z),times(y,y,u,v))
    b=plus(y,times(scalar(3),x,u,u,z),times(scalar(3),x,y,y,v))
    c=plus(times(scalar(2),x),times(scalar(-3),x,x,y),times(scalar(-1),x,x,x,z))
    C[a,b,c]+=1
 H=Counter(C.values());H[0]=q**3-len(C)
 n3=(q-1)*(q*q+(0 if p==3 else 2))//6
 assert H=={0:2*n3,1:q**3-3*n3,3:n3}
 assert sum(C.get((a,0,0),0)==3 for a in range(q))==(q-1)//2
 print(q, dict(H),flush=True)
 return q**3
N=sum(test(p) for p in [3,5,7,11,13,17,19,23,29,31,37])
# X²+1 over F3, X²+2 over F5; X³-X+1 over F3 (no roots); X²+1 over F7
N+=sum(test(p,f) for p,f in [(3,[1,0]),(5,[2,0]),(3,[1,2,0]),(7,[1,0])])
print('points',N)

```

The proof handles every odd prime power, not only these enumerated fields. Scoped result awaiting independent review. The claim of universal fixed-target congruence for linear finite group actions is separate from this explicit cubic map.

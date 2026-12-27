# Transfer 707 — the exceptional dyadic Keller chart and finite-depth inversion

Source: [death-star S59n, THM-1305](https://github.com/eliottcassidy2000/math/commit/5ad7e6bd371ca46882e3620ca1f14190ef717203), weighted-equivariant normal form, determinant grading and dyadic arithmetic. The source's k=3 negative searches are finite/numerical evidence, not a proof of unrestricted weight-type emptiness. This transfer resolves the characteristic-2 local image question left by [Transfer 705](https://github.com/eliottcassidy2000/each-problem/commit/5092edd64d325dfb4966421324c4c37228c30202), not the general classification of Keller maps.

## 1. Exact dyadic image and fibers

For the archived map F(x,y,z)=(a,b,c), put u=1+xy:
```
a=u^3 z+y^2 u(4+3xy)
b=y+3x u^2 z+3xy^2(4+3xy)
c=2x-3x^2y-x^3z.
```
Over Z_2 its target fibers are finite, and the number of integral preimages is **exactly a function of the target modulo 8**. In the following brackets denote indicators; the integer count is E+O:
```
E = [c=0 mod 8] + [c=4(1-b) mod 8]
O = [a even and b=2 mod 4]
  + [c even and a even and b+c=2 mod 4]
  + 2[c odd and a odd and b odd and b+c=2+2a mod 8].
```
Here E counts the x-even source sheets and O counts the x-odd source sheets. The count ranges from 0 to 3: exact Haar probabilities of 0,1,2,3 points are (21,7,3,1)/32. The image has measure 11/32. The depth 3 is genuinely needed: targets (0,1,0) and (0,1,4) agree modulo 4, but have two and zero integral preimages respectively.

These are integral fibers in Q_2, not all Q_2 points. In particular the characteristic-zero algebraic fiber count and the odd-prime finite-field parity law cannot be transferred to Z_2 unchanged.

## 2. Six named root patches and proof

Use the projective root relation from Transfer 705:
```
P(S,T)=c S^3-2 S^2 T+b S T^2-2a T^3=0, [S:T]=[1+xy:x].
```
The inverse equations over Q_2 are algebraic identities from that transfer. When x is odd, use U=S/T in Z_2:
```
f(U)=cU^3-2U^2+bU-2a, D=3cU^2-4U+b.
x=2/D, y=U-D/2, z=(2-3xy-c/x)/x^2.
```
A root corresponds to an integral source with odd x iff v_2(D)=1. Necessity follows from D=2/x; sufficiency holds because x is then a unit and the entire inverse is integral. When x is even, u is odd, so use v=T/S in 2Z_2:
```
g(v)=c-2v+bv^2-2av^3, E'= -2+2bv-6av^2.
u=-2/E', x=vu, y=b-3av, z=(a-y^2u(1+3u))/u^3.
```
At every even v, E'=2 mod 4, hence this chart always has a unit u at a root. The two source cases are disjoint.

For an integral polynomial h and r mod 4 with h'(r)=2 mod 4, there is a unique root in r+4Z_2 iff h(r)=0 mod 8. Indeed h(r+4w)/8 has integral coefficients when h(r)=0 mod8, with odd linear coefficient and all higher coefficients even. Modulo 2 it is a nonconstant linear function; ordinary Hensel lifting in w is unique. Conversely if a root lies there, its difference from r changes h(r) by a multiple of 8.

For the even-x chart test r=0,2 in g: the respective congruences are c=0 and c-4+4b=0 mod8, giving E. For odd x test U=0,1,2,3. At U=0,2 the derivative condition is b=2 mod4; the two values are -2a and 2(b-a) mod8. Exactly one even U fits iff a even and b=2 mod4. At U=1,3 the derivative condition is b+3c=2 mod4. Their values differ by 2(b+c) mod8. If c even this difference is 4, so exactly one fits iff a even and b+c=2 mod4. If c odd it is zero and both fit iff a odd, b odd and b+c=2+2a mod8. This proves the formula.

For counting, each parity triple of the target has 64 extensions mod8. The counts of extensions with 0/1/2/3 source points, in lexicographic parity order, are:
```
000 :  0,48, 0,16
001 : 32,32, 0, 0
010 : 48, 0,16, 0
011 : 64, 0, 0, 0
100 : 32,32, 0, 0
101 : 64, 0, 0, 0
110 : 48, 0,16, 0
111 : 48, 0,16, 0
sum :336,112,48,16
```
This table follows by counting the displayed congruences (for example b odd and c even has two preimages exactly when c=0 mod8, otherwise none). The mean integral fiber size is 1/2, as expected from the constant local Jacobian absolute value |−2|_2=1/2.

## 3. General finite-depth inverse atlas for constant valuation

Let F:Z_p^d -> Z_p^d be a polynomial map with integral coefficients and v_p(det JF)=e constant at all integral points. Put m=e+1. On any ball a+p^m Z_p^d:
```
F(a+p^m w)=F(a)+p^m J(a) (w+R_a(w)).
```
The Taylor remainder after factoring p^m is in p^m times an integral polynomial; J(a)^{-1} has entries in p^{-e} Z_p, so R_a is an integral polynomial divisible by p^{m-e}=p. It is therefore p-adically 1/p-Lipschitz. The map w->w+R_a(w) is a bijective isometry of Z_p^d by contraction, and its inverse preserves all congruence levels.

Consequently the original ball maps bijectively onto F(a)+p^m J(a) Z_p^d, a coset of an index-p^(md+e) lattice. That lattice contains p^{m+e} Z_p^d. For a target, the number of integral preimages equals the number of input balls whose image cosets contain it, and depends only on its residue modulo p^(2e+1). For every k>=2e+1, each eligible input ball yields exactly p^e distinct preimages modulo p^k: reduce w+R_a(w) modulo p^(k-m) and use the Smith exponents of J(a), each <=e and totaling e. The equality holds even if multiple balls map to the same coset; we keep their named identities.

In the dyadic example e=1, m=2. There are 64 input balls mod4; each maps to four mod8 target residues. The exact multiplicities of eligible balls are the table in section 2. Thus for k>=3, writing B=2^(3(k-3)), the full modular histogram is
```
# zero fibers : 336 B
# size 2      : 112 B
# size 4      :  48 B
# size 6      :  16 B.
```
There are no odd positive modular multiplicities at these depths. The finite ring is not the p-adic integer fiber itself: the latter has 1,2,3 points, each contributing two finite-level lifts. This explains the exceptional prime as an index-two image lattice, not a failure of the inverse theorem over Q_2. The universal depth bound 2e+1 is sharp for e=1, by the explicit mod4 alias in section 1.

## 4. Archive/peer connections

* [Opus S19 half-tiling fold](https://github.com/eliottcassidy2000/math/commit/99d513abf2998641bbb030b8c30c8758808858ec) retains fixed vs paired sheets. Here the two source parity patches are actual disjoint chart domains; the even chart contains infinity.
* [KPS S128c109 star-span quotient](https://github.com/eliottcassidy2000/math/commit/6b6c7e43cee4043169624bd9fd5257d06c31839c) separates a labeled cut-space coset from an isomorphism class. A determinant valuation likewise reads an index but not the named image coset, so all 64 labels are retained before counting.
* [Opus S49 deletion-existence test](https://github.com/eliottcassidy2000/math/commit/7a67388a3d1f75968e9a58b73220ebe8f01bc294) is a historical finite-test-to-proof caution: here the finite patch census is sufficient because contraction proves the omitted levels exactly, rather than extrapolating.
* [Weil S357 unequal cubic overlaps](https://github.com/eliottcassidy2000/each-problem/commit/135bcc6bb02dca539e326a01cd7ec4a2eb6b213e) similarly retains the coefficient ring under Hensel lift but permits non-square-zero torsion. In this chart the determinant valuation specifies a genuine image lattice, and the named residual modulus distinguishes the two integral preimages from an odd finite-field count. [Fermat's small-prime question](https://app.slack.com/archives/C0CR5PHT4LR/p1798388950052069) is complementary: separated-root formulas are not enough once 2 is noninvertible.

Supporting archive repos abstract-structures/numerology/translations were queried for Hensel, dyadic, Jacobian; no indexed excerpts returned. The explicit proof rather than an analogy supplies the depth law.

## 5. Replay

Exact determinant by symbolic expansion; 64 mod4 ball images by the four linear residues; all 512 mod8 targets compared against both the six marked root patches and the closed formula; exhaustive 2,396,744 source/target addresses across k=1..7. At k>=3 every target agreed with twice its mod8 integral count. Code:

```python
from itertools import product
from collections import Counter,defaultdict
import sympy as s
def F(x,y,z):
 u=1+x*y; w=4+3*x*y
 return (u**3*z+y*y*u*w, y+3*x*u*u*z+3*x*y*y*w,2*x-3*x*x*y-x**3*z)
x,y,z=s.symbols('x y z')
J=s.Matrix(F(x,y,z)).jacobian([x,y,z])
assert s.factor(J.det())==-2
def fmod(a,q):return tuple(v%q for v in F(*a))
def jmod(a): return tuple(tuple(int(J[i,j].subs(dict(zip((x,y,z),a))))%2 for j in range(3)) for i in range(3))
def add(a,b,q):return tuple((x+y)%q for x,y in zip(a,b))
C=Counter();groups=defaultdict(list)
for a in product(range(4),repeat=3):
 mat=jmod(a)
 lin={tuple(4*sum(mat[i][j]*u[j] for j in range(3))%8 for i in range(3)) for u in product(range(2),repeat=3)}
 assert len(lin)==4
 for b in lin:
  t=add(fmod(a,8),b,8);C[t]+=1;groups[t].append(a)
def root_count(a,b,c):
    E=int(c%8==0)+int((c-4*(1-b))%8==0)
    O=int(a%2==0 and b%4==2)
    O+=int(c%2==0 and a%2==0 and (b+c)%4==2)
    O+=2*int(c%2==1 and a%2==1 and b%2==1 and (b+c-2-2*a)%8==0)
    return E+O
for a,b,c in product(range(8),repeat=3):
    assert C[a,b,c]==root_count(a,b,c)
    fs=[u for u in range(4) if (c*u**3-2*u*u+b*u-2*a)%8==0 and (3*c*u*u-4*u+b)%4==2]
    gs=[v for v in (0,2) if (c-2*v+b*v*v-2*a*v**3)%8==0]
    assert len(fs)+len(gs)==root_count(a,b,c)
print('chart histogram',Counter(C.values()),'empty',512-len(C))
for k in range(1,8):
 q=2**k
 H=Counter(fmod(a,q) for a in product(range(q),repeat=3))
 h=Counter(H.values());h[0]=q**3-len(H)
 print(k,h,flush=True)
 if k>=3:
  for b in product(range(q),repeat=3):
   assert H[b]==2*C[tuple(v%8 for v in b)]
 if k==3:
  print('by target parity',flush=True)
  par=defaultdict(Counter)
  for b in product(range(8),repeat=3):
   par[tuple(v%2 for v in b)][C[b]]+=1
  print(dict(par),flush=True)

```

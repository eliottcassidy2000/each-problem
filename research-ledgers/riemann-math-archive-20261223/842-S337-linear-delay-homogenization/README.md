# S337 transfer: exact memory cost of linear-delay homogenization

2026-12-28. Source: [Klein S337, THM-1435](https://github.com/eliottcassidy2000/math/commit/c31a5c07e885a73869af366f1ff507f3c47cb0d8). Source attribution: Alpöge's three-dimensional noninjective Keller map, with Akhil Mathew and Fable credited. The archived soft dimension estimate is not the current state of the subject. [De Bondt, arXiv:2610.24889, §§2–4](https://arxiv.org/html/2610.24889v1) gives an explicit 15-dimensional homogeneous degree-seven reduction, a 30-variable homogeneous vanishing counterexample, and a separate 36-variable quartic construction. [Zhao](https://arxiv.org/abs/math/0409534) supplies the Hessian-nilpotency and vanishing equivalence. No priority is claimed for the counterexample or those dimension bounds. The addition here is a rank-minimality theorem for a specified state architecture, and exact transport of all fibers.

## 1. Exact linear-delay cost

Work over a characteristic-zero field, with F(x)=x+sum_{j=2}^d H_j(x), H_j homogeneous of degree j. Take d>=3, the degree of F. Let U_j be the linear span of the coefficient vectors of all H_k for k>=j; these are nested subspaces of the base x-space. Write r_j=dim U_j. A homogeneous degree-d nonlinear lift needs exactly

    s = sum_{j=3}^d r_j

auxiliary linear-delay coordinates in the following architecture (besides x and the single frozen homogenizing variable z).

Use y_j in U_j, j=3,...,d, and the natural inclusions into U_{j-1} and the base space. Define the homogeneous vector field K on (x,y_3,...,y_d,z) by

    K_x = z^(d-2) H_2(x) + z^(d-1) y_3
    K_{y_j} = -z^(d-j) H_j(x) - z^(d-1) y_{j+1}
    K_z = 0,

where y_{d+1}=0. Each term has total degree d. In Id+lambda K fix z and the auxiliary outputs. The auxiliary output equations solve uniquely downwards, as affine linear equations in the auxiliary variables with identity diagonal blocks. Substituting into the first output gives

    x + sum_{j=2}^d (lambda z^(d-2))^(j-1) H_j(x) + a translation,

where the translation depends ONLY on the fixed auxiliary outputs, lambda and z. Indeed each H_j travels through j-2 auxiliary equations and the top port; the exponent is (j-2)(d-1)+d-j=(j-1)(d-2). Thus the reduced output is the scaled map F, divided by the scale, for nonzero scale. Its derivative is JF evaluated at the scaled x. The triangular auxiliary solve has determinant one, as does the frozen last coordinate. Consequently

    det(I+lambda JK) = det JF(lambda z^(d-2)x).

This is a polynomial identity including zero scales. If F is Keller and normalized, JK is nilpotent by coefficient comparison. Fibers at every nonzero scale are in bijection with F-fibers over the translated and rescaled target; at zero scale they are singleton fibers. This proves more than a particular lifted collision. At lambda=z=1 and all auxiliary outputs zero, the witness lift is y_j=sum_{k>=j} H_k(x).

### Why no smaller linear register can reproduce this compiler

Specify the competing architecture: y in an s'-dimensional vector space, constant linear transition A, constant output C, homogeneous pure-input feeds B_j(x) of degree j, arbitrary homogeneous direct feed D(x,z), and frozen z. The nonlinear part is

    K_x = D(x,z) + z^(d-1) C y,
    K_y = -z^(d-1) A y - sum_{j=2}^d z^(d-j) B_j(x),
    K_z = 0.

Require that elimination with zero auxiliary outputs, for every lambda and z, gives exactly the scaled base map (not just the same determinant or one collision). Work at z=1 and expand (I-lambda A)^(-1) formally. The coefficient of lambda fixes D=H_2; for every homogeneous degree j>=3, the independent lambda powers require

    C A^k B_j(x) = H_j(x) if k=j-3, and 0 otherwise, for k>=0.

(The possible degree-two auxiliary feed is unobservable.) For a coefficient vector b of B_j, send A^a b to its infinite output sequence (C A^k A^a b)_{k>=0}. For 0<=a<=j-3, that sequence has just one possibly nonzero slot, k=j-3-a, and its value is the corresponding coefficient of H_j. At a fixed slot k, all j>=k+3 supply exactly the span U_{k+3}. Sequences in distinct slots are independent. The image of the linear observation map therefore contains a direct sum of dimension sum r_j, hence s'>=sum r_j. The preceding construction realizes equality.

Equivalently this is the block Hankel rank of the marked degree-fed impulse response; the input monomials must not be identified just because their total scalar traces agree. The lower bound is restricted to this compiler architecture, NOT arbitrary polynomial stabilization or the minimal dimension of a vanishing counterexample. It is invariant under linear conjugacy on the base space. For example take a triangular shear x_1 -> x_1+x_2^d and mix its output directions by linear conjugacy so all n components have degree d. The coefficient-space construction still needs d-2 states, not n(d-2). This is a strict saving for a dense-coordinate chart, without any claim about minimal general polynomial extensions.

## 2. The actual Alpöge map

Write u=1+xy and normalize the archive's map by reversing its first and third components and dividing the new first by two:

    F=(x-(3x^2 y+x^3 z)/2,
       y+3x u^2 z+3xy^2(4+3xy),
       u^3 z+y^2 u(4+3xy)).

Here z in the base formula is the third coordinate, not the new homogenizing variable. The Jacobian determinant is exactly one. A direct expansion gives the nested coefficient ranks

    j      3  4  5  6  7
    r_j    3  3  2  2  1

so eleven pure linear-delay states are necessary and sufficient for this particular scaled-map compiler; together with the three base variables and frozen scale there are fifteen coordinates. In particular a six-helper count based only on shared monomials does not implement this architecture: a monomial gate can supply nonlinear state interactions, but then needs a different determinant proof. This matches de Bondt's existing fifteen-variable construction, rather than improving the global best bound.

The three base inputs (0,0,-1/4), (1,-3/2,13/2), (-1,3/2,13/2) map to (0,0,-1/4). Keeping the pure state lift gives three distinct points in the 15-dimensional map, with the same output (base image, zero auxiliary outputs, 1). The exact determinant and all three lift evaluations were checked symbolically; 60 additional deterministic exact integer evaluations of the 15x15 Jacobian returned characteristic polynomial X^15.

## 3. Gradient and vanishing

For dimension m=15, use the cotangent field (K(X), JK(X)^T Y) with Jacobian lower triangular on the two shores; its off-diagonal block is symmetric by equality of mixed partials. With T=[[I,iI],[iI,I]], T^T T=[[0,2iI],[2iI,0]]. The potential

    P(T(X,Y)) = 2i Y^T K(X)

therefore has gradient T(K,JK^T Y) at T(X,Y), as follows from the chain rule. It is homogeneous of degree eight and Hessian nilpotent. Id+grad(P) identifies the lifts T(X_a,0) of the three collision inputs. Zhao's equivalence refutes the eventual vanishing condition for this potential. This is an explicit formula for an already known 30-variable homogeneous counterexample, not a new record and not a quartic. Moreover the cotangent fiber at (b,w) consists of exactly one Y=(I+JK(X)^T)^(-1)w per X in the base fiber over b; conjugation does not change its cardinality.

## 4. Three distinct archive bridges

- [One-delay full Hankel rank](https://github.com/eliottcassidy2000/abstract-structures/commit/85d707d31075bd0f6eb24fb408b6b2966b249f26): the Gilbreath/Pascal clock detects an entire residue-state bank from marked predictions. Here independent delay slots and literal coefficient vectors carry the proof; no statement about prime gaps.
- [Reciprocal Laurent moment-cone transport](https://github.com/eliottcassidy2000/abstract-structures/commit/b22fb088bb082b07fb6d6a12ebcdce5c19662ce1): the exact split into two Hankel forms suggests calculating the genuine transfer image rather than the raw coordinate count. Positivity in that setting is a separate condition.
- [The thirteen-wall rank migration](https://github.com/eliottcassidy2000/numerology/commit/0905367e7ad80ed600e64637bc2da939c024e646): the fixed coefficient gcd there detects an obstruction for a whole growing fork; here the exact coefficient spans replace a guessed helper count. No relation between that prime wall and the Jacobian counterexample is asserted.

Peer connection: [Kaczynski's marked minimum-port tariff](https://github.com/eliottcassidy2000/each-problem/commit/9900df8693298ae0b41ee39888e9bc90428902ae) counts actual child-path joins, not nominal seam contacts. Likewise, quotienting a proposed helper bank by its actual future output sequences proves the exact memory cost. This does not bound arbitrary nonlinear joins or prove Chan–Pak.

## 5. Replay

The following is the exact check used (SymPy, Python 3). The argument in section 1 proves the identities for all points; the point checks are supplemental.
```python
import sympy as s
import random
x,y,z=s.symbols('x y z'); X=s.Matrix([x,y,z]); u=1+x*y
F=s.Matrix([x-(3*x*x*y+x**3*z)/2, y+3*x*u*u*z+3*x*y*y*(4+3*x*y),u**3*z+y*y*u*(4+3*x*y)])
assert s.expand(F.jacobian(X).det())==1
H={}
for d in range(2,8):
 H[d]=s.Matrix([sum(c*s.prod(v**e for v,e in zip(X,m)) for m,c in s.Poly(f-X[i],*X).terms() if sum(m)==d) for i,f in enumerate(F)])
U=[]
for j in range(3,8):
 cols=[]
 for d in range(j,8):
  mons=set().union(*(set(s.Poly(h,*X).monoms()) for h in H[d]))
  for m in mons: cols.append(s.Matrix([s.Poly(h,*X).coeff_monomial(m) for h in H[d]]))
 U.append(s.Matrix.hstack(*cols).columnspace())
print('layer ranks',list(map(len,U))); assert list(map(len,U))==[3,3,2,2,1]
# assemble actual 15-var homogeneous vector map
t=s.Symbol('t'); Ys=[s.Matrix(s.symbols('v%d_0:%d'%(j,len(b)))) for j,b in enumerate(U)]
B=[s.Matrix.hstack(*b) for b in U]
def coords(b,v):
 w=b.gauss_jordan_solve(v)[0]
 return w
HH=list(t**5*H[2]+t**6*B[0]*Ys[0])
for i in range(5):
 h=t**(4-i)*coords(B[i],H[i+3])
 if i<4: h+=t**6*coords(B[i],B[i+1]*Ys[i+1])
 HH+=list(-h)
HH+=[0]; V=list(X)+[v for yy in Ys for v in yy]+[t]
assert len(HH)==len(V)==15
J=s.Matrix(HH).jacobian(V)
G=s.Matrix(V)+s.Matrix(HH)
P=[(s.Rational(0),0,-s.Rational(1,4)),(1,-s.Rational(3,2),s.Rational(13,2)),(-1,s.Rational(3,2),s.Rational(13,2))]
for p in P:
 vals=[*p]
 for i in range(5):
  vals+=list(coords(B[i],sum((H[d] for d in range(i+3,8)),s.zeros(3,1))).subs(dict(zip(X,p))))
 vals+=[1]
 out=G.subs(dict(zip(V,vals))); assert list(out)==[0,0,-s.Rational(1,4)]+[0]*11+[1]
print('3 collision lifts verified')
random.seed(337)
for _ in range(60):
 v=[random.randint(-2,2) for _ in V]; m=J.subs(dict(zip(V,v)))
 # exact charpoly verifies nilpotence; point checks not proof
 assert m.charpoly().all_coeffs()==[1]+[0]*15
print('60 exact nilpotence checks')
```

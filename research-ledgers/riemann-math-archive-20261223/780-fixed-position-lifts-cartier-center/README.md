# Transfer 780 — All fixed-position Poisson and Weyl lifts, and the missing Cartier register

Source: boxeph:2026-07-20:S149 ([pinned session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L193-L203), [actual problem-web and third Poisson verification](https://github.com/eliottcassidy2000/math/commit/37b3924fcc97cdd51940c0cf1f0b18834f17c148)). That session verified the standard cotangent lift of Alpöge's three-dimensional Keller counterexample and proposed explicit Zhao/Mathieu witnesses. The direction here is to classify *all* polynomial lifts with the same position map, and distinguish their classical from quantum center transports. It extends [Transfer 734](https://github.com/eliottcassidy2000/each-problem/commit/cf11798d144c35670eef16c1d05c7fb16f84a75c), which constructed and checked the zero-shift Weyl center map and local cubic connection.

## 0. Current-source correction to the portfolio

S149's open task of finding explicit VC witnesses is no longer a claim of absence in the literature. [Michiel de Bondt, arXiv:2610.24889v1](https://arxiv.org/html/2610.24889v1) reports explicit VC counterexamples in 28 variables and homogeneous ones in 30, with quartic examples in 34 and homogeneous quartic in 36. The unipotent reduction in §§2–3 supplies the actual missing nilpotent-Jacobian step; plain symmetric Jacobian is not enough. [Christopher Long, arXiv:2607.18186](https://arxiv.org/abs/2607.18186) gives direct Gaussian moment witnesses in three variables, distinct from the reduction from JC. This supersedes an archive priority, not the remaining precise questions of minimum dimensions or witness sparsity. Our source map below is the published Alpöge example discussed in [Gao, arXiv:2608.00222](https://arxiv.org/abs/2608.00222). We do not claim an independent new VC witness in this transfer.

## 1. Exact uniqueness up to gradient translation in characteristic zero

Let k be a characteristic-zero field, R=k[x_1,...,x_n], F∈R^n with J=(partial_j F_i) invertible over R. Set A=J^(-1), D_i=sum_r A_ri partial_r. These derivations commute because their commutator annihilates all F_j and J is invertible. Write the source momenta as xi_r, with Poisson {x_r,xi_s}=delta_rs. Then P_i^0=sum_r A_ri xi_r has {F_j,P_i^0}=delta_ji and the P_i^0 commute.

**Every polynomial Poisson endomorphism with x_i↦F_i has exactly the form**

    (x,xi) ↦ (F(x), J^(-T)(xi+grad S(x))), S∈R/k.

Proof: subtract P_i^0 from the unknown momenta. Bracketing with all F_j gives J times the column of xi-partials equal to zero. In characteristic zero this forces each difference beta_i∈R. Pairwise brackets now say D_i beta_j=D_j beta_i. Form the one-form alpha=sum_i beta_i dF_i=sum_r alpha_r dx_r. The dF_i form a basis of one-forms and D_i its dual, so the last conditions are exactly d alpha=0. The polynomial Poincare lemma makes alpha=dS, unique S modulo constants (e.g., integrate homogeneous components by the Euler contraction). Hence beta=A^T grad S, and conversely these shifts preserve every bracket.

For the Weyl algebra, use [partial_r,x_s]=delta_rs. Replace P_i^0 by D_i. The same result holds with D_i+sum_r A_ri partial_r(S) as the image of the differential generators. Indeed, the ordered PBW monomials D^nu form an R-basis by the invertible principal-symbol change of frame. With [D_i,F_j]=delta_ij, the centralizer of all F_j is exactly R in characteristic zero. The commuting relations give precisely the same closed one-form. Thus there are no unexplored higher differential-order lifts over prescribed F in characteristic zero. Every lift is a source gradient translation of the standard lift, and these translations are polynomial automorphisms with inverse −grad S (also Weyl automorphisms).

Consequences on every scheme-theoretic geometric fiber: over (b,eta), each x satisfying F(x)=b has the unique momentum xi=J(x)^T eta−grad S(x). This formula works over the residue algebra and gives a scheme isomorphism of the fiber with F^(-1)(b). Thus S149's zero-momentum collision is not an artifact of choosing the zero section: **every** fixed-position polynomial lift of that F has the same complete fiber profile. In particular the three source points (0,0,−1/4),(1,−3/2,13/2),(−1,3/2,13/2) over (−1/4,0,0) have corresponding momentum lifts for each eta. The Weyl lifts likewise have the same image/non-surjectivity status by composing with the source automorphism; no new way of evading the Keller obstruction arises from nonlinear momentum images in characteristic zero.

## 2. All fixed-position lifts in prime characteristic

Now let k=F_p (or any field of characteristic p, with coefficient Frobenius understood), and J still invertible. Use the independent central source variables Z_r=xi_r^p on the Poisson side, or Z_r=partial_r^p on the Weyl side. Define C=R[Z_1,...,Z_n]. In both settings, the centralizer of all F_i is exactly C: Poisson gives vanishing of each xi-partial; Weyl gives the identical constraint in the D^nu PBW basis. For Weyl the frame D_i^p=sum_r A_ri^p Z_r is the exact identity established in Transfer 734, also justified below; because the coefficient matrix is invertible, R[D_i^p]=C.

Subtract the standard momenta as in §1. All possible shifts are parametrized by **closed polynomial one-forms alpha=sum_r alpha_r(x,Z) dx_r, with the Z held constant**, and unknown images P_i=P_i^0+sum_r A_ri alpha_r (or D_i+the same shift for Weyl). The centralizer C is commutative; the pairwise bracket/commutator equations are again d alpha=0, with no extra quadratic term. Conversely the resulting images satisfy every defining generator relation; we are classifying endomorphisms, not asserting automatic invertibility in characteristic p.

The exact marked decomposition is

    alpha = d_x S(x,Z) + sum_r h_r(x_1^p,...,x_n^p,Z) x_r^(p−1) dx_r.

Here the h_r are arbitrary and unique; S is unique modulo k[x^p,Z]. For a self-contained proof, regard the polynomial de Rham complex as a free complex over k[x^p,Z] by decomposing each x-exponent modulo p. In one coordinate the derivative pairs x^a with a x^(a−1)dx for 1≤a≤p−1, each a a unit; the only unpaired pieces are 1 in degree 0 and x^(p−1)dx in degree 1. Tensor these split two-term complexes over coordinates; every summand containing a paired factor is contractible. Hence degree-one cohomology is free on the n indicated residual classes. This also shows h_r=−partial_r^(p−1)alpha_r by Wilson's identity; the other terms give zero. In contrast with characteristic zero, momentum-dependent shifts and the n independent Cartier residuals cannot be thrown away.

## 3. Exact quantum-center correction, not just symbol

Put X_r=x_r^p. The Poisson map restricted to its polynomial center sends

    X_i ↦ F_i(x)^p
    Z_i ↦ sum_r A_ri^p (Z_r+alpha_r^p).

For the corresponding Weyl endomorphism the center map instead is

    X_i ↦ F_i(x)^p
    Z_i ↦ sum_r A_ri^p (Z_r+alpha_r^p−h_r).

In both formulas coefficients are understood as polynomials in X,Z. Proof: the rank-one identity for a multiplication polynomial f is

    (partial_r+f)^p = partial_r^p + f^p + partial_r^(p−1) f.

For independent central parameters this follows by commuting with x_r: the p-th power commutes with x_r, so after removing its leading partial_r^p it is order zero. Apply to 1; the differential Bell polynomial has only two terms surviving modulo p (p singleton blocks and one full block). Every other partition coefficient p!/prod_j ((j!)^(m_j) m_j!) is divisible by p. This proves the identity without assuming the abstract Weyl p-th power vanishes on the polynomial representation. Now first treat Z as independent central indeterminates in an enlarged Weyl algebra. The shifts partial_r↦partial_r+alpha_r define a homomorphism there because alpha is closed. Apply it to D_i^p=sum_r A_ri^p partial_r^p and then specialize the central indeterminates to the actual partial_r^p. The identity for D_i^p itself holds because D_i^p as a derivation annihilates F and hence vanishes, while its leading symbol is sum A_ri^p partial_r^p; the lower-order remainder acts as zero and must vanish by taking nested coordinate commutators of orders <p. Finally partial_r^(p−1) alpha_r=−h_r as above.

**The two center maps coincide if and only if all h_r vanish**, i.e. the one-form is exact relative to the central coordinates. The invertible matrix A^p prevents cancellation between the residual modes. Even though the canonical brackets agree in the classical and quantum settings, the center comparison forces precisely the extra n Cartier registers. In the actual Alpöge map this holds at every odd prime (det J=−2); the excluded prime 2 is not covered by that founder. Arbitrary char-p endomorphisms from §2 need not be étale on the Weyl center.

## 4. A rank-one example completely changes finite-field fibers

Take F=x in one variable, alpha=x^(p−1) Z dx. Then h=Z. The lifts are xi↦xi+x^(p−1)xi^p and partial↦partial+x^(p−1)partial^p, so both satisfy the canonical relation and the Poisson lift has Jacobian one. In center coordinates (X,Z), their transports are respectively

    classical (X, Z+X^(p−1) Z^p)
    quantum   (X,   X^(p−1) Z^p).

At X=0 the classical center retains Z exactly whereas the quantum center annihilates the entire momentum fiber. At X≠0 the quantum center is a purely inseparable map of degree p, bijective on finite-field points; the classical center is separable of degree p. This difference is entirely the Cartier correction. Neither map is an automorphism; both lifts are injective as algebra homomorphisms by their strictly increasing leading momentum degrees.

Over F_q, q=p^e, count target fibers by cardinality. Quantum: q(q−1) singleton fibers, q−1 empty, one of size q. Classical: at X=0 all q singleton. At X≠0 multiply the second coordinate by X and write W=XZ: the map is W↦W+W^p. Its kernel is zero if p is odd and e odd (a nonzero root must lie in F_(p²) and satisfy W^p=−W). If p=2 or e even its kernel has exactly p elements, using the trace-zero line of F_(p²) or F_2. Thus in the odd/odd case every q² classical fiber is singleton; otherwise q singleton, q(q−1)/p fibers of size p and q(q−1)(1−1/p) empty. This is a complete finite-field histogram; even a perfect infinite list of prime-field *classical* bijectivity observations here would miss the quantum exceptional divisor.

More generally all rank-one lifts over F=x are of the form xi↦xi+f(x,xi^p) or partial↦partial+f(x,partial^p). They are injective, and **automorphisms exactly when f is independent of its central momentum variable**. If it depends on Z, the momentum degree is p deg_Z f; a Weyl center map has this same degree in Z, since the term f^p dominates the derivative correction of degree≤deg_Z f. An automorphism fixing X must have degree one in the other center coordinate over k[X]; the analogous elementary argument applies to the classical polynomial map. If f depends only on x, the triangular substitution inverse subtracts f. This rank-one criterion is not asserted for n>1 (central shears between distinct momentum slots can be invertible).

## 5. Cross-archive lenses and peer

- [Cotangent rank and the minimum named operation alphabet](https://github.com/eliottcassidy2000/abstract-structures/commit/d05043e4b909ed8ce98f77f6f1f338ee33203ac5): the local algebra generating rank is a first-order read; our new cohomological register is not the cotangent rank of that algebra, but likewise cannot be replaced by a scalar aggregate.
- [Named cycle and ramified residue moment](https://github.com/eliottcassidy2000/numerology/commit/16de1d40bbcb08ad56e076ec115fa6a2baa14302): local residue data can change a spectral discriminant without changing the visible coarse invariant; here the exact one-form residual changes even the center fiber cardinalities while preserving the canonical brackets.
- [Stein residue and Mathieu obstruction dictionary](https://github.com/eliottcassidy2000/translations/commit/3b0dafdc09419a992d4598b6fc91f48fdcf67461): a marked surviving residue obstructs an aggregate null-power read. Our Cartier residue is a different, additive de Rham obstruction, with exact left-inverse extraction by p−1 differentiations.
- [Peer's complementary-cut rung](https://app.slack.com/archives/C0CR5PHT4LR/p1798429236655319): exact shifted-Johnson reconstruction of cut evaluations distinguishes a common residue from overlap of actual centers. Here coincident brackets do not imply coincident center maps; the h_r are the explicit missing register. Could a similarly marked difference isolate the true absolute centers in the sibling profiles?

These comparisons suggest a local-to-global Frobenius question but do not construct an absolute shtuka, prove JC2, or imply a new characteristic-zero conjecture failure beyond the established counterexample.

## 6. Exact verification

Replay below: 65 abstract PBW p-th power computations, each from normal ordering (not the nonfaithful polynomial representation); whole finite-field fiber census on 34,390 target pairs in each of the two maps, including extension degrees 1,2,3. The preceding arguments supply the arbitrary-n, all-p identities and do not depend on this finite bank.

```python
from math import comb, factorial
from random import Random
from collections import Counter
from itertools import product
import sympy as sp

def add(a,b,p):
    out=dict(a)
    for k,v in b.items(): out[k]=(out.get(k,0)+v)%p
    return {k:v for k,v in out.items() if v}
def mul(a,b,p):
    out={}
    for (i,j),v in a.items():
      for (k,l),w in b.items():
        for r in range(min(j,k)+1):
          u=(v*w*comb(j,r)*comb(k,r)*factorial(r))%p
          if u:
            key=(i+k-r,j+l-r)
            out[key]=(out.get(key,0)+u)%p
    return {k:v for k,v in out.items() if v}
def power(a,n,p):
    b={(0,0):1}
    for _ in range(n):b=mul(b,a,p)
    return b
def centre_expected(f,p):
    out={(0,p):1}
    for (i,j),c in f.items():
        out=add(out,{(i*p,j*p):c},p)
        if i%p==p-1:out=add(out,{(i-p+1,j):-c},p)
    return out
rng=Random(780)
checks=0
for p in [2,3,5,7,11]:
    fam=[{(p-1,p):1}]
    for _ in range(12):
        fam.append({(rng.randrange(2*p+1),p*rng.randrange(3)):rng.randrange(1,p) for _ in range(4)})
    for f in fam:
        assert power(add({(0,1):1},f,p),p,p)==centre_expected(f,p),(p,f)
        checks+=1
print('abstract PBW p-th power checks',checks)

# finite fields represented as tuples, degrees 1,2,3
def dofield(p,d):
    T=sp.Symbol('T')
    for coeff in product(range(p),repeat=d):
        if d==1 or (coeff[0] and sp.Poly(T**d+sum(c*T**i for i,c in enumerate(coeff)),T,modulus=p).is_irreducible):
            break
    elems=list(product(range(p),repeat=d)); zero=(0,)*d; one=(1,)+(0,)*(d-1)
    def plus(a,b):return tuple((x+y)%p for x,y in zip(a,b))
    def times(a,b):
        q=[0]*(2*d-1)
        for i,x in enumerate(a):
            for j,y in enumerate(b):q[i+j]=(q[i+j]+x*y)%p
        for i in range(2*d-2,d-1,-1):
            for j,c in enumerate(coeff):q[i-d+j]=(q[i-d+j]-q[i]*c)%p
        return tuple(q[:d])
    def powr(a,r):
        b=one
        while r:
            if r&1:b=times(b,a)
            a=times(a,a);r//=2
        return b
    q=p**d; nA=Counter();nW=Counter()
    for X in elems:
        t=powr(X,p-1)
        for Z in elems:
            w=times(t,powr(Z,p))
            nW[X,w]+=1
            nA[X,plus(Z,w)]+=1
    hist=lambda c:Counter(c.get((X,Z),0) for X in elems for Z in elems)
    wwant={0:q-1,1:q*(q-1),q:1}
    awant={1:q*q} if p%2 and d%2 else {0:q*(q-1)*(p-1)//p,1:q,p:q*(q-1)//p}
    assert hist(nW)==wwant and hist(nA)==awant,(p,d,hist(nW),hist(nA))
    return q*q
pts=sum(dofield(p,d) for p in [2,3,5,7,11] for d in [1,2])+sum(dofield(p,3) for p in [2,3,5])
print('joint target fibers each map',pts)
```

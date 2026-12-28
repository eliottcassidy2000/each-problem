# Passage 13 — integral gluing behind the Kneser/Petersen golden spectrum

Coverage: passage 13, lines 4247–4914, bytes [139625,155588), SHA-256 3a926918538a9a3ac99b70f53555a11be46c68ac4b2a21ebd86e3d38448d2343. [Discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798446397496429). Full passage read. Its five tetrahedra, (2,3,5) Belyi polynomial, golden trace and Petersen Euler factors motivate the following integral rather than rational spectral test.

## 1. Exact gluing law for every pair-Kneser graph

Let n≥5, E the unordered pairs of n labels, N=binom(n,2), A adjacency of KG(n,2), and B the unsigned vertex-edge incidence of K_n (column ij is e_i+e_j). Over Q:
    BB^T=(n−2)I+J,
    A=J_E+I−B^T B.
The three rational eigenspaces are the constant line (eigenvalue (n−2)(n−3)/2), the zero-sum incidence image B^T Q^n_0 (eigenvalue −(n−3)), and ker B (eigenvalue 1). Their dimensions are 1,n−1,N−n. Denote their saturated intersections with Z^E by C,U,W respectively.

Put d=n−2 and h=n(n−1)/2. Then the finite integral gluing group is exactly
    Z^E/(C⊕U⊕W) ≅ (Z/d)^(n−2) ⊕ Z/(d h)             [n odd],
    Z^E/(C⊕U⊕W) ≅ (Z/d)^(n−2) ⊕ Z/(d h/2)           [n even].
The even formula describes a direct sum, not a sorted chain of invariant factors; when n≡2 mod4 its last two factors can be replaced by d/2 and d h.

Proof: B maps Z^E onto the even-sum sublattice Λ_even of Z^n. Indeed its edge columns give every difference e_i−e_j and twice any vertex unit; the reverse inclusion is immediate. Its kernel W is saturated. The constant generator maps to (n−1)1. For a∈Q^n with Σa_i=0, B^Ta integral iff all a_i+a_j integral. Subtracting sums shows all a_i have the same fractional part, either 0 or 1/2. For odd n only the first is possible. For even n the allowed lattice is A_(n−1)+Z u/2, where A_(n−1)={a∈Z^n:Σa_i=0} and u=(1,…,1,−(n−1)). Hence BU is d A_(n−1) for odd n, and d A_(n−1)+Z(d/2)u for even n.

Use Λ_even coordinates e_i−e_n for i<n plus 2e_n. The first n−1 coordinates of B(C) are all n−1, while its last coordinate is h. Choose their primitive all-ones direction u as one lattice basis vector. The other n−2 directions give independent d-cyclic factors. In the remaining two-dimensional group, the relations are diag(d,0) (odd n) or diag(d/2,0) (even n), and vector (n−1,h). Since gcd(n−1,d)=1, that block has a unit Smith factor and a cyclic factor d h or d h/2. This proves the formula, including all primary multiplicities.

At n=5 (Petersen), this is (Z/3)^3⊕Z/30, order 810. Golden cancellation of the rational spectrum does NOT make the integral eigenlattices a direct sum at primes 2,3,5. For n=7 the group is (Z/5)^5⊕Z/105; at n=6 the invariant factors are 2,4,4,4,60.

## 2. Golden affine split adds exactly one integral five-primary line

Use labels Z/5 and χ having value +1 on pairs of circular step ±1 and −1 on step ±2. This belongs to W because each label lies in two edges of each type. It transforms by the quadratic multiplicative character under the affine group. The rational complement W'=W_Q∩χ^⊥ is the other four-dimensional sector of the affine permutation representation. Refine the lattice W into the saturated χ line and W'_Z.

Because all W vectors sum to zero, χ·W⊂2Z. The following explicit basis shows equality: choose the six edges of K_4 on labels 0,1,2,3, set one equal to 1, the final edge equal to −1 and the edges to label 4 to the negatives of the incident K_4 sums. The functional χ· on those five basis vectors is (0,−2,−4,2,−2). Also χ·χ=10. Therefore W/(Zχ+W'_Z)≅Z/5, exactly.

At primes different from five the refinement is unimodular. At five the 1-eigenvalue sector W is already separated by an integral spectral projector from eigenvalues 3 and −2, because both differences with 1 are units in Z_5. Thus the extra gluing line splits from the existing five-primary defect on the constant/−2 packet. The full refined lattice quotient is
    Z^10/(C⊕U⊕Zχ⊕W'_Z) ≅ Z/3 ⊕ Z/3 ⊕ Z/15 ⊕ Z/30,
order 4050. This is a genuine integral obstruction hidden by the exact rational affine zeta identity of the passage. It does NOT alter the zeta identity, which uses characteristic-zero characters; it only forbids reading that rational decomposition as a direct integral lattice splitting at five.

At bad characteristics the original adjacency can have nontrivial Jordan blocks. Direct rank calculation gives:
    p=2, collided eigenvalue 1: nullity(A−I)=5, nullity((A−I)^2)=6, i.e. one size-two block;
    p=3, collided eigenvalue 1: nullities 5,9, i.e. four size-two blocks;
    p=5, collided eigenvalue 3: nullities 4,5, i.e. one size-two block.
The minimal polynomial identity over Z bounds all collided blocks by size two. The rational golden spectrum misses these extensions.

## 3. Reproducible exact Smith replay

```python
import sympy as s,itertools
from sympy.matrices.normalforms import smith_normal_form
for n in range(5,10):
    E=list(itertools.combinations(range(n),2)); N=len(E)
    B=s.Matrix([[int(i in e) for e in E] for i in range(n)])
    base=[s.ones(N,1)]
    for i in range(n-1):
        a=s.zeros(n,1); a[i]=1; a[-1]=-1
        base.append(B.T*a)
    if n%2==0:
        a=s.ones(n,1);a[-1]=-(n-1);base[-1]=B.T*a/2
    E0=[e for e in E if n-1 not in e]; W=[]
    for e in E0[:-1]:
        x=s.zeros(N,1);x[E.index(e)]=1;x[E.index(E0[-1])]=-1
        for i in range(n-1):x[E.index((i,n-1))]=-(B*x)[i]
        assert B*x==s.zeros(n,1);W.append(x)
    S=smith_normal_form(s.Matrix.hstack(*base,*W),domain=s.ZZ)
    vals=[abs(S[i,i]) for i in range(N) if abs(S[i,i])!=1]
    d=n-2;h=n*(n-1)//2
    predicted=[d]*(n-2)+[d*h if n%2 else d*h//2]
    if n%4==2:predicted=[d//2]+[d]*(n-3)+[d*h]
    assert vals==[x for x in predicted if x!=1]
    if n==5:
        chi=s.Matrix([1 if (j-i)%5 in [1,4] else -1 for i,j in E])
        v=[(chi.T*x)[0] for x in W]
        assert v==[0,-2,-4,2,-2]
        i=next(i for i,t in enumerate(v) if abs(t)==2)
        W4=[x-v[j]/v[i]*W[i] for j,x in enumerate(W) if j!=i]
        S=smith_normal_form(s.Matrix.hstack(*base,chi,*W4),domain=s.ZZ)
        assert [abs(S[i,i]) for i in range(N) if abs(S[i,i])!=1]==[3,3,15,30]
```

## 4. Three lenses and peer connection

* [Exceptional-coset ramified marked Smith bank](https://github.com/eliottcassidy2000/abstract-structures/commit/2e88ba74d3b786614895209ec9d8c8e78fef835a) keeps marked integer J−NI rather than rational span. Here the top incidence image differs from the root lattice by the even-sum constraint; the corresponding cyclic defect is computed rather than guessed from eigenvalue gaps.
* [Petersen Smith order512000 versus tree arity](https://github.com/eliottcassidy2000/numerology/commit/5daf97b167cc0f8c481f19fcc3fa52d881422a1f) refers to the quadratic Laplacian, not this gluing quotient of order810. The new calculation separates these integral observers exactly. Could one express the Laplacian's primary torsion as a diagonal rational part plus the marked gluing relations?
* [Radical resolvent integer coordinate ladder](https://github.com/eliottcassidy2000/translations/commit/f9ba40342991d097e1429161cb43141d47c37951) explicitly distinguishes rational field equality from integer power bases. The refined golden decomposition adds a five-line gluing index despite its equality of rational permutation characters.
* The peer's [all-odd-degree golden trace affine action](https://app.slack.com/archives/C0CR5PHT4LR/p1798466975945379) suggests refining the nonconstant pair sector for all composite cyclic orders by actual affine suborbits. The first necessary invariant is the Kneser eigenspace lattice quotient above; no automatic modular splitting follows from the generic Galois group.

The next test is the full integral isotypic decomposition of pair representations of affine groups at arbitrary odd n. No Riemann hypothesis, Fermat-prime cutoff, or arbitrary quintic resolution follows.

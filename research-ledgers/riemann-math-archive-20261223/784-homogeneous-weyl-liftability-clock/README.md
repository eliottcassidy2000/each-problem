# Transfer 784 — Marked Weyl ladders, exact modular mates, and the p-adic liftability clock

Source death-star:2026-07-20:S59r ([actual reflection and verified bracket script](https://github.com/eliottcassidy2000/math/commit/02ac867f6a319dae0d08b78d6b11842d614a9daf)), which compares the Euler operator, multiplication and differentiation with the tournament 3-cycle. We preserve the actual commutators and examine the true finite-characteristic obstruction to lifting them. This is not an all-dimensional Dixmier proof.

## 1. Background corrections and characteristic-zero restriction

Let A1(k)=k<q,p>/([p,q]−1), N=qp, with [N,q]=q, [N,p]=−p. The integer PBW grading gives q weight +1, p weight −1; it is independent of the coincidence of eigenvalues modulo the characteristic. These three relations are exact; the tournament correspondence in S59r is an analogy, not a functor identifying a Weyl algebra with a finite tournament. The source's proposed generic odd Keller degree was disproved by the later explicit degree-four construction, as audited in [Transfer 777](https://github.com/eliottcassidy2000/each-problem/commit/85000c0953b2a6bd807dacdb3a304b96c79802a0); Rédei's path parity is not a restriction on geometric degree. Also H=1+2 times the cyclic-triple count is not the all-order Hamilton formula.

In characteristic zero the single-homogeneous-element case of DC1 is established (and much stronger known results allow at most four homogeneous components in one mate: [Guccione–Guccione–Valqui, arXiv:2402.11135](https://arxiv.org/abs/2402.11135), [Han, one-sided grading](https://doi.org/10.1080/00927872.2023.2280189), [Bavula–Levandovskyy](https://arxiv.org/abs/1812.00042)). We use the elementary homogeneous proof as a control for the modular generalization below.

If X=q^m f(N) is homogeneous of weight m>0, and [D,X]=1, the weight −m component of D has the form g(N)p^m; the other components commute with X. Put

    H(N)=f(N)g(N) (N+1)(N+2)...(N+m).

The commutator equation is exactly H(N)−H(N−m)=1, since DX=H(N) and XD=H(N−m) for the grade-opposite component. In characteristic zero this forces deg H=1, so m=1 and f,g constants. Every other commuting component lies in k[q]. Thus D is a complementary linear differentiation plus a polynomial in q, giving an automorphism. The negative grade case follows by the automorphism interchanging q,p with an appropriate sign; weight zero is impossible because the weight-zero subalgebra k[N] commutes with itself.

This single-weight proof is not asserted as a new DC1 theorem. Its exact finite difference is the carrier for what follows.

## 2. Complete homogeneous Weyl mates in characteristic p

Take now an algebraically closed field k of prime characteristic ell (write ell for the characteristic to avoid confusing it with the generator p). The PBW grade still makes sense.

If m is divisible by ell, the finite difference vanishes and no homogeneous nonzero grade m element can admit a mate. Otherwise translation by m generates F_ell and all polynomial solutions to H(N)−H(N−m)=1 have the form N/m+C(T), where T=N^ell−N. Indeed k[N] invariant under translation by a nonzero prime-field element is k[T] (divide successively by the monic polynomial N^ell−N, or compare degree in the free basis 1,N,...,N^(ell−1) over k[T]). If m≥2, the required zeros at N=−1 and −2 have equal T=0 but different N/m, impossible. Thus **even in characteristic ell a homogeneous Weyl element with a mate has grade +1 or −1**, not an arbitrary residue of the grade.

After the sign swap, X=q f(N), D_−1=g(N)p. All homogeneous pairs are parametrized exactly by

    H(N)=N+1+K(T),       K(0)=0,
    f(N)g(N)= 1+ K(N^ell−N)/(N+1).

No missing entries arise from a quotient convention; N+1 divides T, and H(−1)=0 is automatic. The source's observer +1 has become one affine term plus a polynomial invariant of translation. In char zero the invariant was constant.

### Which given polynomial f can occur?

Write K(T)=T C(T), L(N)=T/(N+1). The divisibility condition for f is f | 1+L(N) C(T). Exactly the following root criterion is necessary and sufficient (multiplicities arbitrary):

1. No root of f belongs to F_ell except −1.
2. Among distinct roots of f in any coset of the additive prime field F_ell, there is at most one.

Indeed at the forbidden prime-field roots L=0; at −1, L=−1. On any nonzero T-fiber, L(alpha)=T(alpha)/(alpha+1), so two distinct roots alpha,beta in one prime-field coset would prescribe distinct values C(T)=−(alpha+1)/T. Conversely at every permissible root alpha, prescribe C(T(alpha))=−1/L(alpha) and the higher jets of C to make 1+L C vanish to its required multiplicity. This is possible because L(alpha)≠0 and the map N↦T has derivative −1; distinct root cosets give distinct T points, so ordinary polynomial Hermite interpolation supplies all the jets simultaneously. This proves existence without an unbounded search. The set of solutions C is one CRT congruence class modulo product over root cosets (T−T(alpha))^multiplicity.

An arbitrary (not necessarily homogeneous) mate exists iff this criterion does, because its weight −1 component must already supply the constant. The complete additional freedom is the centralizer, described in §3.

## 3. Any canonical pair in modular A1 gives a full basis over the original center

This is an exact useful distinction between modular representation data and an actual endomorphism. Let Z=k[Q0,P0] with Q0=q^ell, P0=p^ell, the center of A1, and let [D,X]=1 without assuming a grading. The algebra is free over Z on original PBW monomials q^i p^j, 0≤i,j<ell. Every closed central fiber is Mat_ell(k): represent q=a+t,p=b+d/dt on k[t]/(t^ell), with a^ell,b^ell equal to the central coordinates. The operators generate End since this truncated polynomial module is irreducible (differentiate a highest-degree nonzero polynomial to a constant, then multiply by t), and Burnside plus dimensions gives the full matrix algebra.

In every such fiber the pair X,D acts irreducibly too: any common invariant subspace of dimension h would have trace([D,X])=h=0 in k, so h is divisible by ell, and a nonzero proper subspace of an ell-dimensional space cannot exist. Hence X,D generate that fiber. Their ell-th powers commute with both and hence are scalar on every central fiber. Since Z is a reduced polynomial ring and A1 is free over it, an element scalar in every central fiber belongs to Z. Thus X^ell,D^ell are genuinely central, not merely scalar in a chosen representation.

The ell² monomials X^i D^j, 0≤i,j<ell, now span every central fiber by normal ordering and reduction of ell-th powers. They are a basis there, so the global change-of-basis determinant in Z vanishes nowhere and is a unit. Therefore

    A1 = direct sum_(0≤i,j<ell) Z X^i D^j.
    centralizer_A1(X) = direct sum_(0≤i<ell) Z X^i = Z[X].

The second equation follows directly by commutation with X in this basis (the coefficients j=1,...,ell−1 are units). The endomorphism image itself is the same direct sum with coefficient ring k[X^ell,D^ell] instead of Z. Thus *the Weyl endomorphism is an automorphism iff its actual center map is an automorphism*; fiberwise generation alone does not imply global surjectivity. This argument is rank one over algebraically closed k, not a proof of characteristic-zero DC1.

For the particular homogeneous X above, after choosing one homogeneous mate D, all mates are D+C(X,Z) with unique representative C of X-degree<ell. Their center values satisfy the exact shift identity

    (D+C)^ell = D^ell+C^ell−c_(ell−1),

where c_(ell−1) is the coefficient of X^(ell−1) in C. This follows from the usual modular rank-one identity (D+C)^ell=D^ell+C^ell+(ad D)^(ell−1) C, applying the Weyl identity over the central coefficient ring and Wilson's theorem. It recovers [Transfer 780's](https://github.com/eliottcassidy2000/each-problem/commit/8fb6850c5cb3ada88494fd04a39372824c787c94) Cartier residual in the coordinates of every canonical pair, not just the original q,p frame.

## 4. Exact center norm and Jacobian, including inseparability

For strictly homogeneous mates from §2, define the translation norm

    Norm(f)(T)=product_(i∈F_ell) f(N+i).

It is polynomial in T. Here T=N^ell−N=q^ell p^ell=Q0 P0 by the falling-factorial Weyl identity. Normal ordering the powers gives

    X^ell=Q0 Norm(f)(T),   D^ell=P0 Norm(g)(T).

The product is exact:

    T Norm(f)(T) Norm(g)(T)
       = product_i (N+1+i+K(T))
       = T+K(T)^ell−K(T).

In the center coordinate pair (Q0,P0), the center morphism is therefore hyperbolic, with torus invariant T sent to T+K^ell−K. Its Jacobian determinant is **1−K'(T)**: for a general map (x A(xy),y B(xy)) it is (T A B)'. This is the actual derivative, not a leading-symbol approximation. If K is nonconstant its generic geometric field-extension degree is ell*deg K, counting inseparability. To see it, on target torus each root of the invariant polynomial yields unique source coordinates (norms are nonzero there), and the rational function field extension is exactly the corresponding one-variable polynomial extension. If K'=0 this extension is separable; if K'=1 it is inseparable. In any event deg>1 forces noninvertibility. If K=0 then f g=1, the mate pair is a diagonal linear automorphism.

The exact obstruction to being a Poisson center map with determinant 1 is K'(T); this is a very specific modular obstruction, not a generic degree parity law. For example K=T yields center invariant T^ell and determinant zero, despite exact Weyl generator commutator. K=T^ell yields a det-1 center map of degree ell².

## 5. The exact liftability depth of homogeneous pairs

Now assume the coefficients are in F_ell (the proof also applies to a perfect field with its truncated Witt rings). We ask for lifts preserving the same integer grades +1,−1 over R_e=Z/ell^e. This is stronger than supplying a canonical pair in characteristic ell, and weaker than an unrestricted DC1 conclusion.

**Theorem.** A homogeneous pair described by K(T) admits homogeneous lifts to R_e iff K(T) belongs to k[T^(ell^(e−1))]. For e=1 this is tautological. Equivalently, if K≠0 has nonzero terms at exponents in S, its largest lift depth is

    e_max = 1+min_(j∈S) nu_ell(j).

For K=0 it admits lifts to all depths.

Proof: use the monic rising-factorial polynomial basis R_j(N)=(N+1)...(N+j), with R_0=1. The backward difference satisfies R_j(N)−R_j(N−1)=j R_(j−1)(N). Thus every solution H of the required ΔH=1 over R_e is H=N+1+sum_(j≥0) c_j R_j, where j c_j=0 in R_e for every j. The necessary divisibility H by N+1 forces c_0=0. Upon reduction mod ell, only indices divisible by ell^e can have a nonzero coefficient. Since R_(ell^e a) mod ell=T^(ell^(e−1)a), necessity follows. Conversely, for each such exponent choose the corresponding rising-factorial term with a lifted coefficient; its difference is identically zero mod ell^e. Then H is divisible by N+1 and has exactly the requested reduction. The remaining issue is lifting the specified factorization f g of H/(N+1). At e≥2 the condition K' =0 makes H' mod ell equal to 1. Consequently H has simple roots and H/(N+1) is squarefree as well (including −1 since H'(-1)=1). Hence f,g are coprime and their factorization lifts by ordinary Hensel lifting over the nilpotent ring, matching the leading units. Explicitly the correction at each step is the linear Bezout equation g δf+f δg=known residual, solvable with the appropriate degree cut because gcd(f,g)=1. This establishes sufficiency with the original named f,g retained, not merely an anonymous product. For e1 no lifting is necessary.

The first stage e=2 has an even stronger scope: **an arbitrary, possibly nonhomogeneous lift mod ell² exists iff K'=0**. Any such lift has off-grade coefficients divisible by ell, and the grade-zero component of its commutator only receives their products divisible by ell². Therefore the grade +1 and −1 parts already supply a homogeneous lift mod ell². Conversely we have constructed one. There is also a direct center Poisson proof of the obstruction: in the ring mod ell² the normal-order commutator of p^ell,q^ell, divided by ell, reduces to -1 because the intermediate coefficients binom(ell,j)^2 j! vanish mod ell² and ell!/ell=(ell−1)!≡−1. This defines the center Poisson bracket; changing lifts by ell times any term leaves it unchanged. A lifted canonical pair must preserve that bracket, hence its center determinant must be one, precisely K'=0. The equivalence here holds for the strictly homogeneous reduction; unrestricted higher lifts with off-grade corrections are not classified by this argument.

For example K=T^(ell^h) has exact homogeneous lift depth h+1 and center degree ell^(h+1). Taking f=1 and g=(N+1+T^(ell^h))/(N+1) realizes every such depth. No nontrivial homogeneous modular pair can lift compatibly through all integer grades to every e, since a nonzero finite polynomial K cannot have all its exponents divisible by arbitrarily high powers of ell. This is a precise finite-height residue clock; passing the first Poisson center test does not certify a characteristic-zero origin. Conversely we do not infer a complete obstruction for arbitrary nonhomogeneous lifts beyond ell².

## 6. Three fresh archive connections, peer and verification

- [Uniform Wick shell falling-factorial ratios](https://github.com/eliottcassidy2000/abstract-structures/commit/7651dd27a54f1c3dd2d0885aae4a5629515f9b82): the actual factorial coefficients retain finite-size information. Here a monic factorial basis diagonalizes the finite difference exactly, and its coefficient valuation, not degree alone, prices liftability.
- [First pure-7 conditional valuation fraction](https://github.com/eliottcassidy2000/numerology/commit/a28a812739ad7ec331bda0b3fbe1d2e2fe4fda4f): an exit at a named prime-power rung can be exact even when arbitrary denominators remain open. The lift clock is a valuation of exponents rather than that LRC phase-cost formula.
- [Two-monomial Frobenius shifted Smith residue packets](https://github.com/eliottcassidy2000/translations/commit/4a806b0b3259e4f81e2c944eb7575ed6805faecb): preserve the literal residue shift before reading smaller blocks. Here the rising factorial register has diagonal entries j; reduction produces actual powers of T rather than merely an invariant eigenvalue.
- [Peer sparse height-pair index](https://github.com/eliottcassidy2000/each-problem/commit/03fea117bec89020edb151ca08279ec84d6b3479) keeps connectivity in every valuation layer, whereas the homogeneous Weyl lift problem is already diagonal in the marked basis. The obstruction lives exactly in which exponent classes survive modulo ell^e. This supplies a narrower algebraic example for the user's arithmetic tensor geometry work, not a global absolute shtuka, proof of DC1, or convergence of a Collatz rail.

The replay below checks 300 exact modular rising-basis invariance systems, 20 translation norm identities, six actual factor lifts to prime-power rings (including depth three), and six central-commutator normal-order divisibility banks. The all-order classification and lift threshold follow from the proofs, not a finite conjecture.

```python
from math import comb,factorial
from random import Random
import sympy as sp
from itertools import product
def trim(a):
    while len(a)>1 and not a[-1]:a.pop()
    return a
def add(a,b,m):
    return trim([((a[i] if i<len(a) else 0)+(b[i] if i<len(b) else 0))%m for i in range(max(len(a),len(b)))])
def sc(a,c,m):return trim([c*x%m for x in a])
def mul(a,b,m):
    C=[0]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):C[i+j]=(C[i+j]+x*y)%m
    return trim(C)
def power(a,e,m):
    b=[1]
    for _ in range(e):b=mul(b,a,m)
    return b
def shift(a,c,m):
    return trim([sum(v*comb(i,j)*pow(c,i-j,m) for i,v in enumerate(a) if i>=j)%m for j in range(len(a))])
def compose(a,b,m):
    z=[0]
    for c in a[::-1]:z=add(mul(z,b,m),[c],m)
    return z
def R(j,m):
    a=[1]
    for k in range(1,j+1):a=mul(a,[k%m,1],m)
    return a
rng=Random(784);checks=0
for p in [2,3,5,7,11]:
    T=[0,p-1]+[0]*(p-2)+[1]
    for e in [1,2,3]:
        m=p**e
        top=min(m*2,180)
        basis=[[1]]
        for j in range(1,top+1):basis.append(mul(basis[-1],[j,1],m))
        for t in range(20):
            cs=[rng.randrange(m) for _ in range(top+1)]
            if t%2==0:cs=[c*(m//__import__('math').gcd(m,j))%m for j,c in enumerate(cs)]
            K=[0]
            for c,b in zip(cs,basis):K=add(K,sc(b,c,m),m)
            assert (K==shift(K,-1,m))==all(j*c%m==0 for j,c in enumerate(cs))
            checks+=1
        for j in range(m,top+1,m):
            assert basis[j]==shift(basis[j],-1,m)
            assert trim([x%p for x in basis[j]])==power(T,j//p,p)
print('rising-basis exact invariance checks',checks)
N=sp.Symbol('N')
count=0
for p in [2,3,5,7]:
    T=[0,p-1]+[0]*(p-2)+[1]
    for i in range(1,6):
        K=add(power(T,i,p),sc(T,1 if i!=1 else 0,p),p)
        H=add([1,1],K,p)
        Rnorm=[1]
        for h in range(p):Rnorm=mul(Rnorm,shift(H,h,p),p)
        assert Rnorm==add(add(T,power(K,p,p),p),sc(K,-1,p),p)
        count+=1
print('center norm checks',count)
# Actual polynomial factor lift, with H=1+N+R_{p^e}(N)
def poli(a,p):return sp.Poly(sum(int(x)*N**i for i,x in enumerate(a)),N,modulus=p)
def ints(P):return [int(P.nth(i)) for i in range(P.degree()+1)]
def exact_divlin(a,l,m):
    b=[0]*(len(a)-1);rem=a[:]
    for i in range(len(a)-1,0,-1):
        b[i-1]=rem[i];rem[i-1]=(rem[i-1]+l*rem[i])%m
    assert rem[0]==0;return trim(b)
count=0
for p,e in [(2,2),(2,3),(3,2),(3,3),(5,2),(7,2)]:
    mod=p**e; H=add([1,1],R(mod,mod),mod);P=exact_divlin(H,-1,mod)
    F=poli(P,p);co,fac=sp.factor_list(F)
    assert all(k==1 for f,k in fac)
    f=fac[0][0];g=F.exquo(f)
    fa=ints(f);ga=ints(g)
    for j in range(1,e):
        m=p**j;M=m*p;err=add(P,sc(mul(fa,ga,M),-1,M),M)
        assert all(x%m==0 for x in err)
        E=poli([x//m for x in err],p)
        U=(E*sp.invert(g,f)).rem(f)
        V=(E-U*g).exquo(f)
        fa=add(fa,sc(ints(U) if not U.is_zero else [0],m,M),M)
        ga=add(ga,sc(ints(V) if not V.is_zero else [0],m,M),M)
    assert mul(fa,ga,mod)==P
    assert add(shift(H,-1,mod),[1],mod)==H
    count+=1
print('actual coprime factor lifts',count)
for p in [2,3,5,7,11,13]:
    assert all(comb(p,i)**2*factorial(i)%(p*p)==0 for i in range(1,p))
    assert factorial(p)%(p*p)==p*p-p
print('central commutator mod p^2 checks',6)
```

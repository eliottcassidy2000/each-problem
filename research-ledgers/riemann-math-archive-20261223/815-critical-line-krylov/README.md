# Transfer 815 / 5047 — critical-line multiplicity, score-shore equality and cyclotomic seam

Source: [kind-pasteur S128c119](https://github.com/eliottcassidy2000/math/commit/c42528531c5ec98c6487753488597bfec688e489), THM-1555/1575 and HYP-8385/8390. We retain the archive's priority deferral of the half-dictionary to Klein. The even-order *maximum* Perron problem is already solved by [Drury's proof of Brualdi–Li](https://www.math.mcgill.ca/drury/research/brualdili/), and asymptotics of that particular family were studied in [Friedland–Katz](https://www.sciencedirect.com/science/article/pii/0024379594904561). We do not solve irreducibility of the maximizing Brualdi–Li characteristic polynomial. Instead we classify the *opposite* extremum on the almost-regular score class and locate exactly the spectral modes escaping the critical line.

## 1. Exact invisible subspace

For a tournament let S=A−A^T, B=2A+I=S+J, and e=1/sqrt(n) times the all-ones vector. Let W=span{e,Se,...,S^(n−1)e}, r=dim W. It is S-invariant (Cayley–Hamilton); its orthogonal complement is also invariant since S is skew. On W^perp the rank-one J term is zero. On W, no eigenvector of S is perpendicular to e: such an eigenvector would be perpendicular to every S^k e by skew-normality. Any B-eigenvector v with Re eigenvalue zero has e*v=0, since the Hermitian part of B is J; it is therefore an S-eigenvector. There can be no such vector on W, so every eigenvalue there has strictly positive real part. On W^perp all eigenvalues are imaginary and semisimple.

Thus **exactly n−r eigenvalues of A, counted algebraically, lie on Re=-1/2**, and their generalized eigenspaces are the ordinary skew eigenspaces. Every other eigenvalue is strictly right of that line. More explicitly, with P_S the characteristic polynomial of S and P_B that of B,

    P_B(z)=P_S(z)−n P_S(z) e^T(zI−S)^(-1)e.
    gcd(P_B,P_S) = characteristic polynomial of S|W^perp.

Monic gcd notation. The two summands of P_B have opposite parities: P_S has parity n, and the resolvent numerator parity n−1 by transpose. Hence from the adjacency characteristic polynomial alone (after scaling and shifting) one can recover P_S, the marked scalar resolvent, and r via the gcd. The number of Krylov directions acquired is exactly the number of spectral modes that leave the critical line. This strengthens the archive's total real-part deficiency identity; it is not a claim that the spectrum recovers the named Krylov vectors.

## 2. One deletion of a regular tournament

Let T be regular of odd order n, v a named vertex. B=S+J is normal: S and J commute because S1=0. Its n-eigenvector is e, all other eigenvalues are imaginary. Write p_v(ω)=||E_(iω)e_v||² for the spectral projector weight at v and m_ω for the multiplicity of iω. The principal card has characteristic polynomial

    P_{B−v}(z)=P_B(z)[1/(n(z−n)) + sum_ω p_v(ω)/(z−iω)].

Here B−v denotes principal deletion, not scalar subtraction. Along the imaginary axis away from poles, the bracket has strictly negative real part, supplied entirely by the 1/(n(z−n)) term. Consequently no new imaginary eigenvalues can appear. At a pole iω the multiplicity is m_ω−1 when p_v(ω)>0 and m_ω otherwise (with the bracket's nonzero real part in the latter case). Thus the number of surviving critical-line modes on the card is exactly (n−1) minus the number of imaginary eigenspaces visible at the deleted vertex.

For a vertex-transitive regular T, the weights are m_ω/n, and every principal card polynomial is P_B'/n. The card has exactly n−1−k imaginary modes where k counts distinct imaginary eigenvalues of the parent. In particular every card of the interval carousel, whose skew eigenvalues are distinct, has *no* eigenvalue on the critical line. For a doubly regular tournament of order 4h+3, the non-Perron B spectrum consists of i sqrt(n) and −i sqrt(n), each of multiplicity (n−1)/2. Even without vertex transitivity, conjugate projectors have equal diagonal and their sum is I−ee^T, giving weights (n−1)/(2n) each. Hence each card has n−3 critical-line modes and two off-line modes. Its exact polynomial is

    (z²+n)^((n−3)/2) (z²−(n−1)z+1)

by differentiating (z−n)(z²+n)^((n−1)/2) and dividing by n. These are two very different deletion effects despite the same parent Perron value. (The doubly regular case includes the Paley prime-order examples.)

## 3. The greatest deficiency in the even almost-regular class

Put s=S1, assume all s_i=±1 and n even. Define h=Se and K=S compressed to e^perp; ||h||²=1. In e ⊕ e^perp coordinates,

    B = [[n,−h^T],[h,K]].

If x=2ρ(A)+1≥n−1 (row-sum lower bound), the Schur complement and skew transpose give

    x(n−x)=h^T(I−K²/x²)^(-1)h≤1.

For n≥2, x≥n−1≥n/2, and this shows

    deficiency (n−1)/2−ρ(A) ≤ (n−sqrt(n²−4))/4.

Equality iff Kh=0, equivalently S s=−1, equivalently r=2. In that case the two escaping B eigenvalues are the roots of x²−nx+1. (At n=2 they coincide.) All others are imaginary. The same equality says that **both score shores induce regular tournaments**. Indeed for each plus vertex the skew row sum within the plus shore is (s_i+(S s)_i)/2, and within the minus shore is (s_i−(S s)_i)/2. Setting S s=−1 makes the within-shore sum zero in both cases, and the converse follows from the same equations.

This can occur iff n≡2 mod 4. For m=n/2 odd, choose arbitrary regular tournaments on two m-shores and choose an m×m zero-one cross matrix with every row and column sum (m+1)/2, taking cross wins from plus to minus. This gives the full equality family at fixed named shores; such matrices exist via a circulant interval. For n≥6 its Perron algebraic degree is two, since n²−4 lies strictly between consecutive squares. The equality defect is asymptotic to 1/(2n). This is the *minimum* Perron root among the almost-regular class when n≡2 mod4, not Brualdi–Li's maximum among all tournaments.

If n≡0 mod4, the two shores have even size. Each coordinate of S s+1 has absolute value at least 2 (twice the nonzero odd internal skew row sum on its shore, up to sign). Hence ||Kh||²≥4. As ||K||²≤||K||_F²/2=[n(n−1)−2]/2, the same Schur formula improves the preceding bound:

    x(n−x) ≤ 1−4/[n²+(n(n−1)−2)/2].

Indeed 1−h^T(I−K²/x²)^(-1)h ≥ ||Kh||²/(x²+||K||²). This is a strict parity gap; we do not claim the new bound sharp. Also r is even because S has nonzero determinant (every even skew tournament has odd Pfaffian), its cyclic spectrum contains only nonzero conjugate pairs. So r≥4 here and at least four modes leave the critical line. This is a concrete score-shore obstruction, not an unknown asymptotic assertion.

## 4. HYP-8390 closes by a genuine Möbius field identity

For odd d>1 put ζ=exp(2πi/d). Then x_k=i tan(kπ/d)=(ζ^k−1)/(ζ^k+1) and ζ^k=(1+x_k)/(1−x_k). This is an invertible rational transformation, so for gcd(k,d)=1 the field Q(x_k) is exactly Q(ζ), degree φ(d), not a suggested index-two field. The odd d factor is

    Ψ_d(x)=(1−x)^φ(d) Φ_d((1+x)/(1−x)).

Its leading coefficient is Φ_d(−1)=1, by cyclotomic product and induction on odd d. Therefore it is monic integral and irreducible over Q. It has constant term Φ_d(1). For odd n the carousel skew polynomial is x times the product over d|n,d>1. For degree k=φ(d) write Δ for discriminant and Res for resultant. The root difference formula x_i−x_j=2(ζ_i−ζ_j)/[(1+ζ_i)(1+ζ_j)] and the unit product ∏(1+ζ_i)=1 show exactly

    Δ(Ψ_d)=2^(k(k−1)) Δ(Φ_d),
    |Res(Ψ_d,Ψ_f)|=2^(φ(d)φ(f)) |Res(Φ_d,Φ_f)|.

Thus the odd-prime arithmetic of the separate factors and their seams is exactly cyclotomic; the half-dictionary adds an explicit 2-adic cost. This does not transfer irreducibility to even-order Brualdi–Li.

## Cross-repository lenses

- [Two-shore lex Krylov register](https://github.com/eliottcassidy2000/abstract-structures/commit/edc424a8fc65ce950f86926cd5f0741dda35d776) suggests tracking actual observability lanes, not inferring full Jordan form.
- [Radical resolvent integral ladder](https://github.com/eliottcassidy2000/translations/commit/f9ba40342991d097e1429161cb43141d47c37951) separates rational coordinate inversion from integral denominator cost; the discriminant/resultant transform quantifies that distinction in the carousel.
- [13 difference-set five phase comparisons](https://github.com/eliottcassidy2000/numerology/commit/f11ac770104fdca172b0fb1015c8832aabbf2d88): named comparisons can fail to see an exact residual direction. Here the literal invisibility is W^perp.
- [Euler's optimal differential skew-kernel bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798444572443879) recovers the full pair kernel from marked probes. Here the scalar resolvent suffices for the *dimension* of an invisible subspace, not the named entries.
- The earlier [rooted carousel repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a) highlights the difference between specific shore constraints: transitive shores drive its repair, regular shores maximize this Perron defect on the almost-regular class.

## Exact replay

1,498 boards (all labeled through 5 and 80 seeded samples per order 6–10), including 33 almost-regular and three rank-two boards in that bank; 139 vertex-transitive cards; 15 constructive equality families; 11 cyclotomic discriminants and 55 pairwise resultants.


```python
import sympy as sp
import numpy as np
from itertools import combinations
from random import Random
rng=Random(815)
x=sp.Symbol('x')
def board(n,mask):
    S=sp.zeros(n)
    for k,(i,j) in enumerate(combinations(range(n),2)):
        S[i,j]=1 if mask>>k&1 else -1;S[j,i]=-S[i,j]
    return S
def cp(A):return sp.Poly(A.charpoly(x).as_expr(),x)
count=near=eq=0
for n in range(2,11):
    M=n*(n-1)//2
    masks=range(1<<M) if n<=5 else [rng.getrandbits(M) for _ in range(80)]
    for mask in masks:
        S=board(n,mask);e=sp.ones(n,1);J=e*e.T
        p,q=cp(S),cp(S+J)
        g=sp.gcd(p,q);cols=[e]
        for _ in range(n-1):cols.append(S*cols[-1])
        r=sp.Matrix.hstack(*cols).rank()
        assert g.degree()==n-r
        assert all(p.nth(k)==q.nth(k) for k in range(n+1) if k%2==n%2)
        if n%2==0 and all(abs(s)==1 for s in S*e):
            near+=1;s=S*e
            equality=S*s==-e
            assert equality==(r==2)
            # equivalence to regular shores
            shores=[[i for i in range(n) if s[i]==sg] for sg in (-1,1)]
            assert equality==all(all(t==0 for t in S.extract(U,U)*sp.ones(len(U),1)) for U in shores)
            if equality:
                eq+=1
                assert q.rem(sp.Poly(x*x-n*x+1,x)).is_zero
        count+=1
print('general exact checks',count,'near regular',near,'rank-two',eq)
def cyclic(n,steps):
    return sp.Matrix(n,n,lambda i,j: 0 if i==j else (1 if (j-i)%n in steps else -1))
cards=0
for n in (3,5,7,9,11,13,15,17,19):
    for steps in [set(range(1,n//2+1))]+([set(i*i%n for i in range(1,n))] if n in (3,7,11,19) else []):
        S=cyclic(n,steps); B=S+sp.ones(n);p=cp(B)
        for v in range(n):
            U=[i for i in range(n) if i!=v];q=cp(B.extract(U,U))
            assert n*q==p.diff()
            cards+=1
print('vertex transitive principal cards',cards)
# constructive rank-two near-regular family
for m in range(1,30,2):
    R=cyclic(m,set(range(1,m//2+1)))
    C=sp.Matrix(m,m,lambda i,j:1 if (j-i)%m<=(m-1)//2 else -1)
    S=R.row_join(C).col_join((-C.T).row_join(R))
    e=sp.ones(2*m,1)
    assert S*S*e==-e
print('15 constructive rank-two families')
psi={};phi={}
for d in range(3,24,2):
    F=sp.Poly(sp.cyclotomic_poly(d,x),x);k=F.degree()
    G=sp.Poly(sum(F.nth(i)*(1+x)**i*(1-x)**(k-i) for i in range(k+1)),x)
    assert G.LC()==1 and G.is_irreducible
    assert G.discriminant()==2**(k*(k-1))*F.discriminant()
    psi[d]=G;phi[d]=F
nr=0
for d,e in combinations(psi,2):
    assert abs(psi[d].resultant(psi[e]))==2**(phi[d].degree()*phi[e].degree())*abs(phi[d].resultant(phi[e]))
    nr+=1
print('cyclotomic discriminants',len(psi),'resultants',nr)
```

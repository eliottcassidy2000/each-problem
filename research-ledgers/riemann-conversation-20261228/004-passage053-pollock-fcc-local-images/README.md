# Conversation session 004 — FCC Pollock shell: complete local feasibility and prime-power fiber ledger

Passage 053, lines 28933–29603 inclusive, bytes [699642,715563), SHA-256 c3e8d3acdc6f8fe2cd39bcd89a471742445b915b256940557d904612610f6f8a. Whole source SHA-256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. Fourth of 87 frozen randomized passages; read in full. [Discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798446397496429).

The passage uses the centered tetrahedral FCC identity, the cubic/FCC/BCC reciprocal lattice chain, the nontrivial Gaussian-circle witness for Fermat compositeness, and the signed Fermat-to-Collatz power handoff. This session closes the **local congruence feasibility** of the full cubic FCC shell, including its one exceptional prime and a count of every odd-prime-power fiber. It does not assert existence of bounded positive integral representations for every target.

## 1. A single nonplanar coordinate already repairs the center modulus

Write F(x)=(x³−x)/6 and

    G_m(X,Y,Z)=m(X²+Y²+Z²)+XYZ,
    Q_m=G_m/2 on D_3={X+Y+Z even}.

The four centered tetrahedral indices in the source give sum F(x_i)=4F(m)+Q_m(X,Y,Z). Hence after choosing the fifth term F(t) the residual is N−4F(m)−F(t).

The planar slice Z=0 imposes divisibility by the center m. This is a restriction of that slice, not of the full geometry. Instead set X=Y=1 and Z=2r. Then

    Q_m(1,1,2r)=r+m(1+2r²).

The physical indices are m+1+r, m−r, m−r, m−1+r, all at least one for m>=2 and 0<=r<=m−1. Every residue mod m occurs, with exactly one such r. Moreover the difference of the outputs at r,s equals (r−s)(1+2m(r+s)). The second factor is a unit modulo every m^k and every 2^k. Thus this one-dimensional nonplanar slice permutes Z/m^k and Z/2^k for all k>=1, for every center m. For large k the representative r may exceed the positive-index window; the theorem does not claim physical high-precision lifts at fixed center.

## 2. Exact full local feasibility

**Theorem.** For any integer m>=2 and integral target H for Q_m, the congruence Q_m=H on D_3 is solvable at every prime power unless 3 does not divide m and H is 3 or 6 mod 9. In that exceptional case it already fails mod 9. In particular every center divisible by three is free of local congruence obstructions at every prime and every depth.

Proof. At 2 and at primes dividing m, the anchor permutation above supplies the lifts. For odd p, 2 is a unit; parity of X+Y+Z can be imposed independently by adding an odd multiple of p^k to a coordinate. It suffices to solve G_m=d=2H.

If p>=5 and p does not divide m, choose a unit a != ±1 mod p and lift it to Z_p. Fix X=m(a+a^(-1)). Then exactly over Z_p,

    G_m = m X² + m(Y+aZ)(Y+a^(-1)Z).

The two forms in Y,Z are an invertible change of variables since a−a^(-1) is a unit. Choose the first factor 1 and solve for the second to realize any d. This is a literal split norm chart, not a statistical argument.

For p=3, m a unit, reduction of G_m=0 gives only the zero triple: the three squares sum to the number of nonzero coordinates times m, while the product is zero except when all three are nonzero. Neither a one-, two-, nor three-nonzero triple gives zero. Hence the entire zero fiber mod three lies in 3Z_3³, forcing G_m divisible by 9. This rules out precisely d=3,6 mod 9. If d is a unit, set Z=0 and choose X,Y mod three with one or two nonzero coordinates to match d/m; the derivative in a nonzero coordinate is a unit, so Hensel lifts to every power. If 9|d, set X=3x,Y=3y,Z=3z, giving

    G_m(3x,3y,3z)/9 = m(x²+y²+z²)+3xyz.

Modulo three the ternary quadratic represents each residue with a smooth nonzero point: one, two, or three nonzero coordinates for the residues 1,2,0 of the normalized sum. Lift again. Since multiplication by 2 interchanges the two forbidden residues, the same criterion holds for H. Finally CRT glues every finite collection in the actual D_3 lattice (at two enforce the parity and G mod 2^(k+1)). This proves the local image stated, not the existence of an integer point at exact height H.

This shows the obstruction remaining in the source's Pollock chart is global height/positivity, not a missing prime congruence if the center can be a multiple of three.

## 3. All odd-prime-power fiber counts of G_m

Define C(p,k,m,d) to count (X,Y,Z) mod p^k with G_m=d. Let C(p,0,m,d)=1. For odd p this is equally the Q_m fiber at d/2 on D_3 over the local ring. We give exact formulas allowing any center, including powers of p. All counts are of named ordered triples.

The number of solutions to uv=w mod p^e is P_e(w), with P_0=1. For e>=1 and valuation v=min(e,v_p(w)),

    P_e(w) = (v+1)(p−1)p^(e−1)   if v<e,
             [e(p−1)+p]p^(e−1)   if v=e.

Indeed enumerate the valuation of u, then solve the linear equation for v's coordinate (or count all p^e values of the other coordinate when u=0). The same formula with both coordinates divisible by p at modulus p^k gives zero unless p²|w, otherwise p² P_(k−2)(w/p²), for k>=2.

### Center in pZ

At k=1 the map is the product XYZ. The counts are (p−1)² for nonzero d and 3p²−3p+1 at d=0.

At k>=2, unit d has only smooth unit triples, each with p^(2(k−1)) lifts; so C=(p−1)² p^(2(k−1)). For p|d, exactly-one-zero coordinate gives the smooth term 3(p−1)² p^(2(k−1)).

For each of the three axes, take its named nonzero coordinate x modulo p^k. The other two lie in pR. Their quadratic term is m(y²+z²)+xyz. It is equivalent by an invertible change to a unit times a product: the discriminant x²−4m² has a square root lifting x mod p; choose a=(x+sqrt(x²−4m²))/2, a unit. Then

    m(y²+z²)+xyz = a (y+(m/a)z)(z+(m/a)y).

The change has determinant 1−(m/a)², a unit. Absorb a into one factor; both new coordinates remain divisible by p. Thus the exact total from all three axes is

    3 p² sum_(x mod p^k, p∤x, p²|(d−m x²)) P_(k−2)((d−m x²)/p²).

This is only a one-coordinate valuation bank. It can be grouped by valuation of d−m x²: if a=v_p(m)<k and v_p(d)!=a, the valuation is constant (capped); at equal valuation the only extra branches come from the two square roots of d/m, when this unit is a square mod p. For m=0 mod p^k, it is simply constant. This is why the first singular refinement depends on signed prime ownership rather than only the number of zero coordinates.

The origin, all three coordinates divisible by p, uses the exact scaling G_m(p x,p y,p z)=p³ G_(m/p)(x,y,z). For k<=3 its contribution is p^(3(k−1)) if d=0 mod p^k and zero otherwise. For k>=3 it can equivalently be written (when p³|d)

    p^6 C(p,k−3,m/p,d/p³).

Otherwise zero. The equivalence at k=3 is immediate from C at depth zero. Add these three disjoint terms for nonunit d.

For example when v_p(m)=1, the singular axis contribution at depth two is nonzero for d/p a nonzero square times m/p, with exactly six nonzero-axis base points; when d=0 mod p² only the singular origin survives. When p²|m, every singular axis and origin instead has d=0 mod p². This is an exact first-depth branching law.

### Unit center

At p∤m the base count can be computed in O(p²) by solving the quadratic in Z:

    B_p(m,d)=sum_(x,y mod p) [1+chi_p((xy)²−4m(m(x²+y²)−d))].

Here chi is the quadratic character, including chi(0)=0. The only critical points are the origin (critical value 0) and four points with coordinates ±2m whose product is −8m³ (critical value 4m³). To see this solve 2m X+YZ=0 and its cyclic companions; a zero coordinate forces all zero, while all nonzero forces each square 4m² and sign product negative.

All critical points are nondegenerate at odd p. At zero the quadratic part is m times three squares. At any nonzero critical point, the quadratic matrix has determinant −4m³ (change signs to all coordinates −2m). Their respective signs chi(−det) are chi(−m) and chi(m).

The regular contribution at k>=2 is

    [B_p(m,d)−1[p|d]−4[p|(d−4m³)]] p^(2(k−1)).

At a critical point c of value d_c, write x=c+p u. Its expression is d_c+p²(Q_c(u)+p u_1u_2u_3). For a nondegenerate quadratic Q over Z_p, the perturbation Q+pR with R in the ideal of the coordinates and no terms of degree <2 can be changed back to Q modulo every p^e by successive coordinate corrections congruent to identity mod p. Explicitly the linearized correction is grad Q · V=−R, solvable polynomially since grad Q generates the coordinate ideal for p odd; choose V with zero constant term. At each step p^j V removes the next error and is a bijection modulo p^e (lift one digit at a time). This supplies the needed finite form of the p-adic Morse lemma, with no appeal to a global analytic parametrization.

Let L_e(w;s) be the nondegenerate ternary quadratic count of sign s=chi(−det). Then L_0=1,

    L_1(w;s)=p²+p s chi(w),
    L_e(w;s) = [L_1(w;s)−1[p|w]] p^(2(e−1))
               + 1[p²|w] p³ L_(e−2)(w/p²;s)  (e>=2).

The base formula is the elementary quadratic Gauss sum formula (or counting a diagonal ternary form over F_p); the recursion separates the sole singular origin. Consequently each critical point contributes zero unless p²|(d−d_c), otherwise

    p³ L_(k−2)((d−d_c)/p²;s).

Add one such term for d_c=0 and four for d_c=4m³. This completes the odd-prime-power count, including the recursive p-divisible center cases. In particular the p=3 unit-center exceptional local image also appears exactly in the formula.

## 4. Connections and scope

* [Moving anchors force FCC denominators to grow](https://github.com/eliottcassidy2000/abstract-structures/commit/9d21dc93df3c5045e2a48b9f0f4311b619f79d46) retains individual coordinate ownership in the residual product. The present axis product chart and its square-class branching explain precisely which individual valuations can occur in a full local solution; a denominator-growing integer point remains a separate issue.
* [Sieving binary norm overlaps](https://github.com/eliottcassidy2000/translations/commit/6b86c79ee401396b3922b2d7a7766935508317fe) obtains positive density on a bank of two-pair centers. Here the nonplanar cubic term removes the single-center divisibility obstruction but need not retain binary norm sparsity.
* [17 resonance radius versus integer center](https://github.com/eliottcassidy2000/numerology/commit/35aa73552a176c8a7e95434a9c63a7499fb51184) distinguishes a marked resonance radius from an integer center in the 5988→5989 seam. Can a variable center preserve a height bound while using the anchor permutation to remove the remaining mod-center debt?
* [Source positive prime-cube and FCC shell](https://github.com/eliottcassidy2000/math/commit/d97964502b37d48cff3a11334299d5cf1e1b5e9a) supplies genuine finite-height obstructions. They are not contradicted by the new complete local solvability for m divisible by three.
* Peer [odd-CRT nonunit lifts in the power chart](https://github.com/eliottcassidy2000/each-problem/commit/006f8eedbba5ff60675d71a4c922434410248ab6) likewise distinguishes unit branch injectivity from nonunit precision debt. Here the unit axis splits into an invertible two-coordinate change and the nonunit product valuation fiber, with the all-zero branch reducing one center depth. The actual integer positivity window is still a missing global constraint in both problems.

The useful common register is the geometric incidence chart, marked local valuations and fiber cardinalities, and an independent global physical height budget. It does not construct an absolute shtuka or prove Pollock, Fermat completeness, or Legendre.

## Replay

3,701 exact fiber-count comparisons with exhaustive lists of all triples at odd primes 3,5,7,11, plus 60 anchor-permutation checks, and all the tested local-image indicators agree.

```python
import numpy as np
from functools import lru_cache
def chi(x,p):
    x%=p
    return 0 if not x else (1 if pow(x,(p-1)//2,p)==1 else -1)
def vv(x,p,k):
    if not x:return k
    j=0
    while j<k and x%p==0:j+=1;x//=p
    return j
def prodcount(p,e,w):
    if e==0:return 1
    r=vv(w,p,e)
    return ((r+1)*(p-1) if r<e else e*(p-1)+p)*p**(e-1)
@lru_cache(None)
def quad(p,e,d,sign):
    if e==0:return 1
    Q=p*p+p*sign*chi(d,p)
    if e==1:return Q
    out=(Q-int(d%p==0))*p**(2*(e-1))
    if d%(p*p)==0:out+=p**3*quad(p,e-2,d//(p*p),sign)
    return out
@lru_cache(None)
def base(p,m,d):
    if m%p==0:return (p-1)**2 if d%p else 3*p*p-3*p+1
    return sum(1+chi((x*y)**2-4*m*(m*(x*x+y*y)-d),p) for x in range(p) for y in range(p))
@lru_cache(None)
def count(p,k,m,d):
    if k==0:return 1
    q=p**k;d%=q;m%=q
    if k==1:return base(p,m%p,d%p)
    if m%p:
        critical=[(0,1,chi(-m,p)),(4*m**3,4,chi(m,p))]
        out=(base(p,m%p,d%p)-sum(mul for z,mul,sgn in critical if (d-z)%p==0))*p**(2*(k-1))
        for z,mul,sgn in critical:
            if (d-z)%(p*p)==0:
                out+=mul*p**3*quad(p,k-2,((d-z)//(p*p))%(p**(k-2)),sgn)
        return out
    if d%p:return (p-1)**2*p**(2*(k-1))
    ans=3*(p-1)**2*p**(2*(k-1))
    # Three axes: fixed unit x and both other variables in pR.
    for x in range(1,q):
        if x%p and (d-m*x*x)%(p*p)==0:
            ans+=3*p*p*prodcount(p,k-2,(d-m*x*x)//(p*p))
    if k<=3:
        if d==0:ans+=p**(3*(k-1))
    elif d%(p**3)==0:
        ans+=p**6*count(p,k-3,m//p,d//(p**3))
    return ans
checks=0
for p,kmax in [(3,4),(5,3),(7,2),(11,2)]:
 for k in range(1,kmax+1):
    q=p**k;a=np.arange(q,dtype=np.int64);y=a[:,None];z=a[None,:]
    for m in sorted(set([0,1,2,p,p*p,2*p,2*p+1,q-1])):
        hist=np.zeros(q,dtype=np.int64)
        for x in a:
            f=(m*(x*x+y*y+z*z)+x*y*z)%q
            hist+=np.bincount(f.ravel(),minlength=q)
        for d in range(q):
            expected=not (p==3 and m%3!=0 and k>=2 and d%3==0 and d%9!=0)
            assert bool(hist[d])==expected,(p,k,m,d)
            assert int(hist[d])==count(p,k,m,d),(p,k,m,d,hist[d],count(p,k,m,d))
            checks+=1
    print(p,k,'verified',checks,flush=True)
for m in range(1,21):
 for k in range(1,4):
    q=m**k
    assert len({(r+m*(1+2*r*r))%q for r in range(q)})==q
    checks+=1
print(checks,'checks')

```

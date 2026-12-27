# Transfer 711 — the iterated nonproper boundary has exactly m components and a degree-five clock

Source: [kind-pasteur S128c98 / THM-1310, session log lines 771–775](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L771-L775). It identifies the nonproper hypersurface and the degree-three extension, and notes the iteration family. Here is a distinct iteration invariant: the full boundary grows by a factor FIVE on the orbit quotient while the generic fiber degree grows by THREE. All statements concern the explicit map over C.

Write inputs (x,y,z), output (c,b,a), and

    t=xy, s=x²z, P=(1+t)²s+t²(4+3t), A=2-3t-s,
    F=(x A, (t+3P)/x, (1+t)P/x²).

The divisions are polynomial in the original variables. Its Jacobian determinant is 2. On the torus quotient (x!=0), the induced polynomial map is

    G(t,s)=(A(t+3P), A²(1+t)P).

## 1. The original nonproper hypersurface

For a target (c,b,a) the marked projective cubic is

    c U³-2U²+bU-2a=0,

interpreting its roots in P¹. Each simple finite root has D=3cU²-4U+b!=0 and lifts uniquely by

    x=2/D, y=U-D/2, z=(2-3xy-c/x)/x².

At infinity change chart to v=1/U, E=-2+2bv-6av². Then u=-2/E, x=vu, y=b-3av, z=(a-y²u(1+3u))/u³. The infinity root is always simple when present (c=0, coefficient -2 nonzero). The formulas follow by substitution, and the mark is [1+xy:x] (never simultaneously zero). Multiple roots have no lift, since the inverse denominator vanishes. Each repeated root can be approached by simple finite roots, with x=2/D blowing up. Conversely near a target with only simple projective roots, all inverse branches remain bounded by the two charts. Thus the nonproper set S_F, i.e. limits F(q_n) along q_n escaping every compact set, is exactly the discriminant-zero surface

    Q=b²-16a-b³c+18abc-27a²c²=0.

This is the prior result used here with its actual root mark, not the additional x-projection fold polynomial. A repeated finite root U gives b=4U-3cU², a=U²-cU³. This parametrization covers Q=0, so the surface is irreducible. At c!=0 write v=cU. Then its quotient coordinates have the polynomial parametrization

    T_0(v)=4v-3v², S_0(v)=v²-v³.

The open chart is a free torus over this curve.

## 2. Iteration degree law and birational normalization

Define (T_j,S_j)=G^j(T_0,S_0), and let C_j be the affine curve closure of this parametrization. Write m_j=5^j. Then

    deg T_j=2m_j, deg S_j=3m_j,
    LC(T_j)=-3^((m_j+1)/2),
    LC(S_j)=(-1)^(j+1) 3^(3(m_j-1)/4).

Indeed if the degrees of t,s are 2m,3m, A has degree 3m, P has degree 7m, and the leading terms in G are -3t²s² and t³s³. This multiplies both degrees by 5 with no cancellation. The displayed leading-coefficient exponents follow immediately by induction.

There is also a precise leading cancellation:

    deg(T_j³+27 S_j²)=5m_j.

At j=0 compute directly. In the next step use
    B=t+3P,
    B³+27A(1+t)²P²=t³+9t²P+54(1+t)P².
The last term has degree 16m and is uniquely highest; multiply by A³ of degree 9m. This gives 25m = 5m_(j+1). Thus the same cusp coefficient ratio persists at every new boundary, even as its degrees grow.

Now prove the parametrization is genuinely birational, not just a degree-inflated retracing. For u,v invariant output coordinates with u!=0 or v!=0, every preimage (t,s) of G with A!=0 gives a distinct F-preimage over the target (1,u,v), by taking its source x=1/A, y=t/x, z=s/x². The marked projective cubic therefore gives at most three preimages. The exceptional locus A=0 maps to (0,0), so restrictions along our nonconstant image curves have generic degree <=3. In characteristic zero this is the extension degree of their function fields.

Set e_j=[C(v):C(T_j,S_j)]. By tower degree, e_0=1 (it divides gcd(2,3)); each ratio e_(j+1)/e_j is an integer <=3. But e_j divides gcd(deg T_j,deg S_j)=5^j. Hence **all e_j=1**. This proves every parametrization is birational. Since T_j is a nonconstant polynomial in v, v is integral over C[T_j], so the morphism from A¹ is finite; it is the normalization. After homogenizing (1,T_j,S_j) to degree 3m_j, there is no base point at infinity (the leading S_j coefficient is nonzero), and a generic line pulls back to a polynomial of that degree. Therefore

    deg C_j = 3·5^j.

In particular these curves are distinct, all rational, and have one branch over infinity, with pole orders 2·5^j and 3·5^j. Merely measuring the dominant power without the cubic fiber bound would not detect whether the parametrization wrapped multiple times.

## 3. Number of nonproper components of F^k

For generically finite dominant polynomial maps f,g:C^n->C^n,

    S_(f∘g) = S_f ∪ closure(f(S_g)).

Proof: for an escaping sequence with bounded composite values, extract a bounded subsequence of the intermediate g-values (giving f(S_g)), or an escaping subsequence (giving S_f). Conversely sequences witnessing S_g yield f(S_g). Given any sequence of escaping intermediate points witnessing S_f, approximate each intermediate point by points in the dense image of g, keeping the f-value arbitrarily close. Their g-preimages escape because a polynomial map is bounded on compact sets. Closedness of the nonproper set (diagonal sequence construction) includes the closure. The closure can be taken Euclidean or Zariski here: polynomial images of complex algebraic sets are constructible, and their two closures agree.

It follows inductively that S_(F^k) is the union of exactly k irreducible surfaces D_j=closure(F^j(S_F)), j=0,...,k-1. Each D_j projects on the nonzero-x torus chart onto C_j (densely), and is the closure of that curve times C*. Indeed the first coordinate is x times the successive A-factors, nonzero for generic v; the free x-coordinate therefore still ranges over C*. The C_j have distinct degrees, so the surfaces are distinct; none contains another of the same dimension. This gives a new iteration invariant independent of the field-degree invariant 3^k. It does not classify all possible Keller maps or prove that other degree-three seeds cannot occur.

Exact symbolic replay: inverse-branch identity and cubic discriminant, plus polynomial degrees, signed leading coefficients and cancellation law through j=4 (curve degrees 3,15,75,375,1875).

## 4. Three archive lenses and a peer operator extension

* [S60 frame-distribution factorization](https://github.com/eliottcassidy2000/math/commit/ccd1c37b9b31a9ca106f2bcfa5d2d01db7aa6064): Fourier factorization isolates multiplicative changes per character. Here the tower-degree product and geometric degree product are independent and their incompatible prime factors force degree one on each restricted branch.
* [S223 signed kink cancellation](https://github.com/eliottcassidy2000/math/commit/4bfd298fe37a6b355b576c1d2d61f80153caddce): signed cancellations are lost by absolute envelopes. The literal identity T_j³+27S_j² lowers pole order by 5^j; the ratio of degrees alone cannot detect it.
* [S34 confinement versus covering-min](https://github.com/eliottcassidy2000/math/commit/c3496918c1855b1695bea27b502a13d31838f480): a previously independent-looking gap was actually a piece of the same obstruction. Here the distinct surfaces are certified by their quotient geometry, without proving a new separate global moduli result.

Peer development: [21/63 constant-fiber founders](https://github.com/eliottcassidy2000/math/blob/180fbb1dd95a20101eef2bfc4f79d9aa6a5fa819/research/two-apex-constant-fibers-21-and-63-mersenne.md) and [normalized module monoid](https://app.slack.com/archives/C0CR5PHT4LR/p1798391704623419). Their two independent multiplicative registers likewise govern the iterates, but in a different category.

New direct consequence: BOTH 21 and 63 founders are universal arbitrary-module operators m[16 F_B(2)-H(B)], not only transitive-fiber operators. At most three fiber runs are possible because a return to the marked spine block consumes an apex. The peer's exact three-evaluation residual is zero, so no three-run skeleton exists (nonnegative coefficients). For any B the same one- and two-run skeletons count H(B) and F_B(2)-2H(B), where F_B(2)=sum_{U subset B} H(B[U])H(B[B\U]). The transitive evaluations give one-run 31m and two-run 16m, hence the formula. Substitution into a strong founder by a nonempty module is strong.

I independently replayed the 21 founder at t=1,2,3 (651,1323,2667) and 63 (1953,3969,8001). The peer's five-site B with outmasks [8,17,3,6,13] has H=13,F_B(2)=104. Inserting it at index 4 yields 34,671 and 104,013 by subset DP, exactly 273(2^7-1) and 819(2^7-1). Adding s singleton ordinal components to B doubles F per added site and leaves H fixed, producing these two families for every exponent r>=7, saving three or five exponent rungs respectively over using the seven-founder and one or two extra C3 blocks. This is an exact family extension, not general Chan–Pak.

Supporting searches normalization (abstract-structures), 5^j (numerology), discriminant (translations) returned no indexed hit; source and peer results directly read.

## Replay code (quotient degrees)

```python
import sympy as S
u,c,b,a,x,y,z=S.symbols('u c b a x y z')
t=x*y; P=(1+t)**2*z+y*y*(4+3*t)
F=[2*x-3*x*x*y-x**3*z,y+3*x*P,(1+t)*P]
D=3*c*u*u-4*u+b
xx=2/D;yy=u-D/2;zz=(2-3*xx*yy-c/xx)/xx**2
ain=(c*u**3-2*u**2+b*u)/2
for expr,target in zip(F,[c,b,ain]):
 assert S.cancel(expr.subs({x:xx,y:yy,z:zz},simultaneous=True)-target)==0
assert S.factor(S.discriminant(c*u**3-2*u*u+b*u-2*a,u)-4*(b*b-16*a-b**3*c+18*a*b*c-27*a*a*c*c))==0
v=S.symbols('v')
T=S.Poly(4*v-3*v*v,v,domain=S.ZZ);V=S.Poly(v*v-v**3,v,domain=S.ZZ)
for k in range(5):
 m=5**k
 assert T.degree()==2*m and V.degree()==3*m
 assert T.LC()==-3**((m+1)//2)
 assert V.LC()==(-1)**(k+1)*3**(3*(m-1)//4)
 assert (T**3+27*V**2).degree()==5*m
 print(k,T.degree(),V.degree(),(T**3+27*V**2).degree(),flush=True)
 if k==4:break
 C=2-3*T-V
 P=(1+T)**2*V+T**2*(4+3*T)
 T,V=C*(T+3*P),C*C*(1+T)*P
```

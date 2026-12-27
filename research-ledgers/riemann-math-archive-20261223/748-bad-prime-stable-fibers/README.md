# Transfer 748 — bad-prime fiber law: Mersenne fibers at 2 become a stable cubic/Artin–Schreier histogram at 8

Source [mac-mini S132](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L611-L621), [original bad-prime census](https://github.com/eliottcassidy2000/math/commit/9972ea471452241aedbb546e75a553baef8a0bc3), and the exact finite-field correction [515](https://github.com/eliottcassidy2000/each-problem/commit/82b60acaf5866b9531cafd8b3cbbc9250f5438e6). The latter explicitly left the mod-2^h fiber formula open: powers of 2 are not the finite extension fields of characteristic 2. We close the mixed-characteristic unramified tower here, by the actual local charts rather than a presumed uniform Hensel lift.

Let O be the ring of integers of a finite unramified extension of Q2, with residue field cardinality q=2^f. Let N_j(k) count targets in (O/2^k)^3 with j preimages under the recorded polynomial map F. Use the collar of [747](https://github.com/eliottcassidy2000/each-problem/commit/18b74a9a1f703df8505cd28538283aa39285c3cd) with u=y+1/x, τ=1/x:

    a=u²−cu³+uτ, b=4u−3cu²+2τ.

For x a unit these coordinates (u,τ,c) give a bijection with τ a unit, via x=1/τ,y=u−τ,z=−3uτ+5τ²−cτ³. For x even, use the reciprocal chart from [737](https://github.com/eliottcassidy2000/each-problem/commit/40605b4c12c49b900e507de71e420f7a33965d1c): t=x/(1+xy) even, (a,b,t) give c=2t−bt²+2at³; inverse uses h=1−bt+3at², which is a unit for t even. Both charts apply to the actual integral points and to every scalar quotient. No division by 2 is used to select a physical sheet.

## 1. Exact histogram

Define R0=(q−1)(q²+2)/3, R1=(q³+q²−2q+2)/2, R3=(q−1)(q²+2)/6.

At k=1 the known contributions are N0=2(q−1)², N1=(q−1)^3+q(q−1), N_(q−1)=2(q−1), N_(2q−1)=1 (combine bins if q=2).

At k=2 the only positive cardinalities are q and 3q:

    N_q(2) = q R1 + q²(q−1)² + q²(q−1)^3 + q³(q−1)
    N_3q(2) = q R3.

At k=3 the only positive cardinalities are q,2q,3q:

    N_q(3) = q⁴ R1 + q⁵(q−1)²
    N_2q(3) = q⁵[(q−1)^3+q(q−1)]/2
    N_3q(3) = q⁴ R3.

In each case N0 is the target cardinality q^(3k) minus the displayed nonempty counts. For every k≥3,

    N_j(k) = q^(3(k−3)) N_j(3).

This is a literal stable *fiber cardinality distribution*, not just equal densities. Over O itself each nonempty target has only one, two or three integral points, and its count is N_mod2^k(target)/q at every k≥3. Haar image density is

    (q+1)(3q³+q²−5q+4)/(6q⁵).

For q=2 the mod-8 table is {0:336,2:112,4:48,6:16}, and the image measure is 11/32. For q=4 it is {0:221184,4:18688,8:19968,12:2304}, image measure 5/32. As q grows the density is asymptotic to 1/(2q), unlike the characteristic-two field image which approaches one. A residue field of high degree and its mixed-characteristic integer ring have radically different images.

## 2. Local scalar compiler, including the exceptional kernel direction

If x is a unit and u mod2 is nonzero, solve the first chart equation uniquely for τ=a/u−u+cu². The remaining scalar equation is

    b=φ(u)=2u−cu²+2a/u,   φ'(u)=−2τ/u.

On the admissible residue ball φ' has valuation one. For any such u0 and change u=u0+2λ, variation of b modulo 8 is four times an additive polynomial in the residue λ:

    [φ(u0+2λ)−φ(u0)]/4 ≡ −(τ0/u0)λ − c λ² (mod 2).

The linear coefficient is nonzero. If c is even the map on λ residues is bijective; if c is a unit it is exactly two-to-one onto half the residue field. This is the first place at which the generic mixed characteristic sheet splits or vanishes. In either case b mod4 is already fixed by the residue u.

If x is a unit and u≡0 mod2, a must be even. For fixed unit τ and c, the equation a=u²−cu³+uτ has a unique even solution u because its derivative at that residue is τ, a unit. As τ varies by 2λ, u varies by a multiple of 4 (subtract the equations and use that u is even). Hence b≡2τ mod4, and changing τ by 2λ changes b by exactly 4λ mod8: the other terms 4u−3cu² change by multiples of 8. Thus each compatible residue τ has a bijective next normal digit, not a hidden Artin–Schreier pair. The derivative db/dτ after eliminating u is 2 times a unit, by the determinant 2τ of the collar Jacobian.

On x even the reciprocal chart gives c=2t−bt²+2at³ with t=2λ. Its c mod4 is zero and

    c/4 ≡ λ−b λ² (mod2).

If b is even this is bijective; if b is a unit it is two-to-one onto half the residue field. The derivative in the even t chart is 2h, h a unit.

In all three scalar charts, after one compatible mod4 source parameter is fixed, a change of 4h changes the target scalar by 8 times a unit-linear Hensel variation. Explicitly divide the variation of the scalar function by 8; derivative is a unit and all nonlinear higher coefficients are even (Taylor terms of degree ≥2 are multiples of 16, including the convergent reciprocal series on a unit ball; for the implicit u chart the same holds after solving a with its unit derivative). Therefore each compatible mod4 source ball maps bijectively to its target scalar 8-ball over O. The prescribed target mod2^k, k≥3, then has exactly q solutions in the source parameter modulo 2^k within that ball: it fixes the parameter to precision 2^(k−1). The same conclusion follows from the full-polynomial contraction: det JF=−2 implies inverse Jacobian has denominators at worst 2, and on any source 4-ball the nonlinear error after applying (4J)^−1 is a strict 2-adic contraction. Thus no later lift decision is hidden beyond mod8. This proves exact stability and finite-vs-integral fiber distinction.

## 3. Count the four target residue sectors, not only the typical branch

(A) Both b and c even. Write b'=b/2 and c'=c/2 modulo2. The compatible mod4 residue branches are exactly the simple rational projective roots of

    c' U³ − U²V + b' UV² − a V³   over F_q.

For finite u≠0, elimination gave τ≡a/u+u, and b'≡c'u²+τ, precisely the root equation with nonzero derivative τ. For u=0 the root condition a=0 and derivative b'=τ unit give the preceding implicit chart. The reciprocal infinity root is simple exactly when c'=0, which is precisely its mod4 condition. All these compatible branches have bijective next normal digit, because c and b are even, so each branch contributes q preimages at every k≥2.

The simple-projective-root histogram of this binary cubic bank is (R0,R1,R3). For c'=0, the infinity root is simple; with b'=0 the finite quadratic is inseparable, and with b' nonzero exactly half the a make it split into two different roots. Thus q(q−1)/2 triple targets on this plane. For c'≠0 the comparable monic cubic has prescribed nonzero root sum: the ordered distinct triples count q²−3q+2 by excluding three pair-equality lines. Divide by six. Since every rational root is counted with its simple multiplicity and all projection fibers total q³ (equivalently parameterize the root and count b',c' with derivative nonzero, including infinity), conservation gives R0=2R3 and R1=q³−3R3. There is no possibility of exactly two simple roots. This recovers the same numerical generic formula as the odd-prime bank, though at a different precision and with a different effective cubic. Each effective target has q lifts to mod4 (the higher digit of a), then q³ more target lifts to mod8. This supplies q R_i at mod4, q⁴ R_i at mod8.

(B) c unit, b even. The mod2 equations force u=0 and a even. The mod4 condition b/2=τ≠0 selects exactly one allowable residue branch. Number of compatible mod4 targets: q²(q−1)². All q³ further lifts work, giving q⁵(q−1)² at mod8. All such target fiber sizes are q at both precisions.

(C) b,c units. The residue u is the unique square root of b/c and is nonzero; τ is uniquely prescribed by a, with one excluded a for each pair b,c. Thus there are (q−1)^3 admissible residue targets. For each fixed lift of a,c, only one b-lift at mod4 works, giving q²(q−1)^3 targets, size q. At mod8 the additive polynomial has two-to-one nonzero quadratic term; exactly half of the q³ further lifts work, each with 2q preimages.

(D) c even, b unit. Unique x≡0 residue; all q(q−1) mod2 targets of this type work. At mod4 the condition c/2=0 leaves q² lifts per target; at mod8 simultaneous scalar lift polynomial has quadratic coefficient b nonzero, again half the q³ possible lifts work with 2q preimages. Contributions are q³(q−1) at mod4 and q⁶(q−1)/2 at mod8.

Summing the four disjoint sectors proves the formulas above. Each histogram satisfies Σ j N_j=q^(3k), and N0 is nonnegative. The Mersenne family can be large on the special fiber while not producing large mixed-characteristic integral fibers: its extra mod2 degrees of freedom are resolved by the next marked cubic, not silently carried upwards.

## 4. Exact replay and connections

Direct evaluation of the polynomial on 303,752 input triples, including Z/2^k for k=1,...,5 and O/2^k for the unramified quadratic defined by s²+s+1 for k=1,2,3, agrees exactly. The proof works for every unramified extension and all k; ramified rings with different uniformizer valuation of 2 are not claimed.

Three archive lenses:
- [Uniformizer-digit dyadic automorphism cancellations](https://github.com/eliottcassidy2000/math/commit/f81e11d10ba06c53dd0800c75d47b9da3f28b2a4): named false tweaks disappear at specific finer digits. Here the all-depth image is decided at the third scalar digit rather than by field lifts.
- [Dyadic obstruction invisible to proper subgroups](https://github.com/eliottcassidy2000/math/commit/51f4103422d223d8b37501a969d80215f9257eb9): the surviving correction depends on marked kernel direction. Here the exact scalar kernel polynomial Aλ+Bλ² isolates precisely the rank-one lost digit.
- [Tribonacci trace's exact mod-eight period](https://github.com/eliottcassidy2000/math/commit/ec73d3ff5fa0332072506a165fa0375d50ddf097): another literal 8 cutoff, but our stabilization comes from valuation-one Jacobian and quadratic correction, not Bott periodicity.

Supporting [numerology Mersenne fibers](https://github.com/eliottcassidy2000/numerology/commit/59ee8a8d666c496d2f419789b38067dca18d5b4e) is the exact baseline; [abstract-structures Hensel signature guard](https://github.com/eliottcassidy2000/abstract-structures/commit/0e8f5deb5a8bb5db4bad145fe588a8b039f662b6) explains why a partial digit signature is not automatically full geometry. Translations' dyadic ramification search produced no indexed hit. The peer's [exact short-block dyadic lifting](https://github.com/eliottcassidy2000/math/commit/79d620a7676c6f376cd2dbdd85fc436f4d2be7f1) likewise identifies one surviving valuation lane rather than assuming finite-field behavior lifts. Our Artin–Schreier pair is a different explicit mechanism. Neither this nor the old S132 small tournament census settles unrestricted Chan–Pak or a plane Jacobian statement.

```python
from collections import Counter
def base(q):
 return (q-1)*(q*q+2)//3,(q**3+q*q-2*q+2)//2,(q-1)*(q*q+2)//6
def predicted(q,k):
 N0,N1,N3=base(q)
 if k==1:
  C=Counter({0:2*(q-1)**2,1:(q-1)*(q*q-q+1)})
  C[q-1]+=2*(q-1);C[2*q-1]+=1
  return dict(C)
 if k==2:
  C={q:q*N1+q*q*(q-1)**2+q*q*(q-1)**3+q**3*(q-1),3*q:q*N3}
 else:
  C={q:q**4*N1+q**5*(q-1)**2,2*q:q**5*((q-1)**3+q*(q-1))//2,3*q:q**4*N3}
  C={i:v*q**(3*(k-3)) for i,v in C.items()}
 C[0]=q**(3*k)-sum(C.values())
 assert sum(i*v for i,v in C.items())==q**(3*k)
 return C
def F(x,y,z):w=1+x*y;return (w**3*z+y*y*w*(4+3*x*y),y+3*x*w*w*z+3*x*y*y*(4+3*x*y),2*x-3*x*x*y-x**3*z)
def check_int(k):
 n=2**k;D=Counter(tuple(r%n for r in F(x,y,z)) for x in range(n) for y in range(n) for z in range(n));C=Counter(D.values());C[0]=n**3-len(D)
 print(2,k,dict(C),predicted(2,k));assert C==predicted(2,k)
def check_q4(k):
 n=2**k;Q=n*n
 # ring (Z/2^k)[s]/(s²+s+1), dense exact tables
 def add0(x,y):return (x%n+y%n)%n+n*((x//n+y//n)%n)
 def mul0(x,y):
  a,b=divmod(x,n)[::-1];c,d=divmod(y,n)[::-1]
  return (a*c-b*d)%n+n*((a*d+b*c-b*d)%n)
 A=[[add0(x,y) for y in range(Q)] for x in range(Q)];M=[[mul0(x,y) for y in range(Q)] for x in range(Q)]
 const=lambda x:x%n
 D=Counter()
 for x in range(Q):
  for y in range(Q):
   w=A[1][M[x][y]]
   ww=M[w][w];www=M[ww][w];yy=M[y][y];xx=M[x][x];xxx=M[xx][x]
   e=M[yy][A[const(4)][M[const(3)][M[x][y]]]]
   for z in range(Q):
    a=A[M[www][z]][M[w][e]]
    b=A[A[y][M[M[const(3)][x]][M[ww][z]]]][M[M[const(3)][x]][e]]
    c=A[A[M[const(2)][x]][M[const(-3)][M[xx][y]]]][M[const(-1)][M[xxx][z]]]
    D[a,b,c]+=1
 C=Counter(D.values());C[0]=Q**3-len(D)
 print(4,k,dict(C),predicted(4,k));assert C==predicted(4,k)
for k in range(1,6):check_int(k)
for k in range(1,4):check_q4(k)
```

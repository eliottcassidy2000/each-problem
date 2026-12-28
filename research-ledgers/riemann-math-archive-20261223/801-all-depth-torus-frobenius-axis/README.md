# Transfer 801 — the all-depth torus reflection, and two exact 3-adic Frobenius clocks

Source: [kind-pasteur S128c105, THM-1375](https://github.com/eliottcassidy2000/math/commit/b739430dec8ecd4a4cf042bdd88ff4d1c15169f0). The earlier partial transfer of the source line audited the false Smith restriction; this transfer uses the actual closing commit and its named reflection question. [THM-1440](https://github.com/eliottcassidy2000/math/commit/8075b0c4cd77e79378c79c9a34d21743dc392c1b) later identifies reflection and meridian for the degree-three founder. We prove an all-depth statement on a specific geometric axis and a distinct arithmetic Frobenius clock, by a Hensel lift rather than numerical continuation.

Let F be the literal archived polynomial, with u=1+xy,

    F=(u³z+y²u(4+3xy), y+3xu²z+3xy²(4+3xy), 2x−3x²y−x³z).

Put G=(F₃,F₂,F₁). The determinant identity det JG=2, same source and target weights (1,−1,−2), and G(0,0,z)=(0,0,z) are exact symbolic checks. The corrected [generic-degree and fiber classification](https://github.com/eliottcassidy2000/math/blob/8f51ffdb12ffa0fb3d34d913e1754f72f1e12143/01-canon/theorems/THM-1310-jacobian-counterexample-fiber-geometry-S3-resolvent-jelonek.md) gives generic degree 3, hence deg G^m=3^m. We use the literal map and this classification, not the historical claim that all non-self-normalizing stabilizers are impossible, nor an assertion about unrelated claimed counterexamples.

## 1. Full geometric fibers at every depth on the punctured axis

For every m≥1 and a∈C*, G^m has exactly 3^m distinct preimages of (0,0,a). The full inverse image of the punctured z-axis, as a cover of that axis, is one copy of C* mapping isomorphically and (3^m−1)/2 copies of C* mapping by degree two. Consequently the positive loop once around zero acts by a single fixed point and (3^m−1)/2 transpositions, exactly the torus element λ=−1.

**Proof without assuming the axis avoids the iterated nonproper locus.** Modulo 3, the second coordinate of G is y on the whole space. On y=0 we have

    G(x,0,z) ≡ (−x−z x³,0,z) mod 3.

First take a rational integer a prime to 3, e.g. −1. All roots of the equation G^m(x,y,z)=(0,0,a) mod 3 are (x,0,a), where

    f_a(x)=−x−a x³,   f_a^{∘m}(x)=0     in F̄₃.

There are exactly 3^m roots, since degree is 3^m and derivative is (−1)^m. Choose a finite residue extension containing every root. Multivariate Hensel lifting applies in its unramified extension of Q₃: det J(G^m)=2^m is a 3-adic unit at every root. Each reduced root lifts uniquely to a distinct algebraic point solving the exact rational equations. Algebraicity follows from the nonzero determinant (all fibers are zero dimensional). Embed their number field in C. Generic degree 3^m is an upper bound for any fiber of an étale dominant polynomial map: each distinct point supplies a disjoint analytic inverse branch near the target, and every open neighborhood meets the generic locus. Thus precisely 3^m points occur. The same inverse-branch argument gives a finite topological covering in a neighborhood of that target: the 3^m local branches exhaust all preimages everywhere in a sufficiently small neighborhood.

Equivariance under λ·(x,y,z)=(λx,λ⁻¹y,λ⁻²z) carries this full fiber to every nonzero axis point. In particular no nonzero point of the axis lies in the nonproper locus of any iterate. On the axis itself G^m fixes (0,0,a). Its other preimages cannot have x=y=0. The stabilizer μ₂ of the target is thus free on all those other preimages (λ=−1 fixes only x=y=0). Each pair belongs to one free C* source orbit mapping to the base C* by λ↦λ⁻² times its base point. The fixed point gives the one degree-one orbit. The lift of a positive circle around zero uses λ=e^(−πit), ending at −1. This is exactly the asserted permutation. In particular its sign is (−1)^m, as 3^m mod 4 alternates.

At a=0 there is only one preimage for every m: G^-1(0) is the origin. Directly, on x=0 we have F=(z+4y²,y,0); on x≠0, set s=xy. From F₃=0 reconstruct z=(2−3s)/x². Multiplication of F₂ by x simplifies to 6+4s, so F₂=0 forces s=−3/2; then x²F₁=−1/4 cannot vanish. Induct. Therefore the 3^m−1 other branches escape the full affine chart at the origin, rather than collide into its regular finite branch. This exact punctured-axis result says nothing about other components of the iterated bad locus.

## 2. Arithmetic clock depends on the sign of the residue of a

Fix an integer a with 3∤a. The above Hensel argument gives a bijection between the whole characteristic-zero fiber of G^m at (0,0,a) and the additive root space V_m of f_a^m over F̄₃. All these specialized preimages lie in an unramified extension of Q₃. Under this bijection Frobenius Φ is the cubing map on V_m, and the rational torus involution is −I. In particular arithmetic Frobenius and geometric axis monodromy commute as permutations of the named specialized fiber. They are not being identified as elements of the same fundamental group.

If a≡−1 mod 3, f_a=Φ−I; if a≡1 mod 3, f_a=−(Φ+I). As f_a is a separable linearized polynomial and f_a^k has degree 3^k, dim_F₃ V_m=m and dim ker((Φ∓I)^k)=min(k,m). This forces a *single Jordan block* of size m with eigenvalue +1 or −1 respectively. Put h=ceil(log₃ m).

- For a≡−1, Φ has order 3^h and
      #Fix(Φ^r)=3^min(m,3^v₃(r)), r≥1.
  The zero root and two other roots are fixed by Φ. For j≥1, the number of cycles of length 3^j is
      (3^min(m,3^j)−3^min(m,3^(j−1)))/3^j.
  The torus involution −I is **not** a power of Φ (it has order two).
- For a≡1, Φ has order 2·3^h and #Fix(Φ^r)=1 for odd r, while even r gives the same formula as above. There is just the zero fixed point, one 2-cycle, and for j≥1 the number of cycles of length 2·3^j is the previous numerator divided by 2·3^j. Here Φ^(3^h)=−I, so the torus reflection **is** a Frobenius power at every depth.

To see the fixed count, write r=3^j s, 3∤s. In characteristic 3, (I+N)^r−I=N^(3^j) times a polynomial in N with nonzero constant. For eigenvalue −1 and odd r the constant term of Φ^r−I is nonzero. For even r the same nilpotent argument works. The cycle counts are obtained by differencing successive fixed counts. This computes a whole permutation, not just its sign or order.

The 3-adic decomposition group on the specialized points is therefore cyclic of the stated order, and the local splitting field of the points is unramified of that degree. In the negative-residue case the two observed permutations generate C₂×C_(3^h); in the positive-residue case they generate C_(2·3^h) with the reflection already inside the arithmetic subgroup. As abstract groups these are isomorphic, but the named Frobenius embedding is different. At depth four, each has nine-step nilpotent clock; negative residue cycles are three fixed + eight 3-cycles + six 9-cycles, positive residue one fixed + one 2-cycle + four 6-cycles + three 18-cycles (both total81). The generic iterated monodromy group is not determined by this specialized clock.

## 3. Source corrections and three archive lenses

The original source's rank-one torus twist is removable by a target permutation, which is how G was chosen. The source's global Smith self-normalizing claim was subsequently corrected; do not use it to exclude monodromy groups. Its genuine cubic discriminant observation and the later THM-1440 founder meridian are respected. The mod-3 lift avoids needing to infer an all-depth statement from a single generic monodromy group or from a visible depressed-coordinate cancellation.

Three older mathematical lenses, separate from the actual proof:
- [THM-1440's marked escaping pair](https://github.com/eliottcassidy2000/math/commit/8075b0c4cd77e79378c79c9a34d21743dc392c1b) is the depth-one case. Our path-lifting argument shows that the torus action is the actual geometric axis-loop permutation and the Hensel check retains every sheet.
- [THM-1310's projection-fold wall](https://github.com/eliottcassidy2000/math/blob/8f51ffdb12ffa0fb3d34d913e1754f72f1e12143/01-canon/theorems/THM-1310-jacobian-counterexample-fiber-geometry-S3-resolvent-jelonek.md): distinction between a repeated coordinate and a repeated fiber point; Hensel lifts all named reduced states, never just the roots of an arbitrary projection.
- [S144's orbit-scale classification](https://github.com/eliottcassidy2000/math/blob/8f51ffdb12ffa0fb3d34d913e1754f72f1e12143/00-navigation/S144.md) distinguishes generic degree, full fibers, and iterate scale. Here the punctured fixed axis is an all-depth full-fiber stratum, not a generic assertion about every orbit.

Supporting repos: [prime-cycle perspective monodromy](https://github.com/eliottcassidy2000/abstract-structures/commit/5057e587089e64f7fc86191955d039727e97ac5f) warns that cyclic marks cannot be replaced by module contraction; [seven-sector reflection restoration](https://github.com/eliottcassidy2000/numerology/commit/7f81219b3b92e94bca0baef1c2fe1b315ddce12b) warns an anchored split may lose the reflection; [golden-shell odd Pell clocks](https://github.com/eliottcassidy2000/translations/commit/4cb6d4272ddc7c49a8b4532ab8c119c0047fc023) distinguishes a norm-negative unit's named action from its unsigned trace. The peer's [three-apex 78-dimensional register](https://app.slack.com/archives/C0CR5PHT4LR/p1798438474145869) independently illustrates that several observed modes can collapse on constant-symbol words; the converse is important here: the same geometric reflection does not determine the arithmetic cyclic register. A useful next question is whether a second explicit good 3-adic target gives a noncommuting arithmetic mark that, together with axis transport, reads more of the full iterated monodromy. No reduction of the general Jacobian conjecture, Collatz, or absolute-shtuka follows.

## Exact replay

Symbolic determinant, equivariance and reduction identities; 180 polynomial gcd-degree checks at m≤5 and r≤18. The all-depth proof is above.

```python
import sympy as S
from collections import Counter
x,y,z,t=S.symbols('x y z t')
u=1+x*y
F=S.Matrix([u**3*z+y**2*u*(4+3*x*y),y+3*x*u**2*z+3*x*y**2*(4+3*x*y),2*x-3*x**2*y-x**3*z])
G=F[::-1,0]
assert S.expand(G.jacobian([x,y,z]).det())==2
assert all(S.expand(a-b)==0 for a,b in zip(G.subs({x:t*x,y:y/t,z:z/t**2},simultaneous=True),S.diag(t,1/t,1/t**2)*G))
assert G.subs({x:0,y:0})==S.Matrix([0,0,z])
assert S.Poly(G[1]-y,x,y,z,modulus=3).is_zero
assert S.Poly(G[2].subs(y,0)-z,x,z,modulus=3).is_zero
assert S.Poly(G[0].subs(y,0)+x+x**3*z,x,z,modulus=3).is_zero

def v3(k):
    j=0
    while k%3==0:k//=3;j+=1
    return j
# Every gcd degree equals physical fixed-point number; avoid huge field enumeration.
checks=0
for a in [-1,1]:
    P=S.Poly(x,x,modulus=3)
    for m in range(1,6):
        P=-P-a*P**3
        X=S.Poly(x,x,modulus=3)
        R=X
        for r in range(1,19):
            R=(R**3).rem(P)
            actual=S.gcd(P,R-X).degree()
            expected=3**min(m,3**v3(r)) if a==-1 or r%2==0 else 1
            assert actual==expected,(a,m,r,actual,expected)
            checks+=1
        print(a,m,P.degree(),'degree;', 'Frob order',next(r for r in range(1,40) if (a==-1 or r%2==0) and 3**v3(r)>=m))
print('gcd fixed-point checks',checks)

```

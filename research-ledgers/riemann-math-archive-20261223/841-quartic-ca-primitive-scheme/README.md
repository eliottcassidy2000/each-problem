# S336 correction transfer: quartic Casas–Alvero scheme thickness and the current ordinal result

Transfer 841, manifest index 4405. Source [klein S336 correction](https://github.com/eliottcassidy2000/math/commit/ce2b56854c6718529b28ff02ca4692aa40a826ad). This supersedes two historical literature-status assertions and strengthens the surviving finite-characteristic experiment into an exact primitive ring-level classification, not a general Casas–Alvero proof.

## 1. Two current-source corrections

- Ghosh's [arXiv:2501.09272v3](https://arxiv.org/abs/2501.09272v3), revised 10 November 2026, explicitly changes the title and theorem to a **conditional** proof of Casas–Alvero, under a uniform local Łojasiewicz hypothesis. Its generic compact-subset estimate does not establish the hypothesis at all exceptional coefficients. Thus the S336 description of an unconditional claim under review is no longer current. The familiar bad primes 3,5,7 in degree four are already in the literature (e.g. [Chellali, arXiv:1211.2059](https://arxiv.org/abs/1211.2059)); the new result below is their exact primitive precision thickness, not priority for the bad-prime set.
- Erdős 592 has a later formal classification, not merely the earlier one/two versus four-or-more sandwich. I read the actual pinned [Nucleo592 theorem at b6c438f](https://github.com/JoaFoschiatti/erdos-592-lean/blob/b6c438f492801be37ade1e77672deb34932993a9/lean/nucleo/Nucleo592.lean) and its [equivalent Cantor-summand statement](https://github.com/JoaFoschiatti/erdos-592-lean/blob/b6c438f492801be37ade1e77672deb34932993a9/lean/nucleo/Terminos592.lean). For countable beta, omega^beta is a partition ordinal for triangles iff beta=0,1,2, or beta=omega^gamma with expanded Cantor normal form of gamma having one or two terms, or exactly three terms **each 1 or an epsilon number** (multiplicities counted). Thus gamma=3 is positive, gamma=omega+2 negative, gamma=epsilon_0+2 positive. An [external December 18 verification report](https://erdosproblemaday.com/day/592-countable-partition-ordinals-full-classification-lean-rebuilt) reports two separately implemented formal proofs, fresh kernel checks and bridges to the Formal Conjectures predicate. The first repository's [axiom report](https://github.com/JoaFoschiatti/erdos-592-lean/blob/b6c438f492801be37ade1e77672deb34932993a9/lean/nucleo/teorema.txt) lists only propext, Classical.choice, Quot.sound. I checked the statement and reported verification, not recompiled the whole development or independently proved the ordinal theorem. The manuscripts are not human-refereed in the cited report. This is an attributed machine-checked result, not our discovery. The archive's entire exactly-three-summand frontier has a proposed verified classification; the triple test is much sharper than treating all triples equally.

## 2. Exact quartic resultant equations in every odd characteristic and over prime powers

Let R be any commutative ring where 2 is invertible. Translate a monic quartic to remove its cubic coefficient, obtaining

    f=X^4+aX²+bX+c, H3(f)=4X.

The Hasse derivative resultant R3=4^4 c forces c=0 as soon as all resultant equations vanish. This applies equally over Z/p^k for odd p (not just over a field). The remaining two exact resultants at c=0 are

    R1=-b²(4a³+27b²),
    R2=a(25a³+216b²).

The first follows from f=Xg, g=X³+aX+b and the cubic discriminant. For the second H2=6X²+a; directly taking the resultant with the cubic gives 25a³+216b², valid integrally so also at p=3, where that Hasse derivative is constant. Over a field the Hasse resultant condition is precisely the nontrivial common-factor condition. Over quotient rings we explicitly mean vanishing of Sylvester determinants, not an unjustified equivalence to simultaneous linear-root witnesses.

We call a centered pair (a,b) primitive at p if at least one coordinate is a unit, i.e. the reduction is not the pure fourth power. Under this condition the vertical scheme is covered by the two open charts a-unit and b-unit.

### Complete primitive chart, including nilpotent thickness

On the a-unit chart the second equation gives 216b²+25a³=0. This chart has no characteristic-3 fiber, so 3 is a unit on it (reduce modulo 3, where a³ would be zero although a is a unit). Substitute b²=-(25/216)a³ in R1. Since a is a unit, the two equations are exactly

    216b²+25a³=0,   175=0

over Z[1/6] on this chart. The substitution gives the constant factor 25*7=175, not just its radical.

At 5 this chart is (Z/25)[a,a^-1,b]/(b²); its base annihilator is exactly 25. At 7 it is the reduced curve b²=4a³ with a and b units. The F_7-fiber is parametrized by a=s²,b=5s³ for a nonzero s, with inverse s=b/(5a). There is no other odd prime except the separate characteristic-three chart. In particular sufficiently large p>degree are GOOD; it was incorrect to conclude from the F_5 example that none of them certify the quartic.

On the b-unit chart the first equation gives 4a³+27b²=0. Substitution into R2 gives 189a=0 up to a unit. Locally at 3 the coordinate ring is

    Z_(3)[b,b^-1,a] / (a³+27b²/4, 27a).

The coefficient ring before imposing 27a has basis 1,a,a² by monicity. The ideal generated by 27a is spanned over Z_(3)[b,b^-1] by 27a,27a²,3^6 times a unit (from 27a³). This span is stable under multiplying by a, so it is exactly the ideal, not just an inclusion. Consequently its additive module has the three summands

    (Z/3^6)[b,b^-1] ⊕ a (Z/3³)[b,b^-1] ⊕ a² (Z/3³)[b,b^-1].

Here base annihilator 3^6 is exact, but the actual primitive ring points disappear substantially sooner, as below. Away from 3, a is automatically a unit on the b-unit chart, so there are no additional primes. In characteristic 2 one cannot center by dividing by 4, but the Hasse derivatives H3,H2,H1 successively require the cubic, quadratic, linear coefficients to vanish. Thus over an algebraic closure only a fourth power remains. This recovers the known bad-prime set exactly, with an additional explicit scheme structure.

## 3. Actual p-adic primitive precision: 4,2,1 rather than scheme thickness 6,2,1

Over a DVR normalized by v(p)=1, let at least one of a,b be a unit; c may be assumed zero when checking vanishing modulo a specified integer p-power because R3 forces it. Define D=min(v(R1),v(R2)). Then

    max D = 4 at 3, 2 at 5, 1 at 7, 0 at every p>=11.

Proof at 3: primitive survivors require b a unit and a in the maximal ideal. If v(a)<1 or v(a)>1, v(4a³+27b²)<=3 by strict valuation inequality (the a=0 case is included). If v(a)=1, write a=3u. To have R1 valuation>3, 4u³+b² must vanish in the residue field. But 8b²+25u³ is then a unit mod3, because substituting b²=-u³ gives -8+25=17 nonzero. Thus R2 has valuation exactly 4. Witness a=-3,b=2 gives R1=0, R2=-567 of valuation 4.

At 5, a must be a unit. If b is a unit then R2 is a unit. If b is nonunit, 4a³+27b² is a unit. To reach D>2 we need v(b)>1, but then R2 has exactly valuation 2. Witness a=1,b=0 attains D=2.

At 7 both must be units if D>0. The two equations before multiplying by units satisfy

    8(4a³+27b²)-(25a³+216b²)=7a³,

so D<=1. Witness a=-3,b=2 has R1=0, R2=-567 of valuation one. All other p>=11 are good by the chart classification. The proof works even over ramified finite extensions using normalized valuations; it is not merely an exhaustive integer computation.

At p=3 the primitive scheme may have an element of base order 3^6, yet a valuation-ring point cannot satisfy the resultants beyond depth 4. This is an explicit distinction between vertical nilpotent thickness and physical p-adic precision. It answers the archive's handoff about which modular survivors can genuinely lift.

### Exact primitive counts of centered pairs modulo p^k

These are counts of (a,b) satisfying both resultants mod p^k (c=0). For p=3 and k=1,2,3 every a divisible by 3 and every b a unit works, so the count is 2*3^(2k-2). For k=4, a=3u with u=2 mod3 and b a unit is necessary and sufficient, yielding 9*54=486. For k>=5 no survivors.
For p=5, k=1,2 every a unit and b divisible by 5 works, giving 4*5^(2k-2), namely 4,100; then none.
For p=7 only k=1 survives, giving 6. For p>=11 none at even k=1. An arbitrary translation of a monic quartic contributes an independent factor p^k, since 4 is invertible. This explains the archive's 20 centered-plus-translated survivors over F5 and 42 over F7 without enumerating p^4 polynomial coefficients. Every primitive mod-p point count is intrinsic to the chart; the higher-depth statement is about resultant vanishing.

Exact symbolic resultant check plus 78,008 primitive residues examined across p=3,5,7,11,13,17,19 at the precisions above. The symbolic proof gives all other prime powers. No all-degree claim is made.

## 4. Three cross-archive connections and current peer context

- [Discriminant commutator torsion](https://github.com/eliottcassidy2000/abstract-structures/commit/c4930febd474efffda7acd08cd8421be914cc061): a discriminant can measure the length of a vanished register but not which factors lift. Here 3^6 scheme thickness differs provably from the four-digit valuation witness.
- [175 in Rule 30 / tournament archive](https://github.com/eliottcassidy2000/numerology/commit/a5156c2da6e8926d28d9568fda0edbd052c7fce9): in this case 175=25*7 is literally the annihilator on the quartic a-unit chart. Neither that Rule 30 order nor the archived H=175 follows from the resultant identity; the common number is a prompt to compare the distinct primary costs.
- [Capped critical-value precision](https://github.com/eliottcassidy2000/translations/commit/453180bfb2787cf1fb8774ead8192626d4e49b58): exact coefficient valuations can distinguish physical precision from a certified invariant. The all-depth quartic chart makes that distinction particularly concrete.
- [Peer all-suffix denominator quotient](https://github.com/eliottcassidy2000/each-problem/commit/c1ad94c3f73256cc099db89c4ab5ee003270d3c9) deliberately targets actual cancellation centers, not just scalar depth. Likewise the mod-3 chart supplies named witnesses through precision four, but a formal coordinate-ring annihilator would overestimate the realizable budget. The [recent cyclic trace gluing result](https://github.com/eliottcassidy2000/each-problem/commit/0771c62f65487c995748b5bb8485330291c9b20c) supplies another distinct gap between integral and rational invariants.

Next: derive a similarly explicit projective primitive scheme for quintics at their nine bad primes, separating scheme denominators from maximally realizable valuation precision. This degree-four arithmetic report does not resolve Casas–Alvero in general, Jacobian, Collatz or Chan–Pak.

### Replay
```python
import sympy as S
x,a,b,c=S.symbols('x a b c')
f=x**4+a*x**2+b*x
R1=S.factor(S.resultant(f,S.diff(f,x),x))
R2=S.factor(S.resultant(f,S.diff(f,x,2)/2,x))
assert R1==-b**2*(4*a**3+27*b**2)
assert R2==a*(216*b**2+25*a**3)
print(R1,R2)
expect={3:[2,18,162,486,0],5:[4,100,0],7:[6,0],11:[0],13:[0],17:[0],19:[0]}
tests=0
for p,ds in expect.items():
 for e,want in enumerate(ds,1):
    M=p**e;n=0
    for A in range(M):
      A3=A**3%M
      for B in range(M):
        if A%p==0 and B%p==0:continue
        tests+=1
        B2=B*B%M
        if B2*(4*A3+27*B2)%M==0 and A*(216*B2+25*A3)%M==0:n+=1
    assert n==want,(p,e,n,want)
    print(p,e,n)
print("primitive residues examined",tests)

```

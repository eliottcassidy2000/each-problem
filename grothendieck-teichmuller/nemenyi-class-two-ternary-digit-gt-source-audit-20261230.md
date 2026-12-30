# A class-two Grothendieck–Teichmüller shadow and the lost ternary digit

2026-12-30. **Exact finite quotient calculation and source audit**. The class-two hexagon coefficient is classical in shape; our focus is the precise finite ambiguity and its one-digit compatibility resolution. It is not a proof that every finite pair lifts to a genuine profinite GT point, nor an independent proof of the GT conjecture.

## 1. Exact source statements versus verification reports

All gln references use revision [9924a353b78b2920c20fdf585ae0e302d6206451](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451).

* [ProfiniteCompletion/Defs.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/GrothendieckTeichmuller/ProfiniteGroups/ProfiniteCompletion/Defs.lean) uses Mathlib's profinite completion of the free group on two generators and of the infinite cyclic group. Its parameter m is a profinite integer (multiplicative notation), with λ=2m+1. Its pair condition requires membership of f in the closed commutator subgroup, the two-, three- and five-term relations, and the bijective action x↦x^λ, y↦f^−1 y^λ f.
* [ProfiniteCompletion/Statement.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/GrothendieckTeichmuller/ProfiniteGroups/ProfiniteCompletion/Statement.lean) defines `Iso`: for each embedding of its algebraic closure of Q into C, a marking exists; for each marking there is a continuous bijection from rational algebraic-closure automorphisms to the pair subset, with induced action, composition and cyclotomic compatibility. This is a multiplicativity law of the action, not a claim that pairs multiply coordinatewise in the ambient direct product.
* [Assembly/GrothendieckTeichmuller/Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/GrothendieckTeichmuller/Assembly/GrothendieckTeichmuller/Main.lean) declares `Final.all`, which assembles Main, marking uniqueness and Iso. The derivation uses completed pure-braid actions and a tower of topological and algebro-geometric lemmas. [Isomorphism.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/GrothendieckTeichmuller/Assembly/GrothendieckTeichmuller/Isomorphism.lean) is the final consumer.
* ProjectDXAI [Paper XLV](https://github.com/ProjectDXAI/math/blob/main/papers/45_gln_rh_cone_decompilation_and_con_ron_arena_capacity/main.tex) identifies the internal target via static 669-file import reachability, and explicitly distinguishes such an audit from faithfulness review of custom definitions. [Paper XLVII](https://github.com/ProjectDXAI/math/blob/main/papers/47_con_ron_31bit_99gb_crown_jewels_tannakian_and_exceptional_langlands/main.tex) subsequently reports acceptance of the standalone 97,138-declaration GT cone by con-ron, con-leche and nanoda, and Comparator.verifyMatch after restoring its elaboration context. These are the authors' reported checks, not independent kernel executions here.
* The rational Deligne–Drinfeld free-Lie result of the earlier [OpenAI scope note 008](https://github.com/openai/math/blob/main/lean/docs/008.md) concerns an associated rational Lie algebra, and must not be silently substituted for the full profinite arithmetic GT result.

For the other advertised anabelian branch, the exact source [ProPGrothendieckConjecture/Statement.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/ProPGrothendieckConjecture/Statement.lean) defines `ProPHomConjectureForCurves` using characteristic-zero sub-p-adic constants and function fields of transcendence degree 1 with finite valuation sets. It requires odd prime p, a continuous surjective target group map with the prescribed geometric unramified pro-p kernel, nonabelian geometric image, a source map with open image killing the source kernel, and compatibility of fiber elements on all algebraic constants. The conclusion is a unique reverse K-algebra embedding of function fields with a lifting automorphism fixing those constants and realizing the group-map compatibility. [Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/ProPGrothendieckConjecture/Main.lean) declares the final theorem. This is not a bare assertion that abstract pro-p group isomorphism alone recovers every curve. The 724-file count in XLV is a static cone claim; this pro-p target is not in XLVII's five listed standalone target cones.

Paper XLV also lists `IndependenceOfEllNumberField` and `cancels`; the table abbreviates its file path, and these exact declarations were not located in this audit. An actually read related local compiler is [Results/AllFields/ProperMotives/CompatibleSystems.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Results/AllFields/ProperMotives/CompatibleSystems.lean), where `Motive.eventually_charpoly` uses stipulated rational auxiliary-prime-independent power traces and produces a common polynomial. Our separate [ghost precision theorem](https://github.com/eliottcassidy2000/each-problem/commit/a66073296bf17431cb98aaa23e65be2429ad23ba) isolates that elementary determinant move, not the broad independence claim.

## 2. The exact finite class-two hexagon model

Let N=p^e, e≥1, for p odd. Use the free rank-two class-two nilpotent exponent-N quotient H_N of the discrete free group, i.e. the Heisenberg group of normal forms

    x^i y^j c^k,  c=[x,y]=xyx^−1y^−1,  i,j,k∈Z/N.

The normal-form product of triples (i,j,k)(i',j',k') is (i+i',j+j',k+k'−ji') modulo N. N odd makes every element have exponent dividing N. This group can also be realized by upper triangular unipotent 3×3 matrices over Z/N. Its derived group is the central cyclic subgroup generated by c. Thus the finite shadow of the derived-subgroup condition has f=c^a for a∈Z/N.

Consider the source's pair conditions projected to H_N for the two-generator relations and to the class-two exponent-N pure braid quotient of P_4 for the pentagon. These are finite shadow equations, not membership in the image of actual profinite GT.

The two-term equation is automatic, since swapping x,y sends c to c^−1. Put z=(xy)^−1. In a class-two group one has [z,x]=[y,z]=[x,y]=c. All three evaluated f-terms in the source hexagon therefore give c^a. The remaining factor is

    z^m y^m x^m = (xy)^−m y^m x^m
                = c^(−m(m+1)/2).

This follows from (xy)^u=x^u y^u c^(−u(u−1)/2), valid also for negative integer u. Passing to residue classes is well defined because N is odd. The hexagon is consequently exactly

    3a = m(m+1)/2 mod N,
    or 6a=m(m+1) mod N,
    or 24a=λ²−1 mod N, where λ=2m+1.

The finite action of the pair reduces to x↦x^λ, y↦y^λ since f is central. It is a bijective endomorphism exactly when λ is a unit modulo N: the abelianization forces this, and for a unit the commutator is scaled by λ² while the two independent degree-one coordinates are scaled by λ.

## 3. The pentagon in this shadow is automatic

Write a_ij for the standard named pure braid generators in B_4. In the class-two quotient of P_4 their commutators are central and bilinear. The two disjoint crossed commutators needed here vanish:

    [a_12,a_34]=1, [a_13,a_24]=1.

The first is an Artin commuting relation. For the second, write s=σ_2 and t=σ_3. The relation sts=tst implies sts^−1=t^−1st, hence st²s^−1=t^−1s²t=t^−2 a_24 t². Conjugating the commuting pair (a_12,a_34) by s gives the commuting pair (a_13,a_34^−1 a_24 a_34). The latter second element differs from a_24 by a central commutator in the class-two quotient, proving the claim.

Now f=c^a evaluates on each pair U,V to [U,V]^a in this quotient. Substituting in the exact source five-term equation and using central commutator bilinearity yields

    [12,23]+[12,24]+[13,34]+[23,34]
      = [23,34]+[12,24]+[12,34]+[13,24]+[13,34]+[12,23],

in additive notation for commutators; the disjoint terms [12,34] and [13,24] are zero, so the expressions coincide. Multiplication by a preserves the equality. Thus no further restriction arises from this class-two pentagon. This argument never discards the marked names: it invokes two explicitly disjoint commutators, not a scalar cycle count.

## 4. Odd-prime classification and ternary compatibility

For every unit λ modulo N:

* If p≥5, 24 is invertible, and exactly one a satisfies the finite equations.
* If p=3, λ²≡1 mod 3, so 24a=λ²−1 has exactly three solutions modulo 3^e. They differ by multiples of 3^(e−1).

These are all finite pairs in the stated shadow, as the other conditions were proved automatic or equivalent to the unit condition. The total counts are φ(p^e) if p≥5 and 3φ(3^e) if p=3.

In the 3-adic case a fixed λ modulo 3^(e+1) forces a unique compatible a modulo 3^e by division of λ²−1 by 3 and inversion of 8 modulo 3^e. Each of the three lifts λ+3^e j, j=0,1,2, of a fixed lower λ gives one distinct lower solution: the change in a is congruent to (λ/4) 3^(e−1) j modulo 3^e, and λ/4 is a unit. This is a precise missing-digit effect. If only the lower unit is known, the three class-two central phases are indistinguishable; naming the next unit trit resolves them bijectively. Compatibility here refers only to consecutive class-two finite models, not the existence of any genuine higher-group GT or arithmetic lift.

Exact independent enumeration of the linear congruences through these levels confirms:

| p | e | units | finite pairs | tested next m lifts |
|---:|---:|---:|---:|---:|
|3|1|2|6|6|
|3|2|6|18|18|
|3|3|18|54|54|
|3|4|54|162|162|
|5|1|4|4|–|
|5|2|20|20|–|
|7|1|6|6|–|
|7|2|42|42|–|
|11|1|10|10|–|

Replay:

~~~python
from math import gcd
for p,e in [(3,1),(3,2),(3,3),(3,4),(5,1),(5,2),(7,1),(7,2),(11,1)]:
    N=p**e; units=pairs=lifts=0
    for m in range(N):
        if gcd(2*m+1,N)!=1: continue
        a={s for s in range(N) if (6*s-m*(m+1))%N==0}
        assert len(a)==(3 if p==3 else 1)
        units+=1; pairs+=len(a)
        if p==3:
            seen=set()
            for j in range(3):
                M=m+j*N
                lo={s%N for s in range(3*N) if (6*s-M*(M+1))%(3*N)==0}
                assert len(lo)==1
                seen |= lo; lifts+=1
            assert seen==a
    print(p,e,units,pairs,lifts)
~~~

## 5. Archive connection and remaining obligation

The literal pentagon relation is now a group-theoretic, labeled five-site constraint. Its class-two reduction loses every commutator distinction beyond a single central coefficient; this is not an identification with a tournament metagraph or a proof of the existence of coherent arithmetic lifts.

The [second ternary digit of a Moore shadow](https://github.com/eliottcassidy2000/math/commit/3c8400e2544b154a7d11eeeac548a97aafc8d9be) provides an independently archived example of first-layer aliases distinguished by a deeper named residue. [Linked Pell reflection fibers](https://github.com/eliottcassidy2000/math/commit/fa255ff9fc56c326288136c1a04c44bbdc340709) warn that local lifts cannot be independently selected, and [side-aware inverse trees](https://github.com/eliottcassidy2000/math/commit/800aff7c1ba909687fb7e56230d2d97531b7ca78) keep a finite residue clock separate from a physical trajectory. The common abstract operation is to measure the exact information lost when a noncommutative or signed object is projected, then test recovery one digit deeper.

Remaining test: at nilpotency class three and higher, separately read the noncentral associator coefficients, solve the actual projected 2/3/5 constraints, and measure compatibility of all finite-level solutions. The current scalar formula cannot determine these coefficients. No verification of an unbounded tower or new unconditional arithmetic GT result follows.

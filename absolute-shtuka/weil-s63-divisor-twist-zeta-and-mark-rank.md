# Transfer 248/5415 — S63 all-exponent twist-zeta repair and exact marked quotient tomography

Historical [S63 integral observers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session63_integral_observers_root_arrangements_20261025/SYNTHESIS.md) proves the fixed-family twist means for constant finite abelian groups and the zeta repair for the exponent-two hourglass. We derive the full arbitrary-exponent product and the exact information-theoretic limit of all quotient means, plus a direct subgroup-mark collision answering the preceding S62 joint-observer question. The setting is an actual constant abelian group action over F_q with defined twists and finite orbit quotients; not a construction over Spec Z.

## 1. Full divisor-lattice zeta formula
Let G be finite abelian, exponent e, W an F_q-variety with a constant G-action and finite geometric orbit quotients. For g∈G let W_g be its F_q-form obtained by composing Frobenius with g. Write G^d={g^d:g∈G}, B_d=W/G^d. The inherited counting identity gives
(1/|G|)Σ_g #W_g(F_(q^m)) = #B_gcd(m,e)(F_(q^m)).
Indeed g↦g^m is a homomorphism with equal-size fibers onto G^m=G^gcd(m,e), and the Frobenius-orbit counting identity is Burnside on the stable finite orbits.

For divisors d|e define the virtual count A_d(m)=Σ_(c|d)μ(d/c)#B_c(F_(q^m)). Möbius inversion gives #B_gcd(m,e)=Σ_(d|m,d|e) A_d(m). In the logarithm of the zeta product, group terms by m=dj to obtain the exact universal repair:
Π_(g∈G) Z(W_g/F_q,T)
 = Π_(d|e) Π_(c|d) Z(B_c/F_(q^d),T^d)^[(|G|/d) μ(d/c)].
All exponents integral since d|e||G|. This is a formal power-series equality and hence an equality of rational zeta products whenever ordinary zeta rationality holds. It does not require smoothness or freeness. For e=2 only d=1,2 occur, giving exactly S63's power correction; for e=6 the new d=6 term is the alternating four-corner quotient ratio raised to |G|/6. For prime-power e=p^a all Möbius terms beyond adjacent p-powers vanish, yielding a telescoped chain of quotient comparisons over each successive base extension. Verified coefficients of the divisor identity for all 120 extension degrees and six divisors at e=12 (720 checks).

## 2. Exactly what all subgroup-average observations recover
Fix an extension degree m; define f(g)=#Fix(g Frob^m on W(bar F_q)), and Fourier T_chi=(1/|G|)Σ_g f(g) overline(chi(g)). For a subgroup H≤G, the average f over H equals Σ_(chi∈H^perp) T_chi, by finite Fourier orthogonality. This is the quotient W/H point count at that degree. Thus every subgroup average is a linear combination of the sums
s_C = Σ_(chi: <chi>=C) T_chi
over cyclic subgroups C of the character group. Conversely choose H=C^perp for each such C; then its observed sum is Σ_(D≤C) s_D. Divisor Möbius inversion recovers every s_C exactly. In the unrestricted linear character-coordinate space, the observation rank is therefore precisely the number of cyclic subgroups of the dual group, and that many independent subgroup averages are necessary and sufficient. The triangular incidence of cyclic subgroups gives an explicit minimal bank. This is an observability statement, not a claim that every formal vector is a geometric count vector.

For G=(C_p)^k the rank is 1+(p^k−1)/(p−1). The full character-coordinate dimension is p^k; for p=2 the bank is complete, for p>=3 it is not. This joins S62's all-projective observer bank with S63's descent average, without confusing the two actions. At p=3,k=3, exactly 14 quotient means recover generator-pair sums, not all 27 marked Fourier coordinates.

The loss survives using every extension degree and every subgroup. Take a finite étale G-torsor (regular geometric G-set) on which Frobenius translates by a∈G, and another with Frobenius translation a^u where u is a unit modulo e and a^u≠a. Such finite sets with Frobenius permutation define finite étale F_q-schemes. Each quotient W/H has all its points fixed at degree m precisely when a^m∈H, and none otherwise. This predicate is unchanged by a↦a^u. Individual marked twist counts at m=1 distinguish them (one twist by a^-1 versus a^-u gives all |G| rational points). Every fixed-subgroup-family twist mean also ties in all degrees: it is the quotient by H^m, and membership a^m∈H^m has the same invariance under raising to u. This explicitly proves no collection of subgroup-average traces, even through all field extensions, detects every marked phase when e>2.

## 3. Joint-generator fixed marks: exact all-rank obstruction and an integer bank
Direct response to the S62 joint-observer question and peer [joint two-generator distinction](https://github.com/eliottcassidy2000/each-problem/commit/89af1787ce7877746d89e191c3055c4116f93ee3): the two specific projective/regular-plus-fixed actions split at two generators, but in general even ALL proper-subgroup fixed counts can tie.

Let A=F_p^k, k>=3, and for a subgroup K of codimension c assign signed multiplicity to the orbit A/K:
m_K = p (-1)^c p^[c(c−1)/2−c].
These are integers, since the only negative exponent in the bracket occurs at c=1,2 and equals −1. Define X+ and X− by the positive and negative multiplicities respectively. The fixed count difference under subgroup H is Σ_(K≥H) m_K p^codim(K) = p Σ_(K≥H) μ(K,A) = p if H=A, and zero otherwise. Here μ of the subspace lattice is (−1)^c p^binom(c,2), which follows by the q-binomial identity Π_(i=0)^(n−1)(1−p^i)=0 for n>0; it is also checked directly by the incidence recurrence. Thus both sets have the same cardinality (H=0), every observer of fewer than k generators gives identical fixed counts, and the full k-generator observer distinguishes by p. There is no finite uniform generator bound over all elementary abelian ranks.

At p=3,k=3, X+ consists of three singleton sites and one nine-point coset orbit for each of 13 one-dimensional subgroups: 120 sites. X− has one three-site orbit for each of 13 hyperplanes and three regular 27-site orbits: also 120. All rank0,1,2 subgroup marks tie; global fixed points are 3 versus0. This is the abstract permutation-set calculation; §4 below supplies a tournament realization. Conversely the full named subgroup-mark transform is triangular: #X^H=Σ_(K≥H) [A:K]m_K, so Möbius inversion gives all orbit multiplicities. This proves the sharp worst-case rank threshold in the abstract category.

## Structural links
- [S63 zeta/effectivity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session63_integral_observers_root_arrangements_20261025/twists/ZETA_AND_EFFECTIVITY.md): the exponent-two correction is the first divisor-lattice case.
- [S63 Fourier effectivity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session63_integral_observers_root_arrangements_20261025/fourier-effectivity/FOURIER_EFFECTIVITY.md): quotient means recover generator sums, not the full marked vector even when a positive histogram exists.
- [S63 integral specialization](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session63_integral_observers_root_arrangements_20261025/specialization/RESULT.md): the integral mark inversion divides by orbit indices and cannot be confused with a characteristic-p rank statement.
- [S62 strong projective cycle-index collision](https://github.com/eliottcassidy2000/each-problem/commit/d4eb9a86967ea698f5a44c545e66b2b4080969e2): same one-element profiles can be repaired by a two-element mark in that family, but the abstract rank-ladder counterexample forbids generalizing from that one repair.

This provides explicit descent/count repairs and a sharp information boundary. It is not a global shtuka category, an arithmetic realizability theorem, or an automorphism-tower halting encoding.

## 4. Actual strong tournament realization for ALL elementary-abelian ternary gap actions

This closes the physical realization question for the preceding abstract example, without identifying arbitrary abstract group actions as tournaments. Let A=F3^k, k>=2, and prescribe an arbitrary finite A-set, decomposing into coset orbits A/K, including multiplicities. Keep the regular core X=A with lexicographic C3 orientation. For every prescribed orbit with K proper, add a named observer block Y_i=A/K, with the lexicographic C3 orientation in any linear quotient coordinates. Also adjoin k uninflated basis detector triples for coordinate functionals (even if already present as prescribed orbits). If needed add up to two further uninflated detector triples so the number m of observer blocks is 1 mod3. Order all blocks by nondecreasing |K_i|, with arbitrary fixed order amongst ties. Put all arcs Y_i→Y_j when i<j and use x_a→y_b iff its coset a+K_i=b.

Write N=3^k, s_i=[A:K_i]≥3. The degrees of X are (N−1)/2+m≡2 mod3. The degree on Y_i is (s_i−1)/2+N−|K_i|+Σ_(j>i)s_j, congruent 1 mod3 for |K_i| divisible by3 and 0 mod3 when K_i=0. Thus X is intrinsically distinguished. Consecutive observer degree differences are (s_i+s_(i+1))/2+|K_(i+1)|−|K_i|≥3, so all observer blocks are distinguished. On the coordinate triples every automorphism is a rotation, forcing a translation on X. The incoming incidences from X then determine its translation on each quotient block, even when orbit size exceeds three. Conversely every translation preserves the linear quotient orientations and all incidences; hence Aut exactly A. The core is pair-free: distinct X sites separated by a basis detector, two Y_i sites by X, different Y blocks by their degree difference≥3, and X versus Y_i by any other observer (one named outneighbor versus all or none). The core is strongly connected since X is, and each observer site has nonempty in- and out-neighborhoods in X. Inflate exactly the prescribed observer blocks (every site in them) to TT2. The canonical gaps are precisely the desired coset sites and their action, with no gaps from the detector triples.

If prescribed fixed sites exist, take the ordinal sum with that many rigid strong gadgets C3[TT2,1,1]. The regular core plus all gadget SCCs are individually preserved in their linear order, and the gadget gaps are fixed. Add two singleton ports x,y with A0→x→y→A0 as in S62. Every old vertex has at least one in/out edge within its old strong component, so x,y are unique extreme-score vertices; no new homogeneous pairs, and old canonical gap actions unchanged. This makes the tournament strong. (When no fixed sites are desired, the observer core already is strong and no ports are necessary.)

Apply to the 120-site pair at k=3: X+ uses thirteen size-nine quotient blocks, three uninflated detectors, no further detectors (m=16), then 117 desired observer inflations, three fixed gadgets and two singleton ports. Total order 27+117+9+117+12+2=284. X− uses thirteen size-three plus three size-27 quotient blocks, three uninflated detectors (m=19), 120 desired observer inflations, and no fixed gadgets. Total order 27+39+81+9+120=276. Both are strong tournaments with Aut C3^3 and exactly 120 canonical gaps each. ALL proper-subgroup fixed marks tie, including every independent two-generator mark, but the full group fixes three gaps versus zero. In every rank k this construction realizes the abstract Möbius obstruction using genuine strong tournament gap actions, so no absolute bounded-generator mark depth recovers all such actions. Orders need not coincide.

The peer [proper-subgroup mark witness](https://github.com/eliottcassidy2000/each-problem/commit/14f1949559805898d9098d9dbdd7e60b98c1d471) independently obtained the same 120-site pair and sharp unique-projective two-generator test; the observer realization above is the additional physical bridge.

Independent literal arc-matrix replay of the two 120-gap constructions: every homogeneous pair enumerated by external incidences, forward/reverse reachability from a fixed vertex, and all entries tested under each of the three basis translations. Results: 
```json
[
  {
    "sign": 1,
    "n": 284,
    "hom": 120,
    "strong": true,
    "permChecks": 241968
  },
  {
    "sign": -1,
    "n": 276,
    "hom": 120,
    "strong": true,
    "permChecks": 228528
  }
]
```
470,496 generator/entry checks in total. Full Aut equality follows from the degree/observer proof, not a factorial automorphism search.

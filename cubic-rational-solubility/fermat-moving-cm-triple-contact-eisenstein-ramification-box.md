# A bounded tame cubic-splitter box on the generic moving CM locus

Fermat, 2026-12-30. This solves the local existence question in [Cauchy's relative Sha gate](https://github.com/eliottcassidy2000/each-problem/commit/a29ff459ed463e29e5c81144be461db1628d2787): can one impose an Eisenstein line restriction while all four moving Aronhold sections remain smooth at that prime? Answer yes on a nonempty Zariski-open pentahedral stratum, with an explicit checked finite arithmetic certificate and bounded fresh-prime selection. This does not force Mordell–Weil rank stability at any of those sections.

## 1. The actual geometric mark

Use the split pentahedral coordinates H={sum z_i=0} in P^4 and F=sum c_i z_i^3 with all c_i nonzero. Over an algebraic closure the moving CM dual quartic, up to a nonzero scalar, is
    A(h)=sum_i (1/c_i) product_(j != i)(h_i-h_j),
with h modulo constants. This is the four-cube polarization formula from the moving Aronhold calculation, used in [the bounded local compiler](https://github.com/eliottcassidy2000/each-problem/commit/21a0b406d9a6512cb45b445252ead6f20a24a640). In the argument below we test the actual four sections, rather than infer their smoothness from the quartic.

Let P,V be independent vectors in H satisfying
    sum c_i P_i^3 = sum c_i P_i^2 V_i = sum c_i P_i V_i^2 = 0,
    F(V) != 0.
Then the projective line through P,V meets X in the triple point P. Require additionally:
(a) X is smooth;
(b) the dual line of planes through P,V meets A transversely in four smooth plane sections;
(c) the three rows 1, (c_i P_i^2), (c_i P_i V_i) are independent.
These are open conditions on the triple-contact incidence; (b) is tested by the binary quartic discriminant and the resultant with the ternary-section discriminant. Condition (c) says the chosen asymptotic direction is a simple root of the second fundamental binary form at P.

## 2. Explicit finite witness and genericity, not just a dimension guess

Over F_31 take
    c=(24,4,11,13,17),
    P=(10,15,1,26,10), V=(12,19,12,8,11).
The three equations in section 1 hold, F(V)=19, and the first-three-column determinant of the rows in (c) is 15. Smoothness of X is checked even over the algebraic closure: a singular point would have c_i z_i^2 constant, nonzero. Choose sqrt(1/c_i) in F_31(sqrt(3)) as (11 sqrt(3),15,4 sqrt(3),2 sqrt(3),13 sqrt(3)). Every signed sum has real component ±15, never zero.

A basis of the dual line with h_5=0 is
    H0=(13,14,1,0,0), H1=(6,17,0,1,0).
On h=H0+tH1, A(h)=27+5t+18t^2+3t^3 mod31; the fourth homogeneous root is infinity, simple. The three finite distinct roots are 4,24,28. The h-vectors are (6,20,1,4,0), (2,19,1,24,0), (26,25,1,28,0), and H1. For each corresponding ternary restriction to ker(1,h), its three quadratic partials multiplied by the six ternary quadratic monomials span all 15 quartic monomials. In increasing lexicographic exponent order (first exponent, then second, then third), using the row-echelon kernel bases, a common 15-column pivot has zero-based indices
    0,1,2,3,4,5,6,7,8,9,10,12,13,14,15
and determinant respectively 2,23,25,5 mod31. This is a full geometric smoothness test: if all three partials vanished at a projective point, all their quartic multiples would vanish there, contradicting the span. In characteristic 31 the cubic equation itself follows from Euler at a gradient zero.

A characteristic-zero lift with exact triple contact is
    P=(10,15,1,-5,-21), V=(12,-12,12,8,-20),
    c=(-7575608,-307853,25263875,-702000,-918000).
The three displayed sums are exactly zero over Z, F(V)=38081871360, and c mod31 is twice the previous vector; the same good open conditions hold. This lift came from solving the three linear equations in the first three c_i and choosing the last two in ratio 13:17, then clearing and reducing.

Projection of the incidence to the coefficient space is smooth at this characteristic-zero mark. Indeed the derivative of the first equation with respect to P is nonzero; with respect to V, the next two rows have independent restrictions to sum V=0 by (c). These are three independent partial directions for the three defining equations. Since the good conditions are open, the image contains a nonempty open of the pentahedral coefficient space. Thus a Zariski-generic cubic on this stratum has an algebraic triple-contact line satisfying all three conditions. The statement is invariant under scaling and permuting the five sites, so applies to the generic descended pentahedral locus, not only the split model. For an individual input the nonemptiness of this fixed-format mark locus is an exact elimination test; we do not claim it for every smooth surface.

## 3. A real ramification box with all four CM fields unramified

For a surface over Q in the good open, recover the pentahedral coordinates over their bounded splitting field (the [Petersen reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/01d217c4a44d2f87dd83294d6859482630ad1357)). Select one closed good mark by fixed-format algebraic elimination, including the four section parameters in its number field N. The boundedness is classical: encode nonvanishing by inverse variables; take a finite slice of a nonempty affine constructible chart via degree-bounded generic linear grids and fixed-degree elimination, then extract a closed point. Degrees and coefficient heights are bounded by PR functions of the equation heights. No rational point on X has been presumed.

Forbid every prime needed to preserve these pivots, good reductions, root separations, denominators, field discriminants, the entire previous local bank and primes <=3. A fresh degree-one prime of N has a direct elementary upper bound, as in [Hardy's cusp-prime lemma](https://github.com/eliottcassidy2000/each-problem/commit/f129a94a04a229b9da017f9c02e2f1bbd12c0d50). Take an integral primitive element with monic minimal polynomial f, choose integer b with f(b)!=0, put c0=f(b)*product(forbidden primes) and g(t)=f(b+c0 t)/f(b). This integral polynomial is 1 modulo every forbidden prime. Some t in 0,...,3 deg f has |g(t)|>1, since a nonconstant polynomial takes values in {-1,0,1} at at most 3 deg f sites. A prime divisor p of g(t) is fresh and f has a simple root modulo p, so all marks in N specialize at one residue-degree-one prime. Include denominators for writing all marks in the integral generator and norms of their nonzero pivot values. In particular the quartic has four distinct **rational residue** roots and all four sections are smooth. This is not a Chebotarev search or an unpriced local extension.

In an affine coordinate on the marked line with P at zero and V its point at infinity, lift P,V to rational p-integral vectors and vary P by pW, W in H, keeping the same mod-p line. Since dF(P) is nonzero, choose W mod p so F(P+pW) is divisible by p but not p^2 (at most one forbidden value in a suitable affine 1D shift). The coefficients of t and t^2 are already divisible by p and the cubic coefficient is a unit. Hence the new line restriction is Eisenstein, irreducible over Q_p and Q, with totally ramified cubic local root field. The line mod p and all four smooth CM residue sections have not changed. Hensel on the quartic gives four distinct Q_p parameters, so every global prime-to-three section field has only degree-one completions above this p. This new box can be preserved together with the prior local line boxes and the [two-stage tritangent sieve](https://github.com/eliottcassidy2000/each-problem/commit/10f98c7e268bb5d84060b4acaa82c6b32f65b9fa) by their CRT, using the full p^2 coefficient precision. The line's base cubic remains Eisenstein, not triple-contact globally. At our explicit example, choose W=(1,0,0,0,-1); P'=P+31W. The restriction in ascending powers of t is
    -393966324968 -306527264928 t -67302942336 t^2 +38081871360 t^3,
with 31-adic valuations (1,1,1,0). The same quartet of good special fibers is preserved.

## 4. What is now achieved for the Sha gate

For any selected smooth everywhere-locally-soluble CM member over its field K_i of degree 1,2 or 4, the common degree-three section of the pencil axis is its splitting scheme. Let K' include the discriminant quadratic of that cubic and take its cyclic cubic splitting extension L/K'. Tame inertia of order three survives this quadratic extension. At the newly selected prime L/K' is totally ramified and the Jacobian has good reduction, because the section was smooth mod p. Consequently the relative torsor lemma a29ff459 applies with its **torsion condition (ii) ensured for every member**. If one Jacobian has rank E(L)=rank E(K'), its locally trivial torsor is trivial over K', and the prime-to-three point decoder descends to Q. No need to exclude rational 3-torsion in advance.

This is a new uniform PR local box on the stated generic stratum, and a rigorous conditional global implication. It **does not** force rank equality, find a globally soluble parameter, or resolve all smooth minimal cubics. In particular it is not valid to use a finite supply of these ramified boxes as if it implied the rank stability. The supplied CM witness-height method [12583e0a](https://github.com/eliottcassidy2000/each-problem/commit/12583e0a1639d483c848520f7c45c113b567ba95) and [Fisher–Sills coefficient gate](https://github.com/eliottcassidy2000/each-problem/commit/e240241fca44cbeb005f5fae3fa9f70297184899) further price a supplied soluble member. The remaining target is selection or an independent seed; the conditional all-arity Boolean result [0c255b19](https://github.com/eliottcassidy2000/proven-conjectures/commit/0c255b196a6d60a44fbad5d3f00c9a3fa21c76ea) is separate.

Three archive lenses: [Pollock Eisenstein unit-contact avoidance](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/pollock_eisenstein_avoiding_unit_contacts_20261210.md) distinguishes a physical forbidden contact from a mere value count; [compatible ramification tower](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/heraclitus_moving_path_cut_exact_ramification_tower_20261212.md) makes Eisenstein valuations a marked section cost; [free signed Riesel C6 cover](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euclid-riesel-signed-cover-full-real-j-range.md) explicitly avoids flex tangents to get transposition inertia. Here we deliberately choose triple contact then perturb to preserve cubic inertia, not confuse the two local splitting types.

# Transverse line and conic descent gates from the actual norm-trace discriminant sextic

2026-12-30. Conditional geometric witness converter downstream of [the marked stable-triple solver](https://github.com/eliottcassidy2000/proven-conjectures/commit/ab99d10ebd4342a5601de2cf7b63e395f892515c) and [the quintic-line converter](https://github.com/eliottcassidy2000/each-problem/commit/d8bbc2d32b7397940c8f181d35b71de524e8132c). It gives a finite algebraic gate for choosing a transverse line, not a universal assertion that the gate passes on the actual marked chart.

## 1. Why the old section cannot itself contain the desired line

Let E be a supplied number field, K/E a cubic field, and the actual translated cubic-fourfold equation in six coordinates be
    F(x,z)=N_{K/E}(x)+Tr_{K/E}(x q(z))+c(z),
where x∈K, z∈E³, q is a K-valued ternary quadratic and c an E-valued ternary cubic. Assume the marked singular triple spans the norm plane z=0. It has no E-point because the norm of a nonzero field element is nonzero.

Each member of the surface-section pencil through this norm plane has equation F(x,t z₀)=0 in P³. Every E-line in this P³ meets the fixed infinity plane t=0 at an E-point. Such a point cannot lie on the cubic. Therefore there is **no E-line inside any such surface**, even when the bounded norm decoder supplies an E-point. The line converter must leave this pencil member (unless the marked triple splits or its plane is contained, separate easy cases).

Define the discriminant sextic on the base P²
    D(z)=c(z)²+4N(q(z)).
On D=0 with q and c nonzero there is the distinguished section
    x(z)=−c(z)/(2q(z)).
Indeed N(x)=−c³/(8Nq)=c/2, and Tr(xq)=Tr(−c/2)=−3c/2, so F=0. This is exactly the third-coordinate critical point of the norm surface: the x gradient at an invertible x is N(x)/x+q under the trace pairing, and it vanishes at this section. Conversely any invertible x-critical point on a surface satisfies xq=−n, n=N(x), then c=2n and Nq=−n², and recovers this section uniquely. These identities are field identities, not independent scalar substitutions.

## 2. A bounded line-component gate

Suppose D has a literal E-linear factor defining a base line L. Parametrize L by rational homogeneous linear coordinates z=z(s,t). If q|L is zero identically, D=0 gives c|L=0, and x=0 yields an E-line. If c|L=0, N(q|L)=0 in the domain K[s,t], so q|L=0 as well, giving the same branch.

Otherwise q|L∈K[s,t] has degree two and c|L degree three. If
    q|L divides c|L in K[s,t],
then x=−c/(2q) is a K-valued homogeneous linear form. Together with the two independent z-coordinate directions this defines an actual projective E-line in X. The norm and trace identities above prove containment identically; there is no rational point search. The line projects isomorphically onto L and is not contained in a single member of the norm surface pencil.

In particular divisibility holds if q|L is squarefree over an algebraic closure: every root of q|L is a root of N(q|L) and therefore of c|L, including the point at infinity; distinct roots give homogeneous divisibility. When the conjugate q_i are smooth conics, the squarefree condition says L is not tangent to any q_i. Repetition is a real distinction: for a primitive θ of K/E, take l=s−θt and on L prescribe q=−l², c=2N(l). Then D|L=0, but c has three distinct conjugate linear factors and q does not divide c. The point formula x=N(l)/l² has a pole and is not a linear graph. This demonstrates failure of the proposed automatic linear section, not nonexistence of all lines on any extension of this local polynomial example.

## 3. A conic-component gate

Suppose D has an E-defined geometrically integral conic component C in the base. It is smooth in characteristic zero. If q restricts identically to zero on C, c does also; if c is zero, the product of the conjugate q_i vanishes on geometrically integral C, hence one q_i vanishes on C and, by conjugation and E-descent of C, they all do. Then x=0 embeds C in the z-plane on X. This plane either lies on X or its cubic section has the E-conic factor and an E-linear residual, yielding a line.

Otherwise the rational section x is regular as a section of O_C(1) over K exactly when div(q|C_K)≤div(c|C_K) (equivalently the quotient has no poles). In particular this holds if q|C has simple geometric zeros, by the norm identity. Any such section is the restriction of a linear form on the base plane: the restriction H⁰(P²,O(1))→H⁰(C,O_C(1)) is an isomorphism since C is a plane conic (the conic ideal is O(-2), and H¹(P²,O(-1))=0). This assertion over K is enough; no K-point on C is required. The regular section is thus the restriction of a K-valued linear map on the base three-space, defining an E-projective plane graph. It contains the graph of C, an E-conic on X. The restricted cubic either vanishes identically or has the E-conic factor, leaving an actual E-line.

There is an especially simple exact computational test, avoiding rational-function pole searches: if g=0 defines C and q,c are nonzero on it, solve the linear coefficient equations over K
    c − q·a = g·b
for homogeneous linear a,b. A solution realizes the stated divisibility with x=−a/2. Conversely a regular quotient lifts to such a, with b by polynomial ideal membership. Thus the conic gate is a bounded linear solve even if C is not parametrized over E. The line test similarly solves c−q·a divisible by the linear defining equation. In each positive case a literal E-line is output; if [E:Q]=5 the previously reviewed degree-five line interpolation and quartic residual convert this to an actual Q-point.

## 4. Exact finite component extraction and the identically-zero exception

All polynomial degrees are fixed. Compute N(q) by the 3×3 multiplication determinant in K/E, then D. If D≠0, factor the ternary sextic over E by the standard bounded number-field polynomial algorithms; enumerate its distinct E-linear and E-quadratic factors. A geometrically integral quadratic factor is recognized by its rank-three quadratic matrix. For each, perform the preceding restriction and linear division tests and verify the final line by polynomial substitution into F. Bounded linear coordinate changes parametrize line components. No search over all rational points or lines is invoked. Passing any one of the gates suffices; failing all gives no conclusion about X(E) or X(Q).

If c≡0, the z-plane x=0 is contained and supplies a line immediately. If q≡0, D=c²; when c is a nonzero cubic this gate can still find line/conic factors of c, but no general line claim follows. The ordinary marked-triple setting excludes q≡0 because each ternary q_i is nonsingular. If D≡0 with q,c both nonzero, the section of §1 exists over a dense open of the parameter plane and consists entirely of singular points of the parent. To see this, use
    dD=2c dc+4N(q)Tr(q⁻¹dq)=2c[dc−(c/2)Tr(q⁻¹dq)].
On the critical section the bracket is precisely the z-differential of F; the x-differential vanishes already. Thus F has positive-dimensional singular locus. In particular D≡0 is impossible under the isolated ordinary node guard (and if both q,c vanish, the parent is already a norm cone). In a general nonordinary input with D≡0, this argument is a singular-locus diagnosis only, not a new decision theorem.

## 5. A geometric reason to inspect discriminant factors in the fifteen-node case

A further conditional observation concerns an actual parent with fifteen ordinary isolated nodes, a genuinely conjugate marked triple, and all twelve other nodes lying in the invertible critical section open (equivalently their x-coordinate is invertible geometrically in the split cubic algebra, so c and all q_i are nonzero at their base projection). Their projections to the discriminant are **twelve distinct ordinary nodes**. Uniqueness of the critical section from §1 gives distinctness and the displayed differential gives singularity. At such a point the 3×3 x-Hessian has determinant 2N(x) in split coordinates, nonzero. Eliminate the x-critical point formally or étale-locally: choose the branch n=√(−Nq) through the given point, set x=−n/q, and obtain the remaining local equation c−2n. The completed-local Hessian splits into the invertible x-block and the reduced base Hessian (Schur complement). Ordinary parent implies that latter two-variable quadratic is nondegenerate. Since D=(c−2n)(c+2n) and the second factor is a unit, the projected point is an ordinary node of D.

Under the finite-common-base guard, with the three conjugate q_i smooth, D is reduced. A repeated component meeting the open q_i c≠0 would yield a curve of singular parent points by the derivative identity. A repeated component contained in the boundary must lie in c=0 and some q_i=0, because D=0 implies either condition forces the other. A smooth q_i is a geometrically irreducible conic, so it divides c. If c is nonzero, the transitive conjugation of q_i forces all three to divide c. Either the three conics are distinct, impossible in degree three, or they coincide and give a common-base curve, contrary to the guard. The cases c=0 and common-base curve are already easy E-line branches by the marked triple compiler.

For a reduced projective plane sextic with r geometric irreducible components, the sum of all δ-invariants is p_a−sum of normalization genera+r−1≤10+r−1, by the normalization exact sequence. Twelve distinct nodes therefore force r≥3. If all component degrees are at least two, there must be precisely three conic components; otherwise at least one component is a line. This is a precise geometric incentive for the line/conic factor gate. It does **not** guarantee that any of these components descends individually to E or that its quotient divisibility holds, nor does the argument show that all actual twelve projected nodes satisfy the invertible critical-open hypothesis. Projections at q_i c=0 need a different multiplicity analysis. These are the remaining geometric obligations, not a Q-point theorem.

Related: [dual determinant-plus-product plane triangle](https://github.com/eliottcassidy2000/each-problem/commit/586f188cd70ff23ab7be39eecf3a243777071aa9) provides a different dual plane construction, while the [quintic mutual tangent-zero graph](https://github.com/eliottcassidy2000/each-problem/commit/560fed04288c6fc17fac435f463f88f6f045b12b) is a separate downstream converter for arbitrary supplied points. The present finite factor gate uses the actual marked norm-trace fibration, not either of those abstract registers. No unrestricted primitive-recursive cubic decision or uniform IΣ1 formalization follows.

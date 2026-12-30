# Balanced Eckardt quintet: the full six-variable form and the 5+10 obstruction

30 December 2026. Independent extension of Ramanujan's [Eckardt holonomy argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798640549746129), Shannon's [determinant audit](https://github.com/eliottcassidy2000/each-problem/commit/fea2a7d8007583b4424051db45bd8d85a7fa8555), and Parmenides' [restricted cubic and plane](https://github.com/eliottcassidy2000/each-problem/commit/904d0c6c28eb9c64390c7f762d7dfa65e8f0d06a). The result below uses *balanced and nonzero* cross entries as a hypothesis, rather than claiming to prove that every smooth point is Eckardt. Ramanujan separately excluded all Eckardt points on the concurrent Petersen specialization by its skew secants; this proof is uniform for the balanced quintet, with no parameter or secant census.

## Theorem
Let F be a rational homogeneous cubic in six variables. Suppose it has five smooth conjugate Eckardt points P_i forming an orbit of degree five, whose normalized reflection functions h_i satisfy h_i(P_i)=2, h_i(P_j)h_j(P_i)=1, all cross-gradient entries nonzero, and all triangle holonomies 1. Then over the splitting field, in coordinates y_1,...,y_6,t with sum y_i=0, F has the form

    beta * sum y_i^3 + a*t*sum y_i^2 + b*t^3,

where beta != 0 and a,b are rational. Galois permutes y_1,...,y_5 and fixes y_6,t. The projective singular locus cannot be a transitive set of fifteen isolated nodes over Q.

In fact, when a != 0, the only possible finite singular counts in characteristic zero are 0,1,6,15, according to b. The 15-node case necessarily has a Galois-invariant split into 5 and 10 physical points. When a=0, b!=0, there are exactly ten singular points; when a=b=0, the hypersurface is a cone with a rational singular vertex and nonisolated singular locus.

## Equivariant gauge and invariant complement
Write B_ij = L_i(P_j) with F(w+sP_i) = F(w)+s q_i(w)+s² L_i(w), q_i=h_i L_i. This means L_i is the linear gradient form at P_i. Then h_i(P_j)=B_ji/B_ij and R_i(w)=w-h_i(w)P_i preserves F (substitute s=-h_i(w)). Start with a conjugate vector lift of the degree-five point. The 5-by-5 matrix K with diagonal 1 and off-diagonal h_i(P_j) is rank one and has no zero entries by the cycle product. It is Galois equivariant in the permutation representation. Its image is a rational line in the descended five-dimensional permutation module, so choose a nonzero descended vector c=(c_i). All c_i are nonzero and K_ij=c_i/c_j. Replace P_i by c_i P_i and h_i by h_i/c_i. This is a Galois-equivariant scaling and all new off-diagonal h_i(P_j)=1.

The matrix of h_i on the P_j is I+J, with determinant 6. Thus the actual axes are linearly independent, and W=intersection ker h_i is a rational one-dimensional complement to their span. Take a rational basis of W and let t be its coordinate. Each reflection fixes W pointwise. In axis coordinates x_1,...,x_5, the ith reflection replaces x_i by -sum x_j, leaving all other coordinates fixed. Set y_i=x_i for i<=5, y_6=-sum x_i. These are now literal transpositions (i,6) on the six y coordinates. Hence the whole S6 acts, fixing t. The S6-invariant polynomial ring on sum y_i=0 has no degree-one invariants, one degree-two invariant sum y_i², and one degree-three invariant sum y_i³ (average symmetric polynomials and eliminate the first elementary symmetric polynomial). The cubic therefore has exactly the displayed normal form. Galois acts by S5 on the first five coordinates and fixes the sixth and t; all three coefficients are rational by uniqueness. beta !=0 follows from any nonzero B_ij.

## Singular classification
At t=0, the y-gradient on the sum-zero hyperplane vanishes iff all y_i² agree. In projective space this gives exactly the ten +/- partitions into 3+3. The t-gradient is a*sum y_i², so none survive unless a=0. If a=0, b!=0 all ten survive and no t!=0 point can be singular. If a=b=0 there is a rational cone vertex and a positive-dimensional singular locus (the lines to the ten singularities).

At t=1 the six numbers 3 beta y_i²+2 a y_i must agree, and a*sum y_i²+3b=0. Euler supplies F=0 automatically. All equal gives y=0, singular iff b=0. Otherwise there are exactly two distinct values A,B, with multiplicities k and 6-k; choose k<=3. Their sum A+B=-2a/(3beta), and kA+(6-k)B=0. If a!=0, k=3 is impossible. For k=1,2 the unique A,B are rational:
    
    S=-2a/(3beta),
    A=(6-k)S/(6-2k), B=-kS/(6-2k).

The t-gradient forces b=-a*sum y_i²/3. For k=1 this is -5a³/(18 beta²), yielding six points; for k=2 it is -16a³/(9 beta²), yielding fifteen points. The three parameter values 0, -5a³/(18 beta²), -16a³/(9 beta²) are distinct. In the fifteen case, Galois cannot exchange a two-subset containing label 6 with one avoiding it: counts 5 and 10. This proves the claimed obstruction to transitive fifteen nodes even if the stabilizer of the parent was not separately enumerated.

In characteristic zero the Hessian in the t=1 chart on sum y_i=0 is the restriction of diagonal entries 6beta y_i+2a. At either two-value solution the entries are opposite nonzero constants, and their inverse sum is nonzero since k!=3. Thus those 6 and 15 points are ordinary nodes; at y=0, a!=0 gives a nondegenerate quadratic form too.

## Exact replay
For p=7,11,13, beta=1, a=1,2, enumerate all p^5 independent y coordinates, set y_6=-sum first five, compare the six quadratic derivative values, record b=-a*sum y_i²/3 whenever equal. This is 1,098,302 coordinate candidates. Every histogram was exactly one at b=0, six at b=-5a³/18, fifteen at b=-16a³/9, zero elsewhere. (All three values are distinct for the listed primes.) Independent Leibniz expansion of the peer's Gram determinants: 2G on four axes has determinant -7+8(Re r+Re s)-4 Re r Re s; on five axes it is -38+40(Re r+Re s-Re r Re s)+2Re(r²s)+2Re(s²/r). The 24 and 120 terms give determinant -9 exactly in Z[z]/(z²-z+1) for all four primitive-sixth phase choices. These checks validate algebra; the above derivation is the all-characteristic-zero proof.

## Connections and next test
* [S5 shell pilot](https://github.com/eliottcassidy2000/math/blob/ddd5c65872ef95149302a85c6805da1f1677743f/05-knowledge/results/a5_monodromy_pilot_opus_S319.out): the new sixth label is geometrically present, but arithmetically fixed. A full symmetric monodromy count cannot erase that mark.
* [Matroid/conjugate-span obstruction](https://github.com/eliottcassidy2000/each-problem/commit/2cdcc6abd9e53b2c20e42f13cfa2482e739d29b6): rank five does not collapse; the actual complementary line canonically appears.
* [Named triangle parity and factor-field control](https://github.com/eliottcassidy2000/proven-conjectures/commit/2250d2ce9d224f38c672c70a3adbaeecc06444db): the 5+10 split is a literal marked orbit obstruction, not an unweighted node count. Related archive lenses [two root registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), [trace duality](https://github.com/eliottcassidy2000/math/commit/4ecaa7217669f154afe5fbe0a62bb9db40327cad), [A5 shell pilot above].

Thus on a spanning transitive 15-node cubic fourfold, the balanced nonzero quintic Eckardt branch cannot occur at all. This is an exclusion (not a rational-point descent theorem). Zero cross entries and unbalanced/non-Eckardt configurations need their own gates. Can the collective three-conic configuration yield a *different* involution invariant with an arithmetic fixed label? In particular the five-axis normal form makes clear that forcing this particular symmetry cannot solve the genuinely transitive fifteen-node branch by producing the desired five smooth Eckardt witnesses.

# One noncommuting contact per conic pair forces an actual marked-field line

2026-12-30. This is a positive geometric descent branch following [the exact one-exceptional-per-pair normalization and common cubic-field relabel law](https://github.com/eliottcassidy2000/each-problem/commit/dc3a37d99eb56774f6f48a19fb0ecc7ebb165338). It is independent of the rational parameter census and the elliptic square-condition shortcut. The argument uses the actual intrinsic common generalized eigenline and the parity of the cubic correction.

**Theorem.** Keep an actual marked norm-trace cubic fourfold over E with cubic field K/E, split equation
    F=N_K(x)+Tr_K(x q(z))+c(z),
and the ordinary three-conic discriminant pattern with simple reciprocal pencils and bijective rank-one pairing maps. Suppose both actual conic triples are conjugate/transitive, and each unordered discriminant-conic pair has exactly one Q conic not simultaneously diagonalizable with it. Then the parent contains an explicitly recoverable E-line in its base plane x=0. In particular, if E/Q has degree five, [the reviewed degree-five line / quartic residual converter](https://github.com/eliottcassidy2000/each-problem/commit/d8bbc2d32b7397940c8f181d35b71de524e8132c) gives a Q-point by primitive-recursive finite arithmetic. This theorem addresses exactly this noncommuting pattern, not arbitrary transitive grids.

## 1. The common eigenline really descends

The exceptional-label map is equivariant and bijective by transitivity, so the preceding normalization lemma applies over the geometric splitting field. In its coordinates (u,v,w) all six conic forms are block diagonal for the decomposition (u,v)⊕w. More explicitly, put A=u²+v², B0=u²+B v², and C0=Q3|_{w=0}, a nondegenerate binary quadratic with nonzero uv coefficient. Then the normalized p/q forms read
    P1=A+w²,    P2=B0+C w²,    P3=C0/D+w²,
    Q1=A+C w²,  Q2=B0/B+w²,    Q3=C0+w².
The parameters satisfy B,C,D≠0, B≠1 and D≠B,1. The three P1⁻¹P2 eigenvalues 1,B,C are distinct. P3 has genuine xy offdiagonal, so the w-axis is the **unique common generalized eigenline** for the three conics P1,P2,P3 (the common line property can be expressed as P1v,P2v,P3v nonzero and collinear in the dual space). This description does not depend on scalar representatives or the ordering of the conics. Hence the unique common line L=⟨w⟩ is Galois invariant and descends as a one-dimensional E-vector subspace of the base three-space.

The common orthogonal plane H is the annihilator of the common dual line ⟨P_i v⟩. It also descends to E, and the decomposition V_E=H⊕L is direct since L is nonisotropic (equivalently the w² coefficient above is nonzero). Let R be the E-linear involution which fixes H pointwise and negates L. Every P_i and Q_j is invariant under R by the actual common block pattern. This is an E-defined linear reflection; there is no requirement that the arbitrary geometric diagonalizing coordinates be E-rational.

## 2. The cubic correction must be odd

In the normalized representatives the discriminant identity is
    c² = Λ P1 P2 P3 − β Q1 Q2 Q3
with Λ,β nonzero scalars in the splitting field. The coefficient β absorbs the change from the literal norm normalization (originally 4); there is no assumption that it stays 4 after separately scaling geometric forms.

Since all six conics are invariant under R, the polynomial ring identity c(Rz)²=c(z)² gives c(Rz)=c(z) or c(Rz)=−c(z) (integral domain, characteristic zero). If c is identically zero the required base plane is already contained. We show the nonzero even alternative is impossible.

If c is even, a homogeneous cubic must vanish on the negated one-dimensional axis L: for z∈L, c(Rz)=c(−z)=−c(z), and evenness forces c(z)=0. The displayed normalized conic values on that axis have product C w⁶ in both triples:
    (P1,P2,P3)=(w²,Cw²,w²),
    (Q1,Q2,Q3)=(Cw²,w²,w²).
As C≠0, the identity on L forces Λ=β.

Now restrict the identity to H (w=0). It becomes
    (c|H)² = β(1/D−1/B) A B0 C0.
The scalar is nonzero because D≠B, as required by the noncommuting grid. A=u²+v² and B0=u²+B v² are nondegenerate binary quadratics with four distinct roots in the projective binary line in total: their individual roots are simple (B≠0) and they have no common root (B≠1). A binary quadratic C0 can contribute at most two of those four distinct roots. Therefore at least two of the roots of A B0 remain odd-multiplicity roots in A B0 C0. Such a polynomial cannot be a square over the algebraic closure. This contradicts the displayed identity. No Galois square-class inference is needed.

Thus c is odd under R. On its fixed plane H it vanishes identically.

## 3. The actual transverse line and its arithmetic scope

In the original chart, put x=0 and let z range over the E-defined two-dimensional vector plane H. The cubic restricts to c(z), which is now identically zero. Thus
    { x=0, z∈H }
is a literal projective E-line on X. It is not the norm plane at infinity and not a line inside one norm-surface pencil member (which would be impossible for a genuine cubic field); it projects isomorphically onto the rational base line P(H).

All ingredients needed to extract it are bounded: compute the unique common generalized eigenline from the finite simple-pencil root/kernel bank over the supplied bounded splitting field; take its annihilator plane via a conic matrix; descend the Galois-invariant subspace by rational linear algebra. One may also directly verify F vanishes on the resulting E-line by coefficient substitution. If E has degree five over Q, the cited bounded line interpolation / quartic residual algorithm gives a rational witness. No initial E-point search, norm-solubility solver, or genus-one rank computation is needed in this particular geometric branch.

The sign argument also recovers the odd correction seen in the [explicit noncommuting rational split family](https://github.com/eliottcassidy2000/each-problem/commit/a5499702d9e0feb5de77d671d04097eb74280988). That family is not transitive; its arithmetic lack of transitive twist was a separate theorem. Here the actual conjugate action gives the unique eigenline's descent and hence a useful rational line even when coefficient fields are genuinely cubic.

Other patterns remain: two or three Q conics not simultaneously diagonalizable per P-pair, dependent-frame cases with a larger common eigenline set not individually descending, or charts failing the stated rank-one/simple-spectrum/Latin hypotheses. An actual finite solver should test which pattern occurs rather than presume it. No general rational-point or unrestricted primitive-recursive cubic theorem follows.

### Direct trace-zero witness selection on the resulting quintic-field line

One can also reduce the line to an explicit low-span degree-five point without choosing any favorable parameter in the line. If [E:Q]=5 and U,V∈E⁶ are independent coordinate vectors spanning the E-line, impose on (a,b)∈E² the six rational linear equations
    Tr_{E/Q}(a U_i+b V_i)=0  (i=1,...,6).
There are ten rational scalar unknowns and at most six constraints, so a nonzero solution exists by ordinary elimination. Independence of U,V ensures aU+bV is a nonzero vector on the line. All six coordinates lie in the four-dimensional rational trace-zero hyperplane of E. Consequently the geometric orbit of this point spans at most a projective P³ (the embedding-coordinate matrix rank is at most the rational coefficient rank four). If the point is projectively Q-rational, return it directly; otherwise its residue degree is five because E/Q is prime-degree.

The low-span degree-five reduction is itself elementary after the supplied point: in P¹ the line is contained by degree, in P² a conic through the five points has degree-six intersection with the cubic (residual degree one, or a rational linear factor if a common component). In P³ the five transitive points form a projective frame, since all four-subsets are conjugate and the span has rank four. Add a rational point outside the cubic and all planes spanned by triples of the frame (finite interpolation grid); the resulting six points in linear general position determine the unique rational twisted cubic as in [the explicit syzygy decoder](https://github.com/eliottcassidy2000/each-problem/blob/main/cubic-rational-solubility/euclid-five-point-twisted-cubic-syzygy-descent.md). It is not contained in the cubic, and its length-nine intersection has the supplied degree-five cycle with an effective residual of degree four. The [quartic converter including singular sections](https://github.com/eliottcassidy2000/each-problem/commit/d8bbc2d32b7397940c8f181d35b71de524e8132c) returns a rational point. This linkage uses no smoothness of the span section, since the auxiliary twisted cubic is smooth and is chosen outside the restricted cubic; if the restriction vanishes identically, return any rational point of the span instead. Thus the trace-zero construction provides an independently explicit route from the transverse E-line to the requested actual Q-witness.

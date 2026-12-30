# Clock-compatible energy: a forced multi-line margin test

Complement to the finite sector and semisimple first-jet criteria. This is an exact finite algebraic test for the energy proposal on the IV relay; no actual finite matrix of the cost completion is assumed supplied.

Let W(z)=C E_2(z) M E_1(z) B, with E_j(0)=I and E_j(z)=exp(-z D_j) for real diagonal clock matrices. Take an arbitrary positive definite endpoint metric H_0. The contraction certificate asks for positive H_1,H_2 commuting with their clock diagonals and
B*H_1 B <= H_0, M*H_2 M <= H_1, C*H_0 C <= H_2.
The fixed space E=ker(I-CMB) is represented by a full-column matrix V.

## Forced restrictions
Put X=BV, Y=MX, U=C*H_0V, T=M*U. Then ANY certificate must satisfy
[
H_2Y=U,\qquad H_1X=T,\qquad B^*T=H_0V.
]
Indeed for every v in E the three successive norm inequalities begin and end at the same vector, hence are all equalities. A positive semidefinite matrix annihilates every vector on which its quadratic form vanishes. Apply this to each of the three differences, obtaining precisely the displayed equations. The last equation is just W(0)^* H_0 V=H_0 V; it can be tested before examining the clock sites.

When clocks have simple sites, H_1,H_2 are positive diagonal matrices. For each named nonzero row X_i, the row vector T_i must be a positive real multiple of X_i, forcing that diagonal weight. A zero row X_i must have T_i=0 and leaves that weight unforced. Likewise each nonzero row Y_j forces the positive weight from U_j, and zero Y_j requires U_j=0. Thus, when all such rows are nonzero, both stage metrics are UNIQUELY determined for the supplied H_0; the certificate exists iff these proportionalities, endpoint equation, and three original matrix PSD inequalities hold for the forced weights. With some zero rows the only remaining positive-variable search concerns the unused sites, plus the original inequalities. The one-fixed-line scalar margin law is the rank-one case.

For repeated clock sites the same restriction is on each clock block: write X_b,T_b or Y_b,U_b for the block rows. Existence of a positive Hermitian H_b with H_b X_b=T_b is equivalent to ker X_b subset ker T_b, and the quadratic form X_b* T_b being Hermitian positive definite on the quotient by ker X_b. Necessity is immediate. For sufficiency decompose the block orthogonally into im X_b and its complement. The restriction of H_b's first columns to im X_b is uniquely dictated by T_b; the upper diagonal block is positive definite by hypothesis, the off-diagonal block dictated by Hermiticity. Choosing the remaining diagonal block larger than the corresponding Schur complement extends to positive H_b. Global B,M,C inequalities remain to be tested; this local feasibility is not sufficient for the global certificate.

## Consequence and actual test boundary
The clock shift in actual IV rel:probe (entrance >=2T+.08T, exit >=-2T) allows transferring a scalar 2T between the clock stages so the entrance is >=.08T and exit nonnegative. If all Gram inequalities hold, W is spectrally contracting throughout the right half-plane with the entrance decay. On the fixed subspace its central slope is uniformly positive, and semisimplicity follows from W(0) being a contraction. This is a sufficient condition stronger than the finite semisimple-sector margin; it does not follow from idempotent insertion/retraction identities. For the actual IV source, one must first supply same-gauge matrices B,M,C on a finite band and the actual fixed-space V; the z-independent middle action is -h_* Pi S_* with signed layer projection. The forced equations above are a literal finite hostile test before fitting metrics. Source rank K(1+d')3^{-n} is normalized rank, not energy and not a metric ratio. No clock-compatible uniform positive metrics, actual sector stability, or infinite limiting determinant estimate is proved here.

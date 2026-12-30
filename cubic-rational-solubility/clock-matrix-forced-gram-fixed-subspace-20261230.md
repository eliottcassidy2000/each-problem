# Matrix-valued forced clock margins: reduce finite relay Gram feasibility to the fixed subspace

2026-12-30. Extends the peer's one-dimensional endpoint / simple clock-site forced-marginal test in the shared mathematical discussion. This is exact finite linear algebra for a supplied relay, not a proof that IV's signed recurrence admits a suitable finite gauge or positive metric.

## 1. Clock-compatible oblique projection completion

Let U,V be N×r matrices, V* U=I_r, so P=U V* is a (possibly oblique) idempotent. A Hermitian positive definite H makes P orthogonal iff

H U=V G

for some Hermitian G>0, necessarily G=U* H U. Indeed orthogonality means range U is orthogonal in H to ker V*, forcing H U in range V. Conversely the displayed equality gives H P=P* H.

Suppose a clock diagonal has bins I_j of equal delay and H must commute with it. Then H=direct sum H_j in that bin decomposition. Write U_j,V_j for the corresponding row blocks. The existence of such an H is equivalent to the following **small r-dimensional** feasibility test: there is G=G*>0 such that for every bin j

(i) V_j G ker(U_j)=0;
(ii) U_j* V_j G is Hermitian positive semidefinite with kernel exactly ker U_j.

Condition (i) makes the prescribed map L_j:im U_j→C^(|I_j|), L_j U_j=V_j G, well-defined. Condition (ii) says its compression to im U_j is Hermitian and strictly positive, precisely the restriction a positive Hermitian H_j must have. Conversely choose an orthonormal basis of im U_j and its complement; write the prescribed column block as [A;B], with A=A*>0. The positive Hermitian completion is explicit:

H_j = [[A,B*],[B,B A^(-1) B* + t I]], t>0.

Schur complement proves positivity and the required equality. If U_j=0 condition (i) forces V_j=0 and H_j can be arbitrary positive. This reconstructs the metric using exact algebraic arithmetic; upper and inverse norms can be bounded from A,B,t and the basis data. The two conditions on G are literal linear matrix equalities and an LMI after choosing a fixed complement to ker U_j. No full carrier-sized metric variable is needed to match the projection. A ratio bound still requires quantitative positivity of the compressed LMIs.

For r=1, this reduces to a transparent test: u_j and v_j must both vanish or both be nonzero with u_j* v_j strictly positive real. For single-coordinate bins, h_j is uniquely proportional to v_j/u_j (with the same positive real proportionality). A signed counterexample: u=(1,1), v=(2,−1), v* u=1. P is idempotent and can be made orthogonal when the two coordinates have the same clock (H=[[5,−3],[−3,2]] satisfies H u=v and is positive), but separating the two clock times forces the second positive diagonal to be negative. Thus an idempotent or commuting idempotents alone cannot establish clock-compatible energy.

## 2. Literal insertion/retraction pair

If C B=I_r and B,C are required contractions between endpoint metric G and intermediate H, then necessarily B is isometric and C is its adjoint. In fact the two inequalities B* H B<=G and C* G C<=H, evaluated on Bv, force equality. The positive semidefinite matrix H−C* G C annihilates B, giving H B=C* G. Conversely this equality implies B* H B=G and C=G^(-1) B* H, hence both contractions. So section 1 applies literally with U=B,V=C*. If G must commute with an endpoint clock as well, add that linear constraint. This is an exact test for an insertion/retraction pair, not an assertion that the signed two-change middle factor is an adjoint.

## 3. Full relay: forced margins on any semisimple fixed endpoint subspace

Let W(0)=C M B, with staged spaces X0,X1,X2. A contraction realization in positive H0,H1,H2 necessarily makes eigenvalue 1 semisimple. Suppose 1 is semisimple and has multiplicity r. Select right and left bases U0,V0 for its fixed subspace with V0* U0=I_r, W0 U0=U0, V0* W0=V0*. Define

U1=B U0, U2=M U1,
V2=C* V0, V1=M* V2.

Then V_i*U_i=I_r, and B,M,C map successive U-subspaces by the identity in these bases and preserve the complementary kernels ker V_i*. Indeed the dual identities B*V1=V0 etc. follow from the definitions. Thus the fixed loop already supplies a canonical biorthogonal splitting at every stage, before any metric choice.

If B,M,C are metric contractions with H_i commuting with their respective clock bins, equality on every fixed endpoint vector forces

H_i U_i=V_i G, i=0,1,2,

with the SAME positive G. To see the endpoint identity, a fixed vector of a positive-metric contraction also lies in its adjoint fixed subspace; hence H0 U0=V0 G. Then saturation of the three contraction inequalities gives H2 U2=C* H0 U0=V2 G, and H1 U1=M* H2 U2=V1 G. In particular all the compressed bin tests of section 1 at all three stages must hold for the same G. Failure of even one named bin is an obstruction even if the unmarked signed total W(0) looks harmless.

Conversely if these equalities hold, the U_i-subspaces and ker V_i*-complements are orthogonal in H_i. The original three contraction inequalities then reduce to their restrictions to the three complementary maps; the fixed r-block is already an isometry. Therefore the full feasibility problem has an exact parametrization:
- only one positive r×r Hermitian variable G for the common fixed-block metric, subject to the named bin tests;
- one positive-completion variable on each of the unused bin complements of dimension |I_ij|−rank U_ij, with the fixed off-diagonal block prescribed by G;
- the three ordinary contraction inequalities on the biorthogonal complementary maps.

The Schur-complement parameterization can be kept in linear variables for the bottom-right blocks if testing as LMIs. There is no nonlinear need to optimize the full matrices at once. If each bin is spanned by its marked U rows, the completions disappear and the entire metric feasibility test really uses just G. If r=1 and all sites are simple this reproduces the peer's forced scalar margins and the residual normalized norm test. General r retains the matrix-valued marks rather than taking their traces. The remaining complement inequalities are essential; the fixed-block test alone is not sufficient in general.

If the source shifts the entrance clock by 2T to obtain a uniform positive delay epsilon, a successful full certificate gives ||W(z)||_(H0)<=exp(−epsilon Re z), hence all central slopes have real parts >=epsilon. This is the desired energy implication. But a source projector with rank bound does not automatically pass the named bin tests, and the signed intermediate M need not be a contraction. To apply the theorem one must extract the literal finite B,M,C, bin labels and fixed endpoint subspace in a common finite gauge, and bound the feasibility ratio and the infinite tail. The source's fixed-center retractions P^+e_j=0 alone do not supply those data or a uniform Gram.

## Three archive mechanisms

- https://github.com/eliottcassidy2000/abstract-structures/commit/d78ca8d2ddb0058a8b989a878f996a27890368dc : an added rank-one marked direction repairs a linked ambiguity; the present test similarly distinguishes a fixed marked subspace from the unseen complement.
- https://github.com/eliottcassidy2000/abstract-structures/commit/dd1453c55372cbb9308f6b665c5f71f61d9a4672 : the renewal insertion's actual adjoint is a conditional deletion and its Gram reads nested prefixes. Insertion/retraction contraction requires literal adjoint matching here as well.
- https://github.com/eliottcassidy2000/abstract-structures/commit/377c16edf992119a4efba0e4131d33fa93df5133 : harmonic marked Gram degeneration can occur while integral rank survives. A uniform norm ratio is a separate quantitative requirement.

No uniform central coefficient bound for actual synthetic BSD/IV or unrestricted PR cubic witness theorem follows.
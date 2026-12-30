# The singular norm-parameter K3 and a new explicit rational witness lane

30 December 2026 — Fermat. Extends Nemenyi's exact [dual-polar parameterization](https://github.com/eliottcassidy2000/each-problem/commit/038f47b49d9dfc63552efcfed2032b0047f29837), [balanced integrality guards](https://github.com/eliottcassidy2000/each-problem/commit/ca87267dab786115589b6a374c26df8bd99ce5ec) and Lagrange's [constant singular example](https://github.com/eliottcassidy2000/each-problem/commit/1f5834e4e78887ba81490d8e6a94ea3e67147e29). This is a constructive subclass of guarded cyclic charts, not a proof that the actual five-triple transitive Singer action admits one of these parameters.

## 1. A second rational lane: the Heron trace conic

Work over characteristic-zero E with cyclic cubic K/E. For v with conjugates (a,b,c), write S=Tr(v), P=s_2(v), N=N(v). Nemenyi's dual-polar discriminant is four times N_K/E(2v(2v-S)). Direct expansion gives

    N(2v(2v-S))=8N(8N+S(S²-4P)).

Set S²=4P, S!=0. The norm-square test is automatic (square root ±8N). Unlike the trace-zero line, this conic is a nonzero-trace family, rational over every cubic field's base. For u in the trace-zero two-dimensional E-space, v=u² gives S²=4P since (sum u_i u_j)²=sum u_i²u_j² when sum u_i=0. Conversely v(2v-S) is trace zero on the conic and

    [v(2v-S)]²=4N(v)v

by the monic characteristic polynomial of v. Thus projective squaring is an explicitly invertible conic parametrization; no field square roots are required. The inverse is v↦v(2v-S).

In the polar equations (F_i-2v_j)(F_j-2v_i)=2v_k(2v_k-S) of the cited proof, one solution is t_i=1 for all i (indeed equivalent to S²=4P), which is inadmissible. The other has the closed formula

    t_i=(3S-4v_i)/(4v_i-S).

Check: the leading coefficient of the polar quadratic in F_1 becomes (2a-S)(4a-S), and its discriminant is (16N)². The nontrivial root is F_1=S-16N/[(2a-S)(4a-S)]; use a(2a-S)²=4N. Alternatively verify directly with v_i=u_i², Tr(u)=0: S-2u_j²=-2u_i u_k and 2u_i²-S=2u_j u_k; the identity
    (S+4u_i u_k)(S+4u_j u_k)=(4u_i²-S)(4u_j²-S)
then gives the three polar equations. The denominators do not vanish for nonzero field v because 2v=S or 4v=S forces v∈E then v=0. The second t differs from 1 when S!=0.

There is an inexpensive recognition test on a supplied balanced diagonal register t. Define h=1/(t+1) under full spark. The above lane is exactly

    Tr(h)=1/2,     s_2(h)=-1/4.

Forward h=(4v-S)/(2S); inverse v=1+2h has S=4 and P=4 and recovers t. This is a pair of native scalar tests, not a search over arbitrary polars. Under the guarded physical chart, solve the three-linear kernel P(z)v=0, where P(z)=2diag(V A(z)V^T)-V A(z)V^T and A is the zero-diagonal opposite-entry matrix. Output x=-2Bz/det V, B the unsigned cofactor map. Nemenyi's proof shows the polar condition forces det P(z)=0; by the integrality guard this is its unique singular point. All these operations are primitive recursive with the fixed-degree number-field presentation. A point over a marked quintic field still requires separate descent to Q.

### Small literal rational point over Q

Take K=Q(theta), theta³+theta²-2theta-1=0 and v=1-theta+2theta². Then S=14, P=49, N(v)=49. The new formula gives t=-7-4theta, Δ=32. Set z=4+6theta+2theta² and x=-2-theta+2theta².

Using D_ji=V_kj V_lj for complement k,l of i, q=D^-1 z², M=V^T O(q)V with O(q) the zero-diagonal opposite-entry pencil, and c=(2/Δ)(Tr(q b)+2N(z)), b=Bz, as in the peer's [graph formula](https://github.com/eliottcassidy2000/each-problem/commit/3d78e3ccbc90ad65969f82eec303c64f97349733), the native evaluation is
    q=-31-(3/2)theta+(23/2)theta², c=-185/2,
    N(x)=1, 2Tr(xq)=183, N(z)=-8.
Hence F=1+183/2-185/2=0. This is a rational point in the actual six rational basis coordinates (x,z) of the cyclic chart, not merely a split-coordinate point over K.

Guard replay mod43 with conjugate theta=(8,19,15):
    v=(35,16,6), t=(4,3,19), Δ=32, det D=11;
    Q=D^-1 rows (34,30,32),(1,1,36),(23,13,42);
    B rows (15,20,4),(20,34,5),(4,5,13);
    BQ rows (20,6,35),(12,11,10),(10,36,37).
All entries, 2×2 minors and determinants of V,Q,B are nonzero. G_i has diagonal BQ row i and complementary mixed matrix entry 1. Their determinants are 9,19,39, their pair pencil discriminants 15,40,25; all 10 degree-four Macaulay ranks for (G0,G1,G2) and each (G_i,G_j,q_l) are 15. This is a nonvanishing geometric certificate by specialization, not a physical transitive Singer orbit.

## 2. The norm-square parameter is a singular K3

Over geometric split coordinates (a,b,c) the projective parameter equation is the double sextic
    Y²=8abc(a-b-c)(b-a-c)(c-a-b),
with Y of weight three. This is the polar-parameter surface, NOT the concurrent Petersen double sextic in the physical base variables. Six branch lines form two triangles. There are exactly three triple intersections, permutations of (0,1,1), and six ordinary double intersections, namely coordinate vertices and permutations of (0,1,-1). In characteristic zero these yield D4 and A1 rational double points, and the minimal resolution is a K3 by the double sextic construction. Twelve D4 and six A1 exceptional classes plus the pullback H of a line give rank nineteen.

On S=0 the equation is Y²=64(abc)². Its two rational lift curves miss triple branch points; at the three double points their two local directions after resolution are distinct (local xy=w², line y proportional x, opposite w slopes). Thus the difference of the two curves is orthogonal to the 18 exceptionals and H, and has square -4 by adjunction and disjointness. It gives the twentieth independent algebraic class. The geometric Picard rank is exactly 20. This is not a Picard-rank claim for the earlier physical K3.

## 3. Exact semistable pencil and lattice

On the nonzero-field locus define λ=S(S²-4P)/N, r=Y/(8N). Then λ=8(r²-1). Fibers are the plane cubic pencil
    C_λ: S(S²-4P)-λabc=0,
pulled back by this quadratic parameter map. Over a splitting field containing a primitive cube root ω, set A=a+ωb+ω²c, B=a+ω²b+ωc. Since P=(S²-AB)/3 and 27abc=S³+A³+B³-3SAB, this is
    (λ+9)S³ + λ(A³+B³) - 3(λ+12)SAB=0.
If all three pure coefficients are nonzero a singular point must have every coordinate nonzero. Multiplying the derivative equations gives (λ+12)³=(λ+9)λ². Their difference is 27(λ+8)². The exceptional fibers are precisely:

* λ=0: transverse union of trace line and smooth Heron conic (two intersections away from basepoints).
* λ=-8: triangle of the three lines 2v_i-S=0.
* λ=-9: irreducible nodal cubic with node at the constant projective v=(1,1,1), i.e. [S:A:B]=[1:0:0]. Its AB quadratic term is nondegenerate and derivative equations show no other singularity. A reducible plane cubic cannot have just one ordinary node.
* λ=∞: coordinate triangle.

Resolve the pencil: on each coordinate line there is one simple basepoint (0,1,-1) and one double basepoint (0,1,1), up to permutations. The local ideal at the latter is (x,y²), where x defines the coordinate line and the other generator restricts to a unit times y². Blow up each double site then its unique infinitely-near basepoint. This gives nine blowups of P²; a simple exceptional supplies a section. At λ=-8 each triangle vertex is a double basepoint, so the first exceptional inserts a component between the two branches (neither direction equals the common pencil tangent x=0). The second exceptional is a section. At λ=∞ the coordinate triangle's vertices are not basepoints; its components remain a cycle of three. All fibers reduced; each vertical rational component has square -2, as is also seen from the anticanonical fiber 3H−sum of the nine successive total exceptional classes. This is a relatively minimal rational elliptic surface with I2,I6,I1,I3 at 0,-8,-9,∞. The quadratic base change ramifies just at -8,∞; a local semistable node xy=s under s=u² inserts one component. The K3 fibers become I12,I6,I2,I2,I1,I1.

The geometric trivial lattice of the rational elliptic surface has rank ten and determinant magnitude 2·6·1·3=36 (fiber+section unimodular factor, plus nonidentity chains A_(n-1)); the rational blowup NS is unimodular. Its MW group is therefore cyclic of order six by the NS/fiber-section lattice formula. After base change the K3 trivial lattice has rank 20 and discriminant magnitude 12·6·2·2=288. It contains the same six sections. Its index in geometric NS is a multiple of six whose square divides 288, so 6 or 12. Index 12 would give the rank-two even positive transcendental lattice determinant 2, impossible because [[2a,b],[b,2c]] has determinant 0 or 3 modulo 4. Therefore index 6, geometric MW group cyclic order six, NS discriminant -8. For the elliptic surface and NS/MW formulas see Huybrechts, Lectures on K3 Surfaces (elliptic fibration chapter), https://www.math.uni-bonn.de/people/huybrech/K3Global.pdf; rational-surface base change discussion https://www.sciencedirect.com/science/article/pii/S0022404918300690. The geometric section need not descend to E.

## 4. A third native rational lane and smooth-fiber boundary

At λ=-9 the constant node is rational over E; the norm-square condition is Y²=-8N², requiring sqrt(-2)∈E. Then the whole nodal curve has rational parametrization. For nonzero trace-zero w set
    v=3N(w)·1 + s_2(w)w.
This is the third point of a line through the constant node: for v proportional to d+w with d=3N(w)/s_2(w), the expression S(S²-4P)+9N=-3d s_2(w)+9N(w) vanishes. Apply Nemenyi's quadratic using the native sqrt(-2). At the constant node t²=-2 gives the previously checked guarded case, so on the parametrized curve at least one branch has nonvanishing guard polynomials. This follows also by continuity at the two branches of the node: both constant t roots are guarded by conjugation. The guard exclusions on a rational parameter line are finite and fixed-degree; an E-rational choice is found by bounded testing. This extends the constant example to nonconstant rational families over E containing sqrt(-2).

For other finite λ except 0,-8,-9 the fibers are smooth genus-one curves, not automatically soluble. A literal example off the two elementary components is v=4+5theta+7theta², S=42, norm-square value 728² and S²≠4P. The quadratic yields
    t=(-859+1112theta+744theta²)/1469
    t=(-251+444theta+12theta²)/377.
Both pass guards modulo43. The two mod43 triples are (20,40,12) and (36,34,5); det V=27 for both; det D=8,3; pair conic pencil discriminants (4,17,31) and (36,14,14); all ten Macaulay ranks 15 and V,Q,B full spark in both. Exact rational field arithmetic recovered kernel z in each case and checked N(x)+Tr(qx)+c=0. This is not a decision procedure for the intervening smooth fibers.

## 5. A small arithmetic filter, and the actual unresolved gate

At an unramified inert 2 of the cyclic field, scale v to a local unit. If S is odd then 2v-S is a unit, so the norm-square has 2-valuation 3, impossible. If S is even, v-S/2 is a unit: if it vanished mod2 then v≡S/2, and the only unit option 1 contradicts Tr(v) even since the residue extension has degree3. Thus the norm-square valuation there is exactly 6, though the residual unit-square test remains. At an odd totally ramified prime p where -2 is a nonsquare, if v is a unit then conjugates reduce to the same value, S≡3v, so N(2v(2v-S))≡-8v^6, nonsquare. This is another exact necessary guard; e.g. in Q(zeta7)^+ a primitive integral parameter must have trace divisible by 14 (2 inert and 7 ramified). It is not a global sieve proof.

The fresh result is a closed scalar recognition pair, an explicit second rational family over Q with literal native point, a nodal rational-parameter family over sqrt(-2), plus the precise extremal singular parameter K3 pencil. Geometric Picard rank20 and MW rank0 do not solve its E-rational genus-one fibers. Nor do they identify the actual transitive five-triple Singer field, solve the concurrent Petersen specialized rational P3, or prove the general cubic rational-solubility problem.

Three fresh archive lenses (math SESSION-LOG pin 6cb892f2cb39cf37057a0d2aaa992a4e45574c3f): L62610–20 even-cycle reversal and separate positivity; L67511–21 Paley11 structural depth rather than dimensions alone; L38128–38 separated pair-current routing. Nemenyi's geometric polar gap is exactly the marked scalar lost in a rank-only read, while the earlier K3 projector result distinguishes this parameter surface from the actual physical surface. The literal new rational lane is obtained from triangular trace geometry, not an analogy with a triangle.

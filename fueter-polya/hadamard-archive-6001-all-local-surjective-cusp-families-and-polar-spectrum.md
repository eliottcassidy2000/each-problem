# S6001 — everywhere-local cusp covers and the full polar valuation spectrum

Source: [Fueter–Pólya cusp transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fueter_polya_cusp_transport_20261209/README.md). Prior [S6000 low-degree cover classification](https://github.com/eliottcassidy2000/each-problem/commit/b04fc08361e9faad3240144e62eb59742816a116). Next golden quintic polarized pentagon. This extends the source's order-one denominator test to an exact spectrum of all negative valuations on a good model, and shows why even all local places together cannot finish the general rational question.

## 1. All lower-degree perturbations of an everywhere-local top form

Let H be a binary homogeneous form of degree d, squarefree over Qbar. If H has a projective Q_p-root, it has a simple one over Q_p, regardless of bad reduction. For ANY lower-degree polynomial L with rational coefficients, P=H+L maps Q_p² onto Q_p. Indeed after selecting the chart of a root u_0, substitute (x,y)=(p^(−a)u,p^(−a)) (or swap). The polynomial p^(ad)(P(x,y)−t) converges coefficientwise to H(u,1) as a→∞. Its value at u_0 tends to zero and its derivative tends to H'(u_0)≠0. For sufficiently large a, Hensel (apply after choosing an integral small ball around u_0) supplies a root with exactly P=t. This works even when H reduces to a repeated root and for arbitrary coefficients of L. It is stronger than testing only sufficiently good primes.

Here are three exact everywhere-local covers with NO rational projective root:

    H5=(X³−XY²−Y³)(X²+23Y²).
    H6=(X²−13Y²)(X²−17Y²)(X²−221Y²).
    H7=(X⁴−XY³−Y⁴)(X³+4XY²−Y³).

For each, every lower rational-degree perturbation is onto Q_p for EVERY prime, and onto R. No claim of rational surjectivity follows.

**H5 proof.** More generally take any monic irreducible cubic f with squarefree discriminant Δ and its sign quadratic X²−ΔY². The Galois group is S3 when Δ is nonsquare. At every p∤Δ the cubic Frobenius is either identity, transposition or 3-cycle: the first two fix a cubic root, the last fixes the quadratic roots. Thus there is a Q_p-root at those primes (apply Hensel to the individual separable factor). At p|Δ the cubic reduction has a double, not triple, root: if triple, its unique repeated root is Fp-rational (finite fields perfect); translate it to zero and every non-leading coefficient is divisible by p, forcing the discriminant divisible by p² using the cubic discriminant formula. The simple remaining root lifts. The two factors have no common characteristic-zero root by irreducibility and different degrees. For f=X³−X−1, Δ=−23; the rational root test gives irreducibility, and the squarefree discriminant gives the theorem. At p2 specifically −23≡1 mod8 and is a Q2-square. Degree5 odd implies real surjectivity of P along a line where the leading coefficient is nonzero.

**H6 proof.** At p∤2·13·17, either 13 or 17 or their product is a square unit by the two-character XOR law. At p2, 17≡1 mod8; at p13, 17≡4 mod13; at p17, 13≡8² mod17? 8²=13 modulo17, yes. Thus a square root exists at every prime. Neither 13,17 nor 221 is a rational square; all six roots are distinct. H6 has opposite signs on real directions: at X=0,Y=1 its value is negative, while on Y=0,X≠0 positive. Therefore any lower-degree perturbation is unbounded both above and below on R², and its connected image is R.

**H7 proof.** The quartic and cubic resolvent in S6000 have joint S4 action. The quartic discriminant is −283; the cubic resolvent has the same discriminant −283, from −4·4³−27=−283. At primes outside 283, the quartic/cubic action gives a simple root of one factor over Q_p. At p283 the cubic has simple residue root 70, derivative 271 mod283; the quartic also has simple roots 115 and 265. Their characteristic-zero root sets are disjoint by irreducibility. Again odd degree gives surjectivity over R.

This realizes the **sharp degree-five threshold** for rational-root-free squarefree leading forms that force all-local surjectivity against arbitrary lower perturbations: degrees ≤4 are excluded by S6000 and cannot even have roots at every good prime. It is an infinite affine family of polynomial pencils, all passing every local target test but not claimed to pass the global test.

## 2. Bad-place gap in the old seed examples, exactly

For the older homogeneous forms G6=(x²−2y²)(x²−3y²)(x²−6y²) and G5=(x³−2y³)(x²+3y²), scale to a primitive p-adic pair (one unit), then add a multiple of degree to the output valuation. At p2 for G6, primitive parity types (unit,even), (unit,unit), (even,unit) give valuations respectively 0,1,2 by the square residues modulo 8. At p3, a unit x gives 0, a nonunit x and unit y gives 2. For G5 at p2 the three types give 0,2,1: odd squares give x²+3y²≡4 mod8, while even x and unit y give v2(x³−2y³)=1. At p3, x unit and y nonunit gives 0; if both units, cubic values mod9 are ±1 and the difference is either a unit or exactly v3=1; if x nonunit and y unit, quadratic gives v3=1. All classes occur.

Thus exact possible valuations (nonzero outputs, all Q_p² inputs) are:

|form|p2 modulo degree|p3 modulo degree|
|---|---|---|
|G6, d6|0,1,2|0,2|
|G5, d5|0,1,2|0,1|

Both omit order-one denominators at both bad primes despite passing the good-prime joint fixed-point test. The replacement forms H5 and H6 eliminate these bad-place loopholes by changing the **actual** fields and discriminants rather than the orbit partition. This is exactly the archive request to combine failed local techniques into a sharper comparison rather than treating a common degree as a proof.

Replay: 1,101 prime/form tests through 2499 (all three replacement forms have a root mod every tested prime). The four old-form valuation sets independently checked over all primitive pairs mod 2^6 and 3^6; no additional valuations. The terminal valuation bounds above prove the infinite statement; these are only checks.

## 3. Whole SNC polar spectrum at every good prime

Let f:S→P¹ be the resolved polynomial pencil, smooth proper surface model with relative SNC boundary outside finitely many primes; polar divisor is Σm_i E_i. Over a residue field F_p, Frobenius permutes the geometric components and their nodes. Exclude also p dividing any m_i and all primes at which the incidence graph or the marked boundary is not preserved. For a sufficiently large such p, the set of attainable positive integers r=−v_p(P(x,y)) is exactly a finite union:

* for every Frobenius-fixed polar component with multiplicity m: m·Z_{>0};
* for every Frobenius-fixed crossing of two individually fixed components of weights m,n: m·Z_{>0}+n·Z_{>0};
* for a Frobenius-fixed crossing where the two branches are exchanged (same weight m): 2m·Z_{>0}.

Only crossings with both branches polar are needed; a horizontal boundary at a one-component contact does not introduce a pole weight. A fixed component has an F_p-rational smooth point off the other boundary for all sufficiently large good primes by the finite-field point bound, as in the source. This finite list refers to literal nodes, not arbitrary pairs of component weights.

Proof: properness extends each affine p-adic point to an integral section. Its reduction lies on the infinity fiber exactly for negative valuation. At a smooth polar point 1/t=u z^m, at a node 1/t=u z^m w^n. Contact depths are positive integers; one component is Frobenius-fixed, or the pair is fixed individually or swapped. Swapping forces equal valuations. Conversely every listed contact depth can be realized: on a rational smooth point or split node take smooth formal coordinates with prescribed positive valuations; at a nonsplit rational node work over the unramified quadratic extension and use conjugate normal coordinates z,z^σ. A section at depth b with nonzero rational tangent residue avoids both conjugate tangent lines, so both valuations are b. Lift using the smooth formal model; the chosen generic point avoids the boundary. This produces an affine point for every listed r. Crossings and smooth points exhaust the surface SNC model.

### Units, not merely the valuation

The actual target 1/t = p^r u_t is attainable in a particular rational residue disk exactly when its leading unit residue belongs to the corresponding coset:

* smooth component: u(P)(F_p^×)^m;
* split node: u(P)(F_p^×)^gcd(m,n);
* nonsplit node: u(P)(F_p^×)^m, using the norm F_(p²)^×→F_p^×.

Here u(P) is the residue of the local unit in the normal-coordinate equation; the symbol at a nonsplit node is taken after using conjugate coordinates, so the unit is defined over F_p. In the split cases choose the initial unit normal coordinates to match u_t residue. Since p does not divide the multiplicities, one free normal unit coordinate has nonzero derivative, and Hensel meets the exact prescribed p-adic unit. In the nonsplit case the norm is surjective on finite-field units and its differential at a nonzero input is nonzero (separability); composing with the m-th power retains a nonzero derivative. Again use smooth lifting, now in the two rational coordinates. Different smooth residue points on the same component may give different cosets; take their actual union. Thus multiplicity and incidence suffice for **valuation** spectra, but a unit/torsor observer is independently needed for precise target recovery.

### Eventual exact periodicity

Let D be the finite list containing m for the fixed single components, gcd(m,n) for split rational crossings, and 2m for exchanged nodes. Let R0 be the maximum lcm(m,n) over the split crossings (zero if none). For all r>R0, the spectrum is exactly the union of multiples of elements of D. Indeed the positive two-generator semigroup with coprime normalized generators a,b misses no integer >ab, by choosing a representative modulo a and shifting by a. Scaling gives threshold lcm(m,n). (Equality can be missing.) Remove d from D if another distinct listed divisor divides it. The minimal eventual period is exactly lcm of the surviving divisors. To see minimality, inside the cyclic group modulo their lcm the union is a union of maximal subgroups. If translation by a period preserves the union, its generated subgroup added to any maximal constituent subgroup remains inside the union. A cyclic subgroup contained in a finite union of subgroups must lie in one of them (take a generator). Maximality forces every constituent to contain the period subgroup. Thus their intersection is the period subgroup only at the claimed lcm. Empty D means no negative valuation (constant empty law, period1 convention).

This statement is invariant under boundary blowups as an attainable valuation set; a blowup may change individual generators, but not the actual image. For each r, membership depends on a finite Frobenius permutation of components and nodes, so the density of obstructing good primes is the corresponding group proportion, by Chebotarev. For a fixed residue-unit class an additional Kummer comparison is required. The source's width-one condition is exactly r=1 in this spectrum.

## Structural synthesis

The sign quadratic in H5 is the three-cycle's missing parity class, matching the S5996 XOR branch but with actual field data. H7's resolvent is the three pairings of K4, linking the 3→5 finite geometry with literal degree-seven cusp action. The polar valuation union retains actual contact lanes, analogous to S5999's marked odd/even path forest and the archived primitive-contact lattice; the unit cosets play the role of a residual mark after a valid scalar width. A real global argument must now constrain the actual rational point on the **same** fiber; the above everywhere-local pencils show that no enumeration of just local surjectivity can prove general Fueter–Pólya. No global proof claimed.

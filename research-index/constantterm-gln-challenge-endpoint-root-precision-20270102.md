# GLn Challenge endpoint: exact finite torus marked-root precision

Pinned constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451. Continuing [L36561–37160](https://github.com/eliottcassidy2000/each-problem/commit/8576d1e238ee2d3e379d089e574efc4d03d1b56c), personally read every line 37161–37779, reaching the end of Challenge.lean in this snapshot. This is a source pass, not a Lean kernel replay or a claim that every dependency in the repository has been audited.

- [37161–37237](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L37161-L37237): cover pullback, fundamental group functor, marked pro-p identifications, cusp matching and curve uniqueness, punctured law, shtukas and zeros presentations. Explicit sorry at 37164.
- [37238–37460](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L37238-L37460): Cartan, integral Chevalley root weights, divided powers, positive adjoint form, adele embedding and plane wave, Arthur form, split datum and torus. Explicit sorry at 37337,37437.
- [37461–37619](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L37461-L37619): split plane wave and central absolute-value criterion, dual Lie algebra existence (sorry 37498), weak containment, genericity, Iwahori vector, temperedness, split group/measure/spectral propositions.
- [37620–37779](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L37620-L37779): Results wrappers for local correspondence, covers, Ramanujan/Selberg, GRH, Artin, purity, automorphy, motivic/weight monodromy, section conjecture, p-curvature, points, shtukas, period rings, Arthur and generic temperedness. Explicit sorry on each of the 29 wrapper endpoints: 37625,37628,37632,37637,37641,37645,37648,37656,37659,37662,37670,37675,37679,37682,37684,37690,37697,37723,37728,37730,37732,37734,37736,37738,37753,37755,37757,37773,37775. No imported open result is proved merely by a wrapper. The total exact count over this 619-line interval is 33 literal sorry occurrences (4 intermediate and 29 terminal).

## Exact marked torus tariff
Use the literal split setup: integral weights w_a in Z^k spanning Z^k, roots alpha_i, coroots beta_i, and integer matrices e_i,f_i with weight shifts ±alpha_i and [e_i,f_i]=diag(w_a·beta_i). Fix R=Z/p^E, and torus element T(z)=diag(z^{w_a}), z in (R^*)^k. Integral span makes z↦T(z) injective over every commutative ring (each standard coordinate is an integer combination of weights).

For an integer matrix X write v_p(X)=minimum p-valuation of its entries (infinity for zero). Set t_i=min(E,v_p(e_i),v_p(f_i)), s_i=E−t_i.
Then the exact marked centralizer condition [T,e_i]=[T,f_i]=0 in R is

    z^{alpha_i}=1 mod p^{s_i} for each i with s_i>0.

Indeed conjugating e_i by T multiplies it by z^{alpha_i}; conjugating f_i multiplies it by the inverse. Multiplication by a unit does not affect divisibility. The minimum entry valuation determines its scalar annihilator. Furthermore content(e_i)*content(f_i) divides content(beta_i): the commutator entries are divisible by the product and gcd_a(w_a·beta_i)=gcd_j(beta_ij) by integral spanning. Hence primitive coroots force t_i=0 at EVERY prime, even without assuming primitive roots. For nonprimitive coroots, min(v_p(e_i),v_p(f_i)) <= floor(v_p(content beta_i)/2). This is an explicit upper bound on precision leakage, not an assertion that all admissible tariffs are realized by actual representations.

These conditions also commute with all formal divided-power exponentials of the two matrices. Each nonzero root shift makes e_i and f_i nilpotent by strict translation of a finite weight set. The divided powers are integral by source hypotheses, and conjugation scales the kth by z^{±k alpha_i}; if the respective entry valuation is v>=1 then v_p(X^j/j!)>=jv-v_p(j!)>=v, since v_p(j!)<=j−1. The j=0 term is identity. Thus the marked conditions imply centralization of the formal exponentials. Conversely compare linear coefficients in a formal parameter. No claim of converse using only evaluation at finitely many ring elements (which may lose coefficients).

### Count without p-adic lifting enumeration
Let A have rows alpha_i, and for odd p let M=(p−1)p^{E−1}, m_i=(p−1)p^{s_i−1} when s_i>=1 and 1 otherwise. Choose a compatible generator of the odd-prime-power unit groups. The exact centralizer kernel count is
    M^k * Delta / product_i m_i,
where Delta is the gcd of the full-row-rank minors of the r×(k+r) integer matrix [A | diag(m_i)], with rows m_i=1 omitted (empty case Delta=1).
Proof: write z_j as powers of the generator; the constraints are the homomorphism (Z/M)^k→⊕ Z/m_i with matrix A. Its cokernel is Z^r/(A Z^k + diag(m_i) Z^r), of index Delta by Smith form. Thus image size is product_i m_i/Delta, proving the formula including its integrality. No assumption that the individual root constraints are independent.

At p=2 the same formula is applied separately to two cyclic factors. The sign factor has M=2 for E>=2 else 1, m_i=2 for s_i>=2 else1. The 5-generator factor has M=2^max(E−2,0), m_i=2^max(s_i−2,0). Multiply the two answers. This is the literal reduction-compatible decomposition of (Z/2^E)^*, not the odd-prime cyclic formula applied at 2.

For example if every marker has full precision and A=[2] (root twice a generator), kernel over odd p is 2, over 2^E it is 1,2,4 for E=1,2,>=3. For A=[1], it is 1 at every prime and depth. A central torus coordinate absent from all root rows contributes exactly the full unit-group size; the marked scalar registers do not see it. This is a precise group-theoretic distinction between root and coroot codes, and does not identify arbitrary GL_N trace matching with coherent global G-conjugacy.

## Replay
1,800 exact mixed root-row banks, p∈{2,3,5}, depths through 5, k,r∈{1,2,3}, 20 deterministic random matrices with entries −3..3 and mixed s_i per size. Enumerated all unit tuples and directly tested all modular equations against the gcd-minor formula; all agreed. No Lean compiler used.

## Another small source interface
For the nonunital place embedding i in L37337, the unitalized matrix map is 1+i(h−1). For h=exp(X,c), the constant term is I, so applying i entrywise to h−1 preserves every positive-power term, including integer scalar coefficients by additive homomorphism. Consequently the mathematical identity equals exp(X,i(c)). This explains why the place restriction uses the unitization and not plain entrywise i on the identity. For split torus use the local unit z with image in the adelic unit 1+i(z−1), and its inverse is 1+i(z^−1−1); the exact weight monomials transport. These are independent algebraic derivations, not replacement checked Lean terms.

Archive lenses: [subtorus relation lattice](https://github.com/eliottcassidy2000/math/commit/94a3897c59aeeb0cee79072e274f9363c86fb53c), [signed tournament Vandermonde and weight register](https://github.com/eliottcassidy2000/math/commit/44589f5cf4fb006614684b768762a55c2d93a499), [charge-grade atom covering](https://github.com/eliottcassidy2000/math/commit/a16263c1287556eb5a4877b8e673229e22aedb3a). This is complementary to the seminar's real primitive Jordan-form centralizer signatures: here one retains each root marker's integral precision and the entire lattice of constraints, not just real dimensions. Next inspect additional actual library dependency sources; the pinned Challenge endpoint is read, not complete repo verification.

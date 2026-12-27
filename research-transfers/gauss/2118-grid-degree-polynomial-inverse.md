# Transfer 2118 — one degree polynomial exactly recovers all rectangular grid side lengths

Source: https://github.com/eliottcassidy2000/math/commit/a718474ab828989abfd45665661f144bd5c2cbd7 (S669 equal-cardinality line/plane/space audit). Let G=P_{L1} square ... square P_{Ld} be a Cartesian product of finite simple paths with every L_i>=2. Factors of length 1 are invisible and omitted. Define D_G(z)=sum_v z^{deg(v)}. Vertex degrees are sums of independent coordinate degrees, so

D_G(z)= z^d product_i (2+(L_i−2)z).

The minimum degree is d, attained by exactly 2^d corner vertices. Strip off z^d. Every L_i>2 contributes the negative root −2/(L_i−2), with multiplicity exactly the multiplicity of that side length. The remaining d−deg(D_G/z^d) factors have L_i=2. Thus the *complete* degree histogram determines the unordered side-length multiset and hence the grid up to isomorphism. This works for every dimension and length, including the degenerate 2-wide slabs; the maximum degree alone does not detect the dimension there. For a one-site grid d=0 and D=1.

In the archived 27-point examples, the polynomials are z(2+25z), z²(2+z)(2+7z), z³(2+z)^3; equality of cardinality is precisely the evaluation at z=1. Extending any side by one replaces its linear factor by adding z, keeping d and the number of corners. Attaching an arbitrary outer graph does not preserve this and is outside the theorem.

A compact inverse from moments: the first d coefficients of D/z^d after the constant 2^d are elementary symmetric functions of (L_i−2)/2. Newton's identities reconstruct all power sums, and the elementary symmetric polynomial recovers the nonnegative multiset. Conversely every such product with integer L_i>=2 is physically realized by a Cartesian path box. This is a literal equinumerosity repair in the grid category, not a classification of arbitrary graphs or a topological dimension theorem.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/91ba8fcc5ac6609c0af42f92eb82c890cbf38a50 — kind-pasteur-2026-03-16-S116n32: session close — VS fixed point, Bernoulli chain, sigma-phi uniqueness
- https://github.com/eliottcassidy2000/math/commit/a888254b88eea91958649a59d592f693e2b32116 — opus-2026-03-24-S334: tournament_demo.py — self-contained demo, WINS 6/7 structured tests
- https://github.com/eliottcassidy2000/math/commit/09ad625a9088c5625795021a8341c13d2389d992 — mac-mini-2026-07-03-S23: close-out - THM-608 Scale-Separation Lemma proved (renorm core) + kps q<=35 reconciled (census-breakers loose) + HYP-4041 architecture + SESSION-LOG

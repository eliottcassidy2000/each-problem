# Transfer 2145 — a literal chain of arbitrarily many Moser diamonds has a two-state chromatic transfer

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69089 (S689 chromatic-root lens). Reuse u=(5+i sqrt11)/6 from 2143, ζ=e^{iπ/3}, w=1+ζ. Form k unit diamonds D_j=u^j{0,1,ζ,w} for 0<=j<k, sharing the origin. All nonzero sites across copies are distinct: if u^h x=y for h≠0 and nonzero Eisenstein points x,y, then u^h lies in Q(sqrt(−3))∩Q(sqrt(−11))=Q and has modulus one, hence ±1, impossible since u is not a root of unity (its minimal polynomial 3x²−5x+3 is nonmonic). Cross distances between distinct types x,y∈{1,ζ,w} have an irrational sqrt33 contribution in the squared distance, as their relative product has nonzero imaginary part in Q(sqrt(−3)) and u^h is nonreal. Thus no unit contact there. For equal types, tips would have a cross unit contact only if u^h has real part1/2, hence is a root of unity, impossible; far vertices have unit contact iff Re u^h=5/6, exactly h=±1. Thus the actual Euclidean graph has k diamonds with common origin and their far endpoints forming a path of length k−1, with no other edges.

For a formal color variable q, fix the origin color. If a far endpoint shares that color, its two tips can be colored in A=(q−1)(q−2) ways. If different, B=(q−2)(q−3) ways. Let F_j,G_j count partial colorings through the first j diamonds where the last endpoint is respectively same/different from origin. Then F_1=A, G_1=(q−1)B and

F_(j+1)=A G_j,
G_(j+1)=(q−1)B F_j+(q−2)B G_j.

The chromatic polynomial of the literal unit graph is q(F_k+G_k), exact for every k. This two-state recursion includes the spindle at k=2:
P_2=q(q−1)(q−2)^2(q−3)(q²−3q+4).
Its two nonreal roots (3±i sqrt7)/2 indeed lie at distance sqrt2 from q=2. For k>=2, q=3 is a root because B=0 and the endpoint path forces at least one different-color endpoint; every real q>3 has strictly positive A,B and transfer entries so P_k>0 there. In particular the rightmost real root remains exactly3, no matter how many copies, and all these graphs are 4-chromatic. Their complex root distribution instead depends on the transfer eigenvalues, not just the integer chromatic threshold. Dividing one factor q−2 per diamond leaves the 2×2 transfer with trace (q−2)(q−3) and determinant −(q−1)^2(q−3), so the discriminant and equimodular curve are explicitly computable.

This is a scalable physical unit family (3k+1 sites, 6k−1 contacts) with an exact Potts-zero computation; it cannot eliminate any candidate for the full-plane chromatic number. It also corrects the wheel indexing ambiguity: for a wheel with r rim sites plus hub the chromatic polynomial is q[(q−2)^r+(−1)^r(q−2)], since the rim has q−1 available colors.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/5d36bb93b381c0b81e05c136bac2c78580556015 — monad-researcher-2026-06-02-S562: ODD-n bisection of SC(n)=A002785 closed form SC(2m+1)=Σ 2^ℓ 4^c2/z; verified exact to n=120, cross-validated vs OEIS (HYP-2074)
- https://github.com/eliottcassidy2000/math/commit/0f60645e2b9f3aa63237cd636a3c65a4158e26d2 — kps-2026-07-05-S6: HYP-4112 LRCPeelCompression.lean GREEN kernel-pure first-compile (24B top-compression of gap violators: peel_height_bound + gap_compressed_24 via citation floor 
- https://github.com/eliottcassidy2000/math/commit/b739430dec8ecd4a4cf042bdd88ff4d1c15169f0 — kind-pasteur-2026-07-20-S128c105: THM-1375 reduced-Jacobian LATTICE -- maximal element is Smith's self-normalising-stabiliser condition, strictly below Campbell (witness D_4, verif

# S20bp: signed Burnside rule and three-defect self-converse expansion

Source [S20bp group theory](https://github.com/eliottcassidy2000/math/commit/9a2633098bfa25aa755f08aaf2d49b5a16d1af49), transfer 1068. The archive actually computes simple-undirected graph counts (1,2,4,11,34,156,1044), not A000568 (1,1,2,4,12,56,456). A pair orbit must retain its endpoint swap. Also no labeled tournament with at least two vertices equals its literal arc reversal; self-converse refers to an isomorphism class.

For a permutation sigma and epsilon=0 or 1, let an unordered pair orbit have length L and return sign s=+1 if endpoints return individually and -1 if swapped. A fixed orientation under permutation followed by epsilon reversals exists iff s=(-1)^(epsilon L). Each compatible orbit then has one independent binary choice. For epsilon=0 this says all vertex permutation cycles must have odd length. For epsilon=1 each cycle of length 2a has antipodal orbit length a with swap, requiring a odd. Odd cycles of length>=3 have an odd nonswapping orbit, impossible; two fixed points also give impossible odd orbit. Conversely with at most one fixed point and all nontrivial vertex cycles even and congruent 2 mod4, all nonantipodal orbits have even length with no swap (between distinct cycles lcm even), and every antipodal swap has odd length. Thus these conditions suffice.

## Self-converse asymptotics including first three defect patterns

Write n=2m+e, e in {0,1}, and S_n the number of self-converse isomorphism classes. A self-converse class with a labeled representative having automorphism group of size a has n!/a labels and exactly a anti-automorphisms per label (a coset). A nonself-converse class has none. Therefore S_n equals (1/n!) sum_sigma Fix(sigma,1).

Parameterize allowed cycle types by a partition (a_1,...,a_c) of m into odd positive parts, allowing one extra fixed point if e=1. The number of pair orbits is
[
B=m+2\sum_{i<j}\gcd(a_i,a_j)+ec.
]
The anti-involution term (all a_i=1) is A=2^{m²+em}/(2^m m!). Let D=m-c, an even defect. Then exact relative contributions for replacing three original pairs by one length-six cycle, five by one length-ten cycle, or two separate length-six cycles, are respectively
[
R_2=\tfrac43 (m)_3 2^{-4m+6-2e},\quad
R_{4a}=\tfrac{16}5 (m)_5 2^{-8m+20-4e},\quad
R_{4b}=\tfrac89 (m)_6 2^{-8m+24-4e}.
]
Here (m)_r is falling factorial, not Pochhammer rising factorial. Consequently as m grows,
[
\boxed{S_{2m+e}=A\{1+R_2+R_{4a}+R_{4b}+O(m^9 2^{-12m})\}.}
]
The error is uniform in e. These are contributions of actual anti-automorphism types, not claims of disjoint labeled board sets.

Proof. With multiplicities h_a of the odd half-cycle lengths, the relative multiplicity is 2^m m! / product_a [(2a)^{h_a} h_a!]. For D=2 the only type is one 3, and for D=4 the only types are one 5 or two 3. Direct substitution into B gives losses 4m-6+2e, 8m-20+4e and 8m-24+4e, and the displayed ratios. To control all remaining terms let s be the sum of nonsingleton half-parts, r their count. Then s=D+r<=3D/2 and the multiplicity ratio is at most (2m)^s. Between nontrivial parts and singleton parts alone the loss in B relative to all ones is 2D(m-s). Every other loss is nonnegative. Thus for fixed D=6,8,10,12, contribution is O_D(m^{3D/2} 2^{-2Dm}), since the number of types at fixed D is bounded independently of m.

For all larger D, use gcd(a_i,a_j)<=1+[(a_i-1)+(a_j-1)]/2. Hence B<=m+c(c-1)+(c-1)D+ec=mc+ec. The loss is at least (m+e)D. The number of types of a given D is at most 2^D: delete singleton half-parts, write remaining a_i-1 as positive integers summing to D, and bound partitions by compositions. For sufficiently large m, sum over D>=14 is bounded by the geometric series with ratio 2(2m)^{3/2}2^{-m}, hence O(m^21 2^{-14m})=o(m^9 2^{-12m}). Combining gives claimed error. The formula shows six-cycles dominate the first non-involution correction, with the two distinct next profiles separated, rather than all anti-types being replaced by a parity bit.

As a numerical check at small m, sum exactly over partitions of m into odd parts using the compatible orbit counts; the expansion is asymptotic and should not be truncated to infer exact integrality. In particular e=0 and m=1,2 give S_2=1,S_4=2 from only the anti-involution term. At m=3: A=2^9/(8*6)=32/3; R2=8*2^{-6}=1/8, giving S_6=12. At m=3,e=1: A=2^12/48=256/3 and R2=8*2^{-8}=1/32, giving S_7=88.

## Distinct signed representations

The unsigned permutation representation on unordered pairs has character choose(f,2)+t where f counts fixed vertices and t counts 2-cycles of sigma. The signed skew coordinate representation is wedge² of the permutation representation, character choose(f,2)-t. This is a different linear action; the contrast exactly explains the archive's missing swap bit and is consistent with the score-zero wedge² standard subspace. Neither action alone makes H(T) a character of S_n: H is an invariant function on tournaments.

Archive lenses:
- [Binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md): the signed seam, not just the pair orbit.
- [Ordinal anti-isomorphism spine](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c): named fixed structures versus maximum counts.
- [Corrected skew-residue chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa): sign is an actual closure condition, not a convention.
- Erdős's converse Lefschetz work (recent Slack activity) keeps fixed vertices/midpoints/half-edges separately; the Burnside expansion here measures only the fixed vertex (self-converse class) contribution and resolves its first three non-involution types. It does not claim the Lefschetz expression itself counts classes.

No automorphism-tower halting reduction, exact closed digit formula for A000568, or Chan-Pak proof follows. The exact signed Burnside criterion is the relevant translation to permutation cycle types.

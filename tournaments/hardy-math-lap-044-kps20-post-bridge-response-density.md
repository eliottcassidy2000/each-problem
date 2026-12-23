# KPS S20 continuation: exact fractal response basins and logarithmic density

Source: [THM-5109 section 6](https://github.com/eliottcassidy2000/math/blob/da39e7ec3ab6fdcd18906fcd3292036ca38881dc/05-knowledge/results/kps_s20_dyadic_cones_pillai_20261109/PROOF.md). Its post-bridge sheet has fixed odd c=h_u and odd response R; maps S^j B send R to 2^(j+1)R-c. The predecessor is oddpart(R+c). Its h-coordinate is immaterial for this response-only result.

## Exact basin
Fix odd r>c>0, and allow all nonempty post-bridge words starting at R=r. For total letter cost L (each S or B costs 1), the reachable response set is precisely

D_L = {2^L r - c a : 1≤a<2^L, a odd}.

There are 2^(L-1) such states, all distinct not only within a level but across levels. The sets consist of points at spacing 2c on the interval with continuous endpoints 2^L(r-c),2^L r.

Proof: each binary word of length L has its final bit B and hence its reversed binary integer a odd, so the affine recurrence R'=2R-c b gives this formula, including S transitions off the post-bridge sheet. Conversely every odd a gives exactly one such word. At each post-bridge move, R strictly increases when R>c. The inverse removes a uniquely determined block S^j B: recover R_old=oddpart(R+c), j=v2(R+c)-1, and iterate to r. Uniqueness plus strict increase proves disjointness across all L. For r=c, the initial B is a loop, and after discarding this redundancy the full response basin is exactly the positive odd multiples of c (scale by c and iteratively invert until 1).

## Logarithmic density
Let D=union D_L. Then its logarithmic density among positive integers exists and equals

lim_{X→∞} (sum_{R∈D,R≤X} 1/R)/log X = log(r/(r-c))/(2c log 2).

Each full level contributes (1/(2c)) log(r/(r-c))+O_{r,c}(2^(-L)), by the midpoint Riemann sum of 1/R over its interval. The number of complete levels is log_2 X+O(1); the number of partial levels is O(1). Summing yields the claimed limit, with bounded error in the numerator. Relative to odd integers the logarithmic density is twice this.

Unlike the word-height capacity of the preceding KPS S19 extension, D has NO ordinary natural density for r>c.

For y∈[1,2), X_k=2^k y, the exact limiting phase count is
lim_{k→∞} |D∩[1,X_k]|/X_k =
(1/(2c y)) sum_{j∈Z} length([2^j(r-c),2^j r]∩[0,y]).

Proof: count grid points of each D_L, with error O(1) per active level; set j=L-k, divide by X_k, and extend the negative j tail (geometric). The resulting numerator as a function of y has piecewise-constant slope equal to the number of interval levels covering y; it has jumps at the dyadically rescaled left and right endpoints. They cannot cancel, because equality of a left endpoint and a right endpoint requires r/(r-c) to be a positive integer power of 2, impossible since r is odd and r-c even. A slope change lies in the interior of a fundamental dyadic period (at least one of the two endpoint phases is interior). Accordingly the phase function is nonconstant. Different y give different subsequential densities. At r=c, in contrast, natural density is exactly 1/(2c).

## CRT rail separation
The modulus c witnesses 2^L r mod c. Put g=gcd(r,c), d=ord_(c/g)(2), with d=1 for c/g=1. Levels in the same residue rail are exactly those with equal L mod d. Their intervals have strict separation because 2^d(r-c)≥r, and equality is impossible by oddness of r. Indeed (2^d-1)(r-c) is a positive multiple of c, thus ≥c. This gives a concrete chamber/rail exclusion despite the full lattice predecessor tiling. There are no hidden overlaps in an individual residue rail, even if adjacent levels in different rails overlap as real intervals.

## Verification
For 150 pairs c odd 1..19, r=c+2,c+4,...,c+30, enumerated all 76,650 words of cost L≤9 ending in B by the exact formula, checked no duplicate response across levels, and inverted the actual response to recover r and total length L. All checks pass. The density conclusions are analytic.

## Connections
Fermat S5982's missing digit-count mark can cause output ambiguity; here the post-bridge response itself recovers every block mark and the entire word, unlike the projected H output. S19 exact logarithmic capacity is nonoscillatory because its discarded reversed digits mix with the high endpoint; this response coordinate retains the log-periodic phase. S218 dyadic inverse-totient supplier stream has a related residue-clock reconstruction; S220 prime ribbon lifts distinguish valuation depth from state equality. These are explicit dictionaries, no claim of equal underlying objects.

Scope: exact count and density of the response basin, not of Hamilton path counts; no proof of dyadic re-rooted cone nonchaining or of Chan–Pak. A next test is to use the uniquely recovered words to compare h collision pairs across different response rails.

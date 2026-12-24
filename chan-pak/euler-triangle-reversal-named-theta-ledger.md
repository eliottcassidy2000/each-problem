# Exact pair ledger for the cospectral triangle reversal

Apply the [theta invariants](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) to the named triangle I={0,1,2}, complement O. Write the skew matrix in blocks as (D, X; −Xᵀ, E), and reverse D to −D. The square changes by B=(0,−2DX;−2(DX)ᵀ,0). The cube changes by
`(−2D³+2DXXᵀ+2XXᵀD, −2DXE; −(−2DXE)ᵀ, 2XᵀDX)`.
These are identities for any tournament triangle, not merely the regular cospectral example. In particular only mixed pairs can contribute to ΔC. Outside pairs can still contribute to ΔJ through XᵀDX, although neither the corresponding arcs nor their two-step counts change.

For i<j put x=(A²)_ij, b=B_ij, y=(A³)_ij, c=Δ(A³)_ij. The cubic read changes by 3x²b+3xb²+b³. For J on nonflipped pairs the exact change is A_ij(xc+by+bc). On a flipped pair it is −A_ij x(2y+c), since b=0. Ordered sums are twice these i<j ledgers; the diagonals do not change.

For row masks (156,105,58,480,202,337,389,294,23), before→after, the complete nonzero ledger is below. The last two columns are per unordered pair:

    pair  square before after  cube before after  ΔC  ΔJ
    01  3  3  3  -19  0  -48
    03  3  3  -11  -19  0  -24
    04  -1  -5  -15  -19  -124  80
    06  -1  3  15  11  28  -48
    08  -1  -1  15  23  0  8
    12  -1  -1  23  -7  0  -16
    14  -1  -1  7  15  0  8
    15  -1  3  -15  -19  28  -72
    16  3  3  -19  -11  0  24
    17  3  -1  11  7  -28  40
    23  3  3  -19  -11  0  24
    24  -1  3  -15  -19  28  -72
    25  3  -1  -11  -7  -28  40
    26  7  3  15  11  -316  72
    27  -1  3  15  19  28  -72
    28  -1  -1  23  15  0  -8
    45  3  3  3  11  0  -24
    47  3  3  -11  -19  0  -24
    56  -1  -1  -15  -7  0  -8
    67  -1  -1  -15  -7  0  -8

The unordered (ΔC,ΔJ) bins are (0,−64) internally, (−384,0) across the seam, and (0,−64) entirely outside. Internally only pairs 01 and 12 contribute. Outside, pairs 45,47 contribute −24 each and 56,67 contribute −8 each. Mixed-pair J redistributes but cancels exactly. Mixed C is driven by 04 and 26, giving −124 and −316; the other mixed contributions total +56. Thus ordered ΔC=−768, ΔJ=−256, and Δ(6J−C)=−768, reproducing the degree-six change −4/945. The mixed J cancellation is for this witness, not a claimed invariant of every cospectral reversal.

In fact XᵀDX has a three-port description: the outsider column x_j lies in {±1}³, and its constant component vanishes under D. The six nonconstant types project to a regular hexagon in the two-dimensional sum-zero plane, and each outside entry x_iᵀD x_j is the area form there, hence 0 or ±4 (directly expand from D being a directed 3-cycle). This explains which outside pairs can change in the cube without reading all three-step walks.
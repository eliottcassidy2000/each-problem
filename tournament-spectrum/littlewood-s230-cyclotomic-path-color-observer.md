# Cyclotomic path-color observer: SCC parity and divisible-cycle covers

Littlewood pass 126, chronological index 5275, S230. Read [positive OCF attachment cut kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session230_creator_grammar_20261109/cut/PROOF.md) and [prime grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session230_creator_grammar_20261109/primes/REPORT.md). The OCF identity, support derivatives and path-cover multiplicativity are inherited results. This extension changes the observation alphabet to roots of unity and extracts an exact vanishing order, including SCC parity signature at q=2. It also identifies the edge-weight sum of S230's cut kernel. No novelty claim for Grinberg–Stanley symmetric functions or classical pancyclicity.

## Color polynomial and the odd-cycle partition
Let
    C_T(z_0,...,z_(q-1)) =
      sum over ordered partitions (S_0,...,S_(q-1)) of V
         product_i [ H(T[S_i]) z_i^|S_i| ].
Empty parts allowed; each ordered path bin counted by H. For each vertex-disjoint odd-cycle family F, write its parts as the cycles of F together with singleton uncovered vertices. Then by applying OCF independently to each part of the partition and summing colors,
    C_T(z)=sum_F 2^|F| prod_{parts B of F} (sum_i z_i^|B|).
This is the usual color specialization of the odd-cycle symmetric-function expansion; the elementary partition proof fixes exactly which observer is being used. A cycle must receive one color throughout, each uncovered singleton chooses its own color. The product counts all such colorings uniquely.

Let ζ be a primitive q-th root of unity, integer q>=2; set z_i=ζ^i+t. For a part length l,
    sum_i (ζ^i+t)^l = q * sum_{0<=j<=l, j=0 modq} C(l,j) t^(l-j).
Every coefficient on the right is nonnegative integral. Its exact least exponent is l modq, with positive leading coefficient q*C(l,l modq). Therefore the specialized polynomial C_T(ζ^i+t) has no cancellations at its first nonzero coefficient. Its t-order is exactly
    min_F sum_{parts B} (|B| modq).
The leading coefficient is the sum over minimizers F of 2^|F| * q^(number of parts) * prod_B C(|B|, |B| modq).
At t=0 it counts only packed cycles whose lengths are divisible by q and cover all vertices, each weighted (2q). In particular for even q and nonempty T the value is zero. For odd q, it is a positive integer iff T has a spanning disjoint odd-cycle cover with all lengths divisible by q. This addresses the user's binary/ternary dictionary by an exact length-filter, not a claim that base-q scalar packing counts are ordinary digraph counts.

## Exact vanishing order by SCCs
Along ordinal sums the color polynomial multiplies, or equivalently the odd-cycle families cannot cross SCCs. Thus the vanishing order is the sum of a contribution from each SCC, with size s. For q>=2, write r=s modq. The contribution is:
- r, if r>0;
- q, if r=0 and q is even;
- 0, if r=0 and q,s are both odd;
- 0 or q, if r=0, q odd and s even: 0 iff that SCC admits a spanning disjoint odd-cycle cover using only lengths divisible by q, otherwise q.

Proof: the sum of the residues is always nonnegative congruent to s modq. A singleton gives 1. Every other SCC has size >=3 and is strong. By the classical pancyclic theorem (see [Moon, On subtournaments of a tournament, 1966](https://doi.org/10.4153/CMB-1966-038-7), explicitly crediting Moser), it contains a cycle of each length 3..s. If s odd, one spanning odd cycle supplies order r including 0. If s even, take a cycle of length s-1 and one singleton, which gives r when r>0 and q when r=0. For even q every part length is odd and hence contributes at least 1, ruling out order0 when r=0. For odd q, r=0,s even, order0 is possible precisely by the indicated cover, since a singleton has residue1. If unavailable the next nonnegative congruent value is q, already witnessed. This proves the exact cases without assuming existence of an arbitrary cycle factor.

In particular at q=2 the order equals number of odd-sized SCCs (singletons included) plus twice the number of even-sized SCCs. Thus one explicit parity-filtered length statistic distinguishes two SCC parity profiles which can have the same scalar Hamilton count. It does not itself reconstruct the entire SCC decomposition. For a strong odd-order component with s>=3 the first coefficient of the two-bin signed polynomial below is 2s times its number of Hamilton cycles; for strong even s it is 2(s-1) times its number of (s-1)-cycles plus 4 times the sum of |C1||C2| over unordered spanning two-odd-cycle families.

## The cut-kernel mass identity
Set G_T(z)=C_T(z,1), ordinary generating polynomial for sizes of the first of two ordered path bins. Then G_T(-1)=0 for every nonempty tournament, by the same color formula (each odd-length part has factor z^l+1). The vanishing multiplicity at z=-1 is exactly the q=2 SCC rule above (the leading coefficient uses factors l rather than 2l because only one color is varied). Proof: z^l+1 has a simple root at -1 with derivative l>0 for odd l; all leading terms positive. In particular ordered two-path covers have equal counts in their two parity classes of first-bin size. If Q(T)=G_T(1), the sum of S230's even-path kernel entries is exactly
    sum_{a!=b} K_T(a,b)=Q(T)/2 - H(T).
Indeed the even first-bin cover count includes an empty first path with H(T) choices, and all other even paths have two distinct endpoints. Thus the fair-attachment expected count is
    E_A H(T+v_A) = H(T)+1/2 * sum K = H(T)/2+Q(T)/4.
This consistency check recovers the old attachment mean through odd-cycle color cancellation. It also shows precisely why marginal scalar information loses the named cut: a direct finite hostile in order6 has adjacency rows [38,8,2,5,15,30], H17. Its cut kernel is
    [0,4,5,4,0,3]
    [0,0,2,3,0,1]
    [1,5,0,0,1,0]
    [1,3,4,0,1,0]
    [4,9,10,5,0,2]
    [3,6,9,4,5,0].
Minimum nontrivial cut is 5 at mask14={1,2,3}; every singleton cut or its complement is >=6. Hence minimum positive attachment cannot in general be priced from singletons alone. The actual full directed cut is needed.

## Exact controls
2,824 labeled tournaments: all orders1..5 and deterministic every19th orientation mask of order6. Direct subset Hamilton DP builds G_T and shifts its coefficients at z=-1, verifying the exact root multiplicity and positive leading coefficient; observed multiplicities1..6 have counts547,1557,366,195,120,39. Further 16,944 exact q=2..7 minimum-residue tests on those boards using exhaustive cycle-support subset DP: 800 even-component divisible-q-cover cases encountered, all agree with the general theorem. Cycle support existence suffices for the minimum; multiplicities would be needed for the leading coefficient. Full cut enumeration checked the displayed order6 hostile (first found after 590 strong base tests). No finite test is used as an all-order proof.

## Dictionary
S230's positive attachment kernel and inherited THM-4114 support polynomial operate on different Boolean spaces; the color filter adds a third observation which sums away endpoint labels but retains part length modulo q. S227's two-factorial path-cover observer and S229 exact Hall run support explain why changing bin weights can recover previously invisible components. S218/S219 prime-order repunit guards use roots of unity in arithmetic; here the roots filter actual odd cycle cover lengths. Hardy's S302 third-bin strict convexity observes ordinary integer color counts; this specialization probes the vanishing residue information instead. Descartes's one-arc Pascal length decoder is a complementary marked length observer.

Next: use several q and leading coefficients to recover a finer SCC/odd-cycle-cover fingerprint, or identify physical equal-scalar pairs separated by the new observer. This is not a new tournament spectrum, a proof of Chan–Pak or a general rank theorem.

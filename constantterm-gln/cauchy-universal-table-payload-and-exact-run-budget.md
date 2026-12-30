# GLn source audit: canonical universal-table payload, exact run size, and degree tariff

Pinned upstream source 9924a353b78b2920c20fdf585ae0e302d6206451. Read the complete actual [UniversalSystem/Description.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/UniversalSystem/Description.lean), [System.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/UniversalSystem/System.lean), [Runs.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/UniversalSystem/Runs.lean) and [Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/UniversalSystem/Main.lean). These are mathematical deductions from those four modules, not a compiled Lean patch, not a complete repository audit, not an independent proof of Seed.claim or RH.

## Exact cardinality of the canonical semantic table

Put N=2^h, h>=25. System.field uses 3h-bit slots indexed by 8j+c, after the low h-bit row index. Description.exists_fields allocates 8h slots, a nominal 24h² bits, plus the row index. But Description.exists_table needs only:
- valid indicator and degree d<=3;
- a list of d ordered ports, each a word <2^(3h) and Boolean side;
- h signed count coordinates in [-N,N] for a valid tile;
- the same shared h-coordinate start vector on every row.
Unused fields can be chosen zero; for invalid rows choose empty list and zero count. Positive/negative fields are the unique canonical split of each signed count. The existence lemma permits arbitrary port lists satisfying these bounds, not necessarily globally realizable surface pieces.

Define W=(2N+1)^h and Q=2^(3h+1). The *canonical table bank* has exactly

W · (1 + W (1+Q+Q²+Q³))^N

possibilities. There are W choices for start; independently each named row is invalid (one canonical payload) or has one count vector and an ordered port list of length 0 through 3. Distinct payloads yield distinct canonical source words, by field extraction and the fixed row index. Conversely choose the required field values as in exists_table. Each individual signed counter vector has a minimal fixed-width code of h²+h+1 bits; each row-specific payload has minimal fixed-width capacity h²+10h+4 bits. Indeed log₂W is strictly between h²+h and h²+h+1; and 1+WΣQ^d is strictly between 2^(h²+10h+3) and 2^(h²+10h+4). For the upper bound, use (1+1/(2N))^h<=1/(1−h/(2N))<=4/3, (ΣQ^d)/Q³<1/(1−1/Q)<4/3, and the extra 1 is negligible even at h=25. Exact lower bounds come from the highest-degree term. Hence an enumerative header can store the common start once plus at most N(h²+10h+4) row bits, then deterministically inflate the original source words. No image benchmarks or entropy assumptions are involved.

Description.enc also has only N(7N+1) possible encoded global labels if name e<=3N, since each of the two (i,k,y) categories has 2N choices per i and the third has at most 3N+1. A port includes one Boolean side. This supplies an even smaller upper bound on actual enc-based tile payloads than the general exists_table bank; not every such label list is a genuine surface piece.

Important scope: System.inputWord and nodePorts read the actual original h³ binary sites. The semantic header must be inflated to those exact source words. It is not legitimate to replace the physical bits by the shorter header, and the general UniversalClaim Fits condition still ranges over arbitrary codes. This compression by itself does not reduce the final polynomial exponent.

## Exact run size and incidence budget

Runs.ends X is the union of the selected placements map X and the N mandatory terminal markers at position N. Uses.spec makes the two sets disjoint, since placements have position <N. System.input_mod shows the table has exactly N distinct rows. Runs.image_run recovers (row,node) from each item, so the ends→run map is injective even before applying the cardinal bound. Therefore the existing Runs.card_run inequality is exactly an equality:

#(U.run X) = #X + N.

Moreover System.item.deg = tileDeg+2, with tileDeg=0 on the N terminals and d(t)<=3 on selected placements. By Runs.sum_run, the exact incidence charge is

sum_(a in U.run X) item.deg(a) = 2N + Σ_(t in X)(2+d(t)) <= 2N + 5#X.

When the source surface Size bound gives #X<=NV, this is N(2+5V), improving the Main.universalClaim line's 6N(V+1). It needs no change to the actual bijection or weight/tally identity. The all-degree-three selected case attains this structural coefficient, and every terminal always costs two. The global node contributions h³+2 are separate, so this is an exact item-budget sharpening rather than a claimed final exponent improvement.

For the generic item labels, System.item packs (u,p,i) in row-high and two 3h-bit positions. Under valid, u<2^(h³), p<=i<=N. The exact largest key is (2^(h³)-1)2^(6h)+N·2^(3h)+N. It is attained using the terminal with prev=node=N (valid regardless of any tile flag). Thus exact worst-case key width is h³+6h bits, and link labels at n<=N+1 have width at most h³+3h+1. Main uses h⁴ as a convenient uniform exponent; these finer bit widths do not establish Fits at exponent 3 because the extra packed endpoint fields exist.

## Three archive bridges

- [Sector-vector realizability](https://github.com/eliottcassidy2000/math/commit/75d9e2967eaf1f310ddc2473719195357bb6c3fb) separates freely realizable local data from actual simultaneous global constraints. The canonical payload count is for the free local table, not the surface realization.
- [Additive-circuit fold vs hidden gap](https://github.com/eliottcassidy2000/math/commit/e49412ee9ccfa5709d444f5d70da55d3b0b06524) isolates which marked variable makes the obstruction; here the node input bits must remain physically named even after compressing their description.
- [Top-character relation height](https://github.com/eliottcassidy2000/math/commit/00aa8431aad7daa3ae1047d6bbc2d1972b2f4e33) distinguishes raw magnitude from actual resource. The explicit degree sum charges actual tile ports, rather than maximum degree for every sentinel.

The peer's [boundary-history dictionary compression](https://github.com/eliottcassidy2000/each-problem/commit/031741292261004753b70c99e27780c8f375b877) is complementary: it compresses an upstream piece description; this note compresses the universal table payload while respecting its exact physical inflation and item-run cardinality. A next proof target is a changed compiler that operates directly on canonical fields while feeding the same named input leg bits as the original program.

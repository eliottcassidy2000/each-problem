# S133 — Second core floor, exact near-floor polynomial degree and converse fibers

Source [S133 core reduction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session133_fractran_spectrum_refinement_20261101/core_reduction/THEORY.md). Credit its exact minimum g(N), singleton-SCC deletion, Busch's strong minimum and the inherited forbidden 7/21 theorem. This is a different question from global attainment: for a fixed reduced core order, classify the next Hamilton count and all bounded multiplicative windows above the minimum.

Write H for the number of directed Hamilton paths. Core means no singleton SCC. Let N=3u+r, r∈{0,1,2}, N≥6. Archive: g(N)=3^u,5·3^(u−1),25·3^(u−2) respectively. Let h_2(N) be the second distinct achievable H over cores of size N. Then

    h_2(N)/g(N) =
      27/25, r=2;
      125/81, r=0 or 1 and N≥12+4r;
      5/3, r=0 or 1 and N<12+4r.

Every second-floor component multiset is classified below. These are universal in N, not just a small-order spectrum census.

## 1. Normalized component tariffs

The order of SCCs is intrinsic and H multiplies across them. A directed triangle has normalized tariff H/3^(3/3)=1. For a nontriangle SCC write w=H/3^(s/3), s its order. Define

    A=5/3^(4/3), B=9/3^(5/3), C=5/3.

By Busch's strong minimum, for each residue of s modulo3 the smallest nontriangle tariff is A (size4), B (size5), or C (size6), respectively, and all larger sizes of the same residue cost at least 5/3 times as much for every extra3 vertices. In particular 1<A<B<C and C/A < (B/A)^2.

For k≥1 nontriangle blocks, target residue r, the least normalized tariff over all possible core orders with that residue and k blocks is exactly

    A^k · L((r−k) mod3),   L(0)=1, L(1)=B/A, L(2)=C/A.

Proof: replace each component by its smallest-size residue-minimizer. Relative to all size4 blocks, a size5 changes residue by1, with cost B/A>1; a size6 changes residue by2, cost C/A>B/A. To achieve residue1 at least one nonzero change is necessary and one size5 realizes the cheapest. For residue2, either a size6 occurs or at least two size5 blocks are necessary, and one size6 is cheaper. All choices are attained for k≥1 by Busch extremizers, and triangle padding realizes every sufficiently large N in the prescribed residue.

Consequently a single integer k and a three-case tariff price the exact leading *dimension* of a fixed-width near-floor window.

## 2. Second distinct value and equality

Normalize by 3^(N/3); baseline is A^r. All 3/4-only words have w=A^b with b≡r mod3; next b=r+3 costs factor A³=125/81 and requires N≥4(r+3)=12+4r. These are actual words.

Any component of size≥6 has w≥C; if residue1 its least tariff is AC at size7, if residue2 it is BC at size8. If the target residue is 0 or1, a size6 must be accompanied by no extra residue (r0) or at least tariff A (r1); a size7 already costs AC, and further residue correction cannot reduce cost. For a size5, the other nontriangle components must provide residual residue1 at r0 or residue2 at r1. Their minimum tariffs are A or A² respectively (A²<B). The resulting cost is AB=C and A²B=AC. Thus any core with a size≥5 costs at least C·A^r for r=0,1. Equality:
- r0: a single minimum-H size6, or minimum size5 together with one size4; all others triangles.
- r1: single minimum size7, minimum size6 together with one size4, or minimum size5 together with two size4; all others triangles.

Those minima are all attainable when their sizes fit, and size6 (r0) or size7 (r1) always fits the indicated N. For r0/r1, C=5/3>125/81, proving the first alternatives and classification.

For r2, the next 3/4-only possibility costs A^5>B; any size≥6 costs C>B, and any size5 costs at least B, with equality only for a single minimum size5 and all others triangles. B/A²=27/25 and N≥8 fits. Thus second-floor equality at r2 consists of one of the two strong order5 H9 classes (canonical masks8,10) and t=(N−5)/3 triangles. Exact count of unlabelled second-floor cores is 2(t+1)=2(N−2)/3. At r0/r1, when extra4 blocks fit, the count is binom(a+b,b), b=r+3,a=(N−4b)/3, and equalities are only these 3/4 words.

For the five smaller exceptional orders N=6,7,9,10,13, the component multiset options are exactly the C·A^r equality shapes above after discarding shapes too large. No classification of minimum strong6/7 is required for the stated value or component-size characterization; count them using their actual minimum-class inventories if desired.

## 3. Every fixed-ratio near-floor window is eventually polynomial

Fix R≥1, residue r. Retain all isomorphism classes of nontriangle strong components with normalized weight at most R A^r. This is finite: each costs ≥A>1, and at order s the tariff grows at least geometrically by factor5/3 per three added vertices. Define a **defect multiset** of these components with multiplicities m_i, size s=Σm_i s_i, k=Σm_i, product w=∏w_i^m_i. Accept iff s≡r mod3 and w≤R A^r. There are finitely many accepted multisets. For N≥s each contributes

    (t+k)!/(t!∏m_i!), t=(N−s)/3,

actual distinct ordered SCC words, all with H≤R g(N). Conversely every near-floor core has one of these exact defect multisets, by multiplicativity. Therefore for sufficiently large N in residue r, the number of unlabelled cores in the window is a polynomial in u=(N−r)/3, with positive leading coefficients. Its **exact degree** is the maximum k≥0 for which

    k=0 is permitted iff r=0;
    k≥1 is permitted iff A^k L((r−k) mod3)≤R A^r.

Proof of degree: upper follows from the finite multiset decomposition; lower follows from the exact minimal k-block tariff in §1 and arbitrary triangle padding. At R=1 this recovers degree r and the archived extremizer counts. No small hidden strong component can change this degree without paying one of the three tariffs.

## 4. Converse-fixed near-floor cores: exact second layer

A core's SCC word is self-converse iff it equals its reversal with each component replaced by its converse class. For each accepted multiset require m_i=m_(i*) for nonself-converse pairs, and at most one odd multiplicity among the self-converse types including the t triangle copies. If these tests pass, the unique central SCC is the odd type (if any). Write L=floor((t+k)/2). The exact number of self-converse SCC words for this multiset equals

    L! · ∏_{nonself pairs i,i*} 2^(m_i)
    / [ floor(t/2)! · ∏_{self nontriangle i} floor(m_i/2)! · ∏_{nonself pairs i,i*} m_i! ].

To prove, count the first L sites. Self-converse types occupy half their multiplicity rounded down. Each nonself pair occupies m_i of the half sites, with either label independently on each site; the other half is forced. Thus the formula is exact even when a pair permits several different alignments. In each residue modulo6 the self-converse window count is consequently eventually polynomial, degree at most floor(k_max/2), with individually computable leading terms. The parity of t matters. For the second floor at r2, the two strong5 H9 classes are self-converse; the lone size5 must be central, hence exactly two self-converse cores when t even, zero when t odd. The overall second-floor core count grows linearly, while this fixed-converse subsequence stays bounded.

For r0/r1 second floor in the 3/4-only range, all component types are self-converse. With a,b as above, the palindrome count is zero if both a,b odd, else binom(floor((a+b)/2),floor(b/2)). This illustrates the archive's odd/even split as an exact fiber count.

## 5. Verification and joins

Independent relaxed DP through N=800 (795 orders N≥6): at every strong size use the true minimum f(s) (attained), with an additional relaxed second-option f(s)+2 for s≥5. Keep the two smallest distinct products across every ordered component partition; positivity means no larger prefix product can alter the first two. Every second-floor formula above agrees. Since the relaxed options can only underestimate genuine second values and the displayed witnesses attain the claimed floor, this is a useful finite control; the all-order proof is symbolic. Full order5 enumeration (1024 orientations, all label permutations) recovers 240 labeled strong H9 tournaments in two classes (canonical min upper-triangle masks8,10); both self-converse by archived S130 reflection atlas. Small ordered floors: 9→15, 15→25, 25→27, 27→45, 45→75, 75→81, 81→125, 135→225, 225→243, 243→375,405→625 at N6..16.

Three archive joins:
- S133 exact kernel floor / S124 strict component insertion: replacing singleton padding by triangle padding preserves a different normalized quantity, the correct degree scale for the near-floor count.
- S98 rare cyclic modules: ordered placements yield exact polynomial order, while the defect types are finite and intrinsically marked.
- S132 half-order fold: a reversal-compatible component multiset is not the same as arbitrary padding. Its half-word polynomial explains part of the disparity between raw and self-converse counts, now at fixed core order and bounded normalized H.

Peer [S203 growing-defect capacity](https://github.com/eliottcassidy2000/each-problem/commit/855812398dd1502cc86e34a670aed0cd4c56aa16) also bounds the interacting core before ordering residual marks. Here fixed multiplicative H/g budget reduces the problem to a finite bank and yields an exact polynomial degree, rather than growth upper bound. Peer S231's representation capacity cautions that count of core classes is not count of distinct H values: many padding configurations share the same H. No general Chan–Pak existence claim.

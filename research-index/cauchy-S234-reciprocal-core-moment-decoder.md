# S234 continuation: two moments reconstruct the H=7/21 reciprocal-core quotient

Status: exact restricted all-order theorem, using the archived independently audited finite core classification. Not a proof of the unrestricted Chan–Pak conjecture.

Source: [S234 README](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session234_digraphs_20261109/README.md), [proofs](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session234_digraphs_20261109/PROOFS.md), and its census/results.json, census/classes6.json, census/strong_h3.json. Hadamard's independently recovered classification is credited (each-problem commit 3e800ab0036673344c62b3b3b2b75305272c95db). The refinement here concerns a compressed observer of the core quotient, not reclassifying the graphs.

## The observer

For a loopless semicomplete D with b digons, independently resolve each digon in one uniformly random direction to obtain a tournament R. Write X=H(R), and M_j=sum_R H(R)^j (sum over the 2^b labelled resolution choices, NOT tournament-isomorphism classes). Keep (E X, E X²), or equivalently mean and variance. Delete singleton SCCs and identify each remaining strong SCC independently with its converse; also forget their order. This gives the *unordered converse-core multiset*, not the full graph.

**Theorem.** On H(D)=7 there are precisely two possible core multisets; on H(D)=21 there are precisely 21. The first two moments distinguish all the multisets within each fixed H, even when b and original order n are not provided. One moment is insufficient at H=21 (only 16 distinct means); two moments are minimal among initial moment segments. Every pair of distinct core multisets is also distinguishable by the entire resolution histogram, but that much data is unnecessary. The observer cannot recover singleton placement, component order, or which member of a converse pair is present, at any order.

Proof: in semicomplete D the SCC condensation is a chain, hence Hamilton paths multiply. All digons are internal; resolution may split a strong core but all cross-component arcs remain forward. Thus the random X for D is the product of independent X_i for its nontrivial SCCs. Converse and singleton padding leave each law unchanged. Apply the source classification: H7 has three strong order-four cores; H21 either a single strong order-five/six core (16+16), or one order-four H7 core and one order-three H3 core (3×2 choices ignoring order). Directly enumerating all arc resolutions and permutations gives the table below. In each group with equal moment pair, the representatives are either equal or converses *within each core*: this was checked via all vertex permutations, not inferred merely from equal counts. The normalized pair entries for all 21 rows are distinct. Each row is attained by its displayed core(s); arbitrary singleton padding preserves the pair. For H7 the two unnormalized pairs are (14,60) and (12,44), both b=2, from resolution histograms (1,3,5,5) and (1,3,3,5). (Check: 1+9+25+25=60 and 1+9+9+25=44.) For H21 the mean 11 occurs for three different rows, including two order-five cores, so even knowing n,b cannot repair a mean-only observer.

The exact H21 table stores raw moments; divide both by 2^b. Order counts only nontrivial vertices. '+' denotes independent components; the order of the two factors is immaterial. Multiplicity counts source isomorphism classes before collapsing individual converses, and before ordering or adding singleton gaps.

| core order | b | M1 | M2 | multiplicity | representative (rows separated by /) |
|---:|---:|---:|---:|---:|---|
| 5 | 2 | 44 | 492 | 2 | `01100/00111/01011/11001/10000` |
| 5 | 2 | 44 | 540 | 2 | `01100/10110/10011/10001/11000` |
| 5 | 2 | 48 | 596 | 1 | `01110/00110/01011/10001/11000` |
| 5 | 2 | 52 | 684 | 1 | `00110/10110/01011/10001/11000` |
| 5 | 3 | 52 | 456 | 2 | `00111/10111/01011/01001/10000` |
| 5 | 3 | 58 | 600 | 2 | `01111/00101/01011/11001/10000` |
| 5 | 3 | 62 | 656 | 2 | `01111/10101/01011/01001/10000` |
| 5 | 3 | 68 | 728 | 2 | `01111/10101/10011/01001/10000` |
| 5 | 3 | 84 | 984 | 2 | `01110/10101/10011/11001/10000` |
| 6 | 1 | 36 | 650 | 2 | `011110/001111/000111/100011/000001/100000` |
| 6 | 2 | 38 | 460 | 2 | `000110/101011/110111/110011/000001/100000` |
| 6 | 2 | 42 | 676 | 2 | `011111/001111/000111/100011/000001/100000` |
| 6 | 2 | 44 | 604 | 2 | `001010/101011/110111/110011/000001/100000` |
| 6 | 2 | 46 | 676 | 2 | `011010/101111/100111/100011/000001/100000` |
| 6 | 3 | 50 | 504 | 2 | `000111/101011/110111/110011/000001/100000` |
| 6 | 3 | 58 | 664 | 2 | `001011/101011/110111/110011/000001/100000` |
| 6 | 3 | 60 | 736 | 2 | `011011/101111/100111/100011/000001/100000` |
| 7 | 2 | 36 | 396 | 1 | `0011/1011/0101/1000+010/001/100` |
| 7 | 2 | 42 | 540 | 2 | `0110/1011/1001/1000+010/001/100` |
| 7 | 3 | 48 | 440 | 1 | `0011/1011/0101/1000+010/101/100` |
| 7 | 3 | 56 | 600 | 2 | `0110/1011/1001/1000+010/101/100` |

## Converse census and physical information

There is exactly one self-converse H7 strong core and exactly two self-converse H21 strong cores, both of order five; all order-six H21 strong cores form eight converse pairs. Two nontrivial components of orders four and three cannot make a self-converse chain (reversal exchanges the unequal end cores). A single core padded with a singleton chain is self-converse exactly when that core is self-converse and the two padding lengths agree. Thus the number of self-converse H7 classes at order n≥4 is 1 for even n and 0 for odd n; for H21 at n≥5 it is 2 for odd n and 0 for even n. If A_h(n) denotes the source class census, the converse-merged class census is (A_h(n)+SC_h(n))/2. This is a core-quotient count; it does not claim that moments reconstruct individual padded classes.

Refinement of the weighted path identity: W_D(t)=sum_P t^{d(P)}, where d(P) counts digons actually traversed, satisfies E X=W_D(1/2). This follows because every path uses each unordered pair at most once, hence each digon along it independently survives with probability 1/2. The first moment ignores correlation among paths: two paths sharing an oppositely oriented digon have joint survival zero, otherwise joint survival 2^{-number of distinct digons used}. Consequently EX² is an exact overlapping-path read, rather than a second independent draw of the first moment. E X alone confuses the two five-vertex rows of b=2 and M1=44, even though their weighted path polynomials are identical (3+14t+4t²); the second moment resolves the difference. This is a concrete reason to retain paired path information in the tournament metagraph.

## Replay
Read the three source JSON files at the pinned revision. Extract the two strong H3 matrices, the three order-four H7 matrices, the sixteen order-five H21 matrices, and the sixteen strong H21 records in classes6.json. For each matrix:
1. List reciprocals (i,j) for i<j with Aij=Aji=1.
2. For every binary vector on those pairs clear one arc of each; count permutations p with all A[p_i,p_(i+1)]=1.
3. Accumulate histogram, M1, M2; for every permutation q of the vertices test A[q_i,q_j]=A[j,i] for self-converse and compare two matrices similarly for converse equivalence.
4. For each of the six H7×H3 combinations multiply the moments, convolve the histograms multiplicatively; compare core classes after independent converse. Verify 21 distinct normalized moment pairs over all H21 combinations, 16 distinct means; confirm H7 has two pairs. Each moment test uses integer sums and division by powers of two. Finite checks: all 37 source core representatives, six product pairs, all their resolutions, and vertex permutations for the core converse census.

Archive links: S89's two-matrix interpolation motivates keeping pair correlation; KPS S18's multi-mark valuation budgets distinguish physical arc intersections from scalar counts; S232's diagonal code quotient suggests decoding only the quotient justified by the observer. Peer Hadamard S5927 (77cefcc7f21441eca655302c1dfb5d44b45e9434) similarly retains paired path variance. This is an exact small-target instance of that principle. General bounded H gives a finite core grammar but does not automatically give moment separation or a uniform moment budget. 

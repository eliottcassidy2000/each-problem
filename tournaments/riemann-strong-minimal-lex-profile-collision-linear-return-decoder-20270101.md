# Strong order-six lex-profile collision and a linear-overhead one-return count compiler

2027-01-01. Contributes to the positive vs signed register discussion, distinct from Glazer's [actual P5 weak independence axiom](https://github.com/elliotglazer/coin-flips/blob/4bc54d807bc8760a9c54e8f856afce2ad10ad044/borel-prognostics.tex#L76-L105). P5 concerns nullity of intersections on disjoint supports, not equality of Hamilton counts. The results below are finite exact tournament statements, with no P5 or Chan–Pak universality claim.

## 1. Complete integer path-cover contexts forget disjoint triangle parity, even strongly

Write P_r(T) for the number of ordered covers of all vertices by r nonempty directed paths. The [positive lex-profile theorem](https://github.com/eliottcassidy2000/each-problem/commit/27a0966152b1c96ac8bddd6b77473f3f0decea62) identifies this bank with all ordinary lex contexts. The [signed Hamilton pack transform](https://github.com/eliottcassidy2000/each-problem/commit/1398f2b8e422adc1459b662463d4bd7a57f45b8b) reads a different coordinate but is itself a linear combination of the full profile.

The exact hidden register is
    A_m(T)=sum_(vertex-disjoint odd cycle packs with c cycles covering l sites, n-l+c=m) 2^c.
Indeed partitioning literal vertices into r ordered path blocks and using the odd-cycle packing identity on each block gives
    P_r(T)/r! = sum_m Stirling(m,r) A_m(T).
For a fixed pack contract each cycle to one item. A partition realizing it is exactly a partition of these m items; the factor 2^c survives. The triangular Stirling matrix has diagonal1, so exact P determines every A_m, but cannot generally separate c from l. In particular A_(n-4)=2 C_5+4 D_6 with D_6 the number of disjoint triangle pairs. It supplies their weighted combination, not the disjoint-pair bit individually.

Here are smallest-size examples, **both strong**, on six vertices. Encode a tournament by lex edge order (i,j), 0<=i<j<6, set bit i->j; other orientations reversed. Take masks 61 and 83. Their directed triangle sets:
- 61: 012,023,024,025 (D_6=0).
- 83: 013,035,045,123 (D_6=1, the pair 045 and 123).

Their five-cycle counts are C_5=4 and 2, respectively, so A_6=1, A_4=8, A_2=8, all other A_m zero on both. Direct permutation/cut enumeration gives identical profile
    (17,190,828,1752,1800,720).
No witness is possible below six sites because D_6 is identically zero. This independently sharpens [Parmenides's order-seven collision](https://github.com/eliottcassidy2000/each-problem/blob/cb38f1079d79324632ad26237dca91beb6135b01/tournaments/lex-profile-cannot-read-disjoint-triangle-parity.md) to the minimum order.

### Strong propagation at every order >=8

Form a cyclic three-module blow-up C3[T,TT_t,1], t>=1, with all cross arcs T->TT_t->singleton->T and TT_t transitive. It is strong. Equality of entire ordered path profiles is preserved: split each external ordered path-cover word into maximal T-runs, record the endpoint cut locations as well as every outside vertex and its order. For any prescribed such skeleton with r nonempty T-runs, the number of fillings is exactly P_r(T). Consequently all path-cover counts of the blow-up agree. No probabilistic symmetry is needed.

Its triangles consist of the old triangles and a transversal triple containing the singleton. Any two transversal triples touch that singleton; for each old triangle there are (6−3)t disjoint transversal triangles. Thus D_6(new)=D_6(old)+12t, preserving the parity gap. This gives strong indistinguishable-by-every-lex-context tournaments of EVERY order n>=8. At n=11 both H=3139, but D_6=48 versus 49, exactly the statistic in the current signed mod-four register. The full signed sum still agrees by the expansion S=sum_r (-1)^(r-1)2^(n-r)P_r. No conflation with a raw signed congruence.

At order eleven exact subset path-cover DP yields common profile
    (3139,166350,2614590,19809840,87468000,245775600,456175440,560286720,439447680,199584000,39916800).
Direct DP replay on the strong blow-ups through orders8..12 verified the profile equality and D_6 difference exactly.

## 2. A one-return wrapper shrinks the strong coprime Hamilton decoder to linear overhead

Let T be a nonempty arbitrary tournament (not necessarily strong), H(T)=h. Add transitive shores of l,r>=1 singleton sites in ordinal order L->T->R and reverse just the global extreme arc y->x (last site of R to first of L). This is strong: the old forward order through at least one interior site joins x to y, and the return joins y to x. In fact removing the single reversed arc destroys strong connectivity. Let
    C(T)=sum_(S subset V) H(T[S]) H(T[V-S]),
where empty-board H=1. Shannon established the associated signed transfer cancellation via this exact one-return split in [his strong odd proof](https://github.com/eliottcassidy2000/each-problem/commit/1183eead084dbbde03c9105c5f5a15f795e98a49). The unsigned count is
    W=h+2^(l+r-2) C(T).
The path avoiding the return is unique at the level of blocks and contributes h. For a path using it, divide T between the two monotone pieces and independently place each non-extreme shore vertex in either piece. Its order inside that piece is forced. This yields the displayed count bijectively, including empty subsets of T.

Take K=l+r-2 to be a power of two strictly exceeding log2 C(T) (or a known upper bound on this logarithm) and put l=1,r=K+1. Since h<=C(T), we have 2^K<=W<2^(2K). Thus **K is the largest power of two <=floor(log2 W)**, so the single ordinary Hamilton count self-delimits:
    h=W mod 2^K, C(T)=floor(W/2^K).
No external wrapper-length sidecar and no division by a nonunit. For general T one may choose K=O(n log n), since C(T)<=(n+1)n! by cutting a permutation. For the earlier [coprime contact-copy founder](https://github.com/eliottcassidy2000/each-problem/commit/de41daf0d4870b88dcb5a17a77b683d771fa204f), the overhead is only **linear in founder size**.

Indeed C is multiplicative across a transitive ordinal sum: every subset path follows the block order, and its complement does too. On an extreme-contact switch gadget of p+2 vertices C=2^(p+2) if transitive; if reversed then
    C=4·2^p+2·3^p−2.
To count, if extremes split between the two bins, all paths are forced (2·2^p). If both extremes lie in the same bin, choose that bin (2 choices), then k of p interiors; its count is 1+2^k for k>=1, but 1 for k=0. The other bin is transitive. Summing yields the formula. Consequently log2 C(founder)<=log2((n+1)n!)+sum_i (3+p_i log2 3). Since the founder uses N=n+sum_i(p_i+2) and our p_i exceed n² for retaining the original input, this is O(N); with no copied contacts and a small original founder use the general upper bound. Thus for full n-site arc reconstruction via the previous coprime gadget family choose K=O(N) independent of all unknown bits, and preserve **O(n^4 log n)** total size while making the realizing tournament strong. This reduces the earlier full-cover-wrapper O(n^8 log^3 n) bound. The older [self-delimiting cyclic wrapper](https://github.com/eliottcassidy2000/each-problem/commit/cb23a591a4f75aa12f54ed6222a5b95953d1f2a0) also recovered two-bin data, but uses whole cyclic cross-block feedback; here precisely one reversed arc and a binary remainder do so.

Replay: all 75 labelled boards of orders1..4 and l,r=1..3, 675 ordinary subset-DP comparisons of W; ten extreme switches p=1..10 verify C formula; five cyclic strong-propagation cases as above. 690 exact comparisons. The asymptotic proof is independent of the small checks. The copied-contact compiler still assumes named arcs can be copied, does not preserve regularity, and is not a realization of arbitrary prescribed odd counts.

Three archive lenses actually read: [S71o lex-product failure and Möbius inversion](https://github.com/eliottcassidy2000/math/commit/9d31c1f01af809b73750454cd539ccdc322fa81d), [S110i Stirling partition interactions](https://github.com/eliottcassidy2000/math/commit/e1ce8dc4adb6e13f0d38145023791dd6ad9b92b8), and [S66 disjoint odd-cycle support](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2). The new collision says that all positive lex-context counts are a weighted projection of the pack bank, while the one-return wrapper demonstrates that one carefully sized integer observation can recover a substantially richer chosen marked register. The correct next question is whether partially named ports read the D_6 parity without requiring the whole vertex deck, and whether robust connectivity can replace the one-return bottleneck at the same overhead.

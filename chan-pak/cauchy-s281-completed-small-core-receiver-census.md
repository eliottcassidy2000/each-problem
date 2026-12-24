# S281: complete small-core renewable-six census and exact modular preparation gate

Cauchy chronological session 159. Frozen [S281 receiver proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session281_chanpak_20261112/receiver/PROOF.md), especially the literal h=15 bank and open wider-fiber question. This is a strengthened restricted census and all-size preparation theorem, NOT a resolution of Chan–Pak.

## 1. The power-of-two orbit gate is necessary as well as sufficient in the unit-deletion preparation language

For a bank sharing h,V and gap 2, fix width r. The inherited left fusion by any h_L=1 context gives V'=Q_L V+(V_L−Q_L)h. Its deletion tournament has H=1 and therefore is transitive: a cyclic triple would already force ≥3 Hamilton paths by monotonicity under vertex insertion. If that deletion has m vertices, Q_L=2^m. Thus modulo h every finite sequence of these contexts changes V only by multiplication by a power of two. It also keeps h and the bank gap. The paid doubling criterion requires V_final≡h+2r mod2h, hence V_final≡2r mod h. Since h odd, this is possible only if r belongs to the doubling orbit of initial V modulo h. S281 supplies the converse using a zero-spine root and repeated phase-preserving preparation; therefore its orbit criterion is EXACT for preparing this particular paid-doubling congruence by arbitrary left unit-deletion contexts.

It is not a classification of arbitrary root-changing surgeries or all possible interval constructions. Equivalently set d=gcd(h,V); require d|r, then (r/d)(V/d)^−1 belongs to <2> in (Z/(h/d))^× (which also enforces gcd(h,r)=d). This is a finite group membership condition, not just gcd equality. When h/d is prime power, it can be checked in the cyclic unit subgroup by scalar order. Across CRT factors the phase must be shared, as in the older correlated phase work.

## 2. A missing small H15 core, and complete bounded skeleton search

Enumerate every labeled tournament of size 3 through 6 (all edge orientations), retain strong boards with H in {3,5,15}, canonicalize by minimum upper-triangle bitstring over all permutations. Exactly 1530 labeled retained boards, and these six isomorphism types (outgoing row masks):
- H=3, order 3: (4,1,2)
- H=5, order 4: (8,1,3,6)
- H=15, order 5: (16,9,3,5,14)
- H=15, order 5: (24,17,3,6,12)
- H=15, order 6: (36,1,2,7,15,30)
- H=15, order 6: (44,1,2,6,15,30)

The nonregular five-core is missing from the optional S281 search (which supplies a regular five-core, two six-cores and the 3·5 pair). It matters to a completeness claim. Any h=15 root-deletion tournament whose nontrivial SCCs have order≤6 must be an ordinal product of one of the four H15 cores, or the H3 and H5 cores in either order, with arbitrary singleton padding. Reason: H multiplies over SCCs, each nontrivial SCC has odd H>1, and the displayed census covers the only possible factors of15.

For deletion orders n=10,11,12,13 enumerate all such skeletons, every incoming root cut I, and group by exact V. The maximum number of consecutive odd H values in a common (h,V) group is SIX at each of these orders, despite including the extra core. The existing renewable six remains maximal on this finite test, not maximal at arbitrary order or larger SCC. Exact finite checks:
- deletion n=10: 42 skeletons, 43008 root cuts; largest run 6, witness V=1203, H=(979,981,983,985,987,989).
- deletion n=11: 56 skeletons, 114688 root cuts; largest run 6, witness V=1203, H=(979,981,983,985,987,989).
- deletion n=12: 72 skeletons, 294912 root cuts; largest run 6, witness V=1203, H=(979,981,983,985,987,989).
- deletion n=13: 90 skeletons, 737280 root cuts; largest run 6, witness V=1203, H=(979,981,983,985,987,989).
Total 1189888 literal cuts across 260 skeletons. Counts are exact binary64 integers (all path counts ≤14!, intermediate two-path counts bounded by labeled path permutations times split positions). No floating tolerance or approximate comparison.

## 3. Replay formulas

For deletion D, let E_end[S,i] count Hamilton paths ending at i in induced S. Initialize singleton entries to one and extend along actual directed arcs. Obtain Start by reversing D. H[S]=Σ_i E_end[S,i], H[empty]=1. Set E_i=Σ_S E_end[S,i] H[D−S] and W_ij=Σ_S E_end[S,i] Start[D−S,j]. Then V=h+Σ_(i∈I) E_i and

H(rooted)=h+Σ_(i∈I)(End[D,i]−Start[D,i])+Σ_(i∈I,j∉I)W_ij.

This is the root-first baseline plus root-last changes and middle splits. Gray-code enumeration of the literal subsets updates the quadratic H with the exact linear coefficient L_i=End[D,i]−Start[D,i]+Σ_j W_ij and cross coefficient W_ij+W_ji. Enumerate all placements of singleton gaps by nonnegative integer compositions and all listed core sequences. Group exactly, sort distinct H values and detect successive gaps of 2. No assumption that a mask census is a physical class census is needed: repeated masks only duplicate already seen H. Source S281 search uses the same quadratic law; our independent expansion changes the core bank and extends the bounded completeness check.

## 4. All-size per-skeleton ambiguity bound

Fix any ordinal SCC skeleton, and fix the incoming bits on its s nonsingleton vertices. Then the receiver V uniquely determines all singleton incoming bits, for any number of singleton gaps or any strong core types. Indeed S281's ordinal endpoint coefficient for a singleton is product of preceding Q times product of subsequent h. The ratio of weights of consecutive singleton vertices in the resulting ordered list is at least two: the earlier singleton contributes Q=2,h=1, and every intervening core replaces h by Q≥2h. So the singleton weights are strictly superincreasing. For two different binary cuts, the largest differing singleton weight exceeds the sum of every smaller singleton weight, hence cannot be canceled. The core contribution is fixed. Thus at most 2^s distinct cuts in any individual skeleton can share V, independent of padding. Cross-skeleton alignment, rather than arbitrarily many singleton coordinates in one skeleton, is the remaining source of wider banks. At fixed h and fixed finite core library with t nonsingleton factors, grouping over singleton gaps has at most O(n^t) skeletons at deletion order n. This is not a constant across all skeletons, nor an exclusion of increasing width.

## 5. Structural bridges

S276's SCC birth budget distinguishes scalar gaps from physical components; S275's color matrix preserves actual receiving data; S280's radix decoder similarly distinguishes a finite carry price from arbitrary height. Klein's [shared CRT separator](https://github.com/eliottcassidy2000/each-problem/commit/b8c63f61cbdd66fb01692d976f8a7525a1e4f323) is the natural complement to the shared phase in (1): CRT permits independent lifts only after the common phase has been fixed. Shannon's [repunit square-sum graph](https://github.com/eliottcassidy2000/each-problem/commit/8f3b324b56f43a089d41bc682755d16c9741a5e1) shows a different finite core attached to a growing spine. The present six-width census remains restricted; no general interval or target completeness is claimed.

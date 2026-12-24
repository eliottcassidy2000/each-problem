# S263: minimal 8-filter classification and a new exact 16-filter compiler

Pass 169/5413, 2026-12-24. Sources [S263 physical Fourier filters](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session263_spin_flip_20261111/fourier/PROOF.md) and [triangle-wrap architecture](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session263_spin_flip_20261111/CONNECTIONS.md). The source gives an eight-vertex universal 8-filter but leaves minimal order7/8 undetermined and all higher dyadic construction open. We close the order-eight minimum and all its isomorphism classes. We also derive a cheap exact one-apex-wrap length polynomial and use it for a complete finite obstruction at the next dyadic level. No all-depth filter claim.

## 1. Minimal eight-filter: exactly four types and two converse pairs

Recall K_T(z)=sum_S H(T[S])H(T−S) z^|S|, H(empty)=1. Universal m-filter iff S_m divides K_T. The inherited degree bound gives n>=m−1. A primitive eighth-root filter alone requires equality between coefficient-residue sums at i and i+4 modulo8, i=0..3; the universal one requires all eight equal.

Exact all-isomorphism enumeration of tournaments on orders1..8 yields the familiar counts

    1,1,2,4,12,56,456,6880.

For each prior representative append a vertex with each orientation mask; this is complete because deleting any vertex of a new tournament leaves one earlier type. Canonicalize by ascending outdegree and lexicographically smallest forward-arc mask among permutations within each equal-degree class. Every isomorphism preserves these degrees and the canonical minimization is complete (no graph invariants are used in place of the exact isomorphism comparison).

**Result:** no primitive eighth-root zero at ANY order<=7. At order8 exactly14 isomorphism types kill a primitive eighth-root, and exactly4 kill all eighth-root modes. All four universal types have H=231 and exactly the SAME length polynomial

    K=231(1+z) S_8(z).

Thus minimum possible order is8, and the literal full minimum-order universal filter inventory is:

    degree-sorted canonical mask 17472:
       rows (128,33,19,7,11,29,63,126)
    mask 589888:
       rows (128,1,67,39,15,23,59,126)
    mask 1048896:
       rows (128,9,3,69,15,31,55,126)
    mask 8389184:
       rows (128,17,3,7,77,31,47,126).

The first two are converse partners and the last two are converse partners; none is self-converse. The two different degree sequences of the first pair immediately distinguish them; the second pair shares its degree sequence but exact canonical masks distinguish it. The last pair is precisely the physical triangle wraps of one-apex five-bit words10010 and10110 (apex beats the 1s, base transitive in word order). The first pair is not in that 32-word wrap library. This extends the archive's single literal example and supplies a complete alternative architecture at the same cost.

Independent subset Hamilton DP determines K by all induced subsets, over integer values. For the finite census, each candidate K, not merely its H or score sequence, is tested.

## 2. An exact fast compiler for one-apex wrapped filters

Let A=A_w have one apex above a transitive word of length L=n−1, where n=|A|, bit1 means the apex beats the vertex and bit0 means it loses. Every directed cycle of A meets the apex; an odd cycle of length ell>=3 consists of that apex and an increasing base subsequence starting at a1 and ending at a0. Thus its exact count is

    c_ell(w) = sum_(i<j, w_i=1,w_j=0) binom(j−i−1,ell−3).

All odd-cycle packings have at most one cycle. Using the source's positive OCF expansion, write

    K_A(z) = (1+z)^n + 2 sum_ell c_ell (1+z)^(n−ell) (1+z^ell).

Define L_A(z)=sum_S Q_2(A[S]) H(A−S) z^|S|, where Q_2 counts two ordered path slots allowing empties, including Q_2(empty)=1. Color each singleton in one of three slots, two of weight z and one of weight1. Every odd cycle is monochromatic in its slot. Therefore

    L_A(z) = (1+2z)^n + 2 sum_ell c_ell (1+2z)^(n−ell) (1+2 z^ell).

Now form W(A)=directed triangle wrap u→A→v→u. Partition the two new vertices across the two length-count slots. When split, each induced block is ordinal and contributes its old H. When both lie in the same slot containing a nonempty A-subset, the inherited wrapper identity is H(W(S))=H(S)+Q_2(S). If that old subset is empty, H(W(empty))=1 rather than 2; subtract exactly its spurious term. The complete formula is

    K_W(z) = (1+z)^2 K_A(z)
             + z² L_A(z) + z^n L_A(1/z)
             − H(A)(z²+z^n).

It is valid for EVERY nonempty one-apex word, and the last correction is essential. Substituting10010 gives c3=4,c5=3 and K_W=231(1+z)S8, recovering the physical archive example without enumerating all induced tournaments.

In particular K_W is an affine linear combination of the c_ell, and these in turn are linear combinations of the O-before-I pair-distance counts. The algorithm is O(L²) small-integer operations to build all moment coefficients and O(L*m) per candidate after precomputing each distance's residue-vector contribution. It retains the actual word, not only the scalar H. A zero Fourier mode is checked exactly by folding coefficient exponents mod m; no complex numerical tolerance.

## 3. Primitive 16: two complete finite exclusions, not a conjectural extrapolation

With the above compiler, every binary word of lengths1..22 (8,388,606 words; wrapper orders4..25) was tested for the primitive-sixteenth character: coefficient-residue equality r_i=r_(i+8), i=0..7. **No word passes**, so no universal16 in that full family and range. The lone no-bit source is a triangle and has no primitive16 root by degree. Larger words remain open. This strictly strengthens searching only for the full universal filter, since it excludes even the single highest character.

Arithmetic exactness: H of an induced one-apex subset is bounded by 2^(size) from the one-cycle positive expansion. In the two-slot sum, only the apex-containing slot can carry that factor, giving K_A(1)<=2·3^(n−1). The three-slot L_A(1)<=3·4^(n−1) by assigning each other vertex weight2 if it is in the apex's slot and weight1 in either other. Thus K_W(1)<=8·3^(n−1)+6·4^(n−1)<2^47 for n<=23. Coefficient contributions to the wrapper formula by an individual odd cycle are nonnegative after the empty-subset correction, as the subtracted endpoint pieces occur in the positive L terms. Every intermediate residue sum or difference is within the safe integer bound. The replay uses exact JavaScript integers in this range.

A DIFFERENT physical family: C3[TT_a,TT_b,TT_c] for all 1<=a<=b<=c, sum<=50. For any sub-block sizes i,j,k use the exact S256 cyclic Gram H formula (empty block cases give H=1). The length polynomial comes from summing

    binom(a,i) binom(b,j) binom(c,k)
       H(i,j,k) H(a−i,b−j,c−k) z^(i+j+k).

Reduce the sums modulo 1,000,003 and z^16−1, keeping the common subset allocation. All 3,561 triples of total order>=8 fail even the necessary residue identity r_i=r_(i+8) modulo that integer. Hence every one fails primitive16 exactly over Z; smaller orders cannot have this degree-eight factor. No primality of the screening modulus is required, and no approximate numerical root tests are used. Products reduced at every stage stay below2^53.

These are complete finite negatives with different source grammars (one-apex wrapper vs three transitive cyclic blocks), not proof that primitive16 is impossible for arbitrary tournaments or at arbitrary depth. The order-eight classification shows why a different physical architecture is worth looking for.

## 4. Replay / structural dictionary

[Executable census and compiler](./littlewood-s263-dyadic-filter-census-replay.js), [latest replay commit](https://github.com/eliottcassidy2000/each-problem/commit/f25f8a3ca87f3a07601aa18d5e5c65aca87d898b). The separate full-isomorphism, exact polynomial, bit-word and modular-sieve components were run; the script combines them into a reproducible standalone Node replay. The order-eight target and the universal degree constraint are source facts; all new finite outputs above are obtained with the exact algorithms, not presumed from them.

Three archive roots: S263 physical Fourier convolution, S261 positive even/cycle component regrouping, S256 cyclic Gram / Stirling profile. Euclid's S30 joint common-shift fragmentation distribution makes the same useful distinction: all channels must be tested at one common phase, not independent maxima. Here exact folding preserves the entire residue vector and separates killing the highest mode from actual universal balance. The 4 distinct optimum blocks are two converse pairs; their equal Fourier law forgets genuine labelled structure exactly as tournament metagraph projections can.

Remain open: every dyadic filter above8, construction from a richer primitive block or correlated return joins, and the relationship to actual Chan–Pak controllers. None of the finite exclusions rules out those targets.

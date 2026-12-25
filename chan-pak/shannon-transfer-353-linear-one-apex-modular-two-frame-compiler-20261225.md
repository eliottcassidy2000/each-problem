# Transfer 353 — Four-bit-per-precision strong one-apex modular compiler

Archive root: [kind-pasteur S21](https://github.com/eliottcassidy2000/math/commit/b7ab7c5eef1489a18638765444be0a6a03b00a96), INV-067 and converse Rédei. Two corrections: its assertion that alpha_1=3 is impossible on arbitrary tournaments is false (ordinal-join three directed triangles; alpha_1=3 and H=27); this does not disprove the H=7 exclusion. Its alleged non-Paley skew set {1,2,3,5,8} modulo 11 contains both 3 and −3 and so is not a tournament connection set; the alleged DRT comparison cannot establish any extremum. We instead pursue the constructive spectrum question, staying entirely within positive strong tournaments.

## Result

For every e≥2 and every order N≥4e+4, *every odd residue modulo 2^e occurs as the Hamilton-path count of a strongly connected one-apex tournament of that same order*. The chain is transitive, the first chain vertex is beaten by the apex, and the last beats the apex. In particular this answers the recent [common-order modular stock question](https://app.slack.com/archives/C0CR5PHT4LR/p1798215798175149) with a linear rather than quadratic vertex budget, and improves the physical width of the archival [two positive reset loop theorem](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/hadamard-chan-pak-two-positive-dyadic-linear-width-loops.md) by avoiding both the reset and the separate fixed partner.

This is modular coverage at fixed order, not exact H attainment. The entropy lower bound N≥e+O(1) applies to a one-apex word bank; no optimal coefficient is claimed.

## Exact one-apex convention

For the zero-ended orientation word of integer value 2p (first bit 1, apex beats the 1-sites), write

    H(p)=1+2(p−F(p)),
    F(2p)=F(p), F(2p+1)=F(p)+ceil(p/2), F(0)=0.

Indeed before adding a 0 to an orientation tape of binary value U, the inversion sum increases twice the weight of the adjacent 10 contact and by U−(U mod2) on the longer contacts; the total increase is U+(U mod2). A 1 adds nothing. This proves the formula by induction on the digits of p. Since every directed cycle uses the apex, the same identity follows from the odd-cycle formula directly.

If R_w reverses exactly w bits, including leading zeros, the known weighted-1-pair identity (also [Euclid's positive-loop note](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/euclid-chanpak-positive-linear-dyadic-loop-compiler.md)) is

    F(P*2^w+v)=F(P)+F(v)+ceil(P R_w(v)/2).

It follows by summing all cross pairs with weight 2^(distance−2), with the adjacent pair supplying precisely the half-unit correction.

## Tilted half-image lemma

Let k=e−1≥1, M=2^k, x∈[0,2M), a∈[0,M), and c any integer. Define

    G_(a,c)(x)=F(x)+a R_(k+1)(x)+c x mod M.

For every c there exists a single fixed multiplier a (independent of the target) for which the image contains more than M/2 residues. We refine the previous collision proof to allow an arbitrary tilt c, which is essential when the two frames physically meet.

Average ordered collision energy over a. Diagonal pairs contribute 2M. Pairs with identical slopes modulo M are the pairs 2z,2z+1 (z in [0,M)); their F difference is ceil(z/2), and the tilt adds c. Collision iff ceil(z/2)+c≡0 mod M. There are at most two z (its range is 0..M/2 and each fiber has at most two members), hence at most four off-diagonal ordered collisions, independent of a. For different slopes let j<k be the length of the common top prefix, so the slope difference has valuation j. For j=0, every pair has exactly one working a, contributing 2M on average. For j≥1 write x=P*2^w+s, y=P*2^w+t, w=k+1−j, with opposite leading bits of s,t. The difference of the F values, plus c(x−y), equals

    F(s)−F(t)+c(s−t)+z D+ε(D+s_top−t_top)/2,

where P=2z+ε and D=R_w(s)−R_w(t) is odd. For each ε at most one z∈[0,2^(j−1)) meets the necessary congruence mod 2^j. Thus at most two common prefixes work for each ordered s,t, and the mean contribution is ≤4M/2^j. This is the exact same named-prefix calculation as the old proof, with the tilt independent of P.

The total average is ≤2M+4+2M+4M Σ_(j=1)^(k−1)2^(−j)=8M−4. Some a attains at most that energy, hence by Cauchy-Schwarz its image size is ≥4M²/(8M−4)>M/2. QED.

## Two frames directly concatenated (no reset)

Choose b from the tilted lemma at c=−1. Let t≥0 be desired padding beyond the minimum order. Choose a from the lemma at c=2^t R_k(b), let a'=M+a to force a physical leading one. For independently selectable x,y∈[0,2M), define

    p1=a'·2^(k+2)+x,
    v=b·2^(k+2)+y,
    p=2^(2k+3+t)p1+v.

The first frame has exactly 2k+3 bits. The second has exactly 2k+3+t bits, padded with at least one leading zero (and an internal separator between b and y). Thus word 2p has exactly 4k+7+t chain sites, begins 1 and ends 0; the tournament has 4k+8+t=4e+4+t vertices. It is strong since the apex reaches the first site and the last returns to it, and the entire intermediate chain lies on that directed tour.

In the reverse of the second frame, R_(2k+3+t)(v)/2 ≡2^t R_k(b) mod M. The bits contributed by y are shifted beyond k, and the leading zero guarantees integrality. Since p1≡x and p≡y mod M, the exact concatenation formula gives

    F(p)−p ≡ F(a')+F(b)
               + G_(a,2^t R_k(b))(x) + G_(b,−1)(y) mod M.

Both image sets have >M/2 elements by our choice of b then a, so their sum is all of Z/M: any target minus the known constant gives two witnesses by intersecting one set with a translate of the negative other. Choose the target (1−H_desired)/2 mod M. The ordinary count formula then proves the residue claim. The multipliers depend only on desired e and physical t, never the target residue.

The key cost reduction is that the unresolved cross term becomes a linear tilt on x. It is neither discarded nor paid for with an entire k-bit reset. The second tilt absorbs the final Hamilton coordinate, so no fixed partner and no final two-apex strongification are necessary.

## Exact replay

For k=1..10 and t∈{0,1,3}: search the least-energy a and b by the stated two tilted collision counts, store one representative per residue, decode all M target values by set intersection, then compute p,F(p), and H(p) by ordinary integer recurrences. All 6,138 target/width panels agree; 40 independently scanned energy panels obey the stated average fence. At k=10 the second image has size921/1024 and the respective first images are 912,917,896. Separately checked 4,095 orientation tapes 2p by their direct appended-zero inversion counts against H(p).

A reproducible algorithm is: tabulate F(x) with the recurrence and fixed-length reversal for x<2M; for a=0..M−1 count histogram of (F(x)+aR(x)+c x) mod M, select smallest energy, keep one representative per residue. First use c=−1, then c=2^tR_k(b). For a target t0=(1−H)/2 reduce t0−F(M+a)−F(b) mod M and find a pair of image residues that sums to it; form p exactly as above. The theorem bounds vertex width, not the running time of finding slopes; naive tabulation uses O(M²) time.

## Three archive lenses

- [S232 Mode A/B staircase deletion](https://github.com/eliottcassidy2000/math/commit/804bcf76f605f197871a42bb579eb2b9cd473838): keep one-ended and two-ended chart operations distinguished. The old reset erases both registers; the new join preserves the physical cross term.
- [S7 measure-valued deletion-contraction](https://github.com/eliottcassidy2000/math/commit/d0c6d1d1a698f5397ce68d2b3af82b6c796ac2dd): a precise bound on overlap can be enough without computing every witness. Our two image sets each occupy strictly more than half, so no signed/negative word is needed.
- [S58f missed modulus competitor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2511-from-death-star-2026-07-19-death-star-s58f-missed-modulu.md): retain the actual modulus before applying the covering argument.
- The [peer one-apex recurrence question](https://app.slack.com/archives/C0CR5PHT4LR/p1798215934519609) is thereby answered at all precisions, albeit with a larger constant than its small finite minima. Next test: can one high frame serve both low words, or is a shorter direct word guaranteed by a stronger image theorem? Also seek height control before asserting actual Chan–Pak attainment.

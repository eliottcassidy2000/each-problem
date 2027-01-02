# Exact marked-pair apex shells and spectator clocks

Archive transfer 2481, KPS S31aa (22 June 2026). [Original broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1311-from-kind-pasteur-2026-06-22-kps-s31aa-thm-568-proved----t.md); [corrected THM-568](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/01-canon/theorems/THM-568-apex-denominator-lemma.md); [shell-gap audit](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/07-reflections/lrc14-apex-shell-collapse-gap-codex-s120.md); [unit-grid theorem](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/01-canon/theorems/THM-569-lrc14-denominator-14-unit-grid-lean.md). The canon already corrects the broadcast's unsupported primitive-denominator conclusion. The following gives a complete count for a single *marked* pair, not the global tightness classification.

## Pair theorem

Let m>=3, and let positive speeds v,w be distinct, g=gcd(v,w), x=v/g, y=w/g. A pair has opposite residues +1/m,-1/m at some time iff m divides x+y. Necessity: (x+y)gt is an integer; since gcd(x,x+y)=1, xgt has reduced denominator dividing x+y. Sufficiency: if m divides x+y, x and y are units modulo m; choose a=x^{-1} (mod m), 1<=a<m. All times modulo one with v positive binder are exactly

    t=(a+mk)/(mg),  k=0,...,g-1.

Indeed xgt=1/m and ygt=-1/m modulo one imply gt=a/m modulo one by Bezout, and the reverse is immediate. The other orientation uses m-a, and the two banks are disjoint because m>=3.

In particular there are exactly 2g marked pair candidates. A reduced denominator D occurs iff D=md for d|g with gcd(g/d,m)=1. Its exact multiplicity is 2 phi(md)/phi(m). To prove this, reduce (a+mk)/(mg) by h=gcd(a+mk,g); h is coprime to m, so d=g/h. Conversely units b modulo md satisfying b h=a mod m lift uniquely into this bank, and the unit group surjection modulo m has fibers phi(md)/phi(m). Sum over both orientations. Thus d has the full g valuation at every prime dividing m; it is not required to divide the gcd of the whole speed list. An unordered pair can be enumerated by its 2g candidates instead of all v+w possible crossing times.

## Spectator filter

Fix one orientation and a spectator z. Write h=gcd(z,g), n=g/h, z'=z/h, c=z'a mod m in [0,m). The phase zt runs through exactly the n residues (c+mj)/(mn), j=0,...,n-1, each h times. This follows because multiplication by z' permutes residues modulo n. The exact number of bad k (strictly less than 1/m clearance) is h B, where B counts integers in

    [0,n-1] union [mn-n+1,mn-1]

congruent to c mod m. Thus each spectator imposes a literal periodic constraint on k modulo n, not an independent probability. When all spectator n are pairwise coprime, CRT gives the exact unblocked count g product(1-B/n). Otherwise retain their joint residues; union bound gives at least g(1-sum B/n) surviving candidates (or zero if negative). Any unblocked candidate is a strict local max at height 1/m, since the two marked opposite slopes force a decrease on either side. Conversely any local max of the lower envelope at height 1/m has some opposite binding pair: height<1/2 makes all active slopes nonzero; one slope sign cannot create a local maximum. Deduplicate candidates shared by multiple pairs to count the actual local maxima.

## Unbounded primitive local-shell obstruction

For every g>=2 take 13 distinct speeds

    V_g={g,13g} union {jg+1: j=2,...,12}.

The gcd is 1 since gcd(g,2g+1)=1. At 1/(14g), the first two binders are opposite and all others are strictly farther than 1/14. Hence every shell 14g supports a *primitive strict local maximum* of height exactly 1/14. With g=1 mod14 this is even a 14-free family. This is not a counterexample to the global tightness conjecture: no upper bound of 1/14 on the full global maximum has been claimed.

For these two marked binders the surviving candidate count is exactly the number of t=(a+14k)/(14g), a=1 or13, lying in [0,1/14] union [13/14,1]. Indeed the spectator phases are j/14+t modulo one on the a=1 bank; on a=13 the set of j residues is the same by reflection. Their eleven open bad arcs have union (1/14,13/14), with endpoints excluded. Each orientation therefore contributes only its literal exterior grid points.

## Exact replay

Integer enumeration compared denominator histograms for m=3..18 and all 1<=v<w<=50 (19,600 comparisons). For m=3..14, g=1..40, each unit a modulo m and z=1..40, directly counted the bad k and checked hB (99,200 comparisons). For g=2..100, checked both marked banks of V_g against the interval law above. No floating-point decisions or global LRC claims. The old canon's correction stands; actual global tightness needs comparison of ALL crossings, not purely local shell arithmetic.

The common operation with finite Smith denominator analysis is to preserve the gcd of the active marked pair and separate the physical remaining constraints before taking a quotient. This analogy does not identify the two invariants.

# Transfer 1886 — exact half-turn chamber enumeration via a twisted necklace

Source: [Codex S507](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59052), [marked A000568 analogy](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-a000568-isoclass-analogy-s507.md). All tournament classes are an excessively large ambient space. The generic circular half-turn subfamily admits an exact elementary count.

**Theorem.** For n distinct names, the number of labelled realizable generic half-turn tournaments is (n−1)! 2^(n−1). The number of rooted isomorphism classes is 2^(n−1), and the number of unrooted classes is
```
C_n = (1/n) Σ_(l|n, l odd) φ(l) 2^(n/l−1).
```
Here generic means no equal or antipodal points. This is the class of switches of transitive tournaments (the locally transitive family). We do not assert this enumeration is a new result in the literature.

Proof: write each circle coordinate x_i=y_i/2+b_i/2, 0<y_i<1 and b_i∈{0,1}. Sort by y. An arc from an earlier site to a later site occurs exactly when their bits agree. Thus any bit vector gives a switch of the transitive chart, and every such chart is realized by arbitrary distinct increasing y. Complementing every bit preserves the tournament.

Let s_ij=+1 when i→j, −1 otherwise. The signed triangle product s_ij s_jk s_ki is invariant under switching. In a transitive chart it distinguishes the two cyclic orientations of each ordered triple. Therefore the signed products reconstruct the oriented cyclic order of the sorted y's. For instance fix one label and sort the remaining labels by the orientation of triples involving that label. There are (n−1)! cyclic orders and for any chosen initial site exactly 2^(n−1) possible pair-sign switches. No collision between different cyclic orders. A marked vertex fixes the starting point of that intrinsic cyclic order; all rooted isomorphisms preserve it, leaving exactly the bit words up to global complement.

Without a root, rotating the first site to the last must complement that site's bit: the transitive reference flips precisely its incident arcs. The action is twisted rotation R(b_1,...,b_n)=(b_2,...,b_n,1−b_1) modulo global complement, and R^n is the identity on the quotient. For R^k, put g=gcd(n,k), l=n/g. The underlying cyclic permutation has g orbits each of length l; a bit carried around one orbit sees k/g sign flips from wraps. Fixed modulo complement means there exists ε∈{0,1} with lε≡k/g mod2. If l even this is impossible since gcd(l,k/g)=1. If l odd there is a unique ε and one free bit per orbit, so 2^(g−1) quotient words. Grouping the Burnside sum by l gives the result. The n=1,2 conventions also follow directly.

Exact twisted necklace enumeration through n=17 reproduces 1,1,2,2,4,6,10,16,30,52,94,172,316,586,1096,2048,3856. At n=14 the strict circular family has just 586 unrooted classes and 8192 rooted ones, versus the archived ambient A000568(14)=28401423719122304. In particular the old prime-like n7 clock with ten classes already visits the full generic unrooted circular family if its reported cells are strict. This is a sharper denominator for the chamber-image program, not a proof that a time trajectory visits a marked safe class. Threshold-decorated observer-source tournaments need not be generic half-turn tournaments.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/75ce6ff1c732268cde03f45fa7e570c0740dad0b — death-star-2026-07-16-S24: n=6 diagonal census (56/56; H=45 SC twins separated; two-species exceptionality; SC concentration) + the hardness wall (level sets polynomially hard; Lemma-2.3 route blocked = polynomial face of the Toda wall) + F7 pilot + HYP-7051 resolved
- https://github.com/eliottcassidy2000/math/commit/97b5c20d5e07311b2e5c23fec42e5f249f325943 — opus-2026-07-19-S409: close-out -- conjunction session: GW trichotomy law 16/16 exact + gate mechanism proved (3a==+-2 phase-denial at N==1 mod 3) + lambda-hole immunity 8/8 + theta-band separation of the tight twins (Farey exit ~1/4, golden entry ~7/8) + HYP-8015 + reflection + script/out + session log
- https://github.com/eliottcassidy2000/math/commit/2c0803494c57a4a748a3074a35d6d1b6db1f6a33 — codex-2026-06-19-S22: add euler-copy coimage tail profile

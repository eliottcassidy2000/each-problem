# All one-apex single-arc slot-polynomial-neutral switches

**Pass 196/5413 · kind-pasteur:2026-11-13:S26 · 2026-12-24. All-order classification and exponentially many physical exact neutral pairs.**

Source [S26 Proposition 6](https://github.com/eliottcassidy2000/math/blob/2887ba544e10e5f7067cd41a26618ba7ab0cb9ac/05-knowledge/results/kps_s26_exact_pair_returns_20261113/PROOF.md) derives the full slot polynomial Q of a one-apex tournament O(w). Body vertices 0,...,m−1 are transitively oriented from lower to higher index; w_i=1 iff body i beats apex x. Strongness means w_0=0,w_(m−1)=1. The exact polynomial sums binomial responses over 01 pairs. We classify ALL strong-to-strong changes of **one apex arc** that leave this entire polynomial unchanged, not just H. Body-arc changes are outside this theorem.

## 1. The bounded-coefficient reflection lemma

Toggle an interior zero w_i=0 to one; consider only the pairs affected at i. Define

    D(z)=Σ_(j<i,w_j=0) z^(i−j−1) − Σ_(j>i,w_j=1) z^(j−i−1).

Coefficients are in {−1,0,1}: at any given distance there is at most one earlier and one later site. By S26's formula the difference of slot polynomials vanishes iff every coefficient of even degree in D(1+u) vanishes, or equivalently D(z)+D(2−z)=0 as integer polynomials. The change of variables isolates every even binomial coefficient; the leading Q term is unchanged. Thus the problem is a finite-alphabet reflection equation.

**Lemma.** If an integer polynomial with coefficients in {−1,0,1} satisfies D(z)=-D(2−z), then D=0 or D=±(z−1).

Proof: if nonzero with degree d, multiply sign so leading coefficient1. Since D(2)=-D(0), we have |D(2)|≤1. But D(2)≥2^d−Σ_(j<d)2^j=1, with equality only if every lower coefficient is −1. Hence D(z)=z^d−Σ_(j<d)z^j. The reflection condition at z=1 gives 1−d=0, so d=1. This holds without a degree bound. Conversely the listed polynomials satisfy reflection. QED.

This gives a complete characterization by literal distance pairs. It does not require an exterior quotient or a generic homometry hypothesis.

## 2. Location, local patterns, and count

In a strong word, the extremes w_0=0 and w_(m−1)=1 contribute the furthest available terms. If the toggle is off center, the farther extreme contributes a nonzero coefficient at degree max(i,m−1−i)−1. When m≥5 and i is off center this is at least2. The lemma excludes it. Therefore:

- For every even m≥6 there are **no** strong-to-strong neutral one-apex switches.
- For every odd m=2r+1≥5 the switch must be at its central site i=r.
- When D=0, every matched pair at distance j from the center has complementary bits (earlier zero iff later one). The switch exchanges the word with its reverse complement, hence the two tournaments are converse.
- When D=±(z−1), the matched pair at distance1 has equal bits, the pair at distance2 has equal bits of the other value, and all other pairs are complementary. At m=5 the distance2 pair consists of the extremes and cannot be equal. Thus the first such central nonconverse pattern is m=7 (total order8).

For r≥3 the two choices of which local pair is 00 and which is 11, together with r−3 free complementary pairs (outer extremes already fixed), give exactly 2^(r−2) neutral **unordered physical word pairs not related to each other by converse**. They are genuine distinct strong tournaments modulo isomorphism, not only marked words. Indeed every directed cycle lies through the apex; there are two directed triangles with no common body vertex: the pair using the extreme endpoints, and a local 01 pair at distances1,2 (if left distance2=0 and left distance1=1 use left; otherwise use right distance1=0,right distance2=1). Thus no other vertex deletion is transitive. The apex is unique, and the transitive body has unique order, so distinct words are nonisomorphic. Converse corresponds exactly to reverse complement, which changes these two local pair values rather than only the center. Distinct pairs have disjoint word sets; simultaneous converse sends one pair to a different pair, leaving 2^(r−3) pairs up to simultaneous converse. If D=0 there are 2^(r−1) complementary-mirror word pairs, although no uniqueness of the apex is needed or asserted for all of them.

Examples: w=0010101 and v=0011101, toggle central site3, D=z−1. Both have

    Q=t^8+18t^6+42t^4+12t², H=73.

The converse-related second switch at m=7 uses the opposite local pattern. Unlike a change to a decomposable partner in S26, these pairs stay strong and do not increase singleton capacity by themselves.

The small exceptions are transparent: m=3 central 001↔011 has D=0; m=4 the two word pairs 0001↔0101 and 0101↔0111 are neutral, related to each other by converse. They are excluded from the uniqueness statement for m≥7. No other strong-preserving single toggle can involve the fixed extremes.

## 3. Exact controls

For every strong word m=5..15, check every interior zero toggle by the actual binomial-even response; compare against D=0 or ±(z−1). All **98,300** checks agree. Counts of neutral word pairs:

|body m|D=0|D=±(z−1)|noncentral|
|--:|--:|--:|--:|
|5|2|0|0|
|6|0|0|0|
|7|4|2|0|
|8|0|0|0|
|9|8|4|0|
|10|0|0|0|
|11|16|8|0|
|12|0|0|0|
|13|32|16|0|
|14|0|0|0|
|15|64|32|0|

Reproduce by enumerating the 2^(m−2) interior words, forming D by signed distance counts, and summing its coefficients against binom(j,2l) for each l. This finite census supports the all-order bounded-coefficient reflection proof, not a claim about arbitrary equal-Q multi-toggle pairs.

## 4. Structural implications and open boundary

These give infinitely many exact full-profile switches connected by one literal arc reversal, and by S26's inherited uniform replacement law, their module substitution in any fixed uniform exterior preserves all slot responses. They are even stronger than one-count equality, but they consume no singleton budget and do not give a second refill. They can change the internal marked configuration while keeping the whole observer unchanged; constructing an exterior whose next nonneutral move separates the two is now a concrete target.

Roots: S26 one-apex gap-binomial observer, S286 homometric/replica local field (a common quadratic interaction cancels; here a one-bit change is linear), S283 mod16 contraction carry (retaining the actual affected pair), S268 Rule90 overlapping mask cosets (linear readout loss). Riemann's S187 paired port reads (3ee8f85204414f73c9cbb37cf02c54e0bb3866d2) recover named body order; this exact neutral family illustrates what can remain invisible even to the entire unmarked slot polynomial. No assertion that the slot profile identifies all one-apex words or that these strong twins settle Chan–Pak.

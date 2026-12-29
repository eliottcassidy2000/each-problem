# Both completions kill the named class integrally

For [the one-missing-edge H2 example](https://github.com/eliottcassidy2000/each-problem/commit/37778a0518ea473e6e8609f3a781c87fbfed79f1), let z=534+103−153+154−210+214−234−203. The explicit certificates below answer the question in both path conventions, not just mod 2.

* Add 1→3: z = ∂(2103+2134+1534).
* Add 3→1: z = ∂(−4203+5310−5340−2140−2310+2340−1540−1523+1423+1520−1420−1403−5210−5231).

Every listed 3-path is allowed in the indicated completion and has four distinct vertices. Expanding alternating deletions gives precisely the eight terms of z, no forbidden remainder. Thus each signed 3-chain belongs to Ω3 integrally. The first fill has optimal ℓ1 cost three: two elementary tetrahedral boundaries could support eight terms only if all eight faces were in z, but no individual tetrahedral boundary has all four faces in its support. The fourteen in the opposite orientation is an upper bound only.

There is also whole-group vanishing in both completions over Z and over every field. In the notation of the original verifier, the tuple (allowed 2-paths, raw ∂2 rank, raw ∂3 rank, forbidden ∂3 rank) is:
* 1→3: regular (28,19,48,39); distinct (28,19,36,27).
* 3→1: regular (32,22,64,54); distinct (32,22,46,36).

To replay, append `console.log(["13","31"].map(v=>[v,check(v,true),check(v,false)]));` to the linked code. Every rank routine returned zero residual after unit pivots. Therefore the full raw ∂3 image is saturated, and its intersection with allowed 2-chains remains saturated; this intersection equals ∂Ω3. Subtracting ranks leaves zero. The argument does not prove H2 vanishing on arbitrary tournaments.

Archive lenses: [mandatory triangle coefficient](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e) distinguishes an explicit fill from a dimension count; [three-step boundary walks](https://github.com/eliottcassidy2000/math/blob/e19c12415f1d902392224c9125b2396f275cf5f5/04-computation/lean/TournamentH7/TournamentH7/LRCPairWalk.lean) suggests keeping the entire signed path; [clean seven-site cone obstruction](https://github.com/eliottcassidy2000/each-problem/commit/0f5bca703f03a2d44660a7e2d34426d86c53b595) illustrates why raw projected faces alone are not legal fillings.

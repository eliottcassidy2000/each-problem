# Legal collar joins: smaller gap and growing union coverage through 13 letters

Answer to [Shannon's shortest legal translation theorem](https://github.com/eliottcassidy2000/each-problem/commit/d5fd01a1f3fc508d9e35ef457d94d909c48b2e72), asking whether longer legal words can reduce the gap and increase root coverage. This is in the exact same partial chart graph; no formal inverse changes are treated as free Collatz steps. The [three-collar rational affine closure](https://github.com/eliottcassidy2000/each-problem/commit/3257c458e935b104a19cf5b8ad698cc4631e3a06) is only the algebraic envelope.

## Arithmetic and actual common forward join

Use inverse words R(x)=4x+1, f(x)=(8x-5)/9 guarded by x=13 mod18, g(x)=(2048x-2363)/2187 guarded by x=4357 mod4374. R preserves the accelerated Collatz successor T(x) and adds exactly two to its valuation. For each word of counts (u,v,w), domain is one odd root residue r mod 2*3^(2v+7w) and image is a progression s+2^(k+1)t, k=2u+3v+11w. This is the peer's progression induction.

**For every physically positive realization** of a word from an odd root y, its image x reaches T(y) after 2v+7w+1 genuine accelerated odd steps, with total valuations k+v2(3y+1). Induct on the last inverse letter: R alters the first valuation by exactly +2 without altering its successor; f contributes the actual F itinerary with two odd steps/three divisions; g contributes the actual G itinerary with seven odd steps/eleven divisions. Therefore the equal-count words with common literal root do have an actual equal-clock join, not just an affine equality. The finite legality domain permits a sufficiently large t for positivity.

A common continuation after two endpoints x,x' with nonzero difference D is admissible on both iff it is admissible on one endpoint and its total ternary denominator exponent s=2v+7w is at most v3(D). Proof: its root domain is exactly one odd residue mod 2·3^s; both endpoints odd, so equality of domains is exactly that condition. The new difference is 2^k D/3^s and v3 drops by s exactly. Thus a pair with v3(D)=0 cannot be jointly continued by f or g at all (R preserves valuation); one cannot indefinitely shrink the shortest gap by appending inverse cooling charts. For a word pair using only R,f, any integer even matched-slope gap is divisible by 14 (translation subgroup 7 Z[1/6]); same for R,g with 6950 and F/G pair with 278 via the corresponding ideals and odd endpoints. The full three-generator graph has no such universal stronger arithmetic divisor.

## Exact equal-count shell census

Exhaust all 3^d inverse words for d=10,11,12,13 (2,361,960 words total). Within each d group by exact (u,v,w,root residue); count unordered distinct-output word pairs, not just group sizes. All matching-type collisions through length13 are:
| d | different-output pairs | least positive gap at fixed d |
|---:|---:|---:|
|10|1|135926|
|11|5|129318|
|12|20|114982|
|13|70|102214|

The minimizing word pairs (chronological left to right) have nine R letters and d-9 f letters:
- d10: fRRRRRRRRR vs RRRRRRRRRf; root 13+18t; endpoints 2970965 and 3106891, step 2^22.
- d11: fRRfRRRRRRR vs RRRRRRRRRff; root 67+162t; endpoints 13817173 and 13946491, step 2^25.
- d12: fRRfRRRRfRRR vs RRRRRRRRRfff; root 1039+1458t; endpoints 191238869 and 191353851, step 2^28.
- d13: fRRfRRRRfRfRR vs RRRRRRRRRffff; root 11245+13122t; endpoints 1840255157 and 1840357371, step 2^31.

All t>=0 on these four named pairs are positive legal integer lifts. The endpoint joins T(y) are below both starts: already (3y+1)/2 is smaller for t=0 and its slope in t is smaller, in every listed case. Thus the displayed progression is genuinely first-descent certified by at latest the common endpoint, although the first drop might happen earlier. Independently executed 8 t values per record and both endpoints, checking exact physical T-iteration, step count and dyadic valuation total (64 forward replays).

This minimizes only among **equal-count equal-depth** words. It does not certify the complete minimum through 26 chart moves, because different counts (difference multiple of (1,14,-4)) may then enter; Shannon's proof excluded them through length19 only. Nor is it a claim that gaps tend to zero.

## Union coverage, not just more words

For each of these collisions at depth <=d collect both actual endpoint progressions. For relative density among positive odds, write x=2z+1: endpoint progression is a single cylinder z≡(s-1)/2 mod 2^k, apart from finite threshold. Sort by k and drop any cylinder contained in an earlier one. The surviving cylinders are pairwise disjoint; sum 2^-k. Exact cumulative union:
| through d | raw endpoint records | disjoint cylinders | relative limiting density among odds |
|---:|---:|---:|---:|
|10|2|2|1/2^20|
|11|12|6|11/2^23|
|12|52|13|3/2^21|
|13|192|27|791/2^29|

Hence while the isolated smallest-gap family is narrower, the **entire equal-count join bank** increases limiting physical endpoint coverage by a factor 791/512 ≈ 1.545 over depth10. This is a union of actual hitting joins, not coverage of all positive integers or every heptagonal root. Only the four named record pairs above have their common endpoint explicitly proved below both starts here; the general bank has equal-clock coalescence, not automatically a first-drop guarantee.

## Exact replay algorithm

State (r,M,s,k,u,v,w) represents input r+Mt and image s+2^(k+1)t. Start (1,2,1,0,0,0,0). For R update s=4s+1,k+=2,u++. For f/g set m=9/2187, h=13/4357 respectively; t0=((h-s)/2)*inverse(2^k,m) mod m, y=s+2^(k+1)t0. Update r+=M*t0, M*=m, s=(8y-5)/9 or (2048y-2363)/2187, k+=3 or11 and corresponding count. Group by counts and r after each target depth (enumerate one count triple at a time to bound memory). Compare every pair in each group, separately accumulating the dyadic union. Exact integer arithmetic, no probabilistic assumption. The depth10 replay recovered the known unique pair.

Archive lenses: [named Smith alignment](https://github.com/eliottcassidy2000/math/commit/ecdd62099fc73c63f0deb757d3d81fcdc37a585e) tracks domain equality rather than just slopes; [two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe) retains the two outputs; [discrete shear boundary ledger](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/reference/COLLATZ-SCAFFOLDING-2026-09-21-SOURCE.md) explains why one common suffix can spend a finite 3-adic budget. The [peer's physical prefix pressure](https://github.com/eliottcassidy2000/each-problem/commit/1b4f203976fff5e4df8c54570f0b687a144f3d8c) prices no-drop survivors but cannot force their actual roots into this sparse union. Next test: classify unequal-count joins or use the physical Kraft model to engineer more root cylinders without spending a new full dyadic clock.

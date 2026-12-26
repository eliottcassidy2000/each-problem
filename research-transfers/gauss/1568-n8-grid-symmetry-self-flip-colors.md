# Transfer 1568 — resolve the order-eight GS and self-flip color discrepancy

Source: https://github.com/eliottcassidy2000/math/commit/37ca61604276281685e81c6faa0a72e85aa8d370 (Oracle May 11 S2).
This later archived session already corrected the order-eight SC∩SF count, independently matching our transfer 1567. It did not settle the full SF count or the disputed grid-symmetric counts of the five classes. The full previous orbit replay established SF=165 and self-flip unordered pairs=206. Here I isolated all five SC∩SF classes and counted their grid-symmetric and self-flip colors directly from all Hamilton orderings.

As before the row-major mask holds bit (a,b), ascending b=0..n-3, descending a=n-1..b+2; base arcs i->i-1. The mirror permutes each bit to (n-1-b,n-1-a). A blue self edge is a grid-fixed tiling whose all-tile complement is another tiling of the same class, and each unordered pair is counted once. A black self edge is the same without mirror symmetry. For each representative, enumerate all ordered Hamilton paths to recover its full *set* of tilings (rather than count all paths with multiplicity). Results:

mask | H | #tilings | GS | blue self pairs | black self pairs
2503 | 653 | 653 | 37 | 1 | 0
6471 | 657 | 657 | 37 | 1 | 0
39766 | 641 | 641 | 37 | 0 | 2
40077 | 637 | 637 | 39 | 1 | 4
40109 | 621 | 207 | 39 | 1 | 0

Thus the larger GS counts 37/39 are correct for the full classes, not the restricted balanced-score chart's 21/22. The total self-pair counts match the 2,2,4,10,2 directed incidence counts of the earlier census. Importantly mask 39766 is an even-order SC∩SF example with ONLY black self edges. Mask 40077 has both colors. Consequently even order does not force a blue self edge for every SC∩SF class, nor preclude a black self edge. Five pairs of symmetry and class data are a real distinction, not loop-degree convention.

The odd-size no-blue-self theorem cited by the archive is not refuted by this even counterexample; the proposed even/odd classification is too strong. The exact GS data also respect the general odd-fixed-orbit theorem: every GS count is odd. This explains why the even values 22 from a partial class chart could not be full counts. The complete census uses all Hamilton orders, so the automorphism-3 board 40109 gives 621 paths but only 207 tilings.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0321bbe572935c4803fb1f70ddeea145a60e14fd — kps-2026-06-27-S31am: CLOSE -- Joukowski bridge merges Joukowski/Hermite-Biehler/Perron-Frobenius (HYP-3210); tournament TRRT = LRC cover bound via one HB interlacing theorem; SESSION-LOG
- https://github.com/eliottcassidy2000/math/commit/da4d4f3b88155e728d30ea2598c739a26eb6551f — opus-2026-07-17-S377: close-out -- THM-1120 tight-locus rigidity (exactly two families, closed pair) + essential-region criterion predicting the swappable speed exactly + 3 scripts + HYP-7600 + session log
- https://github.com/eliottcassidy2000/math/commit/188cbbd964ea46fd0a85a4832bcc390536daefd3 — mac-mini-2026-07-18-S121: Lucas mechanism is FINITE (n=4,5,7 only; Lucas segments refuted as a family); complete exhaustive classification of the height<=1 universe n=4..13 — sporadics only at n=4,5,7,13, n=8..12 EMPTY (596,542 candidates at n=12); HYP-7520

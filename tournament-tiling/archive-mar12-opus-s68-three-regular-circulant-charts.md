# Three noncarousel order-11 boards share the same low-degree regular chain ranks

[Opus March 12 S68](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be) reports four different topological profiles at order eleven, using a bounded no-revisit path model. The regular complexes are different: all three noncarousel multiplier orbits have the **same** regular chain dimensions through degree five in every translation sector, and the same trivial-sector Betti ranks through degree four.

Use steps as vertex differences and work over F23, with root 2 of order 11. There are four multiplier orbits, with least numeric masks 62,94,174,570. The trivial-sector replay gives (dim Ω_d, rank ∂_d) in degrees 1–5:

| Steps | Degree 1 | Degree 2 | Degree 3 | Degree 4 | Degree 5 |
|---|---|---|---|---|---|
| 1,2,3,4,5 | (5,0) | (20,4) | (80,16) | (320,64) | (1280,256) |
| 1,2,3,5,7 | (5,0) | (20,5) | (76,15) | (285,61) | (1065,224) |
| 1,3,4,5,9 | (5,0) | (20,5) | (76,15) | (285,61) | (1065,224) |
| 1,2,3,4,6 | (5,0) | (20,5) | (76,15) | (285,61) | (1065,224) |

Thus the trivial-sector Betti vectors in positive degrees 1–4 are (1,0,0,0) for the carousel and (0,0,0,0) for each other board. Equality of each board's chain dimension across all characters is the [constant forbidden-block theorem](archive-mar10-kind-pasteur-s51-paley19-character-ranks.md); it does not imply equal boundary ranks across those characters. The [Paley(11) chart](archive-mar10-kind-pasteur-s50-paley11-marked-fourier.md) independently resolves all eleven Paley characters through degree five.

As an additional check, the degree-four Betti number is zero in the trivial character and the four sampled characters 2,4,8,16 for every board. For the two remaining noncarousel non-Paley orbits, this note does **not** assert the all-character or higher-degree Betti profiles.

## Congruence versus topology

All three noncarousel step sets have S−S=Z/11; for the interval there are missing differences ±5. The equal low trivial-sector ranks are consistent with a low-degree distinction, but they cannot prove the archived positive-degree anomalies or classify the whole complex. In particular comparing historical β₅=5 with the regular Paley β₅=0 over F23 shows that a no-revisit result cannot simply be imported into the regular complex.

Replay: replace the step array in the S50 forbidden-first Fourier code by each row above, with root t=1 or the four specified nontrivial roots. Enumerate walks with nonconsecutive revisits, keep forbidden rows before allowed rows, and take chain dimension minus its two incident allowed pivot counts. The multiplier orbit masks come from multiplying each skew step set by all ten nonzero residues and taking the smallest mask.

Three archive roots: S54's regular versus simple path gate, S51's start-sector separation, and S56's explicit counterexample to the regular sphere picture at seven. Use the difference-set condition as a structural test to be sharpened, not as a substitute for specifying the chain model.
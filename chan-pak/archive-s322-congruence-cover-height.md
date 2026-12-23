# S322: complete congruence coverage has superpolynomial height cost in this chart

[Source: simultaneous residue aperture versus absolute sparsity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session322_target_inverse_prime_channels_20261113/README.md).

Fix one of the archived strong chart families and let R(X) count its distinct positive Hamilton counts at most X. Its upper bound means R(X)≤A exp(B√(log X)) for constants A,B>0 (enlarge A for small X). For an integer modulus m let q=m/gcd(m,2) be the number of residues represented by odd integers. All those residues are attained somewhere in this chart, but the smallest height X_m by which they are all represented obeys
```
X_m ≥ exp((log(q/A))²/B²)      whenever q>A.
```
Every integer can witness only one residue at this modulus, so q≤R(X_m), giving the formula. In particular no polynomial in m bounds uniform aperture height. The result applies to any fixed finite union of these charts by replacing A,B by larger constants.

More locally, among the q admissible residues the fraction with a representative of height at most m^K is at most A exp(B√(K log m))/q, tending to zero for every fixed K. Thus even using the best available inverse in the entire chart cannot give a polynomial-height lift for a typical residue at increasing precision. This does not say that a fixed named residue has a large representative, or that a different changing-core family has this limitation. It quantifies the absolute cost which the source keeps separate from residue completeness.

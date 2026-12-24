# Typical mass-nine component pattern and blue limit

Chronological transfer S6502; source: [pinned archived proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/metagraph_nines_thirteen_fibres_20261201/README.md).

Assume the certified strong-presentation catalogue used in the source. Let ρ∈(0,1) solve ρ+ρ³=1. For W(z)=1/(1−z−z³), its unique smallest-modulus pole is ρ: equality in |z+z³|≤|z|+|z|³ requires both terms positive real at a root. The pole is simple, W(z)=c/(1−z/ρ)+analytic, c=1/(ρ+3ρ³).

At fixed unmerged mass nine, F₉=(2z⁵+2z⁶+z⁷)W²+z¹⁰W³. Consequently [zⁿ]F₉∼ρ¹⁰c³ n²ρ^(−n)/2. The single nonneutral core types contribute only O(nρ^(−n)); the fraction with two regular-five cores is 1−O(1/n). Their path count is 225·3^j for j neutral triangle components. For mass thirteen F₁₃=z⁵W², giving ∼ρ⁵c²nρ^(−n).

For self-converse mass nine the dominant term is D=z¹⁰(1+z+z³)W(z²)²; it contributes Θ(nρ^(−n/2)) on each parity because the prefactor has nonzero coefficients of both parities. The remaining (2z⁵+z⁷)W(z²) is O(ρ^(−n/2)). The three-blue and one-blue central cores therefore have fraction O(1/n); the mean blue count B₉/S₉ on each actual parity subsequence tends to 3 with error O(1/n). For mass thirteen S₁₃=z⁵W(z²), only odd orders occur, and B₁₃/S₁₃=3 identically there. This describes the catalogue's fixed fibre, not the complete tournament census A000568. The distinction between ordinary counts and presentation mass is essential.

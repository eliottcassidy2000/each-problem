# Transfer 506 — quantized squared-spectrum defect for regular tournaments

Source [opus 2026-03-12 S57](https://github.com/eliottcassidy2000/math/commit/24a89e243443a360ad3c549dddf127c48e64cc15), THM-128/129. Order-13 circulant maximum H=3,711,175 is independently replayed in S505; Satake is not the maximizer. The observed p mod 4 optimization dichotomy does not follow from finite cases. In its odd-step eigenvalue formula the exact maximum modulus is 1/(2 sin(π/(2n)))~n/π, not n/(2π). THM-129 also mixes allowed tuples with the actual Ω chain dimensions; its Euler characteristic assertion beyond the tested primes stays open in the distinct-vertex convention. With rational coefficients all nontrivial prime-cycle eigenspaces have equal dimensions by Galois action (not merely Euler characteristic); thus the stated p=11 low degree allocation follows from 5<10.

## All regular tournaments: exact lattice of possible spectral variance

Let n odd, A ordinary 0/1 adjacency of a regular tournament, m=(n−1)/2, λ=(n−3)/4 and q=(n+1)/4. A commutes with A^T=J−I−A because AJ=JA=mJ. Hence A is normal, and on the zero-sum subspace let ζ_i be its complex eigenvalues. Define V=Σ_{i=1}^{n−1}(|ζ_i|²−q)².

The symmetric matrix B=A A^T−λJ−qI has diagonal zero and row sums zero (m²=nλ+q). Its nontrivial eigenvalues are |ζ_i|²−q, and its off-diagonal entries are c_ij−λ, c_ij the integer number of common outneighbors. Therefore
 V=Σ_{i≠j}(c_ij−λ)².

For n≡3 mod4, deviations are integers, and their sum over unordered pairs is zero. Their squares sum to an even integer by t²≡t mod2. Consequently V∈4Z_{≥0}, and V=0 iff the tournament is doubly regular.

For n≡1 mod4, deviations are half-integers t+1/2. Each square is 1/4+t(t+1), with t(t+1) a nonnegative even integer. Consequently V∈n(n−1)/4+4Z_{≥0}. The baseline is attained exactly when every common-neighbor count is a nearest integer to λ (nearly doubly regular). Nonattainment costs at least four.

For a cyclic tournament, c_d=|S∩(S+d)| is invariant under sign d↔−d and its sum over d≠0 is (n−1)λ. The same proof on unordered distance pairs gives V/n in 4Z_{≥0} for n≡3 mod4 and (n−1)/4+4Z_{≥0} for n≡1 mod4. Thus the first nonflat / non-nearly-flat gap costs at least 4n rather than four. It depends on the marked distance chart, not primality. This is squared spectral-magnitude variance, not the max-minus-min spread.

## Exact census

For each odd n=7,9,11,13,15,17,19,21,23 enumerate all 2^((n−1)/2) cyclic connection sets; evaluate V/n by summing (4 c_d−(n−3))²/16, with integer numerators. Minimum and next spectra:
- 7: 0 (2), 4 (6).
- 9: 2 (6), 6 (4), 10 (6).
- 11: 0 (2), 4 (10), 8 (10).
- 13: 3 (4), 7 (24), 11 (12).
- 15: 8 (32), 12 (16), 16 (40).
- 17: 8 (16), 12 (32), 16 (32); the lower lattice baseline 4 is not attained.
- 19: 0 (2), 12 (42), 16 (36).
- 21: 9 (24), 13 (48), 17 (24).
- 23: 0 (2), 12 (22), 16 (22).

Parentheses give labeled connection-set frequencies. At 13, the four least-variance boards are the Satake orbit, yet maximum H is on the interval orbit, so the exact variance lower bound does not optimize H. At 19 and 23 the lattice predicts a possible defect 4 but the restricted census excludes 4 and 8. Classify the first nonzero Paley defects uniformly rather than extrapolating Hamilton maxima. This is an exact arithmetic obstruction and limited finite census, not a global extremal or Chan–Pak theorem.

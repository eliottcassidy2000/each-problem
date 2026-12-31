# Positive-density prime witnesses on the 3 and 11 square rays

**Claim (unconditional, scoped).** Fix d=3 or 11, an odd positive modulus m, and any residue r modulo m. For all sufficiently large F, at least c(d,m)F odd integers f in [F,2F] with f=r (mod m) admit df²=a²+2p with a positive odd integer and p prime. Indeed a positive fraction of those f have ≫_{d,m} F/log F such representations. This is a positive-proportion result on thin rays; it does not imply every f, nor Euler's conjecture.

## Lower first moment, actual prime elements

Use K=Q(√d) and O_K=Z[√d]. Take α0=1+√3 for d=3, or 3+√11 for d=11; each has norm −2 and signs (+,−). For each odd prime q|m, select a residue a0 modulo q such that a0²≠d r² (mod q); at most two residues are forbidden. Lift and combine to a0 modulo m. Since 2 is invertible modulo m, α0 is a unit in O_K/mO_K, and β0=(a0+r√d)/α0 in that ring is a unit as well. Choose a totally positive integral representative of β0 by adding a sufficiently large positive multiple of m.

Write α=α0 β, with β a totally positive prime element in that congruence class. Impose the following rectangle on its two signed α embeddings:
  2√d F < α^(1) < (9/4)√d F,
  (1/2)√d F < −α^(2) < (3/4)√d F.
The corresponding β rectangle has fixed positive endpoints proportional to F. Rademacher's prime-element rectangle theorem, quoted as equation (1) in T. Mitsui, *Generalized Prime Number Theorem* (1957), https://www.jstage.jst.go.jp/article/jjm1924/26/0/26_0_1/_pdf , applies to fixed field and fixed ideal mO_K and the totally positive residue β0. Subtracting the four bounding rectangles gives ≫_{d,m} F²/log F prime elements in this rectangle: the main double integral has positive rectangular area and log(uv)≍log F, while the exponential error is o(F²/log F).

Discard residue-degree-two prime ideals and finitely many ramified primes. Their norms are at most C_d F², so there are O_d(F) such ideals, and for each ideal the number of associates in the fixed ratio rectangle is O_d(1), since the totally positive units are cyclic. All remaining β have positive rational prime norm p, hence α has norm −2p. Writing α=a+f√d gives f between 5F/4 and 3F/2 and a>0. Since p is odd, a and f are of the same parity and cannot both be even (norm then divisible by 4); they are odd. The chosen congruence gives f≡r mod m. Distinct β give distinct ordered (a,f), and p is uniquely determined. This proves
  Σ_{F≤f≤2F, f odd, f≡r mod m} R_d(f) ≫_{d,m} F²/log F,
where R_d(f) counts positive odd a with p=(df²−a²)/2 prime.

## Upper second moment without an unjustified uniform singular-series bound

For fixed f, sieve a in the positive odd interval below √d f. For odd q, the number ρ_f(q) of forbidden residues is 1 if q|df and otherwise 1+(d/q). CRT gives for squarefree odd e the main local factor ρ_f(e)/e and error O(2^ω(e)). Here the use of odd a merely changes the ambient interval size and leaves all odd-prime residue counts unchanged.

Apply the upper-bound fundamental lemma in Kevin Ford, *Sieve Methods Lecture Notes* (2023), Theorem 3.6(a,b), https://ford126.web.illinois.edu/sieve2023.pdf#page=38 , with D=F^(1/2), z=F^(1/200), and density g(q)=ρ_f(q)/q for odd primes, g(2)=0. Uniform sieve dimension ≤2 follows directly from ρ_f(q)≤2 and Mertens' product bound. The total errors are O(Σ_{e≤D}2^ω(e))=O(D log D). A prime p≤z can evade the upper sieve only at O(z) roots (the positive a is unique for each p). Thus
  R_d(f) ≪ F Π_{3≤q≤z}(1−ρ_f(q)/q) + O(F^(1/2)log F+z).
The fixed nonprincipal quadratic character and the prime number theorem in residue classes give the base product for f=1 of order 1/log z. At a prime dividing f, the only possible increase is the factor (q−1)/(q−2) when q was split. Therefore
  R_d(f) ≪_d (F/log F) G(f),
  G(f)=Π_{q|f, q≥3}(1+1/(q−2)).
The factor G is essential: it is not uniformly bounded in f.

Its square has bounded average. Put h(q)=(1+1/(q−2))²−1≥0 and extend h multiplicatively on squarefree odd integers, zero otherwise. Then G(f)²=Σ_{e|f}h(e). Consequently
  Σ_{f≤2F} G(f)² ≤ 2F Σ_e h(e)/e
  =2F Π_{q≥3}(1+h(q)/q) = O(F),
as h(q)=O(1/q). In particular Σ R_d(f)² ≪_d F³/log² F. This applies to the restricted residue class too, by positivity.

## Positive fraction, even with many representations

The first moment supplies a constant c>0 depending on d,m. Delete f with R_d(f)<(c/4)F/log F; their total contribution is at most (c/2)F²/log F by the trivial cardinality bound 2F. The retained first moment is still ≥(c/2)F²/log F. Cauchy−Schwarz against the second moment gives ≫_{d,m} F retained f. This proves both assertions.

As a small arithmetic sanity check (not used in the proof), enumerating all odd f in bands F=32,64,128,256 and all positive odd a gave the following unrestricted counts of successful f / total representations / sum of squares of representation counts:
- d=3, F=32: 16, 219, 3103 (fixed rectangle witness count 6).
- d=3, F=64: 32, 771, 19339 (fixed rectangle witness count 18).
- d=3, F=128: 64, 2703, 119039 (fixed rectangle witness count 51).
- d=3, F=256: 128, 9540, 740330 (fixed rectangle witness count 202).
- d=11, F=32: 16, 309, 6499 (fixed rectangle witness count 4).
- d=11, F=64: 32, 1104, 41366 (fixed rectangle witness count 21).
- d=11, F=128: 64, 3882, 256860 (fixed rectangle witness count 73).
- d=11, F=256: 128, 13934, 1647378 (fixed rectangle witness count 289).

## Relation to current work

The earlier conductor-sector law (commit 1d710e36796adfc411580ebeea77207c763865f7) held the target f fixed and required primes in a tiny normalized sector of a changing order. Here f is summed, the field and modulus remain fixed, and the rectangular prime theorem applies. This is exactly why it succeeds at P1 on a positive fraction even though the pointwise weighted sieve presently only reaches P3 on fixed rays. The obstruction to upgrading positive proportion to all f is a genuine uniform lower bound on the individual f coefficient, not an omitted elementary local congruence.

Archive links: 3/11 bracket in session74 arithmetic (https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/session74_eleven_mechanisms_20261027/session74-arithmetic/README.md); same-frame height (https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd); finite character profiles (https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df).

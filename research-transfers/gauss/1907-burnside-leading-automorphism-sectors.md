# Transfer 1907 — exact leading automorphism sectors of the deformed Burnside count

Source: [Monad S560](https://github.com/eliottcassidy2000/math/commit/8c17e6cc6e341f46edfbaad5533fae4ab3d63d9e), exact float-free A000568 / SC / merged count. The archived odd-partition formula is taken as established. Here the error behind the identity-permutation approximation is computed through its next two exponential scales, with a uniform tail proof.

For fixed q≥2 let A(n,q)=Σ_(odd λ⊢n)q^c(λ)/z(λ) with c unordered-pair orbit count. Write (n)_j falling factorial and N=binom(n,2). Then as n→∞
```
n! A(n,q)/q^N =
1 + (n)_3/3 · q^(−2n+4)
  + (n)_5/5 · q^(−4n+12)
  + (n)_6/18 · q^(−4n+14)
  + O_q(n^9 q^(−6n)).
```
This is the actual q=2 tournament count approximation and the q=4 doubled self-converse approximation, not a floating estimate.

Proof: expand the sum as a sum over individual odd-cycle permutations σ; each contributes q^(−D(σ)), pair-orbit deficit D=N−c. Identity contributes 1. The possible nonidentity supports below seven are 3 (one 3-cycle), 5 (one 5-cycle), and 6 (two 3-cycles). Their permutation counts are (n)_3/3, (n)_5/5, and (n)_6/18. For support3 the internal loss is 2 and external loss 2(n−3), giving 2n−4. For support5 losses 8 and 4(n−5), giving 4n−12. Two 3-cycles lose 4 internally within cycles, 6 between them, and 4(n−6) outside, giving 4n−14.

At sizes 7,8,9 the possible types are respectively (7),(5,3),(9),(3,3,3) [the latter two at support9]. Their deficits are at least 6n−30, by the exact internal orbit counts and external losses. At arbitrary support s, every moved pair has orbit length at least three: no odd permutation can stabilize a pair by transposition, and a pair involving a moved site cannot be fixed pointwise. Hence D≥(2/3)[s(n−s)+binom(s,2)]=s(2n−s−1)/3. There are at most n^s permutations of support s. For 10≤s≤n/2 the bound n^s q^(−s(2n−s−1)/3) decreases geometrically for large n, since successive exponent deficits differ by at least (n−2)/3. Its first term is n^10 q^(−(20n−110)/3)=o(n^9 q^(−6n)). For s>n/2 use D≥n(n−1)/6 and at most n! permutations in total, likewise negligible. This proves the stated remainder.

Interpretation: after the single 3-cycle correction, the two separated 3-cycles and one 5-cycle compete at exactly the next leading exponent. In particular merely extending the smallest prime cycle does not capture the full second sector. The q factor is an actual orbit weight, not a heuristic numerical echo. This is a refinement of the archived exact count, which already used the correct odd-cycle filter. No claim about exact uncovered Hamilton numbers or count selectors follows from this asymptotic enumeration.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0f60645e2b9f3aa63237cd636a3c65a4158e26d2 — kps-2026-07-05-S6: HYP-4112 LRCPeelCompression.lean GREEN kernel-pure first-compile (24B top-compression of gap violators: peel_height_bound + gap_compressed_24 via citation floor 1/12 > 2/25 + real interval escape); corpus 8664; gap-violator profile complete
- https://github.com/eliottcassidy2000/math/commit/e05499d9c37f27f700d4641fe1426c3bc4765279 — opus-2026-06-01-S527: cascade proof of LRC at n=3..8, automatic for n>=7
- https://github.com/eliottcassidy2000/math/commit/86ccaf1d1766c15d8274b62196fff3126dfb4a07 — death-star-2026-07-19-S59j: per-modulus split reaches the tower -- member_4_127_exact KERNEL THEOREM (91 per-modulus decides, 92 s, memory bounded); Lean pipeline taxonomy complete; THM-1271 s7 addendum; HYP-7990; backlog xxiii

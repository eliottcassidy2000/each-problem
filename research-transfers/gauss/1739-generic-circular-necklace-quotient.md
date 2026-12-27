# Transfer 1739 — exact generic circular subquotient of A000568

Source https://github.com/eliottcassidy2000/math/commit/bad4d306d323cbf736f5d79c653ed4a0bf009f03; S509 projection probe. Status: direct enumeration theorem for strict half-turn realizations (no coincident or antipodal pairs). No assumption about integer-speed clock coverage.

From transfer 1737 a rooted generic phase tournament is determined up to rooted isomorphism by the ordered folded tag word of length n−1, giving 2^(n−1) rooted types. We now remove the observer. For any generic configuration put all n phase points and their n antipodes in cyclic order. Mark an actual point by 1 and antipode by 0. The resulting cyclic word of length 2n obeys w_(i+n)=1−w_i. Conversely any such antiperiodic word can be realized by equally spaced 2n slots, taking the 1's. No two chosen slots are antipodal. A root choice is a rotation starting with 1; the next n−1 bits are exactly its folded half tags (actual in the first half=L, antipode=R). Thus two such tournaments are isomorphic iff their words agree up to rotation: if isomorphic choose corresponding roots and apply the rooted reconstruction; the converse follows from the same construction. Reflection is not an additional identification unless it already gives equivalent rotations. This supplies the exact circular quotient, not all tournaments counted by A000568.

Burnside for the shift action of C_(2n) on the 2^n words gives
C_n=(1/(2n)) sum_{d|n,d odd} φ(d) 2^(n/d).
Indeed rotation by k imposes period g=gcd(k,2n). If g|n antiperiodicity is impossible. Otherwise n mod g=g/2, the g-periodic word has 2^(g/2) choices. Write g=2n/d, d odd; there are φ(d) rotations of this gcd.

The automorphism group is exactly the rotation stabilizer: every rooted automorphism is identity by the folded order, and each stabilizing rotation gives a unique automorphism moving the chosen root to that rotated 1. Its order d is odd. With A(m)=sum_{e|m,e odd} μ(e)2^(m/e), Möbius inversion counts primitive antiperiodic words of length 2m. At order n, the number with automorphism group C_d is A(n/d)/(2n/d) for odd d|n. Thus C_n~2^n/(2n), overwhelmingly asymmetric; nontrivial stabilizers have total O(n 2^(n/3)) word mass. The pointed/unmarked weighted identity is sum over classes n/|Aut|=2^(n−1).

Replay enumerated all 2^n first halves for n≤14, appended complements, canonicalized cyclic rotations and counted stabilizers. C_n=1,1,2,2,4,6,10,16,30,52,94,172,316,586. At n9, 28 rigid, one C3, one C9. At n12, 170 rigid and two C3. All matched exact Burnside totals. This is an exponential-size geometric subquotient, rather than the much larger unconstrained A000568 base.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b688554cf4662fea9bb2d7d827651e9d078dddec — mac-mini-2026-07-16-S126: close-out -- THM-926 T2 PROVED (resonance identity, refereed 10/10; level-5 wall COMPLETE) + c0 = 17/84 over the full scope (k=6 completion) -- the LRC(14) mathematics in this decomposition COMPLETE; remaining = bookkeeping + Lean + HYP-7150 + session log
- https://github.com/eliottcassidy2000/math/commit/8ffc4f868e9935cecf1ccc9cb4347137bd6e1881 — kind-pasteur-2026-03-22-S20cf: recursive meta-graph -- 3 mechanisms, RP^2, moduli space
- https://github.com/eliottcassidy2000/math/commit/2f75a0ae886b4486ca92c9d7850e378bb1e1b7e1 — opus-2026-03-24-S286: session close — Petersen connection explored

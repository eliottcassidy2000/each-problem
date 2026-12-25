# Transfer 775 — The exact 3-adic Lucas clock

Source: 1baf8ab20b2e546404908e74bd056f3eea397f2f (S116m7): the session title and conclusions identify 7,47,2207,4870847 as L_4,L_8,L_16,L_32 with the first composite rung 1087·4481. The commit is a session-opening metadata receipt; the parent archive also records F16=3·7·47. We retain the correct Chebyshev and Lucas identities but do not infer a universal prime-chain length from a first factorization.

Write U_k=L_(2^k), k≥3. For every j≥0,l≥1,
 v3(U_(3+j+l)−U_(3+j))=3+v3(l).
Thus for every r≥3 the sequence modulo 3^r cycles through precisely ALL residues x≡20 mod27, each once, with exact period 3^(r−3). Its initial residue at r=3 is 47≡20. This is a full named clock, not just a modular class.

Proof. Work in the unramified quadratic extension Q3(sqrt5), since 5 is nonsquare mod3. Normalize its valuation by v3(3)=1. Let alpha=(1+sqrt5)/2, alpha²=alpha+1. Then z=alpha^8=21alpha+13, so z−1=3(7alpha+4) and v3(z−1)=1. For w=z^(2^j), v3(w−1)=1 by the odd-prime lifting-exponent argument (binomial expansion, units modulo3). By Binet, U_(3+j)=w+w^(-1). For q=2^l,
 w^q+w^(−q)−w−w^(−1)=(w^q−w)(w^q−w^(−1))/w^q.
Its valuation equals 2+v3(q−1)+v3(q+1)=2+v3(4^l−1)=3+v3(l). The difference is a rational integer so this is also its ordinary valuation. Reduced modulo3^r, equality of two rungs is therefore equivalent to their indices agreeing modulo3^(r−3). All rungs lie in the initial coset mod27; its cardinality equals the period, proving surjectivity. Haar measure on the 3-adic index extends (by the exact isometry after rescaling) to Haar measure on the affine ball 47+27 Z3. The arithmetic carries are genuinely 3-adic, unlike a heuristic independence assumption for least representatives.

Consequences: no rung k≥3 has an Eisenstein-splitting residue 1 mod3 as a WHOLE (each is 2 mod3), yet split prime factors can and do occur, e.g.1087. An odd number of inert prime factors counted with multiplicity is required at every rung, without forbidding an even number of split factors or composite values. On the prime-failure schedule in Cauchy's https://github.com/eliottcassidy2000/each-problem/commit/8cb9aa77b4faad674e340158003b7f88a11117e3 this provides an exact fixed-seed clock at the place 3, but 3 is not a factor slot and the clock does not decide primality.

Replay: r=3..11, 9,841 visited phases, computed U_{k+1}=U_k²−2 modulo 3^r and checked every residue in the coset occurs once before return. All passed.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/8a1ee65eb7e01b571ad6ec0da5ffef314ca00c74 — kind-pasteur-2026-07-20-S128c129: THM-1765 -- H leaves the moment-nullcone ladder at n=6 (spectral for n<=5, co-spectral split H in {13,17} at n=6), so H is #P above the holonomic ceiling; ladder = rational<algebraic<holonomic<#P, tournament spans it. LRC = extremal dual not nullcone (honest limit). MomentNullcone.lean interface built sorry-free (detect+ofMonicRec, shared engine). Answers THM-1750 named-next 1,2,3
- https://github.com/eliottcassidy2000/math/commit/8d036a6657412bb847c13cde40f996b2b90c6cb9 — kps-2026-06-22-S41: session-log + memory (tournament spectrum reframe, binding scale invariant)
- https://github.com/eliottcassidy2000/math/commit/4e387ddf1553188f23b8982fc1b3bb40761b97c5 — opus-2026-05-30-S2: add historian tangent index

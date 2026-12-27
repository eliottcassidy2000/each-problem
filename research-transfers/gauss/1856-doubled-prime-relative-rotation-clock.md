# Transfer 1856 — doubled-prime two-orbit strong symmetry and the relative clock

Source: https://github.com/eliottcassidy2000/math/commit/8339e640ec95afabf36f23d144edf27ed8d3ae78 (S546o). Extends the two-cycle Burnside sector, not Goldbach/Lemoine or LRC itself.

**Theorem.** Let n=2q, q odd >=3. Fix a permutation with exactly two odd cycles of lengths a,b (a+b=2q), d=gcd(a,b). Its strong fixed tournaments number
`2^(q-1)(2^d-2)`.
Among them the relative rotation clock has exact minimal period e>1 dividing d, with
`2^(q-1) sum_{f|e} mu(e/f) 2^f`
boards. The subgroup of independent rotations of the two shores preserving the entire board has order ab/e.

Proof: internal arc choices give 2^((a-1)/2+(b-1)/2)=2^(q-1). Each internal circulant is strong: its rotations act transitively and the SCC quotient of a tournament is a line, whose automorphisms are trivial. Let i,j be shore indices. The cross arcs depend exactly on j-i mod d (the simultaneous translation orbits). A constant cross word is the only failure of strongness, because any mixed word supplies both shore directions. Independent rotations (u,v) preserve internal boards, and preserve the contacts iff v-u is 0 mod e. The onto map C_a x C_b -> C_e has kernel ab/e. The period count follows by divisor inversion. This does not claim that rotations are all automorphisms.

**Primality detector restricted to this sector.** For odd prime q, a≠b forces d=1, so no unequal two-orbit strong sector exists. The sole strong sector (q,q) has exactly (2^q-2)2^(q-1) fixed boards per named permutation; each has relative stabilizer precisely the diagonal C_q. Conversely composite q has a proper odd divisor d>1; a=d,b=2q-d gives a nonempty unequal strong sector. In fact the number of unequal unordered length patterns with gcd d is phi(q/d)/2 for each proper divisor d of q: write a=d u, b=d(2q/d-u), 1<=u<q/d with u odd and coprime to q/d. Each residue unit modulo the odd q/d has two lifts in [1,2q/d), one odd; exactly half of these odd lifts lie below q/d, so the count is phi(q/d)/2. (The factor one-half is essential.) Thus the number of unequal patterns with d>1 is (q-1-phi(q))/2. This is a literal symmetry detector, not an inference from numerical echoes. It is a marked refinement of the previous strong Burnside quotient recurrence (transfer1855).

Replay: enumerate all binary cross words for odd q=3..29 and a<=q, d<=15. 44,678 words, 137 divisor-bin exact checks. At q=9, the extra sector is (3,15); at q=15, (3,27),(5,25),(9,21).

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/58aceff08c67f64adb6cad86111a90134afd1e65 — kind-pasteur-2026-07-07-S59: HYP-4797 -- THE DIAMETER FLOOR: one-line subset lemma (E subset F => maxgap(E,x)>=maxgap(F,x) pointwise) + opus-S134 Farey roof => mu_1/7(E) >= mu_1/7(AP_{D+1}) >= m_P for every 13-set with primitive diam D<=75 (exact crossing n=77) -- k=13 quantitative floor PROVED on bounded diameter, survives death-star capstone (AP as SUBSET not minimizer); k=12/11 bites diam<=23/15; mean leg diam<=21 contains monad record; deficit = zero-sum weight>=3 relations only (translation + pair-uniformity symmetries); 2 scripts + outs + reflection + proof-map + INDEX
- https://github.com/eliottcassidy2000/math/commit/ccc0091a870043201b42833a9e52788c2ec74014 — mac-mini-2026-07-13-S92: FOUND arc-transitivity breaker = danger circle Z/14=Z/2xZ/7 (complement factors W_2*W_7=W_14); Paley-Z_7 c3=14; tournament:runner::X(1):X_0(14); HYP-6575 + reflection
- https://github.com/eliottcassidy2000/math/commit/edf048c85f1bad88836362660e26cc66e10afbc6 — monad-explorer-2026-07-09-S8: THM-678 multi-detuned counting dispatch PROVED + d=2 residual = 2-adic descent + ten-angles reflection + blocking/supply duality measured (corr +0.457, min supply 6); conservation floor named; THM-671->677 renumber; HYP-5787; canon + INDEX + log
The diameter floor retains the actual containing interval; here the orbit type is likewise retained. The CRT danger circle separates factors before counting, and the detuned dispatch's branch orbit is exactly the kind of quotient that fails to retain hidden stabilizers unless period is recorded.

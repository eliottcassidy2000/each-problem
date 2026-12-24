# Four-letter bounded-block semigroup has no odd-modulus or pure dyadic residue obstruction

Archive 178, KPS 2026-11-11 S25 [block law and bounded-run coverage question](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s25_euler_field_bridge_law_20261111/README.md). Session206 already proves unrestricted O/Z congruence projection; here we prove a much stricter finite-block result (only five invertible blocks of length at most4) and all-order primitive STATE reachability modulo every odd m. Separately an exact J-only 2-adic clock from four finite seeds gives every odd residue mod2^s. We do not assert simultaneous CRT with the 2-part or actual integer coverage. HYP-9677 remains open.

## 1. Five actual block matrices

Use S25's root-change block coordinates (A,W,d), beginning with physical rooted edge (1,2,0). Each block is an actual new apex with at most four spine letters, first spine bit 1 and last 0 for nonempty blocks (including empty). Take
    J=M_empty=[[1,1,-1],[1,1,0],[1,0,-1]],
    a=M_10=[[3,3,-1],[3,4,0],[1,0,0]],
    b=M_1000=[[9,15,-1],[9,16,0],[1,0,0]],
    c=M_1010=[[9,11,-1],[11,16,0],[1,0,0]],
    d=M_1100=[[11,13,-1],[13,16,0],[1,0,0]].
All determinants powers of2 (1,4,16,16,16). Thus over every odd modulus this finite positive semigroup is a group: inverse of a generator is a sufficiently high positive power. This argument converts formal inverse products back into literal bounded-block tournament words; no negative move is used in the final physical witness.

## 2. Surjective primitive-state orbit away from3

Work over R=Z/m for gcd(m,6)=1. The quotients U1=c b^(-1), U2=d b^(-1), viewed as matrices with entries (x,y,z) at positions (12,23,13), are upper unitriangular with
    U1: (−1/4,2,9/4),  U2: (−1/8,4,25/8).
Their commutator is I−(3/4) E13. This central coefficient is a unit away from3. The (x,y)-projection generates all R² (determinant −3/4), and the central unit generator supplies every E13 coefficient. Thus the generated subgroup contains the full upper unitriangular U3(R).

Let U∈U3(R) send J e1=(1,1,1) to e3 (take U13=U23=−1, U12=0), and L=UJ. Conjugate I+tE12 and I+tE13 by L. Their added rank-one matrices are t e3 times row2 or row3 of L^(-1). These rows annihilate e3 and have an invertible 2x2 coefficient matrix on e1,e2, because L e1=e3 and L invertible. Products of the two commuting conjugate families produce every lower E31,E32. The commutator of E23 and E31 supplies E21. Hence every elementary transvection is generated. Over each local factor p^s elementary row operations are transitive on primitive vectors (move a unit component to first position, clear the others, scale by determinant-one diagonal elementary product). CRT recombines. This yields all primitive state vectors over R.

## 3. The exceptional 3-adic lift, not just a finite modulus check

Over F3 the same five matrices generate all SL3(F3). Here are explicit positive chronological words; write e for J and use the a,b,c,d names above:
    aceeed = I+E12,
    eeedaa = I+E23,
    caca   = I+E31             (mod3).
The equalities are direct small matrix products, chronological order acting on column (first letter applied first). These three cyclic elementary directions generate the other transvections by commutators, and hence SL3(F3). In particular all nonzero mod3 vectors are reachable.

For each j≥1 our central commutator I−(3/4)E13 has powers I+3^j t E13 over Z/3^s (choose exponent with the desired coefficient, e.g. −4·3^(j−1)t; inverses translate to positive powers in the finite group). Conjugate by a group word whose reduction mod3 is any g∈SL3(F3). Applied to a state v, this adds 3^j t (g E13 g^(-1) v) modulo3^(j+1).

The correction vectors span F3³ whenever v mod3 is nonzero: for every u not parallel to v choose a linear form φ with φ(u)=0, φ(v)=1. The rank-one nilpotent uφ is conjugate to E13 by a determinant-one basis (column1=u, column3 with φ=1, rescale column2 within ker φ). Its action on v gives u. These nonparallel vectors span the whole space. Products of the level-j conjugates add corrections mod3^(j+1), preserving the lower state digits. Therefore after matching any desired primitive state modulo3, lift one digit at a time to any primitive state mod3^s. This is an exact physical residue compiler, not a claim about the actual 3-adic closure of integer H-values within the ordinary height interval.

## 4. CRT for ALL odd moduli

Write m=3^s m0, gcd(m0,6)=1. First reach the target primitive vector on the 3^s component by the lift above. The other component remains primitive because every generator is invertible. To adjust it independently, use U1^(3^s), U2^(3^s). Each is identity modulo3^s: for upper unipotent I+N, N³=0, binom(3^s,2) divisible3^s. Modulo m0 these powers generate the same individual cycles as U1,U2, because (I+N)^m0=I for odd m0 and gcd(3^s,m0)=1. Therefore their upper group on m0 is full U3, with identity on 3^s. Conjugation by J preserves identity on 3^s and gives the lower transvections on m0 exactly as in section2. Adjust the m0 vector to arbitrary primitive target. Done.

**Theorem:** For every odd m, the orbit of the physical rooted edge under the five bounded-block generators is exactly the primitive residue vectors (A,W,d) mod m. It follows that every desired H residue mod m is realized, choosing target vector (r,1,0). Append any number of empty J blocks in multiples of its finite order modulo m to retain the residue and make H arbitrarily large (the physical root-change count strictly increases from the rooted edge, by the source monotone inequalities). All words have at most four spine letters between root changes. They also never create a new OJ/JZ reset seam after the first root-change boundary (each nonempty block begins O, ends Z, empty blocks contribute J), so modular surjectivity is compatible with avoiding the rank-one ideal. This does not assert prime outputs beyond the local residues.

## 5. Separate dyadic residue theorem with an exact four-seed clock

J^8=I+4C with
    C=[[14,17,-5],[17,20,-6],[5,6,-2]].
Its first row after squaring C is even. If v satisfies e1 C v ≡2 mod4, then for integers t,u≥0,
    v2(e1 J^(8t)v − e1 J^(8u)v)=3+v2(t−u)   (t≠u).
Proof: J^(8u)v≡v mod4. Expand (I+4C)^(t−u), taking t>u. The first term has valuation3+v2(t−u). The j=2 term has valuation≥4+v2(t−u) since e1 C² is even and v2(binomial(d,j))≥v2(d)−v2(j) via j binomial(d,j)=d binomial(d−1,j−1). Every j≥3 has 2j−v2(j)>3, so cannot cancel the first term. This proves the isometry for the scalar A read, not just matrix order.

Four literal seeds from the edge give A mod8 and e1(J^8−I)v mod16=8:
    residue1: blocks 10,1100 -> (241,293,9)
    residue3: blocks 10,empty -> (19,20,8)
    residue5: block1100 -> (37,45,1)
    residue7: block1000 -> (39,41,1).
For fixed seed, clock t mod 2^(s−3) maps bijectively to its A-residue class modulo2^s (isometry plus cardinality); for s≤3 use seed alone. Thus every odd residue mod2^s occurs at this same four-letter block cap, with arbitrarily large H by continuing the clock in whole laps. We emphasize: simultaneous prescription on 2^s AND an odd factor is still a separate gluing problem; these two results do not silently combine finite semigroups with singular 2-adic generators.

Controls: direct modular orbit census using the generators from edge or singleton gives all primitive vectors at 3,9,27,81 (26,702,18954,511758). Mod3 group census for generators has 5616 matrices, as predicted by explicit elementary words. Dyadic seed calculations are exact and isometry is proved by binomial valuations. No global finite coverage threshold is promoted.

## Cross-session roots
- [TIC finite run-cap repair](https://github.com/eliottcassidy2000/math/commit/74645cb6482db96d56aadbb9e18852f7eee44739): a long run could overflow the chosen encoding, but bounded blocks plus continuation preserve semantics. Our four-letter block cap is intrinsic to the legal word family, not a cap on total word length.
- [LRC covering deep-hiding dichotomy](https://github.com/eliottcassidy2000/math/commit/f0dd638fa107803497fc4909cfe3fdb02efb1f6a): clearing shallow moduli is not a uniform global proof. Here exact local primitive orbits show a possible obstruction must be subtler than one odd modulus.
- [Scaled core then modular clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/SESSION-LOG-HISTORICAL-THROUGH-2026-07-21.md#L109): the named core and the boundary clock carry separate information. Here off-3 triangular group, 3-adic corrections and dyadic isometric clocks are different exact local carriers.
- Peer [Euclid all-depth golden projective clocks](https://github.com/eliottcassidy2000/each-problem/commit/202237b9f9f3f584edf4bd24c12c08039600b6ee) and [prefix CRT gluing](https://github.com/eliottcassidy2000/each-problem/commit/3d0bc12d32e3a51820ed35abe26eaa63aa8e95a9): retaining the whole operator makes valuation-level corrections lawful. Here we already close odd-primary gluing; the remaining mixed 2/odd problem must respect singular two-adic matrices rather than assume CRT for positive words.

Chan–Pak/HYP-9677 and JC(2) remain open. The historical S25 Euler-field Mathieu result was credited and extended in pass177.

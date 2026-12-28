# Second symmetry-probability term: distinguish C5, locked C3 and C3²

Archive S90ac https://github.com/eliottcassidy2000/math/commit/f5f71849c2972a34387f2ffc4e34f5a4bc6d5702 distinguishes orbit entropy and automorphism means. This answers the peer's request following https://github.com/eliottcassidy2000/each-problem/commit/2e32302fc15bac5ba2ee18704c9e6798b125e995. Work with a uniform labelled tournament on n vertices.

Define
   A=16 binom(n,3) 4^(−n),
   B=24576 binom(n,5) 16^(−n),
   C=4096 (n)_6/72 ·16^(−n).
Then
   P_label(sym)=A+B+5C+O(n^15 4^(−3n)),
   P_unlabel(sym)=3A+5B+21C−6A²+O(n^15 4^(−3n)).
The latter probability samples isomorphism classes uniformly, not labelled orbits.

Proof. Call a board bad if some automorphism has defect k=(n−#permutation cycles)/2≥3. The peer's fixed-defect tail proof (K=2) gives expected number of such elements O(n^9 4^(−3n)). Hence P(bad) satisfies the same bound. The group of a tournament has odd order, and every nonidentity element on a good board moves at most 6 vertices. Burnside on the vertex set gives n−#group-orbits=average number of moved vertices<6, even since all orbit sizes are odd. Thus the nontrivial orbits are exactly one triple, one quintuple, or two triples. On a triple the group is C3; on a quintuple a transitive odd subgroup of S5 has order 5 or 15, but Sylow shows its subgroup C5 normal and its normalizer in S5 has order20 (fix a generator and its image, then choose a translation), so order15 impossible. On two triples the group is a diagonal C3 or full C3² because it embeds in C3×C3 and projects transitively onto each. These are all possibilities.

A counts expected number of cyclic triple modules: each specified triple internally cyclic with probability 1/4, external contacts constant with probability 4^(−(n−3)). B counts expected 5-set modules admitting a 5-cycle rotation: six distinct cyclic subgroups of S5, four invariant tournaments each; no overlap as odd-order transitive subgroup must be C5. Their internal probability 24/1024, external 16^(−(n−5)), giving B. For two disjoint triples there are (n)_6/72 unordered pairs. Internally cyclic probability 1/16; external contacts constant separately on each triple: 16^(−(n−6)). The cross 3×3 board is constant in two of 512 assignments, giving C=expected number of independent pairs. The two diagonal subgroups require cross rows cyclically related, 8 assignments each; of these 2 are constant, and nonconstant sets disjoint since distinct diagonal subgroups generate C3². Thus 12/512 cross assignments give locked diagonal rotation, expected number 6C. No independent rotations in this locked nonconstant case.

Replacing these expectations by counts on good boards incurs O(n^15 4^(−3n)), since any board has O(n^6) candidate named small modules or pairs and P(bad)=O(n^9 4^(−3n)). On good boards independent pair C3² contributes two triple modules, locked diagonal contributes none, so P(good one triple)=A−2C+error, P(good one quintuple)=B+error, P(good locked)=6C+error, P(good independent)=C+error. Sum proves labelled formula. On bad boards total group-weighted probability is likewise O(n^15 4^(−3n)): low-defect elements bounded by O(n^6), high-defect expectation already bounded. Reweight by |Aut|/E|Aut|. Numerator on symmetric good boards =3(A−2C)+5B+3·6C+9C=3A+5B+21C. Denominator=1+2A+4B+16C+error, as also agrees with P1,P2 in the peer's Burnside formula. Expand reciprocal to defect two; cross higher terms go into stated error. Thus physical probability differs from Burnside mean already in the locked/independent split, even though both two-triple types contribute to the same permutation support type.

No claim about fixed Hamilton count, regular conditioning, or Chan–Pak follows.

Direct labelled five-site enumeration: exactly 24 regular five-boards, agreeing with the six C5 subgroups times four.

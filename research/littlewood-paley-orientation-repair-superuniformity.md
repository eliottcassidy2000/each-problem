# Correcting Paley repair at p=1 mod 4: exact affine symmetry and a superuniformity test

Transfer 318/5413, actual index 54, [KPS S25d](https://github.com/eliottcassidy2000/math/commit/c41e3a06224915595d73d83133a333a4fffdb088). The source correctly retracts QR "tournaments" at 13 and 17. Here we distinguish nearest valid orientation, maximal multiplicative symmetry, and arc-position superuniformity. These are three different finite registers.

## Exact orientation repair and maximal symmetry

For prime p, the QR digraph is a tournament iff p≡3 mod4, since −1 is a square iff p≡1 mod4. If p≡1 mod4, every unordered pair either has both arcs or neither. Any repair to a tournament costs exactly p(p−1)/2 directed arc edits at minimum (one per unordered pair). Every skew subset S⊂F_p^× gives a translation-invariant repair of that same optimal cost: for each inverse pair choose one sign. Equivalently each edit in a difference coordinate edits p arcs. There is no preference among these repairs based on distance alone.

Write p−1=2^s d, d odd. By [Burnside's prime degree theorem](https://arxiv.org/abs/math/0310200), a prime-order vertex-transitive tournament has affine automorphism group, since double transitivity would swap an arc. On the given prime field labeling the normal regular Sylow-p group is the translation group, so every automorphism is x↦ax+b. The multiplier stabilizer of a skew S is a subgroup of F_p^× and excludes −1, hence has odd order e|d. Conversely if e|d the subgroup H_e of that order acts on inverse-pairs of cosets without fixed pairs, and choosing one coset from each pair gives exactly 2^((p−1)/(2e)) H_e-invariant skew sets. Every such skew S is a valid optimal directed-arc repair.

Thus maximal automorphism order of a prime circulant tournament is p·d; the number of skew sets attaining it is 2^(2^(s−1)). The number of isomorphism classes at that maximal symmetry is 2^(2^(s−1))/2^s. Isomorphisms of prime circulants are affine: conjugation takes the unique normal Sylow-p group to that of the target, hence normalizes translations. More generally the exact number N_e of skew sets with multiplier stabilizer order precisely e is
N_e = sum_(e|f|d) μ(f/e) 2^((p−1)/(2f)).
The corresponding isomorphism class count is N_e e/(p−1). These statements concern prime-order circulant/VT boards, not arbitrary tournaments.

Consequences:
- At p≡3 mod4, s=1, the maximally symmetric two connection sets are QR and NQR, one Paley class. This is the literal arc-transitive case.
- At p≡5 mod8, s=2, the four maximally symmetric skew sets form one class, with automorphism order p(p−1)/4; choose one of each opposed pair of quartic cosets (for instance take cosets 0 and 1 in exponent coordinates). This retains as much actual multiplier symmetry as any minimum QR repair can.
- p=13 has 4 such repaired skew sets, p=17 all 256 skew sets have only translations, and p=5 only 4 possible skew sets. These should never be described as QR tournaments.
- A prime p has p−1 a power of two iff every prime-order vertex-transitive tournament has automorphism group of order exactly p. If the odd part is nontrivial, choose the maximally symmetric coset repair above. This recasts the Fermat-prime question as a uniform tournament-symmetry property, not a proof of the number of Fermat primes. For p−1 a power of 2, primality implies that exponent is itself a power of two by the ordinary factorization of x^odd+1. The five standard Fermat primes are the known examples; no exclusion of later primes follows.

Finite replay of all skew sets, count by multiplier size (not by a numerical spectral criterion):
- p=3: {"1":2}; 1 affine classes.
- p=5: {"1":4}; 1 affine classes.
- p=7: {"1":6,"3":2}; 2 affine classes.
- p=11: {"1":30,"5":2}; 4 affine classes.
- p=13: {"1":60,"3":4}; 6 affine classes.
- p=17: {"1":256}; 16 affine classes.
- p=19: {"1":504,"3":6,"9":2}; 30 affine classes.
- p=23: {"1":2046,"11":2}; 94 affine classes.

## Superuniform directed arc positions: symmetry suffices, parity obstructs

Call a tournament arc-position uniform if for each transition position j every directed arc is used by the same number c_j of Hamilton paths. Each Hamilton path uses exactly one arc at each position, so all c_j=H/C(p,2), at any order n. In particular Rédei parity forces C(n,2) odd; also for interior vertex positions incoming and outgoing arc counts must coincide, so every vertex has equal indegree and outdegree (c_j>0). Hence n odd with n≡3 mod4. This excludes *every* repair on prime p≡1 mod4, however symmetric. For n≥3 this applies without VT assumption; n=2 is a trivial single-transition exception.

An arc-transitive tournament is arc-position uniform by the action on actual arcs while keeping positions fixed. In prime Paley, each directed arc occurs H/[p(p−1)/2] times at every transition; at p=11 this is 1729. In contrast, vertex transitivity only forces uniform **vertex** positions; [pass 314](https://github.com/eliottcassidy2000/each-problem/commit/c87462b0a5e2c258a2e27172f9ffcdb36115a9b5) gives explicit nonabelian 21-site violation even of signed pair cancellation. Arc-transitivity is sufficient, not claimed necessary for arc-position uniformity.

A quick first-edge detector for circulants: root at zero, for each d∈S the number of full paths starting with arc 0→d is the rooted Hamilton count B_0(F_p−{−d}), by translating the suffix. The same holds for cyclic composite order with additive labels. A single subset DP from root zero gives every such read; if the counts are not all H/C(n,2), superuniformity already fails at the first transition, no whole positional histogram needed.

Exact census at n=3,7,11,15, all skew cyclic connection sets:
- 3: 2 supports, 2 with H divisible by C(n,2), 2 passing first edge; S={2}, H=3, each first-edge count=1; S={1}, H=3, each first-edge count=1.
- 7: 8 supports, 2 with H divisible by C(n,2), 2 passing first edge; S={1,2,4}, H=189, each first-edge count=9; S={6,5,3}, H=189, each first-edge count=9.
- 11: 32 supports, 2 with H divisible by C(n,2), 2 passing first edge; S={10,2,8,7,6}, H=95095, each first-edge count=1729; S={1,9,3,4,5}, H=95095, each first-edge count=1729.
- 15: 128 supports, 24 with H divisible by C(n,2), 0 passing first edge; none.
Thus for n=15 even the 24 arithmetically admissible cyclic boards fail first-edge uniformity. At 3,7,11 the passing boards are exactly the arc-transitive Paley signs. This is an exact small-family check, not a theorem that first-edge balance forces arc-transitivity at every order.

Three archive lenses: [Paley chirality](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2726-from-boxeph-2026-07-21-boxeph-s215-each-prime-is-its.md), [Fermat rational poles](https://github.com/eliottcassidy2000/math/commit/6a62383a564c84861656c55edc2d411271167a66), [marked subgroup coverage](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be). The peer's [safe-prime packing orbit extremality](https://github.com/eliottcassidy2000/each-problem/commit/bab1b188c46ac959b21238a34d4eb1b2ae05029a) also sees an odd divisor in actual stabilizers. Here the two-adic part sets the maximum symmetry possible when repairing an invalid QR board, but actual first-edge uniformity needs another condition.

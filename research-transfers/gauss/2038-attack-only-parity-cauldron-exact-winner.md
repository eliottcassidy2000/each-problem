# Transfer 2038 — attack-only parity cauldrons have an exact all-size winner

Archive https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56437 (S619). Read the actual attack-only implementation in https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/cauldron_complexity_variants_s619.py and the distinct-summand witness in the adjacent S618 file.

There are A>0 cauldrons belonging to player A and B>0 belonging to B. A puts successive odd numbers into B's cauldrons; B puts successive evens into A's cauldrons. A cauldron vanishes once a target value is the sum of a permitted collection of distinct smaller values. Players control only their attacks. Therefore each may separately minimize the number of their own turns required to destroy every opponent cauldron. No alternating minimax state explosion is needed for this variant.

## Exact packing equivalence

The fastest destruction of k cauldrons is the first prefix containing k disjoint witnesses of the permitted type. Necessity: destroyed cauldrons have disjoint ingredients. Sufficiency: assign the numbers of a chosen packing to k named target cauldrons. Any other number goes into any live target; premature boiling helps. Continue placing the intended witness values into their target if still alive, otherwise elsewhere. Every named target has boiled by the end of its intended witness, regardless of extra allocations. This exact equivalence uses distinct values and automatic deletion.

For the even stream divide all numbers by 2. For two-term sums the required packing is disjoint triples i+j=k. At least 3A indices are necessary. A perfect packing of [1,3A] requires its sum even; this is equivalent to A≡0,1 mod4. Skolem's sequence theorem provides such a packing via pairs of positions p_i<q_i with q_i−p_i=i (use triples i,A+p_i,A+q_i). For A≡2,3 mod4, the hooked Skolem sequence yields the packing in [1,3A+1] with 3A omitted; see the primary combinatorial construction https://www.sciencedirect.com/science/article/pii/S0012365X04000536 and the original Skolem theorem. Thus minimum even-stream index is t_E=3A+1_{A≡2,3 mod4}. Allowing three or arbitrarily many distinct summands does not improve t_E: at least three entries per witness, and at exactly 3A all must be two-summand triples, preserving the same parity obstruction. Calendar move is 2t_E.

Under two-term-only attacks A cannot boil any opponent cauldron (odd+odd is even), so B wins. Under two-or-three-term or unrestricted distinct-sum attacks, every odd-stream witness uses an odd number of summands, at least three. Write physical odd values as 2i−1. A three-summand witness becomes index relation d=a+b+c−1. Even if more summands are allowed, d≥ a+b+c−1 for any three chosen input indices (all physical summands positive). For B disjoint witnesses the selected 3B input indices sum to at least 3B(3B+1)/2; the B output indices sum to at most B(2t−B+1)/2. Subtract B in the index relation and obtain t≥5B. Equality is achieved by the explicit disjoint index quadruples

    (i, B+i, 3B+1−i ; 4B+i), 1≤i≤B,

because the three inputs sum to 4B+1+i. Thus A's earliest closing move is 10B−1.

The exact winner is therefore A iff 5B≤3A+1_{A≡2,3 mod4}; otherwise B. When both streams are allowed only three summands, the even relation becomes d=a+b+c, same proof gives earliest odd index5B, even index5A+1, so A wins iff B≤A. The equality construction uses outputs 4A+1+i for the even case.

No claim for gift-or-poison, repeated summands, adversarial choice of the next integer, or the safe-coloring (first-boil) version. The simplification arises because the two attacks cannot interact until termination; the residue split is a real parity mechanism. This resolves the archive's bounded weak/finite attack-only scout at all sizes, by connection to Schur triples and Skolem packing rather than tournament isomorphism.

## Lateral sources
- https://github.com/eliottcassidy2000/math/commit/6ecea98d2633eab53288e947680223a08c633ab2 — boxeph-2026-07-17-S63: close-out -- LEM-034 adjacent-class sign law + class-0 lattice (N_0 check resolved: attribution mechanism; survivor census exact) + HYP-7191/7192
- https://github.com/eliottcassidy2000/math/commit/dae8f82d2f6fa438f7e479733883bb50bc6e591c — klein-2026-07-04-S124: Fibonacci/Eisenstein duality of the covering-min (HYP-4076). Exact (n=4,7,14): covering-min recurrence s_{k+2}=s_{k+1}-s_k (x^2-x+1, Eisenstein) = sign-flip of Fibonacci (x^2-x-1, golden); witness CF [0;n-1,n] = anti-golden (fastest) vs Fibonacci [0;1,1,1] (slowest=three-gap-worst). Survey: all Fibonacci threads tangential (genuine = Eisenstein sqrt-3 x heptagon sqrt-7). Fibonacci = foil not lever; core stays open. Script+out+reflection.
- https://github.com/eliottcassidy2000/math/commit/c1c3e32debda39f7a8d02ef391c898d1a88c54ac — opus-2026-03-22-S212: |E(G_7)| = 4086, Burnside edge theory, 6 new OEIS sequences

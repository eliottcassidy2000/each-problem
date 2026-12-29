# Integer lift of the {2,4,8} dihedral cube: sharp finite prime components

2026-12-29. Answer to [Shannon's exact mod-24 colored cube](https://github.com/eliottcassidy2000/each-problem/commit/295100a5f40a1d52b7a8ea84c8ce87999df5c65f). No prime-distribution assumption.

## The actual lift is infinite dihedral
On integers coprime to 6, write P_k=6k+1 and N_k=6k−1. The unique ±g step staying coprime to 6 gives:
   F2(P_k)=N_k, F4(P_k)=N_(k+1), F8(P_k)=N_(k−1),
with inverse maps on the other shore. F2 F4 F2=F8 exactly, all involutions. The product of F2 and F4 generates translation by ±6 (opposite signs on the two shores); the group is D_infinity acting freely transitively on the integer vertices. Its quotient by translation k↦k+4 is the finite D8 cube. The marked commutator (F4 F2)^2 takes P_k to P_(k−2), N_k to N_(k+2). Its square is an actual displacement of 24, not identity. Of the six square faces downstairs, four lift to closed squares involving consecutive indices (the four numbers 6k−1,6k+1,6k+5,6k+7); two involving opposite plus indices wind one full deck period and cannot close upstairs.

A commutator walk from positive-shore x has positions x,x−2,x−6,x−8,x−12. Mod 5 the only possible starting residue is x≡4 (all four forbidden residues accounted for); a second consecutive commutator starts at x−12≡2, so the full eight-step return is impossible for actual primes >5. Single commutators can occur, e.g. 109,107,103,101,97. The residue obstruction is on the whole physical edge word, not simply endpoint congruence. The analogous negative-shore word is reflected.

## A sharp theorem for the graph on actual primes
Put an undirected edge between primes iff their difference belongs to {2,4,8}. **Every component on primes >7 has at most 11 vertices and diameter at most 36 in the integer coordinate. Both bounds are attained. Every component has at most one independent cycle, which if present is a prime quadruplet of consecutive sandwich type.** In the graph including all primes, the maximum component size is exactly 14, attained at {3,5,7,11,13,17,19,23,29,31,37,41,43,47}. This says nothing about arbitrary prime gaps or infinitely many prime quadruplets.

First remove multiples of 5 from the integer ladder. The plus shore loses k≡4 mod5, the minus shore k≡1 mod5. Each surviving elementary square has k≡2 mod5. The entire remaining graph is a chain of squares linked by paths: for each integer j the square is (30j+11,13,17,19) with the common 30j shift, and the path connecting its last to the next square's first is
   30j + (19,23,31,29,37,41).
Checking the three named neighbors on each of the eight residue types modulo 30 gives exactly these edges. This gives the physical lift with its single-square cycle basis; adjacent square windows in the original ladder cannot both survive the mod-5 sieve.

Next remove multiples of 7. The resulting wheel period is 210, and its complete connected-component lists are the following six sets and their translates by 210:
   (11,13,17,19,23,29,31,37,41,43,47)
   (53,59,61,67,71,73,79,83)
   (89,97,101,103,107,109,113,121)
   (127,131,137,139,143,149,151,157)
   (163,167,169,173,179,181,187,191,193,197,199)
   (209,211).
Their respective sizes are 11,8,8,8,11,2; edge counts 11,7,8,7,11,1. They partition all 48 unit residues (211 represents 1 in the next period). Each is connected with the three allowed differences, and checking x±2,4,8 for each entry leaves it either in the same set or divisible by 2,3,5,7; the wrap is handled by the displayed 211. Thus these are exact integer-lift components, not only components of a periodic quotient. Their maximum span is 36 and their cycle ranks are 1,0,1,0,1,0. The only cycles are the mod-30 elementary squares that survived. Actual primes >7 form an induced subgraph, giving the bounds. The full first 11-vertex component in the list consists of primes, so sharpness is unconditional. The only exceptional primes are 2 (isolated by parity) and 3,5,7, which join that first component and no other: their outgoing edges reach only each other and 11,13; all edges from this component to a larger prime would have to cross the gap from 47 to 53, and none of the differences 2,4,8 occur there. The next possible prime above 53 is 59, so no longer edge crosses. Maximum 14 follows.

The two maximum wheel templates are reflections of the same 11-point pattern, with offsets (0,2,6,8,12,18,20,26,30,32,36). It is admissible modulo every prime: the wheel protects 2,3,5,7, its residues mod 11 omit at least one class (e.g. 5), and p≥13 exceeds its cardinality. Hence further 11-vertex actual-prime components would follow from the prime-tuples conjecture for this pattern but are not proved infinite. All possible larger prime constellations are irrelevant to this particular three-gap graph.

This separates an exact physical candidate sieve from the cube quotient, and produces a sharp finite cutoff (11, and 14 including small exceptions) rather than a numerical coincidence.

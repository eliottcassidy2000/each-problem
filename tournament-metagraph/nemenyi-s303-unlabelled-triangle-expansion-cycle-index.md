# Exact ordinary, self-converse, and tiling-weighted triangle-expansion inventories

Pass 319, S303 (2026-11-13). Source [confluent ternary normal form](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session303_ternary_normal_form_20261113/README.md). Its matching polynomial counts named choices, not unlabelled tournament classes. We upgrade it to a full cycle-index formula and an exact tiling-weight identity (all sizes, a fixed reduced core).

Let T be reduced under the source's peelable directed-triangle rule, h=H(T), G=Aut(T). The inverse expansion picks disjoint eligible twin pairs along maximal eligible runs, equivalently path matchings. Write P_L(z)=sum_j binom(L−j,j)z^j for a run on L vertices. Each choice X with j edges creates an ordinary tournament T_X of height h·3^j. The source proves the reduction is canonical up to isomorphism, no new eligible triples arise from a peel, and every inverse expansion has this form.

**Isomorphism and automorphism law.** T_X and T_Y are isomorphic iff X,Y lie in the same G-orbit of matching choices. Proof: peelable triples in an expanded board are exactly the ones just created, by source confluence and reducedness. Every isomorphism carries them bijectively to peelable triples. Choosing the same canonical retained pair within each triangle up to rotation, the isomorphism descends to an isomorphism of the reduced core carrying the selected pairs to selected pairs. Conversely any such G-element lifts by mapping each expanded triangle cyclically, keeping the required old-pair labels at the reduction stage. The uniform external incidences make the lift valid. This also gives
       |Aut(T_X)| = 3^j |Stab_G(X)|.
Indeed on each expanded triangle there are three rotations for a specified induced reduced pair action; on all remaining named vertices the lift is fixed. This counts ordinary automorphisms, not anti-automorphisms.

## Cycle-index extension

Each g∈G permutes the eligible runs, preserving their lengths and the total order within each. Its cycles of runs have lengths c, with common run size L. A matching choice invariant under g must be identical on the c runs of each cycle. Hence the exact ordinary class enumerator is
 U_T(z)= |G|^−1 sum_{g∈G} product_{run cycles (c,L)} P_L(z^c).
The coefficient of z^j counts ordinary classes reducing to this T with j expansions.

If T is not self-converse no expansion can be self-converse, because the canonical peeling descends converse. If T is self-converse let A be the anti-automorphism coset, of size |G|. An anti-automorphism maps eligible runs to runs of equal size and reverses their internal order. Along a cycle of c runs, the choice returns reversed iff c odd. Put P_L^rev(z) for reflection-invariant matchings on the L-vertex path. Then exact self-converse inventory
 V_T(z)=|G|^−1 sum_{a∈A} product_{run cycles (c,L)} [P_L(z^c) if c even, P_L^rev(z^c) if c odd].
This is twisted Burnside: in an ordinary G-orbit preserved by converse, the number of pairs (choice X in orbit, anti-map a fixing X) is exactly |G|, by orbit-stabilizer; for a nonpreserved orbit it is zero. The reflected matching polynomial is
  P_(2m)^rev(z)=P_m(z²)+z P_(m−1)(z²),
  P_(2m+1)^rev(z)=P_m(z²),
because the middle edge may be absent or present at even L; at odd L the middle vertex cannot be matched under reflection. Thus if T self-converse, merged enumerator is (U_T+V_T)/2. If T not self-converse, merging the two distinct reduced cores T and T^op gives U_T, with zero self-converse terms. This handles the basis choice of reduced-core representatives explicitly.

## Exact Hamilton-frame mass under expansion

For ordinary class T_X the number of Hamilton tilings is H(T_X)/|Aut(T_X)| (action on ordered Hamilton paths is free). By the automorphism law, this equals h/|Stab_G(X)|; the factors 3^j cancel exactly. Sum over ordinary orbits, using |orbit|=|G|/|Stab|:
       sum_{classes at j} H(T_X)/|Aut(T_X)|
       = (h/|G|) [z^j] product_{eligible runs} P_L(z).
Thus the entire ordinary-frame mass enumerator is the simple named matching polynomial times the base tiling mass, even though ordinary-class enumeration requires the full cycle index. This is a genuine separation of A000568 class mass from frame mass; it is not a faster method for learning the automorphisms of arbitrary reduced cores.

Example T=TT_L has G trivial, h=1; its ordinary expansion inventory P_L, SC inventory P_L^rev, merged half-sum; frame mass exactly one per ordinary class at every expansion count. At H63 source with three length-two eligible runs, if reduced core is one of the two converse first creators, no expansion can be SC, and named capacity polynomial (1+z)^3 provides exact ordinary frame weights via the formula. This does not assert those eight choices are distinct classes unless G acts trivially.

Independent audit: enumerate all ordinary base tournament classes through five vertices and filter reduced by literal triangle module and matching-guard checks. 13 reduced cores, 35 matching choices. Build each actual expanded tournament, enumerate all vertex permutations to classify, check 25 core/degree ordinary+SC inventories by Burnside directly, and every one of 35 automorphism factors. All matched. General proofs make no size restriction.

Historical roots S303 normal form, S28 equal-Q palindrome multiplicities, S296 line and frame mass distinction, S302 optimal pair-ladder seed, S284 local ternary rotation stabilizers. The sheaf of inverse expansions counts only one reduced-core fibre. It does not classify all reduced cores, prove a full unmarked A000568 recurrence, nor settle Chan–Pak.
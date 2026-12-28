# All-length mixed-sign one-extra-halving bank: exact endpoint injectivity and history multiplicities

Generalizes the [six-label two-odd-step bank](https://github.com/eliottcassidy2000/each-problem/commit/517635e12efd95a4a75d75c5561d155266d68645) to any r≥1. Take r odd accelerated steps with independently chosen signs ε_i∈{−1,+1}, and halving counts all one except a single count two at position j (zero-based). The total halving count is r+1. The affine endpoint is

y=(3^r x+C_j(ε))/2^{r+1},    C_j(ε)=Σ_{i=0}^{r-1} 3^{r-1-i} 2^i w_i ε_i,

where w_i=1 for i≤j, 2 for i>j.

For each schedule and sign tape the exact endpoint oddness congruence 3^r x+C≡2^{r+1} mod 2^{r+2} selects one odd source residue. As in the two-step case, reducing modulo the prefix denominators proves intermediate integrality, and the next odd signed constant enforces intermediate oddness. At sufficiently large positive seeds these are genuine signed accelerated steps (all intermediate states positive). The target lies in one odd residue class modulo 2·3^r.

## Modulo-3^r collision classification

For equal j, congruence modulo 3^r of the constants determines the entire sign tape, by stripping the last sign modulo 3 and iterating. For j<l, suppose two constants coincide modulo 3^r, with signs ε and η respectively. All signs beyond l must agree, by the same stripping. Strip that common suffix and compare at position l. The weighted difference at l is 2ε_l−η_l; divisibility by 3 forces η_l=−ε_l, giving 3ε_l. Write s=ε_l. The carry into position l−1 is 2s (after accounting for the factor 2^i). For every interior j<i<l, divisibility by 3 of 2ε_i−η_i+2s forces ε_i=η_i=s, yielding 3s and propagating the same carry. At position j both weights are 1, so the term is ε_j−η_j+2s; divisibility by 3 forces it to be zero, giving ε_j=−s, η_j=s. The carry dies. All earlier signs then agree by reverse stripping. These implications also suffice for exact equality of the integer constants: the carried differences cancel at j, not merely modulo 3^r.

Thus two schedules with distinct extra positions yield the same endpoint residue ONLY when their entire constants agree, and precisely by the following local normal-form move:
move the extra halving from position j to position j+1 if ε_j and ε_{j+1} are opposite, flip both signs, and keep all other labels. A move across multiple positions is possible exactly through a constant run of signs opposite to ε_j. The move is the two-step signed diamond at c=±1. It does not generate a smaller-root join, since the two entire affine maps are identical.

Every equivalence class has a unique leftmost extra position, characterized by j=0 or ε_{j−1}=ε_j. Its number of members is one plus the length of the run of opposite signs immediately to the right of j. In particular the exact number of distinct affine constants, equivalently endpoint residue classes, is

2^r+(r−1)2^{r−1}=(r+1)2^{r−1}.

For multiplicity q<r, the number of classes is (r−q+3)2^{r−q−1}; for q=r there are exactly 2. Proof: put m=r−q>0. For leftmost position j=0 and a run terminating before the end, there are 2^m choices. For 1≤j<m there are 2^{m−1} choices each, including the required equality at j−1. For j=m the run reaches the end and there are 2^m choices. Sum to (m+3)2^{m−1}. If m=0 there are only the two signs of the first position. This sums to (r+1)2^{r−1} classes and weighted sum r·2^r named histories, as required.

## Consequences

All depth-r endpoint residue classes are distinct after merging the exact local signed diamonds. Two distinct positive starting roots cannot have equal y with r odd steps and r+1 halvings in this bank: equal y implies constants congruent modulo 3^r, hence equal, hence equal x. The target density among odd integers is exactly (r+1)2^{r−1}/3^r. The source map, unlike at r=2, need not be injective on the constants: multiple legal continuations of one root can exist. This theorem asserts inverse uniqueness, not forward uniqueness for arbitrary r, and not descent. It permits independent signs at each step; ordinary Collatz is only a restricted subfamily.

Exact residue and offset enumeration through r=11 agrees: image-class counts 6,16,40,96,224,512,1152,2560,5632,12288 for r=2,...,11, with no distinct integer offsets sharing a target residue. The infinite proof is the signed carry classification above.

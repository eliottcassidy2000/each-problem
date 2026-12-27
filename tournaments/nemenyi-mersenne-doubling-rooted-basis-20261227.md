# S51o metadata-only transfer; neighboring rooted-path construction

Source [S51o](https://github.com/eliottcassidy2000/math/commit/13840285a6542f8937a3d1f17c6c7c17e093b728) clears session state only. No substantive theorem is attributed to it. Extend the adjacent relative-path program as follows.

For k≥3 put N=2^k−1, D_k on Z/N with steps s_i=2^i (0≤i<k). k=3 is Paley7; larger k are oriented digraphs, NOT tournaments. Two equal steps merge to the allowed double (last wraps to 1); two unequal steps merge to a forbidden nonzero two-bit integer <N uniquely specifying their unordered pair.

In regular path chains (nonconsecutive repeats allowed), each forbidden internal face has exactly two allowed lifts differing by adjacent swap of unequal steps, with same deletion sign, hence coefficients sum to zero. Words of each root and multiplicity vector m form a connected adjacent-swap graph, with inversion parity a consistent sign. Therefore Ω_p has Z-basis E(r,m), summing distinct words of that multiset with inversion signs; rank N binom(p+k−1,k−1) over every coefficient ring. No denominators. Translation acts freely on roots.

Distinct-vertex convention retains only m with no nonempty zero-sum submultiset: any such submultiset can occur as consecutive run, and any revisit produces one. Card deleting v retains only packets whose root plus every partial submultiset sum avoids v (including empty). Every submultiset can occur as prefix. Packets have disjoint supports, making restriction exact over all rings.

General prefix lemma: split an admissible (p+1)-chain by first vertex and remove that vertex. Each slice is in Ω_p, since internal forbidden tail faces retain their root when prefixed, and first/last tail faces are allowed. This is injective on coefficients, so Ω_p=0 implies Ω_q=0 for q≥p. Not a homology implication on its own.

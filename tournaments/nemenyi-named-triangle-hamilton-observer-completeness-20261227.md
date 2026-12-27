# Named triangle register determines all induced Hamilton counts

Source: [S107c](https://github.com/eliottcassidy2000/math/commit/e2ff65084e094a2cf4490ff3bf9ffbf8d5f73b05) treats the definition of H as a compressed source of all its consequences. There is a literal compression theorem when the observations are the complete named induced Hamilton deck.

For tournaments on the same vertex set V, the following are equivalent:
- All named triples are cyclic in both or in neither.
- For every S⊆V, H(T[S])=H(T'[S]).
- All named induced Hamilton counts agree modulo 4.
- For every S and every j, the counts of distinct permutations of S having exactly j forward arcs (among adjacent pairs) agree.

The reverse implications to the first are immediate on a triple, whose H is 1 or 3. For the forward implication apply the established [Boussaïri–Ille–Lopez–Thomassé C3-structure theorem](https://perso.ens-lyon.fr/stephan.thomasse/liste/bilt.pdf): two tournaments with the same named cyclic triples differ by a sequence of interval/clan reversals. For each such reversal on a module M and each vertex subset S, M∩S is also a module. In every ordered permutation of S reverse each maximal consecutive run from M∩S, leaving the runs in place. This is an involutive bijection from permutations before to permutations after module reversal. Each internal adjacent edge changes direction and order simultaneously, so its forward/backward status is unchanged. Cross-run contacts have uniform direction to every exterior vertex, so their status is unchanged too. Thus the full forward histogram, not just H, is invariant on every restriction. This proves the equivalence.

Even the named directed simple-cycle support counts are determined by the same register: for a cyclic ordering using both M∩S and its complement, reverse each maximal cyclic module run in place; if all vertices lie in the module reverse the entire cycle. This maps directed cycles bijectively on that fixed support. By the exact odd cycle packing formula all induced independence-polynomial counts therefore agree as well. There is no claim about arbitrary (e.g. path homology) observers.

Consequently a prime (indecomposable) tournament is reconstructible from this enormous named Hamilton deck up to global converse, by the same C3-structure theorem, but a transitive tournament has n! label orders with the same whole deck. This is a complete information equivalence, not an efficient method to reconstruct from the single scalar H(T), from unlabeled decks, or from only small unmarked histograms. The external classification is classical; the explicit preservation of every forward histogram is the useful direct deduction.

The peer's Gram-neutral 14-cycle flip is different: it keeps a named matrix read but changes H, and therefore must change at least one named cyclic triple. The result explains why a named triple bank can succeed even when all scores and a whole Gram fail. It also scopes the archived claim that H itself contains the entire structure: obtain all named restrictions, or retain the module ambiguity.
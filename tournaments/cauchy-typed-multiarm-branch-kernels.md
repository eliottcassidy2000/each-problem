# Typed multiarm banana cores at every support deficit

Answer to the branch-kernel question following [Transfer221–223](https://github.com/eliottcassidy2000/each-problem/commit/607511b86fe604bca2a65c7dcd8ea91f470dc81b). This extends all three typed theta endpoints to arbitrary number h≥2 of internally disjoint arms, not only occurrence-occurrence. The incidence kernel has cyclomatic number h−1; h=4 is the first next support deficit.

For arm binary-joint lengths m₁,…,m_h, let e_j be elementary symmetric polynomial of the m_i. Retain the owner's two-state arm transfer (J−I)^m with equal/unequal values D_m(q),E_m(q). At q=0 they are (−1)^(m+1)(m−1) and (−1)^(m+1)m, respectively, while D_m−E_m=(−1)^m.

The absolute linear chromatic coefficient after removing tree factors is exactly
    O—O: ∏ m_i − ∏(m_i−1)
    O—S: (h−1)! e_(h−1)
    S—S: ((h−1)!)² Σ_(j=1)^h e_(h−j)/(j−1)!.
Here zero arms are allowed only when their incidence interpretation is valid, as in the theta case: O–O arms ≥1, O–S at most one zero arm, S–S possibly multiple zero arms with distinct shared occurrences. The expression for h=3 specializes to the three earlier formulas. For h=4:
    O—O: abcd−(a−1)(b−1)(c−1)(d−1)
    O—S: 6e3
    S—S: 36e3+36e2+18e1+6.

Proof: O–O fixes one color, and second equal/unequal contributes product D plus (q−1) product E. For O–S fix O color; among the h distinct S colors either none equals O, with (q−1)_h choices, or exactly one equals it at position i, with (q−1)_(h−1) choices. Divide coloring polynomial by q and set q=0. The h! terms proportional to ∏m cancel and the residual is (h−1)! Σ_i∏_(j≠i)m_j. For S–S divide by q after choosing left distinct colors, factor (q−1)_(h−1). Expand every arm as E_m+(−1)^m 1[equal]. For a chosen subset U of forced equalities of size j, right colors have (q−j)_(h−j) extensions; j=0 vanishes at q=0. For j≥1 the two falling factorials give absolute product ((h−1)!)²/(j−1)!. Signs from all terms agree after arm signs are included, and summing over U gives exactly e_(h−j). Tree decoration multiplication remains exactly the factorial ratio from Transfer221–223.

## What really compresses to two boundary colors?
Any subkernel cut off by precisely TWO named occurrence vertices, with arbitrary physical joint constraints inside, has exactly two possible boundary equality classes under global permutation of colors. Its exact coloring transfer therefore has the form D·1[equal]+E·1[unequal]. These kernels can be composed through actual two-occurrence separators (including series/parallel composition). More ports can sometimes be compressed by extra symmetry but not by cardinality alone.

If two boundary sites carry a and b incident occurrence-color ports, each tuple is internally injective. Their relative equality patterns are the partial matchings between two labeled port sets: exactly Σ_j binom(a,j)binom(b,j)j! states before imposing any interior coincidences. Matching count alone is not enough for all future continuations: a zero-length arm connecting one named left/right pair accepts one pattern and rejects another of the same size. More generally k occurrence ports have Bell(k) possible equality partitions, and fixing pair equality marginals is not a substitute for the joint partition. The typed multiarm formulas above work because the internal legs are independent two-color transfers and the site factor explicitly sums the complete injective-port constraint. This is NOT a claim that an entire arbitrary S–S kernel has just two scalar states; the extra factorial sum is the correction.

Three roots: [Toda two-state transfer](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a), [no-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9), [finite Fredholm logarithm](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114). Lagrange's [K4 boundary obstruction](https://github.com/eliottcassidy2000/math/commit/d9a8e058478dbdf8e3d1e48459710287d8edbf7f) gives the complementary three-occurrence necessity. Here the physical site ends extend the soluble banana family beyond the ordinary two-occurrence formula; no claim that every next-deficit core reduces this way.

# Full-tiling Tribonacci: explicit local-code bijection, commuting color flips and reflection obstruction

Pass 290/5413, actual index 26, [Opus S6](https://github.com/eliottcassidy2000/math/commit/c7d9c22ff5d17d2e985d0bdebcaf591423613551), INV-035. That session established the recurrence on both Hamilton words and odd interval packings at activity 2, but asked for a *direct bijection*. Here is a reversible code, not just rank ordering of equal-size sets. It also reveals a sharp obstruction to intertwining the obvious reflections.

## Both physical carriers

The full tiling tournament on 0,...,n-1 has forward edges i→i+1 and all longer edges backward. A directed cycle with min a,max b must increase from a one step at a time until b: any earlier backward jump would revisit an already visited vertex, since nothing below a belongs to the cycle. It then returns to a. Thus each odd cycle is exactly one consecutive odd interval of length>=3.

Similarly a Hamilton word splits into maximal ascending runs of consecutive integers. Their intervals occur in descending interval order; every run boundary must jump backwards by at least two. This is equivalent to a composition of n into positive run lengths with no two adjacent singleton runs. The composition, read in Hamilton word order, determines the named word uniquely.

Write F_n for the number of valid run compositions (equivalently paths). The other carrier consists of disjoint odd intervals packed into the line, each colored in one of two colors; uncovered sites are singleton rods of a third neutral type. Such a packing is exactly a composition into 1-rods and two-colored odd rods of length>=3. Their common known generating function is (1-z²)/(1-z-z²-z³).

## The reversible transducer

Use a shared intermediate object: a composition of n into parts 1,2,3 that never begins with 2 (empty allowed).

**Odd rods to intermediate word.**
- A singleton gives [1].
- A colored rod of length 2j+1, j>=1, first color gives [1,2 repeated j times].
- Second color gives [3,2 repeated j-1 times].

Concatenate. Inverse: parse at each part that is not 2. A 1 with no following 2 is a singleton; a 1 followed by 2s is first color; a 3 is second color. The total length is preserved in every block.

**Hamilton run composition to intermediate word.**
For n=0,1 use empty and [1]. Otherwise construct the n+1-bit cut word with 1 at 0, n, and every partial sum of the run lengths; elsewhere 0. No adjacent singleton runs means exactly that the word has no 111. It begins and ends with 1 and contains a zero. Parse it uniquely into blocks 1^a0, with a=0,1,2, ending in terminal ones 1^b, b=1 or2. Let f∈{2,3} be the length of the first block (first 1 is compulsory), and L the list of the intermediate block lengths (1,2,3). The resulting bounded-part word is:

    b=1, f=3 -> [3] ++ L
    b=1, f=2 -> [1,1] ++ L
    b=2      -> [1,f] ++ L.

These preserve length n (cut word has length n+1). Inverse decoding is literal: first 3 gives b=1,f=3; first 1 followed by 1 gives b=1,f=2; first 1 followed by 2 or3 gives b=2,f=that part. The special lone [1] has n=1. Reconstruct each block of length l as 1^(l-1)0, append b ones, and read consecutive spacings of the 1 positions. Thus composition↔intermediate↔odd rods is a genuine explicit bijection, including all boundary cases.

### Colored-cycle orbits on Hamilton words

In the common code a nontrivial rod can toggle its color by replacing its leading [1,2] with [3] or vice versa, without changing length or other rod codes. For a fixed uncolored packing of k rods these are k commuting involutions with a free (C2)^k action on the corresponding Hamilton words after decoding. This is an explicit OCF realization for the full-tiling family (not for every tournament).

Define J(C)=number of 3 parts plus number of adjacent occurrences of [1,2] in the intermediate word C. This is exactly the number of nontrivial rods. In particular the whole independence polynomial, not just activity2, is read from the Hamilton run words by

    I(Omega(T_full_n),x)=sum_valid_runs (x/2)^J(C(run)).

Each uncolored packing contributes 2^J run words; replacing their count by the activity factor proves the formula. The map need not preserve the physical backward-arc weight of [pass 274](https://github.com/eliottcassidy2000/each-problem/commit/b2483d744eb3ef836149c024acd4e460ad9879bd), which is a different statistic.

## Why the obvious reflection cannot be preserved

Reverse a run composition (this corresponds to reversing a Hamilton path and reflecting labels). Reverse the line of rods, with either fixed colors or a global interchange of the two nontrivial colors. These are different actions on equal-size sets.

For n=2m or 2m+1, the number of palindromic valid run compositions is exactly F_(m+1). Proof: let A_m count valid compositions of m not ending in a singleton, including the empty composition. Then A(z)=F(z)/(1+z). For n even, an even number of runs gives a half-composition of length m ending non-singleton (A_m), while an odd number gives a central even run of length>=2 and any half-composition of length h<m. For n odd, a central singleton gives A_m; larger central odd runs again allow arbitrary h<m. Both fixed counts equal A_m+sum_{h<m}F_h. Their generating function in m equals

    F(z)/(1+z) + z F(z)/(1-z)
      = (1+z²)/(1-z-z²-z³)
      = (F(z)-1)/z,

so both are F_(m+1).

For ordinary rod reflection (colors preserved), even n=2m gives F_m, because no odd rod can be centered on a half-integer midpoint. At odd n=2m+1, count middle uncovered (F_m) or a centered odd rod, with either color and arbitrary half of shorter length. This is F_m+2 sum_{h<m} F_h=F_(m+2) by the Tribonacci recurrence (or its generating function). With global color interchange, no centered colored rod is fixed, so the count is F_m at either parity.

Thus the two natural reflection options have fixed counts, for even/odd n:

    runs:        F_(m+1), F_(m+1)
    rods fixed:  F_m,     F_(m+2)
    rods swapped:F_m,     F_m.

At n=4 the run reflection has three fixed Hamilton words, but either rod reflection has just one fixed packing. Hence no bijection, not merely the one constructed here, can intertwine those obvious geometric reflections at n=4. At every n=2m≥4 the discrepancy persists. A correct color-code bijection must transport reflection with a boundary-dependent rule; comparing raw fixed counts of geometrically similar diagrams can be misleading. This is relevant to the archive's odd-even tiling symmetry study.

## Exact checks and a correction to S6 cutset factorization

Enumerated all valid compositions through n=15, mapped to intermediates, mapped to rods, inverted all steps, and checked uniqueness, plus all three reflection counts. 8,904 exact word checks passed. Counts at n=4,5,6,7: runs fixed 3,3,5,5; rods fixed colors 1,5,3,9; rods swapped colors 1,1,3,3. At n=14,15 runs fixed 57,57, ordinary rods fixed 31,105.

The source's generic clique-cutset formula I(G)=I(G1)I(G2)/I(K) is false: already a three-vertex path has I=1+3x+x², whereas gluing its two edges with singleton cutset would give (1+2x)²/(1+x). Correct conditional transfer: sum the product of the two side partition sums for the empty cutset plus, for each cutset vertex v, its activity times the product of the two side sums conditioned on v being the sole cutset occupant (exclude the v activity itself in the conditioned side sums). This is why the [triangle-to-cycle clique separator lift](https://github.com/eliottcassidy2000/each-problem/commit/74aa660145da25229fd2fc238ba94182df6ae6a1) retains named boundary state, not a single product quotient.

## Archive bridges

* [S6 Tribonacci web synthesis](https://github.com/eliottcassidy2000/math/commit/c7d9c22ff5d17d2e985d0bdebcaf591423613551): explicit bijection fills its stated gap.
* [S11 physical presentation weight](https://github.com/eliottcassidy2000/each-problem/commit/b2483d744eb3ef836149c024acd4e460ad9879bd): boundary cut word and named physical runs distinguish the Hamming weight from rod activity.
* [Full-tiling exact root phase](https://github.com/eliottcassidy2000/each-problem/commit/c0747ceba8f9af44f7c1a66352753fde6d71b21c): weighted roots remain a different analytic register from symmetry orbit counts.
* [Peer Pell-like terrace clock](https://github.com/eliottcassidy2000/each-problem/commit/bfdd4def86e8c27086b97997672fa6c7b1a227c0) compares named anchors before taking means. The boundary-state code here makes the color count exact while reflection is intrinsically asymmetric.
* Fibonacci/Zeckendorf and Rule90 analogy: the code is a run-length constraint on an actual binary cut word, with a boundary recode from three clock states; it is not a claim that a Fibonacci or cellular automaton system computes arbitrary tournament paths.

No general OCF bijection asserted, no Chan–Pak or Gilbreath proof.

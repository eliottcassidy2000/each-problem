# Gauss transfer 352 — blue-self extrema fail at order eight

Source [Kind-pasteur March 6 S18d](https://github.com/eliottcassidy2000/math/commit/65cb0b2a40a4255c8d2f02ae8ca1f002f), claiming a blue-self class always attains the global Hamilton maximum at even order, based on the 4 and 6 cases.

## Literal path-marked definition and exact census

Pin path 0->1->...->n-1. A tiling consists of the bits for nonconsecutive unordered pairs i<j; bit 0 means i->j, bit 1 means j->i. Reflection of a tile sends (i,j) to (n-1-j,n-1-i). Blue means reflection-fixed tiling; self means reversing every nonpath arc gives an isomorphic tournament (the pinned path arcs are unchanged). This tests the literal marked tiling, not simply self-converseness.

At n=8 the 21 nonpath bits have 12 reflection orbits, hence 4096 symmetric tilings. For each of them, construct T and F(T) by complementing the 21 bits. Canonicalize each by sorting outdegree and minimizing the lexicographic arc-bit integer over equal-score permutations. Exactly eight symmetric tilings are self-flips, forming four isomorphism classes (two such tilings each):

| canonical mask | H | actual full packing polynomial |
|---:|---:|---|
|21058146|621|1+194x+58x²|
|17387874|637|1+194x+62x²|
|17150178|653|1+182x+72x²|
|17928649|657|1+188x+70x²|

Canonical masks use lexicographic arc bits, 1 meaning smaller beats larger, with ascending score order. All four score multisets are 33334444. The maximum blue-self H is therefore 657. The global maximum over all 6880 eight-vertex isoclasses is 661, attained by the six classes in [transfer 349](https://github.com/eliottcassidy2000/each-problem/commit/5a6b2c678132fffb302f70f7381612f5e72d59a0). None of those is blue-self. Thus eight is the first counterexample to the source's even-order maximum assertion (the source's 4 and 6 cases attain it). This also distinguishes the blue-self 657 class from the separately doubled-Paley 657 class in transfer 344; their packing polynomials differ.

Exact replay: enumerate all reflection bit orbits, set orbit bits independently, construct adjacency and use F by bit complement. Record canonical equality, count each surviving tiling and its canonical class. Hamilton DP is the usual subset recurrence; for P count each odd cyclic order once, then count pairs of disjoint supports (degree cannot exceed two). Global maximum follows from recursive canonical one-vertex extension of all classes at the preceding order; class counts 1,2,4,12,56,456,6880 for n=2..8 verify the enumeration dimension. The numbers above were computed exactly, not estimated from a sample.

## Universal endpoint restriction

For any blue tiling, reversal of the pinned path is an anti-involution, so the endpoint scores are d and n-1-d and the internal score multiset is individually symmetric. Reversing all nonpath arcs changes internal scores to n-1-d_i, while the endpoint scores become n-d and d-1 (the original forced path arc is retained). If T is isomorphic to F(T), equality of the overall multisets cancels the unchanged internal multiset, forcing
{d,n-1-d}={n-d,d-1}.
The only possible matching is d=n/2. Hence n is even and every self-flip blue marked path starts at score n/2, ends at n/2-1. This is a necessary condition on the actual marked path, stronger than the global score symmetry of T. It is not sufficient.

Moreover among all symmetric tilings the n-2 nonpath chords at the first endpoint are in distinct reflection orbits. Exactly binom(n-2,n/2-1)/2^(n-2) of the blue tilings satisfy the necessary first-endpoint degree condition at even n. At n=8 that leaves 20/64 of the 4096 words, or 1280 candidates, but only eight are actual self-flips; the score guard is far from class equivalence.

## Archive lenses

- [Unit-offset Hamilton spectrum rays](https://github.com/eliottcassidy2000/math/commit/e035e29e1e48316d403cc455b5fc6e4718609806): two distinct class constraints can meet at a single H value; 657 is such a collision.
- [Nested coset tower](https://github.com/eliottcassidy2000/math/commit/bbf953fb21378a22384bcf2c3a706c4ddb482e36): the marked grid is not the same quotient as unlabeled tournament classes, so the census tracks both.
- [Almost-fixed frame vs independent pair flips](https://github.com/eliottcassidy2000/math/commit/ae3630748bd1517c8e8b8f6983697ba583a3c18d): endpoint feasibility is a simple one-frame constraint, but class-level compatibility requires more.
- The earlier [owner tournament packing descent](https://github.com/eliottcassidy2000/each-problem/commit/3a8eff631e2a7f7ec154798cb5b697af416e4204) constrains self-converse parity, not the maximizing marked frame.

Open: find a structural description of all self-flip blue tilings satisfying the endpoint guard, or a general gap between max H on blue-self classes and unrestricted max H. A finite counterexample does not resolve asymptotics.

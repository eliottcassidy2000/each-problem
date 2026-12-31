# S675b: integral cycle lattice and minimum reflection-palindromic circuit decomposition

[Actual S675b log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55714-L55724) asks for cycle bases and Euler circuits of the black complement-line graph. The preceding [S675 transfer](https://github.com/eliottcassidy2000/proven-conjectures/commit/477c187c2e023546955b897bde5a494de2c7be03) proves its physical black lines are freely paired by grid reflection R, which fixes all merged tournament vertices.

Let X be the black physical-line multigraph including loops, and Q its edge-pair quotient by R. Every vertex remains in place, every edge of Q has exactly two copies in X. Put v=|V(Q)|, e=|E(Q)|, c=#connected components including isolated vertices, β=e−v+c. Give paired nonloop edges matching orientations and for paired loops choose one formal orientation and transport it by R.

## Integral cycle lattice and characteristic-dependent eigensplitting

The chain map p:C_1(X;Z)→C_1(Q;Z) sends each of two copies of an edge to that edge and is identity on vertices. Its kernel has basis the e pair differences, all cycles. Choosing one representative per pair gives a chain section, hence the short exact sequence of H_1 splits:
H_1(X;Z) ≅ H_1(Q;Z) ⊕ Z^e,
rank H_1(X)=β+e. More explicitly, use any spanning forest of Q; each edge outside the forest gives a fundamental cycle (loop included). Lift those cycles through selected representatives and add the e pair differences. This is an integral basis of X, not just a field rank calculation.

Reflection-invariant cycles have equal coefficients on both copies and correspond under p to 2H_1(Q;Z). Anti-invariant cycles are precisely ker p. Thus, although the chain projection splits integrally, the invariant plus anti-invariant lattice has quotient
H_1(X;Z)/(H^+⊕H^−) ≅ (Z/2)^β.
Over characteristic not two the invariant and anti-invariant dimensions are β and e. In characteristic two the invariant chain subspace is all pair sums, automatically cycles, dimension e. The norm 1+R on H_1(X) is paired lifting of p(c), hence rank β by the chain section. Thus the characteristic-two fixed/norm defect is e−β=v−c. This distinguishes a literal orbit-pair splitting from a modular eigensplitting; it is not an assertion about higher homology in the simple projected flag complex.

## Minimum reflection-palindromic Euler circuit cover

X is Eulerian; more strongly there is an exact count if Euler circuits must have reflection-palindromic form: a trail along distinct representative edge orbits, followed by the R images of the same edges in reverse order. Each such circuit is closed because R fixes vertices, and it traverses each selected pair exactly once in each copy. A collection of such circuits covers X edge-disjointly iff its first halves project to an edge-disjoint trail decomposition of Q. For a nonempty connected component of Q with o odd-degree vertices, the minimum number of trails in such a decomposition is max(1,o/2). Lower bound: every open trail contributes two possible odd endpoints, and a nonempty component requires at least one trail. Upper bound: if o=0 use an Euler circuit; otherwise adjoin artificial edges pairing the odd vertices, find one Euler circuit, and cut at those artificial edges. This yields o/2 trails (empty pieces discarded; lower bound implies none needed beyond the count). The exact minimum number of reflection-palindromic circuits is therefore the sum of max(1,o/2) over nonempty components, even though one ordinary Euler circuit suffices per nonempty component of X. Loops enter both edge and degree counts conventionally (degree two). This is for the stated reflected circuit form, not arbitrary symmetric closed walks.

## Actual archive n=3..7 replay

Enumerate every fixed-spine mask, canonicalize by degree buckets and within-bucket permutations, pair {m,Cm}, discard R-fixed blue lines, then count one representative of each remaining R orbit of lines. The data including loops/isolates:

| n | v | e | c | quotient loops | odd vertices in Q | β Q | β X | minimum reflected circuits |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
|3|2|0|2|0|0|0|0|0|
|4|3|1|2|0|2|0|1|1|
|5|10|12|4|2|4|6|18|2|
|6|34|240|3|12|28|209|449|14|
|7|272|8064|5|57|224|7797|15861|112|

There is exactly one nonempty component for each n=4..7 (active vertex counts 2,7,32,268). The order-seven board thus permits one ordinary black Euler circuit but needs 112 of the specified reflected-palindromic circuits to cover all lines. Its characteristic-two fixed/norm defect dimension is 267, and its invariant/anti-invariant integral lattice index is 2^7797. These are the full physical line complex invariants, not simple graph parities or new tournament/runner conjecture resolutions.

The source's simple-SC-type projection and the explorer matching remain different objects. All results above apply only to the latter physical edge pairing, where the R action fixes every merged vertex and has no fixed black line.

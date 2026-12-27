# A highly connected path cube spans the entire odd-primary forward-polynomial lattice

Let F_T(x) be the sum over all vertex permutations of x to the number of forward neighboring arcs. Work over R=Z[1/2]. On n>=5 vertices there is a single partial orientation with exactly n−1 free edges, forming a named Hamilton path, such that:

* every completion remains strongly connected after fewer than k deletions, where k=floor(n/2)−1 if n is odd and k=n/2−2 if n is even;
* if n=2h+1 each vertex in every completion has outdegree in {h−1,h,h+1};
* the R-span of its F_T is the unrestricted tournament span. The span of differences likewise agrees with the unrestricted difference span.

This is an exact lattice theorem, not an assertion that each element of that lattice is one tournament polynomial, or that it realizes prescribed integer Hamilton counts.

## A frozen connectivity certificate and a free path

Number vertices cyclically. Freeze all arcs i→i+s for 1<=s<=k. After t<k deletions each remaining vertex can still reach the next remaining clockwise vertex by such a frozen arc, since its gap is at most t+1. Thus the certificate holds for every completion, not just on average.

For n=2h+1, step h is coprime to n; take n−1 edges of its cycle as the free path. Its edges have circular distance h>k. Freeze all other edges according to the cyclic orientation of shifts 1,...,h. Each vertex has at most one incoming and one outgoing free edge in that baseline, proving the score claim.

For n=2h, use step h−1, which is coprime to n if h is even. If h is odd, the step gives two parity cycles. Follow the even cycle as a path ending at 0, bridge to h via an antipodal edge, then follow the odd cycle as a path starting at h. All free edges have circular distance at least h−1>k. Freeze any leftover edges arbitrarily.

## Triangular change in factorial, not ordinary, coordinates

Use z=(x−1)/(x+1) and G_T(z)=(1−z)^(n−1) F_T((1+z)/(1−z)). An adjacent pair in a permutation contributes 1+sz where s is its oriented edge sign (the other ordering negates s).

On the full edge cube the Walsh coefficient at edge set E is zero unless E is an unordered path forest. Reversing any selected odd-length component negates its contribution, so only even-length components survive. If their total length is d and there are c nontrivial components, contracting them gives exactly (n−d)! orderings of the resulting blocks, and the orientations give ±2^c as the signed multiplier. Consequently the full lattice is the direct span of v_d=(n−d)! z^d, d even, 0<=d<=n−1. Indeed each v_d is a unit multiple of the coefficient at a single length-d path (the empty set for d=0), and Walsh averaging uses powers of two only.

Now Fourier-expand only in the n−1 free path signs. Choose the character at the first d free edges, d even. Its coefficient is the sum of full Walsh coefficients for edge sets whose intersection with the free edges is that prefix, multiplied by their frozen signs. The lowest-degree term is therefore ±2 v_d (or v_0 when d=0); every other term is an integer multiple of a v_e with e>d. All chosen characters together give a triangular matrix with unit diagonal over R, with *no factorial cancellation assumed modulo p*. Thus they generate the whole lattice; since they are signed averages of literal completions, so do those completions. For d>0 the coefficients of the average sum to zero, so the same proof generates the difference span, exactly the coordinates d>0 (G_T(0)=n! for every T).

For a separate check of triangularity (not the score bound), exhaustive labeled-permutation counts over the path cube give the following factorial-coordinate rows. For extra frozen edges, use the low-to-high arc except where the opposite cyclic arc is required. Label a free sign +1 for a low-to-high arc, and use the path orders in the construction (start at 0 when using one cycle; at h−1 when n=6).
* n=5: (1,10,14), (0,2,2), (0,0,−2).
* n=6: (1,12,−4), (0,−2,6), (0,0,−2).
* n=7: (1,28,74,86), (0,2,22,18), (0,0,−2,−2), (0,0,0,2).

The same prime-power factors p^[max(0,a−v_p((n−d)!))] survive modulo p^a even on this cube. In original x-coordinates the ambient reciprocal polynomials have basis (x−1)^d(x+1)^(n−1−d) over R, by the invertible homogeneous linear change. Nothing here establishes the 2-primary lattice.

## Source bridges

* [The forward-polynomial factorial Taylor approach](https://github.com/eliottcassidy2000/each-problem/commit/d5eea238e324512c45cd0e942ad422979581d9bb) gives the modular problem. The new step is retaining the full factorial basis after fixing a spanning connectivity certificate, via triangular restricted Walsh coefficients.
* [Cycle-ordered Busch/Ferrers seams](https://github.com/eliottcassidy2000/math/commit/13fc6fc910bc80dc7058f48e0436a520174369ff) separate a fixed directed cycle from movable cross-arcs; here one freezes several cyclic shifts while reserving an independent undirected spanning path.
* [The Cayley helix](https://github.com/eliottcassidy2000/math/commit/98aa8244a8125ad387ede932859964bd81c94bef) uses a fractional-linear coordinate; here the elementary reciprocal chart turns reflection into z→−z, making degree parity literal and removing analytic branch questions.
* [The extended Cayley–Dickson staircase](https://github.com/eliottcassidy2000/math/commit/4720a0683fc6e3218a8c7ac1c10988ded71d58ca) compares full orientation cubes with selected slices. Here n−1 adjustable bits provably keep all factorial directions, not because the dimensions coincide but because each direction has its own prefix character.

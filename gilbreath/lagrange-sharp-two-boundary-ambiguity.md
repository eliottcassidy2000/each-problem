# A sharp two-boundary ambiguity exponent, even after reporting the entire folded triangle coarsely

Let W=log X, w=log W. Consider m consecutive positive prime half-gaps with supporting primes in [X,2X], individual half-gaps ≤W and all half-gaps multiples of an integer D, 1≤D≤W^(1−ε) with fixed ε>0. Here m→∞ and m² log w=o(w). Reports consist of

* the least dyadic upper bucket and parity of **every cell**, including the bottom row, with a separate symbol for zero;
* the sign of every adjacent comparison, assigning ties to the positive sign;
* the exact left and right end cells of rows 0 through r−1, r≤⌊m/2⌋;
* optionally the exact total span (flag b=1, otherwise b=0).

Count distinct **source vectors**, not occurrences. Let F be the largest number realizing a common report, and u=max(m−2r−b,0). Uniformly,

    log F = u log(W/D) + o(w)   if u≥1,        F=1 if u=0.

Thus even the final single free coordinate can retain (W/D)^(1−o(1)) choices. More precisely the error from below is O(m² log w). The lower bound can require each source vector to occur ≥X^(1−o(1)) times. The same count holds if distinguishing by a single exact row j≤r rather than by the sources (provided that row exists).

## Upper bound and exact inverse

Given signs and the first cell of a row, the next row recovers that whole row by signed summation. On the left boundary, starting from the deepest known end and working back, the first r boundary cells therefore reconstruct exactly the first r source entries. The right end works in reverse. That leaves m−2r free coordinates; the span fixes the sum and so removes one more when available. Each coordinate has ≤W/D choices. Inverting from a full row j≤r uses just its preceding left-end tape and signs.

## Enough actual prime vectors

Adapt the [independent offset construction](https://github.com/eliottcassidy2000/each-problem/commit/68bb6bf3a9b1839d0901a4210fbfa65b5bcda926) using [Maynard, Thm 3.1, consecutive clause](https://compositio.nl/Content/prize2018_maynard.pdf#page=4). Take k=⌈exp(Cm)⌉ for a large absolute C so the theorem supplies at least m+1 prime hits. Then k=W^o(1). Set Z=W/(8Dk³). Use k equal batches of consecutive primes from (Z,2Z], each of size M≫Z/(k log Z), discarding the remainder. Here Z≥W^(ε−o(1)), so all primes in the batches exceed k. One p_i per batch gives an admissible tuple of shifts 2D p_i, at most W/(2k³). Admissibility holds since modulo each prime ≤k the shifts either all avoid zero or all coincide. For larger primes there are too few shifts to cover. The exceptional-factor and translated-interval checks in the linked construction apply unchanged: shifts O(W), k≤W^(1/5) and k⁵=o(W), with prime density parameter bounded below by a fixed positive constant. Discarding O(W) boundary n leaves ≥X^(1−o(1)) translations per tuple.

Select for each tuple a frequently realized list of m+1 indices of consecutive prime hits (at most k^(m+1) lists). For a fixed index list and gap vector the first chosen prime offset determines the remaining m selected offsets, so at most M^(k−m) tuples give it. There are consequently ≥M^m/k^(m+1) distinct such frequent vectors. Their log count is at least

    m log(W/D) − O(m² + m log w).

Every folded cell is at most W, hence all coarse reports including all signs together cost O(m² log w) nats. Exact boundary data cost at most 2r log(1+W/D) and the optional span costs at most log(1+mW/D). Subtracting those costs proves the lower bound by pigeonholing for u≥1. The same construction guarantees nonemptiness in the other case.

This sharpens the boundary depth at smaller widths than the previous m≈c log log X theorem. It does not infer a hard leading entry from a hard interior, nor does it assume the coarse reports are known without cost in an actual Gilbreath proof.

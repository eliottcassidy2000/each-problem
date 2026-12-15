# Exact period spectrum after a restricted reflection reset

For a positive allowed center alphabet C, the [restricted reset theorem](https://github.com/eliottcassidy2000/math/blob/75bfb36a16860bd5443a736f5d890d3e1138a3bf/research/weil-gilbreath-bounded-fold-address-gcd.md) gives exactly g+1 surviving addresses, where g=gcd(C). A minimum-rank reset gives a spatial period dividing 2g without periodic drivers. The exact period is not determined by g alone: the surviving marks determine it. Here are the exact period law, its recognition budget, and the hole-density law for that controlled model.

## What the minimum-rank reset retains

Put φ(t)=dist(t,2g Z), taking values in [0,g]. For a center a divisible by g, applying |t−a| has the same effect on φ as shifting t by −a. The image of any address composition is an interval. At a minimum-rank reset it is exactly one g-cell with endpoints divisible by g: every input g-cell, including [0,g], maps isometrically onto a g-cell, because a center never lies strictly between its consecutive multiples of g. Since the whole image has width g, it coincides with that cell. On it φ is one-to-one. Consequently the live register is of the form
```
u_j = v_(φ(j−σ)),
```
where σ is the sum of reset centers and the g+1 bits v are the original bits on the surviving cell, labeled by φ. The identity can also be checked by induction, since σ is always divisible by g and sign reversal of σ changes it by a multiple of 2g.

If B is the current ceiling, emitting position B+s during a fold of width a reads u_s for s=1,…,a. Afterward both B and σ increase by a, so the absolute phase B+σ is unchanged modulo 2g. Thus the entire later spatial tail is, up to one fixed rotation,
```
v_0, v_1, …, v_(g−1), v_g, v_(g−1), …, v_1
```
repeated, even if the later centers never repeat. If only finitely much width is emitted, this statement is about the prefix that is actually emitted. This uses precisely g+1 marked bits and does not modify anything already emitted.

## Period and observation counts

For each d dividing 2g, exactly
```
N_div(d) = 2^(floor(d/2)+1)
```
of the 2^(g+1) binary registers on the surviving cell have spatial period dividing d. Indeed the descended length-d word must be invariant under i→−i mod d. That reflection has floor(d/2)+1 orbits, and every assignment to these orbits lifts to an allowed surviving register. The number of registers of *least* period d is therefore
```
N_exact(d) = sum_{e|d} μ(d/e) 2^(floor(e/2)+1).
```
Every divisor really occurs: the lifted word with one hole per d positions is an example. At g=6 the least-period counts at 1,2,3,4,6,12 are 2,2,2,4,10,108. For independent fair initial bits and a fixed reset word, divide these counts by 128 (generally by 2^(g+1)). The reset word must be fixed independently of those bits for the uniform assertion.

If a query may compare any two surviving marks by XOR, testing whether the period divides d takes exactly g−floor(d/2) noiseless queries in worst case. Choose a spanning tree of equality tests inside each residue-reflection fiber. Conversely the accepted set is a binary linear subspace of codimension g−floor(d/2). On the all-zero input, any accepting path with fewer comparisons has a null space containing at least one invalid register, even if the queries were chosen adaptively. This verifies period divisibility; it does not identify the spatial phase if the reset itself has not been marked.

## Density and limits

For independent Bernoulli(q) marks on the surviving addresses, the number of holes in 2g emitted positions has generating polynomial
```
(1−q+q z)^2 (1−q+q z²)^(g−1).
```
The two endpoint marks occur once and each interior mark twice. In particular a completely clean unbounded tail has probability (1−q)^(g+1), not (1−q)^(2g); the reflected copies are exact duplicates. This is another instance of the [clock versus cokernel register](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/period-vs-cokernel): the period cap alone does not say which observations survive or how many independent checks are needed.

An exhaustive replay of all 4,092 surviving bit patterns with 1≤g≤10 verified the period divisor counts and the g=6 spectrum. Neither the bounded alphabet nor a reset occurrence nor independent starting marks have been shown for the actual consecutive-prime right edge.

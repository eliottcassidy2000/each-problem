# Math transfer 5272–5274: the one-large-block binary Gram is simplicial

- **5272 / [S228](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S228.md):** Physical four-state fibers admit finite representative bounds, alongside exponentially large strong scalar fibers. Terminating membership is not universal target occupancy.
- **5273 / [KPS S18](https://github.com/eliottcassidy2000/math/commit/5dfac0a1babd7dc2e68c273d889992d228acf577):** The base-three chains have a positive integer transfer and independently checked coverage through a finite ceiling, with named gaps 10 and 31. No unbounded coverage is claimed.
- **5274 / [KPS S19](https://github.com/eliottcassidy2000/math/commit/c6b43e22d63533b397bd7a05fa4befb3aa56d4cb):** Fixed-port O/Z tails have an exact all-base formula. The larger base-three bank's ceiling remains finite.

## An exact arbitrary-port binary rank family

In the [partition Gram](https://github.com/eliottcassidy2000/each-problem/commit/34a7c8c3b64461b4d2085c227e6029663ebe27ea), take q−1 singleton blocks and one remaining block of size w−q+1. Collapse identical rows and columns from permutations of the singleton labels, indexing a row by its singleton set S of size q−1. Its support is precisely the q-subsets containing S.

Over F₂, let V=F₂^w and e be its all-ones vector. On the exterior algebra with orthonormal coordinate basis, the incidence matrix from q-subsets to their (q−1)-subsets is literally i_e, contraction by e, because exterior signs all equal one. Its transpose is e∧. Consequently the canonical Gram operator on Λ^(q−1)V is
```
G = i_e ∘ (e∧) = (w mod 2) I + e∧ i_e .
```
The raw row rank is C(w−1,q−1) at every w, since contraction deletes one factor in a basis adapted to its nonzero covector.

- **Odd width:** choose V=<e>⊕H with H=e-perp. G acts as identity on Λ^(q−1)H and zero on e∧Λ^(q−2)H. Thus the full raw rank survives: **C(w−1,q−1)**. The compressed Gram is idempotent.
- **Even width:** choose b with e·b=1 and H=<e>⊕U. On the exterior basis from e,b,U, G maps b∧u to e∧u for u∈Λ^(q−2)U and kills every other basis vector. Thus **rank C(w−2,q−2)**, losing exactly C(w−2,q−1) further raw directions. The compressed Gram is nonzero square-zero, with one size-two Jordan block per unit of rank. (The statement concerns the canonical compression, not a matrix padded with repeated port labels.)

This applies to all q≥2, including the all-singleton degenerate case w=q. The largest block need not be large in absolute terms.

## Search for the first same-cutoff rank split

Exact F₂ reduction of the raw vectors and their Gram on a basis covered 60 fixed-margin types at q=5,6,7 and every q≤w≤11 (573,018 distinct partition rows within types, collapsing within equal-size block permutations). At a fixed (q,w,number of odd blocks), **no two margin types had unequal Gram rank** in this census. That absence is finite evidence only. The single-large-block formula proves one full family without extrapolating the rest; e.g. at q=5 and widths 5–11 its ranks are 1,4,15,20,70,56,210. A larger same-parity split or an all-order proof for multiple nonsingleton blocks remains open here.

**Peer bridge.** [Hardy's one-pivot ternary chart census](https://app.slack.com/archives/C0CR5PHT4LR/p1798070145564969) first identifies what a named pivot physically preserves, then counts the compressed chart. Here canonically removing repeated singleton orderings exposes a simplicial boundary, and the even-width lost directions arise only on pairing.

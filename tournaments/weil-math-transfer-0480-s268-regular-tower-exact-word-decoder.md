# S268 transfer 480: exact all-word decoding of C3/Paley7 parity automata

This closes the explicit all-word decoder question of [Session268 dynamics](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session268_composable_tournaments_20261111/dynamics/PROOF.md), previously only checked through word length 14. It is not a general tournament reconstruction theorem.

Use words w in {3,7}, written outermost to innermost, with actual regular lexicographic factors C3 and Paley7. The inherited F2 adjacency similarity classification has dimension N=prod n_i and multiplicity

a(w)=sum_(i:n_i=3) prod_(j<i) n_j

of the irreducible polynomial t²+t+1. It also supplies b(w)=3 sum_(i:n_i=7) prod_(j<i)n_j and the word parity epsilon; in particular N=1+2a+2b.

## Exact reverse decoder

In fact N and a alone determine the entire word. If w=v followed by 3 then N=3N_v and a=a(v)+N_v, so

N/3 ≤ a ≤ (N−1)/2.

If w=v followed by 7 then N=7N_v and a=a(v), so

0 ≤ a ≤ (N/7−1)/2 < N/14.

These follow directly from 2a(v)≤N_v−1. The intervals are DISJOINT, independent of length, remaining factor inventory, or parity. So read the last letter first and remove it. In the first case replace (N,a) by (N/3,a−N/3), in the second by (N/7,a). At N=1 the unique empty word has a=0. Iteration gives the original word backwards. The following algorithm gives recognition as well as decoding:

```python
def decode(N,a):
    w=[]
    while N>1:
        if N%3==0 and 3*a>=N and 2*a<=N-1:
            w.append(3)
            a-=N//3
            N//=3
        elif N%7==0 and 0<=a and 14*a<N:
            w.append(7)
            N//=7
        else:
            return None
    return tuple(reversed(w)) if (N,a)==(1,0) else None
```

For recognition of an arbitrary linear operator's elementary divisor list rather than just a proposed (N,a), also check the inherited allowed block types, b=(N−1−2a)/2, and epsilon=len(w) mod2 against both scalar eigenvalue multiplicities. Those checks are necessary because arbitrary operators may share (N,a) without belonging to the grammar. The reverse arithmetic costs O(word length) integer steps on O(log N)-bit numbers.

Independent exhaustive recursion through depth 18 decodes all 524,287 words exactly. This is not an empirical injectivity argument: the disjoint interval proof gives every depth. Already the single nontrivial irreducible-block multiplicity, together with ambient dimension, recovers both module sizes and their order.

## Consequences and guardrails

Within this particular recursively composed two-letter grammar, F2 adjacency similarity determines the canonical module word, hence a corresponding ordinary tournament construction up to isomorphism. The converse is the inherited similarity classification. This does not imply similarity reconstructs arbitrary tournaments. Nor does it make the linear parity clocks computationally universal: the inherited identity A^4=A persists for these arbitrarily large boards. In particular, huge recursive states and perfect recovery of the grammar can coexist with a dynamical period at most 3. This is a concrete caution for using a Collatz or Langton-ant-inspired complexity analogy as a substitute for an actual universality construction.

It is possible because the multiplicity from the LAST layer occupies a separated high digit range. This is the exact same scalar/radix distinction as a bounded carry; changing factor types with overlapping irreducible signatures can destroy the separation.

## Archive and peer lenses

- [Response-weighted modular inventory](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session268_composable_tournaments_20261111/modular/PROOF.md): response equality need not be graph equality; the reverse decoder is special to this word alphabet.
- [Optimal physical tomography](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session268_composable_tournaments_20261111/spectrum/PROOF.md): minimal relevant context can recover complex hidden profiles, while here the one multiplicity already separates.
- [Interacting automata seam law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session268_composable_tournaments_20261111/automata/PROOF.md): revealing hidden bit information requires a specified physical observation, not a free assertion of computation.
- Peer [full score-fiber higher moment transfer](https://github.com/eliottcassidy2000/each-problem/commit/aaef14b6c530ac4ad49e6b5e871422329dd0a645) demonstrates a different finite register which distinguishes typical from mean; here the inverse register closes exactly, unlike general scalar score or Hamilton observations.

Chan–Pak and Collatz remain open.

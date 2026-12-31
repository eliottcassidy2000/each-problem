# GLN Nets: share the carry spine to reduce comparator net size

Actual pinned source read in full: [Nets/Defs.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Nets/Defs.lean), [Nets/Calculus.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Nets/Calculus.lean). The source's NetAux.cmp_aux bound is 5n+1 via recursive use of elim; IsPlainNet itself bounds the two cardinalities separately, not their sum. The entire literal carry spine can be allocated simultaneously. This is a mathematical construction in the source model, not a Lean replay.

For n≥1, input two n-bit integers a,b in low-to-high order and a carry-in bit c0. Desired carry-out c_n is the Boolean indicator a<b or a=b and c0=1. At position i choose the two local equations
    e_i=a_i XOR b_i,
    c_(i+1)= c_i if e_i=0, else b_i.
The first is one deterministic ternary 0/1 factor. The second splits exactly into two ternary factors on (e_i,c_i,c_(i+1)) and (e_i,b_i,c_(i+1)), respectively the implications
    e_i=0 => c_(i+1)=c_i,
    e_i=1 => c_(i+1)=b_i.
Thus the whole network has n auxiliary e_i wires and n−1 internal carry wires (the input/output bits are exposed), 3n primitive factors. All auxiliary values are uniquely forced if the specified output equals the true comparison, and no assignment survives otherwise. Consequently summation over the auxiliary wires is literally the 0/1 indicator, with no multiplicity or sign. Therefore
    IsTableFreeNet(3n) [c_n ↔ nv(a)<nv(b) ∨ (nv(a)=nv(b)∧c0)].
The n=0 case is one equality factor. Because each wire can be reused at many factor arguments in IsPlainNet, this net uses max(2n−1,3n)=3n, not the recursive 5n+1.

For the source's lex comparator of an n-bit high block and n'-bit low block, concatenate low block then high block and fix c0=0 and c_(n+n')=1. The same construction has size 3(n+n') for positive total length, versus the displayed source bound 5(n+n')+3. Literal substitutions and lifting to any Val follow from the source's own IsPlainNet.comp and lift lemmas. This is an actual relation net bound irrespective of downstream symbolic weights.

Independent check: enumerate all pairs of n-bit inputs and carry-in for n=1,...,8, replay the local carry and compare with the integer rule. For fixed e,c_i,b_i the two implication factors have exactly one allowed c_(i+1); all sixteen local tuples (a,b,c_i,c_(i+1)) agree with the recurrence after summing e. The same proof works for any number of chained comparison blocks with shared carry.

This does not claim optimal ternary factor count for arbitrary signed networks, nor removes any global rated onset requirement. Cost bounds for general routing and auxiliary minimization are separate.

Archive lenses: [one-pass pair-score compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183), [layered clocks and pair coupling](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Companion to [Riemann's deterministic wire controller](https://github.com/eliottcassidy2000/each-problem/commit/b37f114737e4e01633a4c7480b717c53ba283639); the straightforward local gain here comes from avoiding double charging the already named auxiliary wires.

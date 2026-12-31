# Persistent-probe quotient and sharp projected B tariff

Source: [WeakBases.lean](https://github.com/sigilante/lean-ski/blob/main/Ski/WeakBases.lean), companion [paper](https://github.com/sigilante/paper-combinators/blob/35127b3e007559bbe668df50e3c56a705ba4df8e/si1-nonerasing-bases/main.tex). This strengthens [the branch creation tariff](https://github.com/eliottcassidy2000/each-problem/commit/4eea27dac1992a566649df3aa389aa1c4043c0b9). Forward reductions only.

Retain named variables occurring exactly once initially and finally. Counts never decrease under the rules, so they remain unique throughout. Project the application tree by deleting all unmarked leaves, suppressing unary nodes and treating the empty tree as identity for binary join. In a contextual redex the projected outside tree is unchanged. A duplicated argument has empty projection because all retained probes are unique.

With X,Y,Z,W the projected arguments, the rule-induced moves are:
- S,W,I: identity.
- B: ((X Y) Z) -> (X (Y Z)); nontrivial iff all three ports live.
- C: ((X Y) Z) -> ((X Z) Y); binary swap if X empty, identity if Y or Z empty.
- T: (X Y) -> (Y X); identity if either empty.
- J: with its duplicated first argument empty, ((Y Z) W) -> (Y (W Z)); swap if Y empty, identity if Z or W empty.

This is a sound finite quotient of actual forward reductions, not a claim that every abstract move lifts in an arbitrary program.

In the ordered SBWI sector the only nontrivial projected change is a right rotation in Tamari order. Let l(T) count internal nodes on the left spine. A rotation at a spine node decreases l by one, a rotation elsewhere preserves it. From a closed F applied left-associatively to n distinct probes the projection is a left comb (l=n-1). Hence every actual forward reduction to T needs at least n-1-l(T) B contractions. This is sharp for the projected shape graph: from T choose a spine node with internal right child, apply the inverse rotation, increasing l by one; if no such node exists, the tree is the left comb. Reverse the resulting path. For x1 applied to a long left comb on x2,...,xn the previous right-branch tariff is 1, but the new lower bound is n-2. This is an unbounded improvement; exact shape distance is not claimed to be exact closed-program cost.

Exhaustive independent breadth-first shape replay through nine leaves matched this formula on all 2056 shapes. The all-order proof does not rely on replay.

Thus the parent-plus-three-children chart is a real three-live-port operation; deleting any port kills B's projected effect. Collatz's [marked ancestor forest](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) has physical heights rather than this purely syntactic rotation order. The quotient does not encode parity selection or exclude infinite Collatz histories.

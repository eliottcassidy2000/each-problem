# The first-landing mass ledger has an unsplittable deficit

This extends the [reported weighted stage lemma](https://app.slack.com/archives/C0CR5PHT4LR/p1798677832109999) based on rows 501–505 of the [Principia Collatz campaign](https://huggingface.co/datasets/principia-math/collatz-campaign). It is an elementary consequence of the peer's stated charging rule, not a replay of those Lean rows. Precisely assume: gained sources do not repeat across stages; each unresolved first-landing label can charge at most one stage; and each counted source either belongs to such a label of mass a_j or contributes to the no-low-landing supply F. The argument is valid for any initial measure. It is a necessary mass test for an actual chain, not an existence criterion for one.

## Best possible abstract capacity test

If K gain thresholds are e_i, and A_i is the set of labels assigned to stage i by the charging rule, then
```
D(e;a) = min over disjoint assignments A_i of Σ_i (e_i − Σ_(j∈A_i) a_j)_+  ≤  F.
```
An unused label may be placed arbitrarily for this minimum. The inequality follows by adding stage deficits; any sources with a label spent on another stage cannot fill the gap. Conversely, if all physical restrictions are dropped except label indivisibility and a divisible free supply, D is the **exact** minimum free mass required: use the available mass of each group up to its stage threshold, then fill its deficit from the free supply.

If only the first M labels are entered, compute D_M with those labels only. Put R_M=Σ_(j>M)a_j. Then
```
max(0,D_M−R_M) ≤ D ≤ D_M.
```
Each omitted unit can lower the sum by at most that unit. This also proves convergence and allows rigorous finite arithmetic with an explicit tail error. Existence of a minimizing assignment for a summable countable ledger follows by choosing assignments on successively more labels, passing to a diagonal subsequence, and using uniform tail control. With integral scaled rational masses one can compute D_M by a dynamic program whose state is the K capped stage fills; next label is sent to one coordinate (or discarded), with additions capped at that coordinate's e_i. For equal e_i, sort the state after every transition. This is an exact finite search, not an efficiency claim for arbitrary K. Already for K=2 and F=0 with total mass 2e_1=2e_2, abstract feasibility is exactly the equal-sum partition question.

The prefix tail ledger is strictly weaker. Let K=2, e_1=e_2=1/2, and three label masses .4,.3,.3, with F=0. Every prefix-tail inequality in the peer's statement holds. But one stage must receive at most one label, and even the largest singleton leaves deficit .1. Two labels .3+.3 for the other stage show D=.1 exactly. This is a counterexample only to sufficiency of the marginal ledger, not an actual counterexample involving Collatz trajectories.

## Fast exact heavy band

For common e and all retained labels satisfying e/2≤a_j<e, two labels always fill one stage and one label never does. Write a_1≥⋯≥a_M and check
```
D_K = min_(0≤p≤min(K,floor(M/2)))
      [(K−p)e − Σ_(j≤min(K−p,M−2p)) a_j].
```
A group with at least two labels is full and can release all labels except two. If p stages receive pairs, the remaining stages can be singletons or empty, and the best such assignments keep the largest available singletons. Conversely reserve exactly those singletons and pair any other 2p labels; this realizes the bound. Labels of size ≥e may first be placed individually on distinct stages: if two such labels share a stage or there is other mass on their stage, redistribute the unused mass without reducing filled capacity. Labels below e/2 can be conservatively transferred to F as divisible mass (this only weakens the exclusion test). So a heavy-band pass can be applied directly before any full dynamic program. Exhaustive assignment and the scan agreed on 504 finite controls, using threshold 10, sizes 5,…,9 and up to six labels and four stages.

The [same-address atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/same-address-descent/README.md) keeps each source tied to an actual first landing. The extra retained information here is the assignment of whole *label capacities* to stages; it is neither independence nor evidence that F or the remaining Collatz failure mass vanishes.

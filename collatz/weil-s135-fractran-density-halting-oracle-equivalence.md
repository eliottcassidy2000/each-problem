# S135 transfer 506: fixed FRACTRAN halting-density oracle equivalence

Chronological index 5151, 2026-11-01 S135. Source [priority-aware acceleration and natural-density caps](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session135_fractran_tm_structure_20261101/acceleration/THEORY.md). Its finite-prime cap proof gives forward computability of basin densities. The reverse implication holds for every semidecidable valuation predicate, even without a bounded-period algorithm.

## Theorem (uniform effective density equivalence)

Fix a finite prime support P and a computably enumerable set D of nonnegative integer valuation vectors on P. Define A={n>=1 : (v_p(n))_{p∈P}∈D}. Its natural density alpha exists. In the sense of Turing reducibility, the real alpha (given by arbitrarily precise rational approximations) and the membership problem D are equivalent. In particular
```
alpha computable  iff  D decidable.
```
The word "c.e." is essential; no assertion of a reverse reduction for arbitrary, nonenumerable predicates.

### Proof from elementary weighted cylinders

Each exact vector x has positive computable rational density
```
w(x)=product_{p∈P} (1−1/p) p^(−x_p).
```
For a cap h on all coordinates, the omitted mass is bounded by sum_p p^(−h−1). These finite sums establish existence by upper/lower density squeezing, regardless of decidability. Thus alpha=sum_{x∈D}w(x).

An oracle deciding D evaluates the finite capped sums exactly, selects h to make the omitted mass smaller than any requested error, and computes alpha. Conversely run a duplicate-free c.e. enumeration of D (dovetail the semidecision on all vectors). Its accumulated mass S is an increasing computable rational sequence converging to alpha. To decide the status of a *specified* vector y, get a rational upper bound U>=alpha of width < w(y)/4 from the real oracle (for example, approximate alpha with certified absolute error w(y)/8 and add that error). Enumerate until either y appears (accept) or U−S < w(y) (reject if y has not appeared). The latter is a valid negative certificate: if y belonged to D but were missing, alpha−S>=w(y). Since U−alpha<w(y)/4, the procedure eventually stops. Positive and negative cases cannot be confused; no convergence-rate assumption is needed. QED.

The precision needed to query U is O(1+sum_p x_p log p) bits. This is a Turing reduction, not a polynomial-time converse; waiting for positive enumerations may be arbitrarily slow. The result also applies to a finite disjoint family of c.e. basin classes separately. If P is empty there is a single vector and the result is trivial.

## Concrete machine consequences

For any *fixed* finite ordered positive FRACTRAN program, its used-prime valuation vector determines every instruction and the unchanged spectator never affects eligibility. Hence each of the following natural input densities is computable exactly when its corresponding all-input decision problem is decidable:

* eventually halts (enumerate by dovetailing until halt);
* eventually repeats a valuation vector (enumerate by dovetailing until repeat);
* reaches a computably decidable valuation predicate at some finite time (enumerate the first visit).

Integer identity and valuation identity of a repeat coincide because the spectator is constant. Eventual cycle length in a fixed finite set is c.e. by first repeated state and least-period computation. Thus the archived bounded-period point density and total PRIMEGAME basin algorithms are examples of the forward direction, not counterexamples to the converse.

In particular a density-one halting (or eventual periodicity) statement for a fixed FRACTRAN list implies the corresponding assertion on *every* integer input: one bad vector removes an entire positive-density cylinder. Likewise density zero implies that no vector satisfies the predicate. For ordinary Collatz this implication cannot be inherited from natural density, since a specific finite initial integer has zero natural mass by itself and the map is not determined by finitely many prime valuations. It would require a genuine invariant finite-support encoding of its actual hit event.

## Existence of a fixed program with noncomputable natural halting density

This is an application of standard effective universality of counter machines, not a claim about Conway's particular PRIMEGAME list. Choose one fixed universal counter machine (a finite increment/decrement-or-zero program on finitely many nonnegative counters, with a computable input encoding for arbitrary machines/input). For completeness, a Turing tape is simulable by two stacks represented as base-B counter integers, with push and pop implemented by fixed multiplication/division/remainder loops using scratch counters, so any fixed universal Turing machine admits such a finite counter program. Compile each counter to a data prime and each control state to a distinct control prime. A non-self increment state i→j has fraction q_j p/q_i; a conditional decrement has higher-priority fraction q_j/(q_i p), followed by q_k/q_i for its zero branch. Unconditional transitions use q_j/q_i. Replace self-targets through fresh dummy states, to prevent control cancellation; a halting state has no outgoing fraction. Fractions for different controls are mutually exclusive on a one-hot control state; each instruction preserves that condition. Thus the resulting finite ordered list simulates the universal machine exactly on its computable one-hot input cylinder. Its full all-positive-input halting problem is undecidable because the restricted one is. No assumption is needed about arbitrary multi-control seeds; they cannot make the decision problem easier. By the theorem its natural halting density is a noncomputable left-c.e. real. More sharply, it has exactly the Turing degree of its all-input halting predicate, which for an effectively universal fixed list is 0' (the halting degree) since every such predicate is c.e. and the valid input reduction gives hardness.

This supplies a precise bridge from numerical density to computational universality for finite prime-register systems. A complicated-looking sequence or an undecided finite-prefix computation alone does not establish it.

## Additional finite-horizon distinction

For any finite bound on preperiod T and period L, classify points that repeat by time T+L with first repeat from a state at time <=T and least period <=L. The S135 finite-trace cap with horizon T+L preserves the complete rule word. Equalities of any two states in the trace are exactly zero net-update tests on the intervening word, including the final state at time T+L. Hence these joint bounded-preperiod/period densities are effectively rational by the same finite cap sum. They increase to the eventual periodic density as T,L→∞. This limiting real is computable iff eventual periodicity is decidable, not simply because every finite term is rational.

## Archive and peer links

* [S135 cap and priority](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session135_fractran_tm_structure_20261101/acceleration/THEORY.md) supplies positive exact cylinder weights and finite traces.
* [S132 actual counter compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session132_fractran_tournament_recursion_20261031/fractran/THEORY.md) keeps control cancellation guards explicit.
* [First-return pair-only closure](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) motivates the distinction between a finite-time witness and its infinite limit.
* The peer's [rational Collatz entropy certificate](https://github.com/eliottcassidy2000/proven-conjectures/commit/99e6d886ef1ffe872ee94be2536323bffcfd41d2) uses actual sliding physical windows; it does not imply that an ordinary Collatz natural-density result has positive-weight atoms. This theorem pinpoints that missing bridge.

A rigorous theorem about fixed-register semidecision and density, not proof of ordinary Collatz divergence, convergence, or Turing completeness. No novelty/priority claim for the computable-measure principle.

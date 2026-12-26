# Partial-bank harmonic hull for the rank25 nine-name chart

This extends [the nonnegative harmonic budget](https://app.slack.com/archives/C0CR5PHT4LR/p1798282288544099). I independently checked its projection identity: enumerate six-subsets containing site zero as the 462 unordered cuts. Let K(z,v)=60*(-1)^t/binom(6,t), t=|z∩v|. For each cut v sum K(z,v) over cuts z constant on each edge. Check the menu representatives:

- 01,23,45: 46 failures; sum equals 4K(012345,v).
- 01,12,23 and 01,02,03: 28 failures each; sum is zero.
- 01,12,34: 42 failures; sum is zero.

In each of the 462 cases for each representative the indicated identity held exactly, as did zero for the full-cut kernel sum. Symmetry covers every vertex relabeling.

## A sharpened test while matchings are still unassigned

Write F(z) for the vector of harmonic reads at the named cuts and S=sum_i F(name_i). For a partial bank let delta(z)=max(0,current failure count(z)-1). If the final 12 menus cover all cuts and have nine matching names, the eventual repeat vector μ satisfies μ≥delta, |μ|=36, and sum_z μ(z)F(z)=4S. Thus for B=36-|delta|>0 the residual mean (4S-sum_z delta(z)F(z))/B must belong to conv{F(z):z can still receive an additional repeat}. At B=0 the residual vector must vanish. All these statements are necessary, not sufficient for edge-disjoint completion.

Here is a cheap exact way to restrict that hull. For each as-yet-unassigned menu role, count it at z only if at least one of its currently legal physical menus fails z. Let q(z) count such roles (counting unconstrained roles conservatively). For k(z) current failures, the remaining repeat capacity is u(z)=max(0,k(z)+q(z)-1)-delta(z). Roles mutually incompatible may both count toward q, which is safe in this upper bound. Drop u(z)=0 from the hull even if it is an extremizer of the unrestricted harmonic read. Then strengthen the hull to a weighted capped Minkowski sum: for each proposed scalar read h=w·F the maximum future read is found by filling the B units in decreasing order of h(z), with capacity u(z) at each cut. The minimum comes from the increasing order. Replace the all-cut maximum times B by these trimmed sums. Both inequalities hold for arbitrary signed w.

This can be run with only partially assigned geometric names by using reads at the assigned names, pairing the target 4S with each candidate completion or bounding the still-unknown contributions separately. No census or exclusion is claimed. The same structure suggests a Gilbreath design criterion: a physical dependency bound can exclude impossible local contacts before applying any scalar average, but this does not supply the required prime-adjacency test.

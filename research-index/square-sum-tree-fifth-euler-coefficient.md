# The second square-sum tree defect counts three-edge selections

For a finite tree T and an odd prime p, set t=1/p. Choose the root label and one square root per edge independently uniformly in F_p; a child gets k² minus its parent. Let L be the probability that no edge has both endpoints zero. Write L_ind for the same event on independent uniform vertex labels. Let P_j count unoriented j-vertex paths. Let B count three-edge subsets with exactly two selected components, joined by a shortest connector of length two in T (count subsets, not choices of representative marked edges).

Then
```
L - L_ind = P_5 t^4 + (P_7 - P_5 - B) t^5 + O_T(t^6).
```

This extends the [first-defect proof](https://github.com/eliottcassidy2000/each-problem/commit/1811d5c4b306b3b12db9bfd08619c1b6566fccd9), not the global square-sum Hamiltonicity problem.

## Proof

Use inclusion–exclusion on selected edges F. For connected nonempty F, root inside F; requiring zero at both ends of every selected edge fixes the root and the selected roots to zero, so both models give t^(|F|+1). In general root at any selected vertex and expose edges in rooted order. Every selected edge needs its square root zero. Every other selected component must be entered by an unselected edge whose terminal vertex is required to be zero; conditioned on the parent label, at most two square roots accomplish this. These are distinct independent draws before conditioning. Thus a selection with c components costs O_T(t^(|F|+c)), also its independent exponent. This handles all disconnected terms except two or three edges with two components through degree five.

For two selected components, let d be the length of their unique shortest connector. Their joint bad-event probability is t^(|F|+1) times Q^d(0,0), where Q is the unconstrained one-edge Markov matrix. This is because we can root at the first connector endpoint, fix all selected edge roots to zero, and read the other connector endpoint. Here Q^d(0,0)=t for odd d and t+(1-t)t^(d/2) for even d: Q(0,0)=t, and Q²=tI+(1-t)Π with Π projection to constants. The last identity counts the solutions of (u-v)(u+v)=δ. In the independent model replace Q^d(0,0) by t.

For two edges, connectors of lengths two and four correspond bijectively to P_5 and P_7. The contributions through degree five are +P_5(t^4-t^5)+P_7 t^5. For three edges, only a connector of length two contributes, with the negative inclusion–exclusion sign. It contributes -B t^5, proving the formula.

Exact truncated-polynomial check using the three-state recursion against the independent binary recursion, on every Prüfer word for orders 2 through 7: 18,248 labelled trees.

## Archive transfers

- [Causal parity prefix overload](https://github.com/eliottcassidy2000/math/commit/5b96e7c1fd7944cf4e8091a75a8b76bef81087b5): two selected components reuse a connector distribution, so counting their forced endpoints alone misses the defect.
- [Birthday renewal finite-palette correction](https://github.com/eliottcassidy2000/math/commit/ddd9cccc3c1a8aeaa7546826e6940923bf0d6011): the second term has its own motif, not simply a multiple of the first.
- [Ferrers tariff ballot inversion](https://github.com/eliottcassidy2000/math/commit/4cf43ff4cda934cccb6e4ef842965a30dd15000b): a fixed observer has a finite local core; here it is the selected components plus their connector, ignoring the rest of the tree.

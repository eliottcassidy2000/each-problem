# GLN control-word lookup: exact duplicate-tag rank and joint alias law

Read the entire pinned [Windows/Evaluator/Control.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Windows/Evaluator/Control.lean). It states fn_shift using the plain-network table-lookup bound and fn_ind_eq_code using a binary value comparison. This note is about the literal semantic Boolean functions, not a Lean replay or an improved circuit bound unless an actual restricted construction is supplied.

Let independent fair F_2 inputs x(v) be indexed by finitely many tags. A control list sh: Fin(l)→I may repeat tags. Let C be its distinct tags, r=|C|, and define the injection B:F_2^C→F_2^l by (Bc)_i=c_(sh(i)). Then the reachable shifts are the r-dimensional subspace H=im B, not necessarily the whole l-cube. A fixed site p reads Y_p=x(u(p+Bc)). Conditional on the complete control vector c, the remaining x-tags are independent fair bits.

## Joint alias law

For a set P of requested sites write M_c(v)=# {p∈P:u(p+Bc)=v}. Exactly,

    E[(-1)^sum_(p∈P)Y_p]
      = 2^(-r) sum_(c∈F_2^C) 1[all M_c(v) even for v∉C]
                            · (-1)^sum_(v∈C) M_c(v)c_v.

Proof: condition on c and factor across distinct physical tags. Any odd multiplicity outside C kills the conditional expectation; even ones are neutral. Inside C the contribution is the known sign. This reads every joint atom by the ordinary inverse Walsh transform. The cost in control states is 2^r instead of 2^l, and only u restricted to the union of cosets p+H matters, including exact overlaps of those cosets.

A sharp special case: if no data tag lies in C, each single output is fair, and for two sites p,q,

    E[(-1)^(Y_p+Y_q)] = Pr_c[u(p+Bc)=u(q+Bc)].

Thus pairwise fairness on a site bank is equivalent to distinct data tags for every control value; that same condition is sufficient for full joint independence because the conditional outputs then are distinct free bits and hence uniform. Conversely a collision in any conditional chart causes positive pair correlation. With data-control overlap there may be signed cancellation, so the general formula rather than pairwise distinctness is required.

The reachable-shift quotient and this exact physical alias law extend the prior [free-tag interaction-component audit](https://github.com/eliottcassidy2000/each-problem/commit/8e426f06d38c2a2e2786b418ef517af8632e6eca). They are a Boolean analogue of the [Selmer persistent coset register](https://github.com/eliottcassidy2000/each-problem/commit/ce943dcf88d75dc116bfcbdf395591ed330bed5c): rank of an indexing subspace is not enough to read signed data-control coupling.

## Equality bank

The second lemma compares the control bits of oh:Fin(kb)→I to the fixed code c. If repeated tags demand inconsistent values, its function is identically zero. Otherwise the probability of a match is exactly 2^(-|im oh|), and it depends only on the distinct controls. Several equality banks jointly match iff their tag requirements are consistent; in that case their joint probability is 2^(-size of union of their tags). This gives an exact multiway criterion independent of a pairwise approximation. It is a semantic compression, not an unconditional claim that the source's network complexity constant is optimal or that a large arithmetic conjecture is formalized.

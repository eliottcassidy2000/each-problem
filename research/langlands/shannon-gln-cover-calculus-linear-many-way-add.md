# GLN CoverCalculus: linear many-way add and the exact selector conductor

Read the full actual [CoverCalculus.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Nets/CoverCalculus.lean). In particular rc_ite gates an arbitrary cover net with cost 10s when its designated bit is constant over Bits T; rc_add uses one selector with T translated equalities, const_of proves that bit constant, and the sum over selector reproduces the two choices. The module supplies actual theorem rc' assembling CoverNetCalculus. No kernel replay was performed.

## A direct linear k-way add compiler
Given k≥1 cover nets Θ_i of budgets s_i on the same domain, extend each with k local selector bits b_i by rc_comp. Apply rc_ite with its own b_i and v=1 to each. The product budget is 10 Σ_i s_i. To sum over exactly one global choice enforce for every g∈Bits T:
- b_i(g+e_j)=b_i(g), for all i=1..k and j=1..T (kT elementary indicator factors).
- A chain of local prefix bits c_0=0,c_k=1, c_1,...,c_(k−1) satisfying c_i=c_(i−1)+b_i over the integers, not in characteristic two. Each is a three-input Boolean relation, hence one factor under isPlainNet_one_ind; c_0,c_k are literal constants. This uses k factors per g.

The constraints admit exactly k global selector assignments, each having a unique auxiliary prefix assignment. Combine the translated equalities and prefix relations using rc_of and the product rule, then sum all k selector and k−1 prefix tracks via rc_sum. This gives
 HasCoverNet (10 Σ s_i + kT + 3k−1) (Σ Θ_i).
Every branch incurs the 10s gate overhead just once, unlike recursively invoking the binary add. The expression is an ordinary derivation from the actual source's primitives, with no new axiom and no claim that this proof term was written in Lean. Constants can be reduced for k=1,2.

## Why the translation bank is essential
If the selector is forced equal only along a set of translation vectors G⊂F₂^T, let r be the rank of their span. Then equality graph components are exactly the 2^(T−r) affine cosets of that span: moving along a generator stays within the coset, and every linear combination gives a path. A one-hot choice bank obeying just those constraints can choose a different branch on each coset. The exact number of assignments is k^(2^(T−r)), rather than k. Even for all branch factors identically 1 this is the wrong constant in the intended characteristic-zero formal sum, so one cannot silently omit a generator. Thus at least T independent translations are necessary and sufficient for this particular global-selector construction; arbitrary other network architectures are not ruled out. For leaf-local branch products the deficient sum literally factors as a product of independent sums across the cosets. For general cover nets with cross-coset connections only the selector count is asserted, not that factorization.

This is the same distinction as a global coherent G-code versus independent GL traces: a missing shared conductor creates spurious independently chosen branches, while a true direct sum identifies a unique global branch. Also analogous to the archive's cyclotomic gcd parity repair and robust Collatz three-lift maximum; these are structural parallels, not proofs of those global programs.

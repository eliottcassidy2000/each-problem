# Sharp many-numeral floor in the monomorphic simply typed stratum of SBWI

Source: Davis et al., [SI8, actual paper §3 and §4](https://github.com/sigilante/paper-combinators/blob/b657ff8c884cc426a817c7838cece1acaf71f444/si8-two-lower-bounds/main.tex) (read entire TeX); actual source [ChurchFloorMany.lean](https://github.com/sigilante/lean-ski/blob/39fa041feea4f3b95c82120e430d8e2f861953dc/Ski/ChurchFloorMany.lean), including `floor_many`, `G_step`, `floor_many_strict` and two-numeral attainment. The source leaves the exact floor for three or more numerals open. The following restriction has an exact answer for every arity. We use the source's floor theorem, not a new Lean kernel replay.

## The theorem

Fix a base type o, church type C=(o→o)→o→o. Let F be a closed term over S,B,W,I admitting the simple type C→...→C→C with r input positions, all at this SAME base type. Let the supplied Church numerals be precisely the source's c_1=I, c_(n+1)=S B c_n. For all n_i≥2, the reduction F c_(n1)...c_(nr) f x ends at f^k x (f:o→o, x:o), and

    k ≥ n_1+...+n_r.

The minimum is attained by repeated Church addition B S (B B), hence is exactly the sum. Moreover the entire exponent function is a polynomial P in N^r with nonnegative integer coefficients. Every variable occurs in the support. At an input with all n_i≥3, equality is possible only if P is identically Σ_i X_i. At arbitrary n_i≥2, the only extra equality possibility is replacing disjoint pairs X_i+X_j by X_i X_j with both n_i=n_j=2, leaving the remaining inputs as singleton terms.

## Proof: typed grammar retains the last physical base leaf

Interpret the four combinators as their usual simply typed lambda terms. They are lambda-I: every abstraction uses its bound variable. Capture-avoiding beta reduction preserves this property, because an argument is substituted at least once, and eta expansion adds a used variable. Simply typed terms strongly normalize. Take a long beta-normal eta-expanded base term for F N_1...N_r f x, treating N_i:C as free variables. In any internal context of the long normal form the only arrow-typed variables are N_i and f: the only new binder needed at an argument is of base type o. Consequently a ground expression has exactly this grammar

    u ::= a | f u | N_i (λb. u) u,

where a,b have base type. In the last alternative the bound b occurs in its body by lambda-I. Structural induction shows that the base expression has EXACTLY ONE occurrence of a free base variable from its current context, ignoring variables bound inside the expression. For the N_i alternative, by induction the function body's unique free base leaf must be b, so there cannot be a second base variable captured there; the second argument contributes the unique free leaf of the whole expression. This is a syntactic count, not an assumption of linear usage of the Church variables or f.

Assign an increment polynomial to each ground expression: a has 0; f u has P_u+1; N_i(λb.u)v has X_i P_u+P_v. The previous induction establishes that the body evaluates to precisely f^(P_u)b, so iteration by the positive Church numeral n_i adds exactly n_i P_u, independent of its initial base argument. It follows by induction that the exponent of the final ground expression (whose unique free base leaf is x) is P(n_1,...,n_r), with nonnegative integral coefficients.

For clarity, the original combinatory reduction really reaches this normal form for every n_i: simply typed combinator reduction is strongly normalizing via simulation by nonempty beta reductions; a ground normal form headed by a combinator would have to underapply it and necessarily have arrow type. Thus its head is f or x, and recursively the form is f^k x. Its translation has the same unique lambda normal form, so k=P(n). No assumption of universal termination for UNtyped SBWI is made.

The source's floor_many gives P(n)≥1+Σ_i(n_i−1) for every n_i≥2. Holding all but one variable at 2 and taking that one to infinity shows that every variable actually occurs in a positive monomial of P. (This step matters: lambda-I syntax alone does not forbid numerically ineffective iterations, e.g. N_i I.)

For any monomial M with positive support J⊂{1,...,r}, M(n)≥Π_(i∈J)n_i≥Σ_(i∈J)n_i when |J|≥2 and all n_i≥2; for a singleton M(n)≥n_i. Indeed ab≥a+b for integers a,b≥2, and induction multiplies a product already ≥4 by the next factor. Summing over monomials covers every named i at least once and proves P(n)≥Σ_i n_i. Constants can only increase the value. Equality requires each variable covered exactly once, coefficients exactly 1, no constants, powers exactly 1, and every multi-variable product equal to its sum. Three or more factors strictly exceed their sum; two factors give equality iff both are 2. This yields the claimed equality classification. Iterated addition is well typed at C, and the source gives its binary term, so the sharp lower bound is attained.

## Scope and next step

This settles the full arity question only in the homogeneous simply typed stratum, not SI8's unrestricted untyped problem. In particular, choosing different simple types for the r Church numeral arguments can generate higher-order iteration and the polynomial grammar need not apply. A typability test of an arbitrary successful untyped run is not an admissible replacement. The natural frontier is a resource-certified elimination of genuinely heterogeneous type strata (or a counterexample whose exponent lies below the sum). A finite run with a monomorphic type cannot be such a counterexample. The prior [marked right-branch resource tariff](https://github.com/eliottcassidy2000/each-problem/commit/4eea27dac1992a566649df3aa389aa1c4043c0b9) separately tracks the actual application tree: this proof uses an even stricter grammar and named polynomial support.

Archive analogies, not deductions: [rigid Narayana tower stratum](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7) demonstrates why exactness inside a grammar is not global completeness; [shape-completion](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a) illustrates the need to cover omitted support shapes; [reciprocal-product equality at 42](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8) emphasizes the difference between a sharp arithmetic equality surface and an unmarked numerical coincidence. No claim of a new general Collatz, Turing universality, or Euler proof.

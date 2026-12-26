# S91l: domain certificates for the mathematical tools

The [archived oracle](https://github.com/eliottcassidy2000/math/commit/c5a9c529ab7a5fd3ba609aa4a683a253fe6abcd9) clips atanh inputs to ±0.9999, tests a fuzzy pole for the Cayley map, and returns 4/binom(n,2) as a gap for every n. These are separate domain issues.

For rational x in (−1,1) return Q=(1+x)/(1−x) exactly, and represent the rapidity symbolically as ½ln Q; evaluate approximately only when the caller asks. At x=1 the Cayley map has a pole, and at x=−1 the odds are exactly zero while real rapidity tends to −∞. Outside (−1,1) no finite real rapidity exists. Clipping can be a model choice, but should be named, not reported as the mathematical inverse. Example: x=1−10^−16 has exact Q=2·10^16−1, not infinity.

For n>=4 the weighted physical walk has algebraic gap 4/M, M=binom(n,2), and reciprocal M/4 is the relaxation time. At n=3 its two eigenvalues are 1,−1/3: the algebraic gap is 4/3 and the absolute gap is 2/3. At n=2 there is only one isomorphism class, so no nontrivial eigenvalue; a result stating that the chain is already stationary is clearer than applying the formula. The n<=1 expression divides by zero. None of these facts supports a claim about unlabeled simple-graph mixing or a forbidden Hamilton value.

The [packed inverse certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798288537396829) is a good standard for these exact tools: it retains numerical-domain and arithmetic guards separately from the mathematical theorem. No application to prime-gap selection is asserted.

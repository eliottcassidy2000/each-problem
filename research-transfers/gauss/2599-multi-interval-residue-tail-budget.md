# Transfer 2599 — Multi-interval tail pruning has an exact finite residue budget
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48044 (S149 residual-to-packet functor). Status: explicit certificate family, with no assertion that every residual admits the certificate.

Let U be a nonempty finite disjoint union of open strict-safe intervals (a_i,b_i) with rational endpoints and total mass m, threshold h, β=2h. Let F be a periodic primitive of 1_{||t||≤h}−β. For integer w the exact bad mass on U equals
βm+R(w)/w, R(w)=Σ_i[F(wb_i)−F(wa_i)].
If L is the lcm of all endpoint denominators, R(w) depends only on w mod L; its values are rational for rational h, since F is piecewise affine rational. Given j distinct future speeds w≥u, define a finite bank consisting, for each residue c mod L with R(c)>0, of the first j integers w≥u in that residue, with value R(c)/w. Include j zeros. Let S_j be the sum of the largest j values (ties may be arbitrary). Then coverage of U by those j speeds requires
(1−jβ)m≤S_j.
Indeed the union bound on their actual bad masses yields this condition. Within a positive residue class the normalized error decreases as w grows, so no speed beyond its first j representatives could improve the top-j choice. Negative errors are safely replaced by zero. This is an exact optimal *positive-error* budget for distinct future tails based on the entire union, not an assertion that the bad sets are disjoint. Selecting any subunion yields a further valid bound. It can be checked after a longest-interval pass; huge L may make the direct residue enumeration expensive.

An exact correlated-phase shortcut: take q disjoint translates I+j/q of one arc I, j=0,..,q−1. For a speed w, write g=gcd(w,q), d=q/g. For almost every t the sum of bad indicators over the q translates is g times an indicator count of the d equally spaced phases inside a circular arc of length β. This count equals floor(dβ) plus a single periodic 0/1 gate of duty cycle r={dβ}, with period 1/d in w t (the endpoint count follows by counting integers in a moving interval of length dβ). Its centered primitive therefore has oscillation g r(1−r)/(d w). So total bad mass of that translated union differs from βq|I| by at most
g r(1−r)/(d w),
which replaces qβ(1−β)/w. In particular if dβ is integral the error is zero, exactly, for every I. For q=27,h=2/27 and w coprime to 27, every complete disjoint 27-translate packet has exactly its mean bad mass. For q=2 and odd w, β<1/2, this improves the pair bound to β(1−2β)/w instead of 2β(1−β)/w. For even w the phases coincide and no such improvement follows.

This supplies the multi-component certificate asked for in the five/six replacement frontier: it accounts for actual endpoint phase relations, instead of independently paying every interval. The all-height five-replacement closure in transfer 2597 already holds using the simpler longest-component rule; the multi-component bound is an optional acceleration for higher defect. No proof of six replacements or unrestricted LRC14.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391 — GLMY eigenspace uniformity: orthogonal mode decomposition can expose an exact cancellation.
- https://github.com/eliottcassidy2000/math/commit/df24cf6ba8dee4dbe1d4ed3d14fdb0e39dcd7cff — 3-adic chart missing counts: a finite quotient certificate is not absolute coverage.
- https://github.com/eliottcassidy2000/math/commit/6887717690362403520f3084e2616b51e656871d — Codec tools: the residue bank is useful only if its reconstruction retains the signed endpoint primitive.

# Binary norm circle: exact difference carrier and an obstruction to line-kernel probes

Extend [Session 86 norm ports](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session86_relations_attachment_carriers_20261028/README.md). Set K=F_q, E=F_{q²}, q=2^m and U={u∈E*:N_{E/K}(u)=1}. Let tr denote the absolute trace on K.

## Literal difference table
For a nonzero s in E, u+v=s with u,v∈U iff tr(1/N(s))=1, and if so there is exactly one unordered pair. Indeed write u=sz, v=s(z+1). The equal norms give z^q+z=1, and N(z)=1/N(s); hence z solves Z²+Z+1/N(s)=0. The roots lie in E\K exactly when tr(1/N(s))=1, in which case they are conjugate and give the two orders of the pair. This proves the assertion, including uniqueness. So U is an additive Sidon set (distinct unordered pairs have distinct sums), and its nonzero difference set has q(q+1)/2 elements.

In particular a linear observation L:E→F_2^k is injective on U iff its kernel W has tr(1/N(s))=0 for every nonzero s∈W. The information lower bound k≥m+1 is immediate. This explicitly reduces attaining that bound to a dimension-(m−1) binary subspace avoiding a reciprocal-norm trace condition.

## A line-shaped optimal kernel is impossible in every m≥3
Suppose W of dimension m−1 were contained in a single K-line cK. Write W=c V for a hyperplane V of K over F_2. If W avoids the differences, tr(1/[N(c)x²])=0 for all x∈V\{0}, equivalently tr(d/x)=0 with d=1/√N(c) nonzero. Hence inversion followed by scaling maps the nonzero elements of V bijectively to the nonzero trace-zero hyperplane. Every hyperplane is the zero set of tr(bx) for some b≠0. Its nonzero roots are those of the polynomial L_b(X)/X, with L_b(X)=Σ_{i=0}^{m-1} b^{2^i}X^{2^i}. The reciprocal roots of the other hyperplane are the roots of X^D L_d(1/X)/(1/X), D=2^{m-1}−1. Both polynomials have degree D and D distinct roots. Equality of roots forces proportional polynomials. But their exponent supports are respectively {2^i−1} and {2^{m-1}−2^i}; for m≥3 the first contains 1 and the second does not. All coefficients are nonzero. Contradiction. Thus any optimal m+1-bit linear observer, if it exists, needs a kernel spread across multiple K-lines; the simple relative-trace plus one-bit architecture is impossible. This does not rule out general optimal linear projections.

## Exact spectrum for arbitrary linear probe
Let χ_K(t)=(-1)^tr(t) and Kl(a)=Σ_{t∈K*}χ_K(t+a/t). For w≠0, the Fourier sum over the norm circle is
Σ_{u∈U}(-1)^Tr_E/F2(wu) = −Kl(N(w)).
Indeed for z=wu, norm is n=N(w), relative trace zero has exactly one solution sqrt(n), and each t≠0 has two solutions iff tr(n/t²)=1. Therefore the sum is 1+Σ_{t≠0}(1−χ_K(n/t²))χ_K(t)=−Kl(sqrt(n)). Squaring the variable and using trace invariance gives Kl(sqrt(n))=Kl(n). The count of probe answers 1 is (q+1+Kl(N(w)))/2. All distinct probes on a common norm fiber have the same answer-count marginal despite potentially different marked joint response.

These are exact finite-field statements for all m, not a Fermat finiteness cutoff, a Paley tournament law for every m, or a general optimum for arbitrary probes.

# Two unmarked vertices cost no spectral multiplicity information

Follow-up to [the exact single-card Perron spectral measure decoder](https://github.com/eliottcassidy2000/each-problem/commit/c9459c8b00bff59a953affd881330a921542c652) and [the independently reviewed marked Perron degree law](https://github.com/eliottcassidy2000/proven-conjectures/commit/76d10b661b652fe1c40adb8e87ba3e864a7f8d5b).

**Theorem.** For any regular odd tournament A of order N>=5, exact Perron roots of the vertex-deleted cards at ANY N-2 specified vertices determine the full characteristic polynomial of A, including every multiplicity. Vertex transitivity is unnecessary. This is an exact algebraic-number statement, not an approximation claim.

Proof: Euler's decoder reconstructs the diagonal spectral resolvent at each marked vertex from its exact Perron root (m=ceil rho determines N). Thus at each marked v we know every nonzero weight w_(v,lambda)=(E_lambda)_(vv), with absent eigenvalues assigned zero. Here E_lambda is the orthogonal spectral projection, since A is normal. On the constant eigenspace w_(v,m)=1/N. Every other eigenvalue lies on Re lambda=-1/2. There is no real boundary eigenvalue: -1/2 would be a rational nonintegral root of the monic integer adjacency polynomial. Therefore all boundary eigenvalues come in distinct conjugate pairs, with equal weights at each real coordinate vector e_v. This gives the sharp elementary per-coordinate bound
\[
0\le w_{v,\lambda}\le (1-1/N)/2 < 1/2.
\]
Let S be the marked set and assume |S|>=N-2. For every boundary eigenvalue the total weight outside S is <1. Since the total across all coordinates equals the positive integer rank of E_lambda, (i) every boundary eigenvalue must appear in at least one marked decoder, and (ii) its full multiplicity is simply
\[
m_\lambda=\left\lceil\sum_{v\in S}w_{v,\lambda}\right\rceil .
\]
This ceiling also works when the sum is already an integer (then the unmarked weight is zero). Knowing m_lambda for each visible pole and m with multiplicity one recovers A's full polynomial. Multiplying that polynomial by each recovered resolvent gives each marked full deletion card characteristic polynomial. The strict inequality is crucial: at two missing vertices the factor 1-1/N excludes the endpoint ambiguity. The theorem can also be applied to any larger or smaller marked set for which omitted weight per boundary eigenvalue is independently known to be less than one.

**Limit of this universal guarantee.** For N=7(2k+1), k>=1, take a regular carousel of order 2k+1 and substitute regular seven-vertex tournaments in every fiber. Replace one seven-site carousel by Paley-7. The external block-constant operator is unchanged, the other fiber-interior operators are unchanged, and every coordinate outside the replaced fiber has zero spectral weight on the replaced mean-zero subspace. Thus *all N-7 outside deletion Perron roots* are identical across the two parents, even marked and named, while the full parent spectrum changes (the internal six simple carousel modes versus Paley's two triple eigenvalues). This extends Euler's order-21 example and proves that one cannot claim a universal reconstruction with arbitrary N-7 marks. Whether arbitrary N-3 through N-6 marks suffice is not established here.

For arbitrary S and every visible pole, the exact feasible multiplicity interval is
\[
\lceil t_\lambda\rceil\le m_\lambda\le \left\lfloor t_\lambda+(N-|S|)(1-1/N)/2\right\rfloor,
\quad t_\lambda=\sum_{v\in S}w_{v,\lambda}.
\]
A completely invisible pair consumes at least 2 of the missing weight budget. These are necessary numerical constraints, not a characterization of all realizable candidate spectra. The theorem is the clean two-missing endpoint where the interval is a singleton. The key mechanism is integrality after resolving the *signed conjugate pair*, just as the half-plane proof used the correct half-integer rather than the raw real trace.

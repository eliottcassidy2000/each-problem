# Free sevenfold debt phases cannot improve a uniform inverse Lyapunov bound

The user's 42-piece heptagonal image exhibits a sevenfold rotation register and left-right reflection. In our Collatz debt D=7m−4K, the phase modulo7 is D≡−4K, so it is natural to carry seven named phases alongside the ternary target residue when constructing a finite inverse tariff. The actual integer deficit matters, however. There is an exact obstruction to improving a uniform spectral bound merely by adding a free finite phase.

Let V be a finite residue bank, with a collection of possible lift choices b at v (such as the three lifts modulo the next 3-adic digit). For each legal inverse transition k write its nonnegative weight a_{v,b,k}, its target residue u(v,b,k), and a permutation σ_{v,b,k} of a nonempty finite phase set P. The unmarked operator and marked operator are

\[
QF(v)=\max_b\sum_k a_{v,b,k}F(u(v,b,k)),
\quad
\widetilde Qf(v,j)=\max_b\sum_k a_{v,b,k} f(u(v,b,k),\sigma_{v,b,k}(j)).
\]
Assume sums exist for bounded weights, and require positive potentials on every active v and every phase j; zero on inactive residues can be handled by omitting them.

**Theorem.** The infimum of c admitting a positive uniform subeigenvector QF<=cF equals that admitting a positive marked subeigenvector \widetilde Qf<=cf. No free finite permutation register can improve this best uniform bound.

Proof. One direction is immediate by taking f(v,j)=F(v). Conversely define the positive phase average F(v)=|P|^-1 sum_j f(v,j). For each v,
\[
QF(v)
=\max_b\frac1{|P|}\sum_j\sum_k a_{v,b,k} f(u,\sigma_{v,b,k}(j))
\le\frac1{|P|}\sum_j \widetilde Qf(v,j)
\le c F(v).
\]
The first equality uses that each σ is a permutation; the inequality moves the maximum inside the sum. Nonnegative weights justify the finite average and any convergent countable k-sum. This proves both inequalities for the same c, including the infima. No spectral approximation or group commutativity is needed.

For the 7/4 reverse ledger, take P=Z/7 with phase update j→j+7−4k=j−4k. The same statement holds for Z/4×Z/7 or arbitrary finite rings of marks, and even if one includes a reflection as a permutation. Thus adding only the user's sevenfold phase register to [the exact residue Lyapunov proof](https://github.com/eliottcassidy2000/each-problem/commit/15b33968b6b55bc6a512451497e1cdb770ceb6b4) cannot lower its **best uniform** exponent threshold. It may improve a suboptimal numerical search, but averaging extracts the same bound without phase. This is the arithmetic counterpart of retaining the named tiling versus its rotation-averaged scalar read.

What escapes the no-improvement theorem is precisely what the 7/4 conjecture needs: a phase restriction coupled to the absolute debt wall (some transitions killed), a specified initial/final phase rather than a uniform bound over all phases, or semantic failure/no-return states. These are non-free phase constraints, so the averaging step no longer applies. This delineates a rigorous path toward exponent one without attributing mathematical force to sevenfold symmetry by itself. No Collatz proof is claimed.

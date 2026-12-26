# Transfer 1053 — label-averaged ascent means hide a named endpoint covariance

Source: https://github.com/eliottcassidy2000/math/commit/fe467bd01fd570430ec48592c7f562284bc99c3f, Opus S115. Uniform label randomization explains the archived universal path ascent and succession means. For any fixed unlabelled tournament T, choose a uniformly random bijective labelling by 1,...,n and a uniformly random directed Hamilton path independently of the labelling in the physical vertex set. The resulting word is a uniform permutation: each physical path is a bijection of all n vertices. Thus its entire joint ascent/succession law is the usual permutation law, not just the mean. This also holds conditional on any label-invariant property of T, including the entire sorted score sequence. It does NOT hold for a specified fixed labelled tournament (a transitively ordered tournament may have just one increasing path).

What survives is variation of the path-average among labellings of the same tournament. Let p,q be two physical directed Hamilton paths of T. Label vertices uniformly. Write A(p) for its ascent count, and b_p=e_start−e_end. Then
```
Cov(A(p),A(q))=(|E(p)∩E(q)| + b_p·b_q)/12.
```
Proof: center each ascent indicator by 1/2. Two distinct vertex-disjoint arc comparisons are independent. Two sharing one endpoint have covariance +1/12 if their directions point both into or both out of that endpoint (two of the six orders put that common vertex first/last), and −1/12 if they are successive directed arcs. For a shared arc the covariance is 1/4. The divergence inner product expands exactly into these signed incidences, counting a shared arc twice. Adding one more copy of each shared arc gives covariance 3/12 there. Oppositely directed copies do not occur for paths in one tournament. This proves the formula, with diagonal check Var(A(p))=(n−1+2)/12=(n+1)/12 for n≥2.

Write w_e=Pr_{p uniform HP}(e in p) and u_i=Pr(start=i)−Pr(end=i). Let M(T,label)=average ascent count over its whole HP set. Then the exact residual labelling variance is
```
Var_label M = (sum_e w_e² + ||u||²)/12.
```
The sum of w is n−1, so Cauchy gives Var_label M≥(n−1)/(6n) for n≥2. On a transitive tournament the unique physical path gives (n+1)/12. The law of total variance for a random HP under random label is therefore
```
E_label Var_{HP}(A|label)=(n+1)/12−(sum_e w_e²+||u||²)/12.
```
The average conditional path-spread is not merely a function of H or score; it reads the normalized edge-overlap and endpoint imbalance. This gives a rigorous way to test the archived trend of decreasing ascent variance as H changes. Since the edge frequencies need not concentrate monotonically with H, no universal monotone order is claimed.

Connection to the marked path cover in transfer 1047 and Weil's reserved-start/end slot bank: endpoints affect this covariance separately even if the arc overlap matches. Riemann's folded signed cross-owner calculation likewise separates the two types of coincidences. The unit succession means from the archive are E=(n−1)/n, not (n−1)/(2n), for each particular forward/reverse unit direction.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f0277379d0ae6345454c6476e5eb35710e28ee01 — mac-mini-2026-06-28-S79: the INDEX-THEOREM frame (HYP-3246) -- LRC(2p) <=> an index=(p-1)/2 is nonzero; ANALYTIC index (equidist/cap=Euler char of cover, S78) = TOPOLOGICAL index (Borsuk-Ulam degree, kps); parity=p mod 4 selects method (even->Brouwer/SOS, odd->Borsuk-Ulam); n=14 (p=7) index=3 ODD => Borsuk-Ulam forces the lonely point; subsumes all prior frames as two computations of one index; OPEN: index=degree, coincidence at 1/14; NOT a proof
- https://github.com/eliottcassidy2000/math/commit/37f0caf9fef85d55946c1e3346f972c35ba44c14 — opus-2026-03-24-S307: session close — Krawtchouk unification complete
- https://github.com/eliottcassidy2000/math/commit/5cdee166bfad1d2f5ba3dd43d6fa9c01e3214c1d — kind-pasteur-2026-07-20-S128c127: THM-1740 -- GMC(2) on bounded charge+degree is a finite Groebner emptiness test, unconditional. E[P^m]=Laplace of toral CT_u is P-recursive in m (detection depth ~span); moment ideal Rabinowitsch-empty <=> GMC(2) per pattern. Verified 34/34 two-sided patterns span<=4, zero failures. Cross-shell descent (klein THM-1700) = the elimination. Unifies THM-1710/1685/1700/1645; no domination/positivity/DvdK

# Dilation-plus-one: empirical moments of the first adequate denominator

Use the [peer's independent prime tests](https://app.slack.com/archives/C0CR5PHT4LR/p1798284187765629) for speeds c,2c,...,(N−1)c,Nc+1 with fixed N>=3. Denote the least denominator of a strictly adequate rational time by D(c).

There is a deterministic uniform cutoff in c, independent of CRT. For c>1 take t=1/(Nc). The core times give phases k/N for 1<=k<N, and the last speed gives 1+1/(Nc), so this time by itself is not adequate. Instead use t=a/c+u/c with u=1/N, with a an integer between 0 and c−1. The core remains at k/N, and last phase becomes (a+1/N)/c modulo one. Choose a=floor(c/2); this lies strictly inside [1/(N+1),N/(N+1)] for all c>=2 (for c=2 it is 1/2+1/(2N); for c odd>=3 it is >=1/3). This gives D(c)<=Nc, sufficient as a fallback but not uniform in c.

To get uniform integrability, first note a stronger universal construction with denominator O_N(1), except on the rare CRT tail: for ANY c>=2, fix a prime q>N(N+1) not dividing c. Across residues a modulo q, core phases range over a permutation of the possible b, and the proof still needs the last clearance. Independently of such tests one can use a fixed rational interval in scaled time and a fine denominator mesh, as follows. Let u in I=(1/(N+1), 1/N+1/[N(N+1)(N−1)]). Then every k u is strictly adequate for the core. Fix an interior u_0. For times t=(a+u_0)/c, choose a so that the last phase lies in a fixed strict interior subinterval. Perturbing t by O_N(1/c) preserves all phases. This only supplies O_N(c), not a universal cutoff.

## Actual tail upgrade

Let P(Q) be the product of the test primes <=Q above N(N+1); each has failed proportion at most ρ<1 for fixed N. Counting complete residue boxes gives
  P_{c<=X}(D(c)>Q) <= ρ^{#tests} (1+P(Q)/X).
Choose Q_0=(log X)/4. The standard upper bound θ(Q)≤2Q for sufficiently large Q yields P(Q_0)≤sqrt X. This yields a tail of size exp(-Ω(log X/loglog X)), which by itself is too weak to multiply by the fallback (NX)^s. The missing ingredient is a modulus of size O_N(log X) that works for every c<=X, not just most of them.

One can obtain a deterministic O_N(log X) bound using *several consecutive choices of b for each prime*. For arbitrarily large q, the open interval (q/(N+1), qN/[(N+1)(N−1)]) contains a consecutive bank of length proportional to q. On that bank the last phase is b·(N+c^{-1})/q. If N+c^{-1}≡0, all fail. If this coefficient is small (for example 1), the entire interval can also fail for some N, so the argument does not itself finish the deterministic bound.

Thus the rigorous upgrade established here is **truncated moment convergence** for each fixed s>0 at the cutoff Q_0 proportional to log X: E[min(D,Q_0)^s] converges to the finite limiting moment. Indeed below Q_0 the finite-scan tail is dominated by twice the peer's summable stretched exponential, and every fixed threshold converges by CRT over all moduli up to that threshold. The contribution above Q_0 is still unproved for the untruncated moments. This illustrates why estimating all fixed thresholds is not enough for unbounded moments; it is likewise not a prime-adjacency argument for Gilbreath.

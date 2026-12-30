# Two missing clocks remove the final double-full-clock residual
2026-12-30. Corollary to [shared interval](https://github.com/eliottcassidy2000/each-problem/commit/269e6f94f932abc41a2ed02451eb52a2b27506be).

Let K>=7, scale s, core subset C of {1,...,K-1}, both tails Ks m1,Ks m2. If C has TWO DISTINCT missing clocks N1,N2 in [2,K-1] (no c divisible by either), the shared interval theorem gives simultaneous clearance at height 1/K, with no remaining tail restrictions.

Proof. After dividing out s, the only potentially unresolved case at a named missing clock N is that exactly one of the tails W is killed there, V/W=floor((K-1)/2)+1/2>1, W=lcm(N,K), and K-N=gcd(N,K)=g. Thus W must be the smaller fixed tail, regardless of the choice of N. Moreover
    W/K=N/g=K/g-1,
so the missing clock is uniquely determined by W and K: g=K/(1+W/K), N=K-g. There cannot be two distinct unresolved missing clocks. Apply the prior theorem at the other clock.

In particular all two-hole scaled progressions with both holes > (K-1)/2, and those whose holes are N and 2N with 3N>K-1 and 2N<=K-1, satisfy this branch. This complements [Klein's off-clock theorem](https://github.com/eliottcassidy2000/each-problem/commit/537aa3367274c0594dad95c5ec5b3470d72f1670). Missing cases: exactly one tail divisible by Ks, and two full-clock tails on cores with zero or one smaller missing clock when that single clock has the specified half-clock residual. No unrestricted LRC claim.

# Exact one-hole lonely-time intervals and divisor cofactors (Oracle S514)

Source [S514 session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58844-L58851) proposes bounded cofactor and parity split. The [previous pass](https://github.com/eliottcassidy2000/each-problem/commit/f2e80917889990da616a0aa2b0ede269cd96e11e) refuted a fixed bank with one hole at n/2. Here the **whole one-hole family** has a direct exact phase description, and each proper divisor hole has a sharp closed-form cofactor.

Let n≥4, 2≤d<n and V=[1,n] minus d. All safe times, up to t↦1−t, are precisely
 t=a/d+ε, 1≤a<d, gcd(a,d)=1,
 with
  0≤ε≤min(1/[d(n+1)], (n−d)/(d n M_a)),
 and also ε≥1/(2dn) if 2d≤n.
Here M_a is the largest integer v≤n satisfying va≡−1 (mod d). If d>n/2 there is no positive lower bound.

Proof: among 0,t,…,nt one circular adjacent gap is at most 1/(n+1), forcing the omitted difference d to be that close to an integer. Write t=a/d±ε, ε≤1/[d(n+1)], reflect to positive ε. If gcd(a,d)>1, the smaller denominator d/g is a present speed with distance ≤1/[g(n+1)]<1/n (the case a=0 or d is included), impossible. For v not divisible by d, vε≤n/[d(n+1)]<1/d, so its phase cannot wrap. Every residue other than −1/d stays at distance ≥1/d from the upper endpoint after increasing, and ≥1/d from the lower endpoint. The dangerous residue −1/d requires vε≤1/d−1/n, strongest at M_a; this is exactly the second upper bound. For v divisible by d and v≠d, vε<1/d≤1/2, and the smallest such v is 2d when present. This yields the lower bound, and proves sufficiency of every interval.

For fixed cofactor s with t=j/(ns), let R=d j−a n s. The entire rational grid problem reduces to a single integer interval:
 R≡−a n s (mod d), 0≤R,
 R(n+1)≤n s, R M_a≤(n−d)s,
 and 2R≥s when 2d≤n.
All these inequalities are inclusive, so exact boundary witnesses are retained. Exhaustive integer checks for n=4..30, every 2≤d<n (405 cases), agreed on the first cofactor with direct grid enumeration. No pairwise parity-independence premise occurs.

**Divisor theorem.** If d properly divides n, write n=k d (k≥2). The exact least cofactor is s=d+1. Indeed R is a multiple of d, with R>0 and R<s forced by the inequalities when 2d≤n. Thus s≥d+1. Conversely choose a=d−1, R=d, s=d+1. M_a=(k−1)d+1, so R M_a≤(n−d)s because k≥2. R(n+1)≤n s since d≤n. And 2R≥s. Reflect the resulting t to obtain a particularly simple witness
  t=(k(d+1)−1)/(n(d+1)) = 1/d−1/[n(d+1)].
For d=1 the direct construction t=1/(2n) at s=2 works for [2,n]; s=1 cannot work by the forced ||t||≤1/(n+1). For d=n the bank is initial and s=1 works. Thus all proper divisor holes, including the prior d=n/2, have sharp s=d+1 simultaneously.

The source's parity split cannot ensure a fixed cofactor merely by gluing two smaller LRC witnesses: with d=n/2 this exact barrier grows linearly. More generally the interval system gives the actual congruence linking the marked omitted index to the other residues.

Three archive lenses: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [separate return clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [paired deletion filters](https://github.com/eliottcassidy2000/math/commit/f86aaf2ec2a57e9a61c7c65bbcf9f5986a3392f9). The marked congruence is analogous to signed Collatz rails and to the cubic Hermite named pair receipt, not evidence for their general conjectures.

No general LRC proof; this proves the full one-hole family's phase description and the exact divisor-hole grid minimum.

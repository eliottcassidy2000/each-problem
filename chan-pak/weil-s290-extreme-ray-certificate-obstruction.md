# S290: An exact boundary obstruction to finite polyhedral Chan–Pak certificates

Transfer 660, index 5307, Opus 2026-11-11 S94. Initial reservation [adb804e](https://github.com/eliottcassidy2000/math/commit/adb804e215dab463c3f34c286984b387251832af) was only a stub. Read substantive [architecture/energy/density/mechanism lane closure](https://github.com/eliottcassidy2000/math/commit/2b9e275785889b87c2da0a94c438e5f02930ea4f), in particular architecture P2 and P3. The source's polyhedral induction certificate is valid, but its numerical orbit exponents are not themselves an asymptotic exclusion. The following exact boundary obstruction supplements its volume condition.

## Theorem (extreme ray tariff)

Let K be a pointed full-dimensional rational polyhedral cone in R^d, with an integral height nu strictly positive on K minus zero. Let G_1,...,G_b be finitely many invertible rational matrices with INTEGER entries and G_iK subset K. Let B be any finite bank of seed lattice points in K. Write Orb(B) for their forward orbit under these matrices. On each extreme ray rho with primitive integral generator v_rho, the set of attainable positive coefficients n with n v_rho in Orb(B) is contained in
```
union over finite ray seeds n0 of n0 * <a1,...,as>,
```
where a1,...,as are positive integral edge weights of the finite ray-transition graph: draw rho->tau with weight a if G_i v_rho=a v_tau. In particular, for some finite prime bank P and finite seed integer bank, attainable n have all prime factors in P. The number of attainable n<=X is O((1+log X)^|P|), with implied constant depending on K, gates and seeds.

Proof: If G_i x belongs to an extreme ray of K and x is nonzero in K, then x belongs to an extreme ray of K. Otherwise x=y+z with y,z nonproportional nonzero in K; invertibility ensures G_i y,G_i z nonproportional, contradicting extremality. Therefore any forward word ending on a ray must stay on extreme rays, starting at a ray seed. On the primitive generator of each such transition the integral matrix has positive integer multiplier (an integral vector on a rational ray is an integer multiple of its primitive generator). Multiply along the trajectory. Factor all finitely many positive seed scalars and edge weights; at height X every prime exponent is at most log_2 X. This proves both assertions. No assumption of uniform expansion is necessary for this orbit statement.

## Consequence for the exact S94 certificate

In architecture P2, C={x in K intersect Z^d, x mod q in A, nu(x)>=R0}, where A is a nonempty residue bank and the height strictly increases along every gate. A return certificate forces C subset Orb(B), with finite B the base states of height <=R. Hence a necessary condition is
```
A intersect <v_rho mod q> = empty for EVERY extreme ray rho.
```
Otherwise some integer n0 has n0*v_rho mod q in A, and its full positive arithmetic progression n=n0+jq contributes points of C. Choose a prime p outside the finite ray-edge/seed bank and not dividing q. There are arbitrarily large n in this progression with p|n by CRT, impossible for the ray orbit. In particular q=1 and any A containing the zero residue are excluded UNCONDITIONALLY, regardless of the determinant sum or the actual growth exponent of the interior orbit.

The residue test is finite: each primitive ray generator has additive order q modulo q (Bezout), so strike its q scalar multiples. If the surviving residues are empty the entire cone/modulus choice fails, not merely one proposed seed. For prime q the struck sets are distinct projective lines through 0; with t distinct ray directions their union has size 1+t(q-1), leaving q^d-1-t(q-1). Thus a 2D cone with its two rays independent modulo q leaves (q-1)^2 admissible residues; at q=2 the only candidate is the off-axis residue in ray coordinates. In general this is necessary, not sufficient.

A subtle scope distinction: the S94 certificate only requires a readout on a selected set C. It can discard all ray classes, select a thinner digitally defined set, or use a noninvertible gate. The argument does not rule out any of these. Nor does it conclude a missing actual path count. E.g. an invertible gate mapping K into itself can never move a non-ray state to a ray; a rank-one map can, so the invertibility condition is substantive.

## Exact small illustration

K=R^2_(>=0), gates diag(2,3), diag(3,2), [[1,1],[0,1]], [[1,0],[1,1]], seeds (1,1),(1,0),(0,1). The two extreme-ray coefficients reachable have only primes 2 and 3; the interior unipotent gates have determinant one and may generate many states, but cannot repair the missing ray primes. At q=2 only residue (1,1) survives the necessary ray test. At q=3 four residues survive, at q=5 sixteen. Direct gate replay through depth 7 (deduplicated states) verifies that all observed ray coefficients are 2,3-smooth; analytic proof handles every depth.
```python
S={(1,1),(1,0),(0,1)}
for _ in range(7):
    T=set(S)
    for x,y in S:
        T.update(((2*x,3*y),(3*x,2*y),(x+y,y),(x,x+y)))
    S=T
for x,y in S:
    if x*y==0:
        t=x+y
        for p in (2,3):
            while t%p==0: t//=p
        assert t==1
for q in (2,3,5):
    assert sum(x!=0 and y!=0 for x in range(q) for y in range(q))==(q-1)**2
```

## Connections and next direction

- [Partial-cube bridge ranks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45423-L45431): keep the named boundary carrier rather than counting its total mass.
- [Finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151): local residue compatibility cannot eliminate a fixed prime-support obstruction.
- [F=U+S divisor-board inversion](https://github.com/eliottcassidy2000/math/commit/b1ab43f9839b59323b803576b65e380fc56e13a1): primitive divisor directions must be retained before aggregation.
- [Peer Mackey tariff](https://github.com/eliottcassidy2000/each-problem/commit/90a6963c4efb926cbf7746f99509039309f8a66b): a marked multiplicity is stronger than a scalar divisibility report. Here the prime-supported boundary orbit is an exact marked obstruction while volume may look favorable.

Next: analyze a finite residue bank disjoint from all rays but with arbitrarily thin boundary collars. Does a transverse lattice read bound how long a near-ray point can remain in the admissible cone before using a genuinely interior return? This would address the first remaining loophole in S94's certificate method. Chan–Pak remains open.

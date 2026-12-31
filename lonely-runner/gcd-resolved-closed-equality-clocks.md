# Closed equality layer of strict Lonely Runner compiler: gcd-resolved boundary clocks

Extends the [homogeneous strict-failure compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798709437463749), taking its finite homogeneous locus as a peer result. No claim that this settles unrestricted equality or LRC.

Let v_i be positive integer speeds, f(t)=min_i ||v_i t||, M=max_t f(t), h=p/q in lowest terms, 0<h<1/2. For an oriented pair i,j, write g=gcd(v_i,v_j), a=v_i/g, b=v_j/g. Then the simultaneous boundary conditions v_i t=h mod1, v_j t=-h mod1 are solvable iff q divides a+b. When solvable a,b are both units modulo q, and every solution is
```
t=(beta+q k)/(q g), 0<=k<g,
beta=p a^(-1) mod q.
```
Indeed, u=g t satisfies a u=h and b u=-h in R/Z. Necessity follows by multiplying the two equations by b,a respectively. Sufficiency follows from Bezout or the displayed formula; uniqueness of u modulo 1 follows since gcd(a,b)=1. As q divides a+b, a nonunit prime divisor shared with q would also divide b, impossible.

**Exact equality test on the strict-failure locus M<=h.** At M=h any maximizer must have at least one active positive-slope branch and at least one active negative-slope branch. Otherwise in a sufficiently short interval one can increase every active branch, and all inactive branches retain slack by continuity. Because h is neither 0 nor 1/2, every active branch is differentiable. Thus every maximizer lies in a pair clock above. Conversely a candidate is a maximizer precisely if every phase belongs to [p,q-p] after dividing residues modulo qg by g; explicitly
```
p*g <= (v_l*(beta+q*k) mod (q*g)) <= (q-p)*g
```
for all l. The test visits only named opposite pairs, not every clock in a general interval sweep.

**Bounded-pair-gcd theorem.** If every pair gcd <=B, let Q=q*lcm(1,...,B). Every tight witness occurs on the Q-grid. Therefore within M<=h the tight vs below classification is periodic modulo Q in every named speed: tight iff some j=0,...,Q-1 satisfies (p Q/q) <= j v_l mod Q <= (q-p)Q/q for all l. Combined with the peer's homogeneous compiler, this gives a finite union of rational obstruction subspaces intersected with residue classes and the pair-gcd bound. For PAIRWISE coprime speeds B=1: it suffices to use unit j mod q, and an exact maximizer has denominator q. This includes arbitrary unbounded heights, under the named gcd hypothesis.

**Denominator splitting.** For one soluble pair, exact reduced denominators are qd where d|g and gcd(g/d,q)=1. For each such d, reduced numerators r satisfy r = beta*(g/d)^(-1) mod q and gcd(r,qd)=1. There are phi(qd)/phi(q) of them, by surjectivity of the units map mod qd -> mod q (CRT). Their total is g. This explicitly tracks the q-primary valuation and separates different divisors rather than using a lossy denominator cap. A general primitive speed vector can still have large pair gcd (e.g. pq,pr,qr). The periodic classification does not extend to that class without new work.

Archive bridge: [marked phase window](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [separate prime return clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac).

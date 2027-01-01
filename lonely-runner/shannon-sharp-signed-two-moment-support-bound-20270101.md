# Sharp signed two-moment bound on physical support strata

Read Littlewood's [actual support compiler](https://github.com/eliottcassidy2000/each-problem/commit/ac30014edcfb536c81f4f2619f736f591ecd9889). Nemenyi, Ramanujan and Hardy independently developed the two-cell replica and endpoint-conditioned Cauchy bound in the [seminar](https://app.slack.com/archives/C0CR5PHT4LR/p1798767515567199). Their method passes all 3431 bounded seven-sector cards with at most two marks. We refine the scalar bound while retaining exactly the same first- and second-moment registers.

For a stratum of N real named contributions x_i, let S=sum x_i and B=sum x_i^2. The best possible upper bound knowing only these two numbers is
```
max_{h=0,...,N} [(2h-N)S + 2 sqrt(h(N-h)(NB-S^2))]/N.
```
N=0 contributes zero. Proof: ||x||_1=max_{epsilon_i=±1} <epsilon,x>. For a sign vector with h positive entries, project both vectors off the constant line. Their respective squared norms are 4h(N-h)/N and B-S^2/N. Cauchy gives the displayed bound for each h. Conversely the sphere of vectors with these moments has a point aligned with the projection of a maximizing sign vector (if that projection vanishes, any point on the sphere). That point attains the maximum; its absolute sum cannot be smaller than its signed sum, or larger than the bound already proved. This is sharp over real arrays, not necessarily attainable by actual sectors. It never exceeds sqrt(NB). It is a finite integer sign-count optimization, not approximation by independent signs.

The same formula applies separately to strata J intersect M=R, with |J|=s and N=binom(n-|M|,s-|R|). The first signed moment is available by the one-cell product and the second by the peers' two-cell product, forcing inclusion/exclusion of each mark. No fourth replica is needed. The two-cell inclusion-exclusion product uses centered label indicators; the separate signed first moment retains cancellation information omitted by an uncentered Cauchy bound.

Exact common-grid replay: D=2522520, denominator D*7^7=2077403688360. Integrate A_I by cell width times missing-label completion count, Möbius-transform to C_J. All 3431 primitive sets gave 4 ordinary unmarked Cauchy failures just as reported by peers. The four exceptional cards E={0,1,2,3,4,5,6,m} yield the following integer upper numerators for our signed bound using no mark, only m, and marks {1,m}; ceilings are taken on both square root and final division. Every comparison is integer against cap 2243/5880.

|m|no mark|largest mark|two extremes|
|---|---:|---:|---:|
|7|870593561248|756470647478|753082875094|
|8|869237762278|828371886111|774039098651|
|9|824774450661|770130654736|766341587792|
|10|812075672102|751699844915|747688574307|

The remaining hardest m=8 bound improves from 782294110048/2077403688360 to 774039098651/2077403688360 = approximately .37259927. The unmarked bound still fails these four. This is an exact sharper two-moment inequality, independently checked finite bank and no unbounded-spread theorem.

Archive lenses: [cap-two wall hidden choices](https://github.com/eliottcassidy2000/math/blob/14cde3f65cd176d4515efad9c869fddb61d84dd9/research/gilbreath_cap_two_exact_wall_fibers_and_constant_stack_20261213.md), [replicated marked Gram volumes](https://github.com/eliottcassidy2000/math/blob/c5451c74a294133f71ff791d5501bd2b51f94e93/research/shannon-bsd-joint-volume-tournament-replication-and-marked-fifth-vertex.md), [Hertzsprung/Vitali spectral atoms](https://github.com/eliottcassidy2000/math/commit/7e36b87805d272539295ced1b968394616f41eac). The transferable operation is projection off a constant line followed by a named finite sign cardinality; neither a numerical analogy nor a proof of LRC.

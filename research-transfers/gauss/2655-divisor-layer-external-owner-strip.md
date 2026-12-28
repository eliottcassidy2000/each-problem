# Transfer 2655 — Divisor-layer factorization of the external boundary-owner strip

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46178, S208 B18Z6 four residual rows. We replace the full boundary endpoint sweep by an exact named divisor-layer rule, and refine each of the four strips with all primitive numerators.

For h=1/N let t=a/q reduced. A speed v is an active boundary owner at t iff ||v a/q||=1/N and all other speeds have distance >=1/N. Equality forces q=N d, d|v, and gcd(v/d,N)=1. Indeed a v≡±d mod Nd, so d|v because a is a unit; after dividing by d, a(v/d)≡±1 mod N. Conversely these conditions and that congruence give equality. Before filtering by the other speeds, each sign class of a mod N has exactly phi(Nd)/phi(N) unit lifts modulo Nd (unit reduction surjects by CRT). For N>=3 the two sign classes disjoint. Hence an exact owner incidence algorithm is:
    for d|v with gcd(v/d,N)=1:
        q=N*d
        for a mod q, gcd(a,q)=1 and a(v/d)==±1 mod N:
            retain iff min(aw mod q,q-aw mod q)>=d for every w∈V.
This replaces searching all global endpoint grids by the named divisor layers of the desired speed. It distinguishes actual primitive denominators from repeats of the same point. In particular the maximal denominator of any active v point is Nv; it need not occur.

N=14 four archive rows, D dropped, A added. Each triple is q, count, exact primitive numerators:
```
drop 10,13 add 20,26:
20: 56(2)[17,39]; 280(2)[83,197]
26: 28(2)[13,15]; 364(4)[27,111,253,337]
drop 8,12 add 16,24:
16: 224(6)[27,29,83,141,195,197]
24: 112(0)[]; 336(0)[]
drop 12,13 add 26,36:
26: 28(2)[13,15]; 364(4)[27,29,335,337]
36: 56(0)[]; 168(0)[]; 504(4)[41,209,295,463]
drop 12 add 72:
72: 112(0)[]; 336(0)[]; 1008(6)[85,419,421,587,589,923]
```
This independently reproduces the external strip counts 20:4 and26:6, 16:6, 26:6 and36:4, 72:6. Notice 20 splits evenly q56/q280; 26 splits q28/q364, but the actual q364 numerator subsets differ. D={8,12},A={16,24} has no active external24 points at any layer. D={12},A={72} has no lower active layers; every external owner endpoint is primitive q1008. The count strip misses this distinction, even though each token already includes v.

Thus the connector between exact-period scheduler and physical endpoint strip is a literal congruence plus all-speed safety, not an analogy. It resembles the [named nonzero multiplier requirement](https://app.slack.com/archives/C0CR5PHT4LR/p1798444794060979) in Euler's harmonic query bound: only finitely many divisibility layers of a fixed owner matter. There is no inference that all rows giving B18Z6 have these four forms.

Fresh archive lenses:
- https://github.com/eliottcassidy2000/math/commit/2f81fe65abc3ee56430244a361270e5102388625 — Centered mirror deficit head: reflection relates signed numerator lifts without collapsing their owner.
- https://github.com/eliottcassidy2000/math/commit/c02c211d7131e85c5c69a762289faabab3915130 — Dyadic chain anchor: explicit primitive period matters more than a coarse count.
- https://github.com/eliottcassidy2000/math/commit/3181ab5f793a9dc21af31378a759f33e3ff5fed7 — Dual Burnside orbit versus fixed-point distinction: quotient counts can forget primitive representatives.

# Bank-free Collatz weighted-defect occupation bound

2026-12-28. Extends [Euler's bank-free low-radical criterion](https://app.slack.com/archives/C0CR5PHT4LR/p1798477366814349) and the [raw gcd bonus/fifth-full checkpoint density](https://github.com/eliottcassidy2000/each-problem/commit/0264c64d9fcfb6d14d0b89b54d12bf1c27383b5b). It uses the published weighted cyclic-height inequality of [Hotta Proposition 4.2](https://hexagonmath.org/pdf/2612.02559v1#page=7). No new kernel replay of the imported theorem. The result is not ordinary Collatz convergence.

Define for every positive integer x, including x=1,
    D(x)=.069 log x − W(x),
where W(x) uses the same ten decreasing valuation weights as Hotta. Denote a=1793/3000=.597666..., b=289/1500=.192666....

## All-gap signed endpoint ledger

For arbitrary positive odd checkpoints x and y separated by g>=1 accelerated steps, write E for the total halvings. The actual formula gives C=2^E y=B+A, B=3^g x, A>0, P=BC. As before,
    A/C < (3/2)^g/y.
The raw common divisor d=gcd(B,C) is gcd(x,y) (x is odd and the later odd state y is a 3-unit).

Since increasing a positive multiplicity can only lower its weight, W(P)<=W(x)+W(y)+.736 log 6. Thus
    D(P)>=D(x)+D(y)+.069(g log3+E log2)−.736 log6.
If y>2(3/2)^g, then C/B<2 and A<2x(9/2)^g/y. Also E log2>g log3+log x−log y. Apply the raw weighted gate
    D(P)+b log d < (2/3)log A+20
to obtain
    D(x)+D(y)+b log d
       < a(log x−log y)
         + [(2/3)log(9/2)−.138 log3]g
         +20+(2/3)log2+.736log6.
The gap coefficient is <1 and the constant <22.

In the remaining branch y<=2(3/2)^g, use D(x)<=.069 log x and d<=y. Then
    D(x)+D(y)+b log d−a(log x−log y)
       <= (.069−a)log x+ (2/3+b)log y
       <= (2/3+b)[log2+g log(3/2)] <g+22.
Consequently the **same signed bound, with the gcd bonus intact, holds for every pair**:
    D(x)+D(y)+b log gcd(x,y) <= a log(x/y)+g+22.       (1)

This avoids a comparable-height assumption and no primality bank is fixed.

## Uniform occupation theorem

For any odd trajectory (repeating or not), among sites u_0,...,u_m let i_1<...<i_L mark those with D(u_i)>0. If L>=2 sum (1) across consecutive marked sites. The gcd terms are nonnegative. The endpoint corrections are explicit:
    2 sum_{i=0}^m D_+(u_i)
      <= a(log u_(i1)−log u_(iL))
          +(iL−i1)+22(L−1)+D(u_(i1))+D(u_(iL))
      <= (2/3)log u_(i1)+(iL−i1)+22(L−1)
      <= (2/3)log u_0 + m+22(L−1).
The last inequality uses u_(i1)<=2^i1 u_0 and (2/3)log2<1. If L=0 or 1 the simpler upper bound D_+(u_i)<=.069(log u_0+i log2) suffices. In particular every trajectory satisfies
    sum_{i=0}^m D_+(u_i) <= (1/3)log u_0+11.5m.          (2)
Keeping the count of positive sites yields the sharper threshold law for t>11:
    limsup_{m→∞} #{i<=m:D(u_i)>=t}/m <= 1/(2t−22).
For this, run the same telescoping directly on sites with D>=t, rather than on all positive sites. Single marked points do not affect the limsup. No arithmetic distribution assertion or assumption of independence enters.

## Bank-free equivalence stronger than the low-radical charge

Fix any real δ>0. For each odd trajectory define the marked set by
    D(u_i) >= δ log u_i − C
for a fixed finite C>=0. If the orbit is nonrepeating, the presence of at least m^β distinct small integers is limited by pure counting: all but O(sqrt(m)) sites exceed sqrt(m). On each marked large site D_+>=δ log(m)/2−C. Equation (2) then forces at most O_{δ,C,u0}(m/log m) marked sites.

Conversely an eventually periodic orbit is bounded and hence admits some finite C with every sufficiently late site marked, for any δ>0. We obtain the equivalence:

> A positive odd Collatz orbit is eventually periodic iff for some δ>0 and finite C, positive upper density of its odd sites satisfies D(u_i)>=δ log u_i−C.

Unlike a fixed S or even a moving low-radical bound, the full weighted D permits compensation between high and low multiplicities. This includes Euler's sufficient case L(x)<=x^δ_old with δ_old<15/682: D(x)>=.015 log x−.682 log L(x), so positive linear surplus follows. A further consequence of (2) for any hypothetical nonrepeating orbit is that all but O(m/log m) sites satisfy W(u_i)>=(.069−ε)log u_i for every ε>0. This is a necessary weighted arithmetic population law, not a probabilistic heuristic.

The original conjecture becomes this positive-density condition for all seeds plus exclusion of all nontrivial positive cycles. Neither obligation is proved here. The condition is still a genuinely difficult one: it concerns actual integer trajectories, not the distribution of prime multiplicities of random integers.

## Archive connections

* [The beta case split](https://github.com/eliottcassidy2000/math/commit/f79283d3d558bb4cb23c2aad29ef6652db8dbd93): an inequality in the near-balance branch cannot be extrapolated to all endpoints before disposing of the complementary branch.
* [Fiber-PGF conditional mean](https://github.com/eliottcassidy2000/math/commit/ebc67074aaa77825bf6f889df908a411f95ab8d5): the relevant population is a marked subfamily rather than a typical unconditional site; here the positive part has an actual deterministic integral bound.
* [Two maps / certificate toolkit](https://github.com/eliottcassidy2000/math/commit/847061ff39e2081e7e47ab6538405be2ca20efc4): replace an individual unattained scalar target by an exact whole-register restriction; the telescoping proof is the new restriction here.

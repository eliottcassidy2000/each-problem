# A reciprocal-density tail makes exterior blocker matching exact

This strengthens the [two-target approximate matching estimate](https://github.com/eliottcassidy2000/each-problem/commit/39ee248927c79afbe99d60ad2b66c88fc75508a8) and crosses the scope boundary of the [single-seam girth classification](https://github.com/eliottcassidy2000/each-problem/commit/7108e04867ab01a08b3e19bc001844d930a10169). The whole blocker graph may have arbitrarily many layers, and may have even cycles.

Take an integer 3-AP-free old set A and exterior insertion batch x+S with S a finite 3-AP-free set of integers, min S=0, max S=D, to the right of A. Put U=x−A and H=min U>D. Each AP with exactly one inserted point gives a named blocker arc 2v+s→v, both vertices in U. The buffer excludes APs with two inserted points and one old point, so the exact repair cost is minimum vertex cover of this blocker graph.

**Criterion.** Put Q(U)=∑_{v∈U}1/v. If
```
δ = D Q(U)/(2 ln 2) < 1,
```
there is an integer layer on each connected component with every blocker arc decreasing the layer by exactly one. Moreover each component admits a single physical phase θ for which its layer (up to a constant integer) is floor(log₂ u+θ). Thus minimum deletion cost equals maximum-matching size, with no restriction on ambient height, the number of targets, or the target parities.

## Integer obstruction to a cyclic layer defect

Traverse any simple path or simple cycle and write its signed log increments as
```
±[1+log₂(1+s/(2v))],
```
where v is the lesser endpoint. For increasing traversals the v are distinct: each is a departure vertex. For decreasing traversals the v are also distinct: each is an arrival vertex. The sum of the nonunit positive corrections, and separately the absolute sum of the nonunit negative corrections, are each at most δ. Hence the absolute *signed* correction is at most δ, not twice that. On a closed walk the log steps sum to zero. Along a simple cycle the sum of the unit steps is an integer of magnitude at most δ<1, hence zero. Simple cycles span the cycle constraints, so the +1/−1 increments integrate to an integer layer l.

For any two component vertices, use a simple path to see that the oscillation of log₂u−l(u) is at most δ<1. Translate the common interval into [0,1) by one θ; this gives the asserted floor-phase realization. Parity of l is a bipartition. König's theorem now gives the exact cover–matching identity.

## Uniformity over all old sets with arbitrarily large maximum

For integer H the dyadic partition [2^jH,2^(j+1)H) gives
```
Q(U) ≤ ∑_{j≥0} r₃(2^j H)/(2^j H).
```
By [Kelley and Meka's progression bound](https://arxiv.org/abs/2302.05537) (the explicit 1/12 form is given in [Bloom and Sisask's exposition, Theorem 1](https://msp.org/ent/2023/2-1/ent-v2-n1-p02-s.pdf)), this tail is O(exp(−c(log H)^(1/12))) with an absolute, possibly smaller c>0. Indeed sum exp(−c₀(log H+j ln2)^(1/12)) by an integral, absorbing the polynomial factor into a smaller exponent constant. Therefore for each fixed diameter D an absolute sufficiently large buffer works for *every* old 3-AP-free set, no matter how far left it extends. One sufficient scale is H≥exp(C(log(D+2))^12). This is far from a sharp numerical threshold.

The conclusion is a local exact exchange identity. It does not prove a population of cheap exchanges in actual extremizers, either signed mean, or the fixed-length asymptotic.

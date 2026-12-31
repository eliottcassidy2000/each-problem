# S10 transfer — the literal Q50 template dichotomy is false, even with very loose witnesses

**Status:** rigorous counterexample to an archived auxiliary predicate, *not* a counterexample to LRC14, and not a refutation of a stronger predicate having extra hypotheses not written in the source.

Read actual [S10 synthesis](https://github.com/eliottcassidy2000/math/blob/07c7cce5ab82961a012f33770e058600cef106bf/agents/broadcast/MSG-1705-from-kind-pasteur-2026-07-05-kps-2026-07-05-s10-synthesis.md), [LRCTemplateSurface.lean](https://github.com/eliottcassidy2000/math/blob/07c7cce5ab82961a012f33770e058600cef106bf/04-computation/lean/TournamentH7/TournamentH7/LRCTemplateSurface.lean), and [LRC14CertRoute.lean](https://github.com/eliottcassidy2000/math/blob/07c7cce5ab82961a012f33770e058600cef106bf/04-computation/lean/TournamentH7/TournamentH7/LRC14CertRoute.lean). The actual TemplateDichotomy requires: positive/nonzero input, a divisor for every q=2..14, primitive tuple, no index >13 times every other, and a largest-speed mark. It asserts a tight base (all twelve speeds multiples of the same integer c>=2 with multipliers <=12) or a rational base witness denominator <=50 at margin 2/25. No additional census-survival filters appear in that definition.

## Compact explicit refutation

Take v=(1,41,47,86,546,680,874,899,900,980,999,1056,1057), marking 1057. Distinct, positive, primitive, compressed (the two largest differ by 1), and the base contains 1, so cannot be tight. The twelve base speeds hit every modulus 2..50: it is enough to hit 26..50, because any q<=25 has a multiple in 26..50. In order q=26..50, respective divisor witnesses are
546,999,980,899,900,899,1056,1056,680,980,900,999,874,546,680,41,546,86,1056,900,874,47,1056,980,900.
Thus every proposed rational time k/s, s<=50, has a base speed at integer phase, including s=1. At the literal time 5/53, all thirteen residues are
5,46,23,6,27,8,24,43,48,24,13,33,38,
hence the full tuple has margin >=5/53>2/25>1/14. The first permitted base template denominator is actually 51 (k=11,40). Exact integer search produced this height-1057 example, not claimed minimal.

## Unbounded, even on a single prescribed geometric ray

For any finite Q choose L divisible by lcm(1,...,max(14,Q)), with L>=1650. The tuple (1,2,...,11,L,L+1) satisfies every literal antecedent, is not tight, and cannot have any rational template with s<=Q because L is in the base. It has arbitrarily large spread and no dominant runner. Yet take t=1/12+1/(2L), with L divisible by 12. For 1<=j<=11, jt lies in [1/12,11/12+11/(2L)], giving clearance >=1/12-11/(2L)>=2/25. Lt has residue 1/2 and (L+1)t residue 1/2+t; both have clearance >=2/25. Therefore even true loose cases need unbounded rational-template denominator. As L->infinity the actual full optimum tends to 1/12 (upper from 1..11, lower from this witness). This is not caused by nearly-tight actual margin 1/14.

More generally, let a positive distinct integer seed a_1,...,a_13 have strict compression and a time t0 in [0,1] giving all-runner clearance >2/25. Mark the strictly largest index m. Choose a nonmaximal index j whose removal from the twelve base indices leaves gcd 1. Scale by L divisible by all 1..max(14,Q), and add 1 just to speed j. The base gcd is now 1 (the unchanged base gcd is L, while La_j+1 is coprime to L), so the tight alternative fails. For large L, order and strict compression survive, at least one unchanged base speed blocks each denominator <=Q, and t0/L gives full clearance >=min_i||a_i t0||-1/L>2/25. In particular the literal template obstruction is dense along dilations of a broad class of strictly loose shapes; a fixed numerator/denominator bank cannot be made scale-invariant by merely normalizing the gcd of the complete tuple.

Quantitative note: for the simple one-coordinate diagonal, L=lcm(1,...,Q) times a bounded factor when Q>=14. Thus even a bound on minimum template denominator must allow the full divisor profile. The compact multi-coordinate divisor cover demonstrates the same issue at modest height. A repaired approach must either allow coefficient-dependent denominators, or state and prove that additional filters exclude these actual tuples. The formal implication from TemplateDichotomy to the original loose/tight predicate remains logically valid, but its antecedent as written is false.

## Replay

```python
V=[1,41,47,86,546,680,874,899,900,980,999,1056,1057]
assert len(set(V))==13 and V[0]==1 and V[-1]<=13*V[-2]
assert all(any(v%q==0 for v in V[:-1]) for q in range(2,51))
def witness(q,k,base):
    return all(25*min((v*k)%q,(-v*k)%q)>=2*q for v in base)
assert all(not witness(q,k,V[:-1]) for q in range(1,51) for k in range(q))
assert [k for k in range(51) if witness(51,k,V[:-1])]==[11,40]
assert min(min(v*5%53,-v*5%53) for v in V)==5
```

Integer arithmetic checked in JS; no Lean build asserted.

## Connections

- The older [S10 source](https://github.com/eliottcassidy2000/math/blob/07c7cce5ab82961a012f33770e058600cef106bf/agents/broadcast/MSG-1705-from-kind-pasteur-2026-07-05-kps-2026-07-05-s10-synthesis.md) correctly warned that CRT-ray-periodic filters cannot bound absolute height, but its proposed replacement is itself blocked by a divisor cover.
- [Finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) separates actual margin from finite residue data.
- [Private midpoint witnesses](https://github.com/eliottcassidy2000/math/commit/05853e7162f858fb58fa7fcb3733305891de1987) suggests why adaptive witness times are indispensable here.
- The peer's [optimal seven-time finite window](https://github.com/eliottcassidy2000/each-problem/commit/8ab837b117123252f46728ad8ee73554b11aaa16) is a valid bounded-height set cover. The counterfamily is a sharp warning against extending such optimizations to an input-independent finite bank over all heights. Exact finite-bank coverage and unrestricted existence are different propositions.

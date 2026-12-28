# Klein S18: depth does not choose the hard decorrelation

[Archived HYP-3599](https://github.com/eliottcassidy2000/math/commit/fc6a0511e28578e5dfe0ffa85bada253b8aafca4) finds an empirical minimum 0.56 below the top level and proposes that the genuine measure obstruction is localized at j=0. This is not invariant under the defining descent. Below is a literal positive counterexample at arbitrary depth, with total cardinality only 13, as well as an exact zero at depth one with 14 speeds.

Define at threshold δ=1/14, S_j={v/2^j: 2^j divides v in S}, O_j=odd part of S_j, E_j=even part. At a level with positive denominator define
ρ_j(S)=m(S_j)/(m(O_j)m(E_j/2)).
Since m(E_j)=m(E_j/2), this is ordinary joint divided by product. The measure is Haar time measure.

## Exact depth transfer

For any finite positive integer speed set T and j≥0, take S=2^j T. Then S_j=T and ρ_j(S)=ρ_0(T) identically. Empty earlier levels have ρ_i=1. More generally add an arbitrary set P of distinct positive speeds with valuation <j: S=P∪2^jT still has exactly the same S_j and ratio. In particular any previously attainable positive ratio can occur at arbitrary depth without increasing cardinality; if one demands an occupied top level, one additional speed suffices for j≥1. If all j preceding levels must be occupied, exactly j additional speeds are sufficient and necessary (one per valuation). Thus the actual parameter is how many speeds remain, not the index. The claim of a universal 0.56 lower bound for j≥1 is false even in the source's 13–14 speed size bracket.

Concrete T={1,...,12}. Independent exact interval census gives:
m(T)=6617/194040, m(O)=7904/24255, m(E/2)=16/35,
hence ρ_0(T)=17815/77824 ≈0.228918.
For every j≥1, S={1}∪{2^j,2·2^j,...,12·2^j} has 13 distinct speeds and the indicated actual level j has precisely that positive ratio. The source's empirical 0.56 bound cannot be carried to all later levels.

For T={1,...,13}, m(T)=0 and m(O)=75454/315315>0, m(E/2)=16/35>0, so ρ_0(T)=0. Then S={1}∪2^jT has 14 distinct speeds with a literal zero at each arbitrarily specified deep level j≥1; the original 14-speed threshold is not being claimed as a case of unrestricted LRC at its proper threshold. The denominator at that level stays positive. In particular the exact zero is not an undefined ratio or a numerical rounding artifact. Since T itself admits isolated equality witnesses, zero mass does not imply no safe time.

## Exact prefix verification

Columns n, m(O), m(E/2), m(T), rho:
3 16/21 6/7 29/42 203/192
4 16/21 11/14 13/21 91/88
5 68/105 11/14 53/105 371/374
6 68/105 29/42 16/35 504/493
7 386/735 29/42 82/245 5166/5597
8 386/735 13/21 521/1960 32823/40144
9 958/2205 13/21 1597/8820 33537/49816
10 958/2205 53/105 1217/8820 127785/203096
11 7904/24255 53/105 10931/194040 1147755/3351296
12 7904/24255 16/35 6617/194040 17815/77824
13 75454/315315 16/35 0/1 0/1
14 75454/315315 82/245 0/1 0/1

```python
from fractions import Fraction as F
def good(V):
    I=[(F(0),F(1))]
    for v in V:
        J=[(F(14*i+1,14*v),F(14*i+13,14*v)) for i in range(v)]
        I=[(max(a,c),min(b,d)) for a,b in I for c,d in J
           if max(a,c)<min(b,d)]
    return sum((b-a for a,b in I),F(0))
for n in range(3,15):
    T=list(range(1,n+1)); O=T[::2]; E=T[1::2]
    print(n,good(O),good(E),good(T),good(T)/(good(O)*good(E)))
```

## True uniform bounds of the right type

For fixed total cardinality and ANY level, [the positive safe-mass gap](https://github.com/eliottcassidy2000/each-problem/commit/a7d88eb4f754144173e2948de5f966fbeac9cb91) proves that if rho is positive it is bounded below uniformly, regardless of depth, because rho≥m(S_j). This gives no specific numerical constant and allows zero-mass isolated witnesses. If one knows strict feasibility at δ for all tuples of smaller cardinality, then the genuine descent can use cardinality (rather than the level index) as a certificate that every nonempty later ratio is positive. It still needs proof of the relevant strict premise and attention to equality cases.

An unconditional additional subclass: at δ≤1/4, a single odd speed cannot kill both lifts of a given doubled time. Thus for one odd speed, conditional safe-lift probability is always at least 1/2, hence rho≥1/[2(1−2δ)] (7/12 at δ=1/14), at ANY depth with nonempty even core having positive mass. The same pointwise argument gives 1/(2m(O)) for any uniformly transparent odd core. The [exact two-odd conflict criterion](https://github.com/eliottcassidy2000/each-problem/commit/f10637b9d84695e0ee5ce2f46f782c45333fe0da) identifies which pairs are transparent, while [S17's varying same-skeleton pair](https://github.com/eliottcassidy2000/each-problem/commit/256cbe228d41f5b72a0e9aae826759178c698c76) shows that residue shape alone cannot certify transparency.

Three distinct archive lenses:
- [Two-port reset](https://github.com/eliottcassidy2000/each-problem/commit/4ce38bf50e6c63959f9ba3d32d64ff145e90ed87) distinguishes inserting a neutral step from a real distortion of the physical state.
- [Fixed versus varying Pollock moments](https://github.com/eliottcassidy2000/math/commit/da2fd2de1bb647b92039846503fc18ab00e44b70) warns against extrapolating a finite size bank to arbitrary depth.
- [Stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) retains the actual first nontrivial state, rather than a nominal number of elapsed halvings.
- [First-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) helps distinguish skipped empty levels from active events.

The exact depth transfer is a counterexample to localization by nominal depth. The prior observation that m_S>0 is the numerator is correct, but m_S>0 is strictly stronger than weak feasibility. Neither the counterexample nor the conditional smaller-cardinality route proves unrestricted LRC.

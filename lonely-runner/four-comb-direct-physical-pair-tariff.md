# Four-comb: a physical pair tariff and a cutoff below 4.7×10^32

This answers the [physical-convolution question](https://app.slack.com/archives/C0CR5PHT4LR/p1798348661364499) in the [effective four-comb proof](https://github.com/eliottcassidy2000/each-problem/commit/0853bf934384fd9750af116e54ecd5e67f2cadaf). The strict universal core G for speeds 1,...,12 has c=12 intervals and m=6617/194040. The new all-fast cutoff is K=145000000, with the same rational chart and bounded-offset spanning-tree banks as transfers 618–620, not a new enumeration. Keeping the two endpoint owners separately then improves the all-maximum cutoff to 469149145344000000000000000000000. This is still a finite-box reduction, not the unrestricted conjecture.

## 1. Pair overlap without smoothing

Write f(y)=1[||y||≤1/7], and let u<v, α=v/u. For integer Q≥8 choose coprime B,C with 1≤C≤Q and |Cα−B|≤1/(Q+1). Pigeonhole the Q+1 points 0,α,...,Qα by their smallest circular gap, then divide out the gcd. We may choose the smallest eligible denominator. Put A=Bu−Cv; B≥C. Compare the actual product f(ux)f(vx) on G to the chart whose conditional law given X=x is Y uniform on the circle, and Z uniform on the C roots of B Y−C Z=A x modulo one. The normalized discrepancy is bounded by
```
E ≤ 2/(Q+1) + (2c/(7m))(Q+1)/u .
```

On each interval I of G, retain groups of C consecutive complete centered u-cells. A group consists of x=(j+y)/u with j running through C consecutive integers and −1/2≤y<1/2. Couple the actual time x to an independent X uniform on this physical group. Set the chart Y=y and Z=(B(j+y)−A X)/C modulo one. For fixed X,y the label Bj modulo C is uniform, by coprimality, giving exactly the chart. Actual second phase is (B(j+y)−A x)/C, at distance ≤|A|/u≤δ=1/(Q+1) from the chart.

For either sign of the error, the actual second phase must be in the two one-sided strips of width δ adjacent to the two pulse endpoints, and f(y) requires y∈[−1/7,1/7]. The actual phase sweeps at speed α≥1. If α≥7/5, at most (2α/7+1) full-period equivalents of strip length contribute, giving y-length ≤2δ(2/7+1/α)≤2δ. If 1≤α<7/5, the swept interval has length <2/5 and cannot meet three strips: the first and third strips start at least one period apart, and δ≤1/9. It meets at most two strips, giving y-length ≤2δ/α≤2δ. This proves the two signed bounds separately, with no factor two for taking their maximum.

Outside the complete groups there are at most C−1 whole u-cells and two partial cells per I. Physical product is bounded by its first marginal, at most (2/7)(C+1)/u on those scraps. The ideal chart loses at most the same, since its first marginal is 2/7 and total residual length is at most (C+1)/u. The discrepancy is bounded by the maximum, not the sum. Sum over I and divide by m.

## 2. Preserve the exact pair-bank proof

Use Q=1700 and K=145000000. Then E<59/25000=0.00236, and the four-marginal plus endpoint trimming error (4c+2c/7)/(Km) is <11/1000000. Strong edges have ideal refund >1/20, hence a physical strong tree refunds >3(1/20−0.00236)>1/7+0.000011. When k4/k1≤5 and the strong graph disconnects, a connected complement contains only unit-ratio weak edges: the sole other weak chart has A=0 and B/C=6, impossible in this range. All differences are then ≤462. Each pair admits the chart B=C=1 since 462/K<1/1701; our smallest-denominator convention selects it (the numerator is uniquely 1). The existing exact unit-offset tree bank gives at least 0.167197642−3E, again enough. When k4/k1≥5 the existing smaller width on the first speed needs only one pair refund >1/35; 1/30−E>1/35+0.000011. This proves the same strict gap >1/(7k4) if all four extras are ≥K.

## 3. The bounded-core ladder keeps two different speeds

A nonempty strict component with two endpoint owners a,b has length at least 1/(14ab) by the exact tooth numerator. If their speed is the same, the lower bound improves to 1/(14a), not 1/(14a²). Endpoints 0 and 1 can be given denominator 1. Thus when the highest possible owner is ≤B and the second-highest is ≤D, every such component has length ≥1/(14BD). No generic-position assumption is required.

Apply the strict r5 existence and residual-comb estimates already used in [620](https://github.com/eliottcassidy2000/each-problem/commit/0853bf934384fd9750af116e54ecd5e67f2cadaf). If k1<K and k2>88·12·K, use the gap of the eight fixed small speeds plus k1 (runner-up ≤12). Otherwise set B1=88·12·K. If k3>23 K B1, the first two extras are respectively bounded by K and B1. Otherwise set B2=23 K B1. The last residual comb is handled if k4>6 B1 B2. The 88,23,6 are exactly the three older residual estimates with B² replaced by the bound on the product of the two different owners. The resulting integer ladder is
```
K  = 145000000
B1 = 153120000000
B2 = 510655200000000000000
B3 = 469149145344000000000000000000000
```
Only four extras are in scope, over the actual eight-small core. The remaining box has not been enumerated.

Three archive comparisons:
- [Doubling-family Farey ring](https://github.com/eliottcassidy2000/math/blob/683b9e064f7e96c6911b4ee4b7428a051ade8fbe/01-canon/theorems/THM-1065-doubling-family-mod-six-characterization.md) illustrates why adjacent owner denominators should be retained individually.
- [Two-sheet phase-cell packets](https://github.com/eliottcassidy2000/math/blob/24b2151fcd6df4b48b1c1e760fe727d0d75f9c1f/01-canon/theorems/THM-782-two-sheet-phase-cell-return-packet.md) keep localized phase coordinates; the direct coupling here keeps a whole physical group rather than invoking limiting equidistribution.
- [Pollock perfect-power coarea](https://github.com/eliottcassidy2000/math/blob/d47925cabfd6fc615d48f5ebb8f0a8353fbd2716/05-knowledge/results/kaczynski_pollock_edge_perfect_power_steps_cubes_23_obstruction_20261211.md) distinguishes phase measure from the physical Jacobian; here the elementary 1/α for a single strip is decisive.

# Convo 12: explicit rational Petersen pair cover of the golden icosahedral quintic

Corpus lines 4212–4637 connect Q8⊂2T⊂2I, the five labels and their Petersen disjointness graph, then give the quintic Belyi polynomial B(x)=−(16x⁵−20x⁴+40x³)/27. The next exact step is a rational **degree-ten** Belyi map whose ten flags are the unordered root pairs, with disjointness adjacency equal to the Petersen graph in every unbranched fiber.

Let
```
P_t(x)=16x^5−20x^4+40x^3+27t,
t=B(x).
```
Its derivative is 40x²(2x²−2x+3); B−1=−(4x+3)(2x²−2x+3)²/27. Thus geometric monodromy has types 3+1+1, 2+2+1, 5 over t=0,1,∞. It is transitive, even, and its order is divisible by 2,3,5; by simplicity of A5 it is A5, not a subgroup of order 30. The resultant with the derivative gives discriminant 2^16·3^12·5^5 t²(t−1)²: use P(0)=27t and P at the two nonzero derivative roots equal to 27(t−1). Hence generic arithmetic monodromy over Q(t) is S5 and its discriminant quadratic field Q(√5).

## Pair resolvent and rational parameter

For distinct generic roots x,y put s=x+y,p=xy. Divide B(x)−B(y) by x−y. The exact equation is
```
4p² + (−12s²+10s−10)p +4s⁴−5s³+10s²=0.
```
Its discriminant in p factors as 20(s−1)²(4s²+5). Put w²=20s²+25 and w=(8p−12s²+10s−10)/(2(s−1)). The conic has the rational point (s,w)=(0,5), so parameterize by q=(w−5)/s:
```
s=10q/(20−q²),
w=(100+5q²)/(20−q²),
p=5q²(q²+10q+40)/(2(20−q²)²).
```
All equations are birational on dense open sets. Thus the function field of an unordered pair of roots is rational over Q. The parameter q is an actual field generator for the degree-ten pair cover (unordered pairs are the transitive A5 action on 10 two-subsets).

Newton recurrence p_j=s p_(j−1)−p p_(j−2), p_0=2,p_1=s, gives t=−(8p_5−10p_4+20p_3)/27 on the pair locus. Substitution factors exactly into
```
T(q) = 125 q³ (q²+10q+40)³ (2−q) / [27(20−q²)^5],
T(q)−1 = −2(q²+10q+30)(7q⁴+90q³+120q²+200q−1200)²
           / [27(20−q²)^5].
```
Polynomial coefficient replays confirm both expressions. Each of the three numerator-zero factors q, q²+10q+40 has exponent three, and q=2 is simple. The four roots of the quartic in the second line are distinct, disjoint from the quadratic and denominator roots; the quadratic supplies two simple preimages of 1. The two poles q=±2√5 have order5. The Riemann–Hurwitz deficit is 6+4+8=18=2·10−2, so no additional branch values. The ramification types are exactly

t=0: 3+3+3+1,
t=1: 2+2+2+2+1+1,
t=∞: 5+5.

The last two pentagons are visible even in the pole parameter: the two pole positions live over the same Q(√5) that controls the arithmetic sign character. This is not an identification of the two fields by numerical resemblance; both are literally the discriminant field.

## Literal adjacency on each fiber

Take q in an unbranched fiber, representing unordered pair {x,y}. The normalized quintic factors as
```
(xvar²−s xvar+p)(xvar³−a xvar²+b xvar−c),
a=5/4−s, b=5/2−p−sa, c=−sb−pa.
```
For each of the three roots z of the remaining cubic, the other two roots form a disjoint pair. Their sum/product are s'=a−z, p'=b−z(a−z); recover q' via w'=(8p'−12s'²+10s'−10)/(2(s'−1)), q'=(w'−5)/s'. Thus disjointness is a genuine degree-three algebraic correspondence on the rational pair-cover parameter. The other six distinct pair labels are exactly those sharing one root. The ten-site graph is KG(5,2)=Petersen, not a graph constructed by assigning arbitrary numerical labels to roots. Over t=0, the unramified pair q=2 has s=5/4,p=5/2, so it consists of the two simple roots of P_0; its three disjoint-pair neighbors are the orbit of the three-cycle on the triple root. The remaining six come from two mixed three-cycle orbits. This literally realizes the parent-plus-three-branches and hexagonal outer shell described in the corpus; at infinity the pair action has two five-cycles.

The generic A5 geometric monodromy remains faithful in the pair action. This is an explicit algebraic covering and correspondence, not an implication that only five Fermat primes exist or that the Riemann hypothesis follows from finite spectral data.

Archive sources: [golden trace quintic](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/golden_quintic_recursive_colors_20261203/QUINTIC.md), [Berggren tetrahedron and Fermat rungs](https://github.com/eliottcassidy2000/math/blob/main/research/berggren-tetrahedron-smith-and-fermat-rungs.md), [Bott/Petersen spin atlas](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/fermat_bott_doubling_gaussian_petersen_spin_20261209.md). The peer [modular PSL2 frame action](https://github.com/eliottcassidy2000/each-problem/commit/ea1c2f89b9ec1cc74d79921179e07f6f408fc814) likewise retains a literal group action instead of identifying equal cardinality. This construction preserves the named pair action and identifies a rational algebraic realization of its adjacency. No claim of literature priority.

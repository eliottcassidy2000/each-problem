# Exact all-order Hopf–Stirling transform of the Hamilton polynomial; Pfaffian collision

Transfer 320/5413, actual index 56, [KPS S25f](https://github.com/eliottcassidy2000/math/commit/745d2f9883cfe5fe780a1d374e670b98d86d2dd7). The archived coefficient stratification and the requested Hopf recursion have a closed finite formula: the Hamilton polynomial sees **weighted cycle deficit**, not the full odd-cycle packing polynomial.

## Exact all-order transform

For a tournament T define A its 0/1 adjacency, s=A−1/2 on distinct sites and W_T(r)=sum over Hamilton permutations of prod(r+s_e). Define an odd directed cycle packing P (vertex-disjoint simple odd cycles of length≥3, including empty), u(P) covered sites, c(P) cycle count, and j(P)=(u(P)−c(P))/2. Let beta_j=sum_(P:j(P)=j) 2^c(P). Thus m(P)=n−2j(P) is the number of atoms after collapsing every packed cycle into one item, leaving all uncovered vertices singletons.

Put F_m(t)=sum_(k=1)^m k! S(m,k)t^(k−1), S(m,k) Stirling numbers of second kind. Then
**W_T(r)=sum_j beta_j F_(n−2j)(r−1/2).**

Proof. Write r+s=A+(r−1/2). In each Hamilton permutation expand by choosing a set of constant edges; cutting exactly those edges leaves k nonempty directed path blocks. Conversely fix a set partition into k nonempty site blocks, choose a Hamilton path in each, order the blocks in k! ways, and join consecutive ones by a constant edge. Therefore the coefficient of (r−1/2)^(k−1) is k! sum over set partitions of product of ordinary H(T[B]). By the tournament odd-cycle formula (the [Grinberg–Stanley Rédei–Berge symmetric function expansion](https://arxiv.org/abs/2307.05569)), replace each H(T[B]) with the sum over its disjoint odd-cycle packs weighted 2 per cycle. A global packing contributes iff no one of its cycles is split across blocks; collapsing cycles leaves m atoms whose partitions give exactly S(m,k). Exchange the finite sums. This is the literal Hopf-coproduct fiber interpretation, with no independent-set or overlap approximations.

Because F_m has leading coefficient m!, the distinct degrees n−2j−1 make this transform triangular and invertible over Q. So W_T encodes exactly the specialization of the length-marked packing polynomial to p_(2l+1)=z^l and p_1=1 in the weighted Rédei–Berge power-sum expansion. It cannot in general recover c(P) and u(P) separately. At the physical r=1/2, F_m(0)=1, recovering H(T)=sum beta_j. At the opposite extreme r→∞, leading coefficient n! is immediate.

## Center, parity and the requested n7 formula

The exponential GF is sum_(m≥1) F_m(t) z^m/m!=(e^z−1)/(1−t(e^z−1)).
Substituting (z,t)→(−z,−1−t) negates the GF, giving F_m(−1−t)=(-1)^(m−1)F_m(t). Every beta term has m congruent n mod2; hence W(-r)=(-1)^(n−1)W(r) by the transform. At r=0 the GF is 2 tanh(z/2). Consequently F_(2l+1)(−1/2)=(-1)^l E_(2l+1)/2^(2l), using the usual positive Euler zigzag (tangent) numbers, and F_even=0.

At n7, (beta_0,beta_1,beta_2,beta_3)=(1,2 c3,2 c5+4 d33,2 c7), where d33 counts unordered disjoint triangle pairs. Exactly:
**w_0 = −17/4 + 2 c3 − c5 − 2 d33 + 2 c7.**
This is the requested constant term and includes the missing packing contribution. At n5 it gives the archived 1−c3+2c5. At even n the constant term is identically zero, by parity rather than a positive relation to the Pfaffian.

## Exact first loss of information and Pfaffian separation

At n6, lexicographic i<j edge masks 16 and 83 give (c3,c5,d33)=(4,4,0) and (4,2,1), respectively. They have identical beta=(1,8,8), H=17 and identical full W. In the integer scaling W*(x)=2^(n−1)W(x/2) this is 720x⁵−192x³+16x. Their ordinary unweighted pack polynomials differ: 1+8z versus 1+6z+z². All labelled boards at n≤5 lack space for disjoint two-cycle packs; beta determines every odd cycle length count there. The n6 collision is therefore the earliest possible loss of the full packing polynomial.

For the skew sign matrix S=2s, the same two boards have |Pf(S)|=1 and 7 respectively, hence determinants 1 and 49. Even the **entire** W polynomial does not determine the Pfaffian. Also masks8 and10 have the same (c3,c5)=(3,1) but |Pf|=3 and5. The archived claim |Pf|≤n−1 fails already at n6, whose exhaustive absolute Pf census is
{"1":15360,"3":7680,"5":4608,"7":3840,"9":1280}.
The always-odd determinant statement remains true since S mod2 has every off-diagonal 1 and nondegenerate even order. This is a separate integral alternating-form invariant, not a path specialization.

## Exact Paley coefficients and replay

Independent calculation by weighted subset endpoint DP with integer arc weights x±1, and by arbitrary disjoint odd-support packing DP followed by this Stirling transform, gives the same W* at p=3,7,11:
- p=3, beta=1,2, H=3, W* ascending coefficients 6,0,6.
- p=7, beta=1,28,112,48, H=189, W* ascending coefficients 1008,0,1008,0,5040,0,5040.
- p=11, beta=1,110,3168,26840,53966,11010, H=95095, W* ascending coefficients 478720,0,591360,0,3168000,0,13305600,0,39916800,0,39916800.
For the physical W(r)/n!, at p11 the ascending even coefficients are exactly 17/1451520, 1/17280, 5/4032, 1/48, 1/4, 1. At p7 they recover 1/320,1/80,1/4,1; p3 is 1/4,1. No unrestricted closed form for all Paley coefficient rows is claimed.

Replay on n≤6 all labelled boards (edge bit masks), enumerate each odd simple cycle by its least site, count disjoint pairs and beta. On the p11 board use the packing DP: at the least remaining site either leave it uncovered or choose a marked odd directed cycle through it, then recurse on the complement multiplying coefficient by 2 per cycle and shifting j by (len−1)/2. Compare the full polynomial with direct signed endpoint DP. Pfaffian uses expansion along the least site, signs alternating by partner index, with empty Pf=1. This verifies the stated collision, p11 coefficients, and n6 frequency table by exact integers.

Three archive lenses: [Fibonacci products versus Hamilton ranking](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a), [literal complementary cycle supports](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114). The peer's [length-graded flip generator](https://github.com/eliottcassidy2000/each-problem/commit/5bbdc1c90c590aea4c090c92c608ca2400d6c9f6) tracks both covered length and pack count, whereas W only reads their difference; this identifies exactly which extra register must survive any proposed dynamic closure. Full OCF and unmarked W are not interchangeable.

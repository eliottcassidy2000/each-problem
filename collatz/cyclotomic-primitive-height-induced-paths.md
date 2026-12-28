# Cyclotomic norm chart has at most two consecutive internal Collatz edges

Conversation passage 67 revisits the exact primitive right-triangle chart D(q)=q²+q+1, q>=0, and the odd-coordinate conjugacy C(H)=3H for H=3 mod4, (H+1)/2 for H=1 mod4. This is conjugate to the *unaccelerated* positive Collatz map under H=2u+1. H=1 is the additional zero fixed point. The earlier archive already classifies solutions D(Q)=3D(q) by Pell units; here we impose the actual sign and determine the induced dynamics on the chart.

**Theorem.** Apart from the H=1 loop, every orbit starting in the D chart leaves it within three steps; there can be at most two consecutive internal edges. The bound is sharp: 13 -> 7 -> 21 -> 11, where 11 is not D(s).

Proof: D(q) mod3 is always 0 or 1. A multiplication edge H -> 3H switches a source congruent 3 mod4 to a target congruent 1 mod4, and the very next edge to (3H+1)/2 has residue 2 mod3. This rules out another internal edge immediately after multiplication. For two successive halving edges internal to the chart, D(q)-1=4(D(s)-1), hence q(q+1)=4s(s+1). Put X=2q+1, Y=2s+1; then (X-2Y)(X+2Y)=-3. The unique positive odd solution is X=Y=1. Thus the only possible nontrivial two-edge internal word is E,O, witnessed above. No assertion is made about eventual returns to this sparse chart.

## Full single-edge charts

An internal E edge D(q)->D(r) is equivalent to X²−2Y²=−1 where X=2q+1, Y=2r+1. All positive solutions are X+Y√2=(1+√2)(3+2√2)^j, j>=0: the inverse maps (X,Y) to (3X−4Y,3Y−2X), both positive and smaller in Y when Y>=3, while Y=1 gives the seed. X mod8 alternates 1,7, since Y remains odd and the recurrence modulo8 repeats up to the corresponding Y state. More explicitly the pair (X,Y) starts (1,1),(7,5),(1,5),(7,1),(1,1) mod8 (note the direct recurrence yields X=3*1+4*1=7, Y=2*1+3*1=5; at the next step X=41=1, Y=29=5). Hence q is 0 or 3 mod4 and every such Pell solution satisfies the actual halving branch.

An internal O edge is D(r)=3D(q), already solved in the earlier [primitive-height Pell rails](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/moore_chanpak_primitive_pell_20261207/README.md): (2r+1)+(2q+1)√3=(3+√3)(2+√3)^j. Writing Y=2q+1, V=(2r+1)/3, the mod8 pair (Y,V) repeats (1,1),(5,3),(3,3),(7,1). Thus q mod4 repeats 0,2,1,3. Exactly j=1,2 mod4 satisfy the physical multiplication branch. The other two Pell dilation phases are not Collatz edges.

## Unique square-lift exception and the primitive clock

D(q²)/D(q)=q²−q+1. For q>=2 this is 3 precisely at q=2. Moreover any prime p dividing q²−q+1 has order 6 for q modulo p except p=3: q³=-1 mod p, and an order 2 divisor forces q=-1 and p=3. The factor is odd and coprime to q. When 3 divides this factor, q=-1+3t gives q²−q+1=3(1−3t+3t²), so v3=1. Hence q=2 is the only square-lift without a primitive order-six prime. For higher repeated square lifts let a=q^(2^(j−1)), j>=2. Then a=0 or 1 mod3, so no exceptional prime 3 occurs, and every prime of D(a²)/D(a) has order 6 for a, equivalently order 3·2^j for q. The successive new factors are supported on distinct orders and never repeat a prime from earlier rungs. This is a short direct special-case proof, independent of the general primitive-divisor theorem.

The Gaussian children of D(q) satisfy 2D(q)−1=q²+(q+1)² and 2D(q)+1=2D(q)−1+2. Only the first one is a sum of two squares: the second is 3 mod4. Thus branch membership and the primitive-divisor exception both select *particular* edges, not a global tournament decoding.

## Replay and scope

Enumerated 100,000 positive q, with chart membership checked in a set of D(r) through r=200,000 (sufficient since C(D(q))<=3D(q)). Found 6 internal E sources, 5 internal O sources, and only q=3 had two internal edges in this finite range. No claim of uniqueness of the two-edge path globally; that would require a simultaneous Pell intersection.

Three archived lenses:
- [Primitive-height Pell rails](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/moore_chanpak_primitive_pell_20261207/README.md) distinguishes the marked primitive triangle from the raw tournament count.
- [Primitive clock at 21/63](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/zsigmondy-six-primitive-power-and-marked-21-63-lift.md) distinguishes local precision from pooled order.
- [Repeatable minus Machin move](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/chanpak_repeatable_minus_machin_20261118/README.md) has literal long orbit witnesses on a different chart; the present chart cannot carry arbitrary runs even for integers.

Neither Collatz nor Chan–Pak is solved. The next test is the simultaneous Pell intersection for E,O, or a union of norm charts closed under actual first exits.

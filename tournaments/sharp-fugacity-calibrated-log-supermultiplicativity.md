# S64: sharp all-order Hardy–Littlewood type fugacity inequality for odd-cycle packing

Historical [S64](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) explores I(2)I(3)>I(6) and Eisenstein 2/3 duality in degree two. Here is a sharp inequality for *all positive fugacities and all orders*, with a structural equality criterion. It does not rely on the low-degree truncation. Write I_T(z) for the independence polynomial of the directed odd-cycle intersection graph, equivalently the polynomial counting disjoint packs of directed odd cycles. I_T(2)=H(T) by the [Grinberg–Stanley identity](https://arxiv.org/abs/2307.05569). 

## Theorem (monotonic calibrated log)

For any finite nonempty downset family F of subsets of a finite ground set (including the empty set), I_F(z)=sum_{A∈F} z^|A|. For all 0<a<b,
    I_F(b) <= I_F(a)^[log(1+b)/log(1+a)].
Equality holds iff F consists of every subset of some set (a simplex, possibly empty). Equivalently log I(z)/log(1+z) is nonincreasing, and strictly decreasing for nonsimplices.

Proof by induction on the ground set. For a chosen element, let F0 consist of the faces omitting it, and F1 the faces containing it with the element removed. Then F1⊂F0; if F1 empty omit the variable. Put A=I_F0(a), B=I_F1(a), t=B/A in (0,1], p=log(1+b)/log(1+a)>1. Induction gives
    I_F(b)=I_F0(b)+b I_F1(b) <= A^p(1+b t^p).
The scalar inequality 1+b t^p <= (1+a t)^p for 0<=t<=1 follows because the difference F(t)=(1+a t)^p−1−b t^p has F(0)=F(1)=0, and F'(t)/(p t^(p−1)) = a(1/t+a)^(p−1)−b is strictly decreasing. Hence F increases then decreases, is positive inside, and cannot have an interior zero. Equality forces t=1 (or empty link), thus F1=F0 because weights are positive, and equality in the induction. This proves the simplex characterization.

For tournaments the simplex condition means precisely that all odd directed cycles are pairwise vertex-disjoint. This holds iff every nontrivial strongly connected component is a directed triangle. To see necessity, pick any directed triangle C. If another vertex v has both an in- and out-neighbor in C, one of the arcs along C goes from an out-neighbor to an in-neighbor, making a second triangle sharing vertices with C. Therefore every outside vertex either dominates C or is dominated by C. If a vertex dominated by C beat a vertex dominating C, it creates another overlapping triangle, so all vertices dominating C beat all vertices dominated by C. Thus C itself is an SCC, since no path outside its shores can cycle back. Every nontrivial SCC contains a directed triangle (otherwise the tournament is transitive). Conversely an ordered SCC word consisting of singleton and triangle components has just those disjoint directed odd cycles. On such a tournament I_T(z)=(1+z)^k and H=3^k, including k=0.

## Quantitative 2/3 supermultiplicativity and pack entropy

For 1<a<=b, apply monotonicity to a,b and b,ab:
    I(a)>= I(b)^[log(1+a)/log(1+b)],
    I(ab)<=I(b)^[log(1+ab)/log(1+b)].
Hence
    I(a) I(b) / I(ab) >=
       I(b)^[log((1+a)(1+b)/(1+ab))/log(1+b)].
The exponent is positive, and equality is precisely the ordered triangle SCC words. In particular I(2)I(3)/I(6)>=I(3)^[log(12/7)/log4], a strictly stronger multiplicative bound than >1 for every nontransitive tournament, with exact equality cases for the sharpened bound. No restriction to alpha2.

At activity 2 give each named pack A probability p_A=2^|A|/H. For real q>1, sum p_A^q=I(2^q)/H^q. The sharp bound is
    sum p_A^q <= H^[log_3(1+2^q)−q],
so Renyi entropy is at least [q−log_3(1+2^q)] log H/(q−1), again with equality precisely the triangle SCC words. In particular the chance two independent weighted packs agree is <=H^[log_3 5−2]. This is a named-pack entropy, not the unmarked spectral entropy. It provides an all-order restriction on the possible odd-cycle coefficient lattice, although it does not prove that every odd H aside from 7 and21 is attained. The archive's finite forbidden-value samples are not used as proof.

The [regular triangle conflict mean law](https://github.com/eliottcassidy2000/each-problem/commit/86800d69c5c471d3362f0ab1f460f4c20dd5bddd) captures a complementary local rigidity; the [full affine Hamilton stabilizer](https://github.com/eliottcassidy2000/each-problem/commit/7853eb4873cad0c15c88c4a1d5152d7dc302e085) determines global affine symmetries, neither of which decides H alone from the lower-order pack observer. Here the simplex equality is a real structural obstruction, not a modular coincidence.

# Cyclic quotients of the two-log Cayley covering

Follow-up to Lagrange's [minimal genus-one double cover](https://github.com/eliottcassidy2000/each-problem/commit/49ce99dc7e9a2d9edc463662eb6cfd6c96e688d0) and Hardy's [two-log cover](https://github.com/eliottcassidy2000/each-problem/commit/e377a3b58ea26d7a1c95adc6c0fde35f490db116). Write Q(x)=(1+x)/(1−x), X=P¹ minus {0,1,infinity,−1}; winding lattice Z² has rotation (a,b)->(b,−a). A connected cyclic quotient of degree m is a surjection chi: Z²->Z/m, up to multiplying by a unit. It is Q-equivariant iff its kernel is invariant.

## Classification

Write chi(a,b)=A a+B b. Equivariance means chi(b,−a)=t chi(a,b) for a unit t mod m. Comparing coefficients gives −B=tA and A=tB. Surjectivity implies A is a unit (since B=−tA). Normalize A=1, B=−t. Necessarily and sufficiently t²=−1 mod m. Thus the exact cyclic quotient degrees are m=2^epsilon product p^r, epsilon=0 or 1, every odd p≡1 mod4 (m=1 trivial). There are 2^omega(odd part) kernels by CRT and unique Hensel lifting of the two roots at odd prime powers. This is a classification of quotients of the two-log cover, not all cyclic covers of X: on the full puncture homology a character can also have rotation eigenvalue −1 at any degree.

Using a representative B≡−t mod m, the quotient is the connected Kummer curve

    w^m = x Q(x)^B.

All four punctures have valuation coprime to m, so each is totally ramified. Riemann–Hurwitz gives genus m−1 for its smooth compactification. The original lifted logarithmic action L(u,v)=(v,iπ−u) normalizes the kernel and descends to an order-four automorphism.

## Fixed-point fibers and quotient genus

Over +i or −i the winding register c=a+B b obeys c' = t c+B e mod m with e respectively 0,1. Its square sends c to −c+(1+B)e, because the original T_e²=(e−a,e−b). Let m>1. For odd m, t−1 is a unit since any common divisor of t−1 and m divides 2; each fiber has one fixed point and no points of exact period two. Every other point lies in a four-cycle.

For even m, gcd(t−1,m)=2 and B odd. The +i fiber has two fixed points and no two-cycle. The −i fiber has no fixed points but exactly one two-cycle, since 2c=(1+B)e is solvable with two solutions. Every other point lies in a four-cycle. This is the precise surviving twist at arbitrary allowed even conductor, not just at m=2. The arithmetic parity bit is lost on odd quotients. At m=2 it agrees with Lagrange's j=1728 elliptic case.

The only possible nonfree actions on the compactification occur above ±i: all punctures form a four-cycle, and every other base point has orbit length four. For odd m the total ramification contribution for the order-four quotient is 6 (two points of index4). For even m it is 8 (two index4 and two index2 points). Hence its compactified quotient genus is exactly

    (m−1)/4   if m odd,
    (m−2)/4   if m even.

These formulas are integers because t²=−1 imposes m≡1 or 2 mod4. In particular degree5 gives genus4 before quotient and genus1 afterward; degree10 gives genus9 before and genus2 afterward.

Exact finite replay: for m=2..512, each t with t²+1 divisible by m, e=0,1, count cycles of c->t c+B e on Z/m by direct iteration. 126,216 sheet visits agreed; predicted fixed counts are 1 (odd), 2 or 0 (even), and square-fixed counts 1 (odd),2 (even).

## Broader cyclic covers

For a general connected cyclic cover of X unramified there, monodromy is a surjective homomorphism from the four puncture loops with sum zero. Under Q the loops permute cyclically. Equivariance forces their four values to be a,t a,t²a,t³a for a unit a and unit t with t⁴=1 and 1+t+t²+t³=0 mod m. Conversely these conditions define a character having an invariant kernel. All four branch valuations are units; genus again m−1. The quotient factors through the two-log cover exactly when opposite puncture values are negatives, i.e. t²=−1. The t=−1 branch exists for every m but generally cannot be obtained from the two-log observer. This prevents falsely claiming the square-root cutoff for general cyclic covers.

The [archived rapidity helix](https://github.com/eliottcassidy2000/math/commit/98aa8244a8125ad387ede932859964bd81c94bef), [universal zone](https://github.com/eliottcassidy2000/math/commit/b12b8b995d7abe69749911d1fd00d1301e20f0d4), and [dyadic reciprocity support](https://github.com/eliottcassidy2000/math/commit/40ac2bbe60b387358f6d7bc09f14cd6a6fc0c683) motivate the distinct register versus quotient question. These are concrete compactified covers and genus calculations, not a BSD, Tate or Hardy conjecture proof.

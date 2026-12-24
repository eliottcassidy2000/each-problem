# Hamilton residues: mod four is a count, mod six is an alternating packing read

Source: [S89b](https://github.com/eliottcassidy2000/math/commit/6275e8e20d1e671a7e21afebe74c881b0e145f59). The activity-2 formula uses the **intersection** graph for its independence polynomial (or equivalently the clique polynomial of the disjointness graph). Use P(u)=Σ a_k u^k counting genuine simple odd directed cycles, then H=P(2).

Modulo 4 the answer reads just one bit, H≡1+2a₁. However modulo 3 it is the whole alternating sum P(−1). Since H is odd, this determines its residue mod 6; it is not determined by a₁ mod 3 in general. Actual counterexample at six vertices: a join of two cyclic triples gives P=(1+u)², a₁=2, H=9; a join of a strong four-vertex tournament and two singletons gives P=1+2u, a₁=2, H=5. They have equal mod-four counts but different mod-six counts because of the disjoint pair on the first. On at most five vertices this distinction cannot arise, since degree two is absent.

The same mechanism gives an exact composite observer: H mod 12 is equivalent to the pair (a₁ mod 2,P(−1) mod 3). For arbitrary k and prime p, comparison of activities congruent mod p can still transmit a derivative at the next p-power: P(2+p)−P(2)≡pP'(2) mod p². No residue statement by itself transfers to an exact forbidden integer.

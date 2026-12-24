# Exact symmetric tiling fiber count from one reversing involution

Source: [March 14 S78](https://github.com/eliottcassidy2000/math/commit/6452ad8b92171158d8a769947d59168aabb8f42a). The logged ratio n!/|rooted fiber| is not the automorphism count: the rooted fiber has already required a Hamilton spine. Here is the correct orbit formula.

Let T be self-converse of order n≥3, G=Aut(T), and ρ an involutory reversing isomorphism. G has odd order: an involution would swap the ends of some arc, impossible. The full group of preserving or reversing isomorphisms has index-two subgroup G, hence Sylow 2-subgroups of order two; all reversing involutions are conjugate, even under G (an element in the reversing coset conjugates like an element of G on ρ after multiplying by ρ). Let Fρ count directed Hamilton paths fixed by path reversal composed with ρ. Then

    rooted fiber size = H(T)/|G|,
    symmetric tiling fiber size = Fρ/|C_G(ρ)|.

To prove the second statement, label a Hamilton path to the fixed spine. The resulting chart is symmetric iff its path-reversal permutation of the named vertices is a reversing involution. The G-action on ordered Hamilton paths is free, and each such path determines exactly one reversal permutation. All reversing involutions are represented by a single conjugacy class, so after fixing ρ the residual equivariance group is C_G(ρ), acting freely. Equivalently the total symmetric paths among all reversal choices is (|G|/|C_G(ρ)|)Fρ. A non-self-converse class has no symmetric chart.

There is a short exact nonemptiness and parity proof. The path involution has an odd number of fixed points because the total H(T) is odd by Rédei; C_G(ρ) also has odd order. Thus every self-converse class has a positive odd symmetric fiber size. No quotient tournament and no extra hypothesis about palindromic paths are needed.

For computing the numerator, ρ has at most one fixed vertex (two fixed vertices would force reversing their own arc without moving endpoints). Choose one vertex from each two-cycle, forming a transversal B. A fixed path has first half an ordered Hamilton path on B; the second half is forced by ρ in reverse order. For odd n the last vertex v in the first half must beat the fixed center, and for even n it must beat ρ(v). Sum the endpoint-restricted counts over all transversals, once each. The formula needs a named transversal layer, rather than pretending there is one quotient orientation between every pair of dual blocks. At n=4 this explains the symmetric counts 1 and 3 on the two self-converse fibers, despite ordinary fiber sizes 1 and 5; the other two fibers have none.

Roots S78 automorphism correction, S77 blue parity, S75 named observation. Comparing Shannon S282, once the ownership involution is fixed, counting marked representatives and then dividing by their *actual* residual symmetry is the operation that preserves the exact answer.

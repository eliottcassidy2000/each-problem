# Backward Hamilton counts: an exact one-vertex cut, not a scalar inverse

Let H(T) count directed Hamilton paths. For distinct i,j let W(i,j) count ordered pairs of nonempty disjoint directed paths covering T, with the first ending at i and the second starting at j. Put w(ij)=W(i,j)+W(j,i) on the unique arc between i,j. If a vertex x is attached with x→i exactly on a subset S, then

    H(T+x) = H(T) + sum_{i→j, i in S, j outside S} w(ij).

Proof: For any old Hamilton path, color vertices by membership in S. The number of places where x can be inserted is one plus the number of adjacent transitions from S to its complement. This follows by counting the opposite transitions (the internal insertion sites) and the two valid endpoint insertions. Summed over old paths, the extra term for i→j is W(i,j), because the seam i→j can join the two pieces. A new Hamilton path whose deletion of x does not produce an old Hamilton path must have i→j in T, but use j→x→i. The two path pieces are exactly W(j,i). This proves the formula, including either empty shore.

By Rédei parity every cut value is even. If c(S) denotes the cut value, then w(ij)=c({i})+c({j})−c({i,j}), so every w is even and the gcd of all attainable increments equals the gcd of the edge weights (zero for an all-zero bank). Thus the exact backward one-step target m is the directed cut equation c(S)=m−H(T), with a cheap gcd obstruction, but no converse from the gcd.

For a uniformly chosen S with independent fair vertex marks, let d_i be weighted outdegree minus weighted indegree. Expanding in independent ±1 marks and using orthogonality gives

    E c = (sum w)/4;
    Var c = (sum d_i² + sum w²)/16.

The nonzero d_i and w(ij) are the genuine one- and two-coordinate Fourier terms; neither the scalar count nor the mean determines this experiment. In particular the full increment law, not its entropy, decides whether the target has positive probability.

## Exact five-vertex witness

Take default arc j→i for i<j, and reverse it on {02} (first parent), or on {01,03} (second parent). Both have H=3. Their possible next counts are respectively {3,5,9,13,15,17,23,25,27,33} and {3,5,9,13,15,27,29}; the first admits 17 but not 29, the second the reverse. Independent direct enumeration of every old board through order five and every new-vertex orientation checked the formula 33,866 times. For reproduction: enumerate old directed path permutations on each nonempty subset, group by first and last vertex, and sum the products of the end count on one subset and start count on the complement. Separately enumerate directed full permutations of the new board. This shows why an answer-first search must keep marked path-cover data. It is not a universal choice of predecessors or a proof of the conjecture.

## The arithmetic analogue: keep the filtration, not just its entropy

In the finite integral adeles of a number field K, let U(a)=a·widehat(O_K) for a nonzero integral ideal a. For normalized additive Haar measure, the index of U(ab) in U(a) is N(b), so −log P(U(ab) | U(a))=log N(b). In this *marked ideal-coset lattice* the covering inclusions are precisely U(ap)⊊U(a) for prime ideals p: intermediate integral ideals containing ap and contained in a correspond to divisors of p. The filtration itself names each prime ideal; scalar entropy can forget its name (the ideals (2+i) and (2−i) in Z[i] both have norm five).

If a finite residue observation at a place p has uniform image of rank r over its residue field of order q, its Shannon entropy is r log q. For an arbitrary law on the same image this is only an upper bound, attained exactly in the uniform case. The conditional event and the uniform rank give two literal senses in which probability measures dimension, without equating the notions in general. This elementary ideal model does not construct the proposed Gaussian adelic model or furnish a prime-distribution theorem.
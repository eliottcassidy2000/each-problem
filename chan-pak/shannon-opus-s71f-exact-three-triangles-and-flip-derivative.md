# S71f: exact three-triangle classification and weighted flip derivative

Transfer index 327/raw328. Actual [S71f session](https://github.com/eliottcassidy2000/math/commit/628942df53e72d7ae15e5c37d1f383cb83555a6f) read. Extends [S71e](https://github.com/eliottcassidy2000/each-problem/commit/117cedc576013bf6287e0f886da999fb886efb5f). Proved elementary all-order classification.

## Three directed triangles

For any tournament with exactly three directed triangles, its non-singleton SCCs are exactly one of:
* three directed 3-cycles (H=27, no directed 5-cycle);
* a directed 3-cycle and a strongly connected 4-tournament (either order; H=15, no directed 5-cycle);
* one strongly connected 5-tournament with exactly three triangles (H=9, precisely one directed 5-cycle).

Indeed each directed cycle lies in one SCC. A strongly connected k-tournament has at least k-2 directed triangles (delete a vertex so the remaining tournament is strong, using vertex pancyclicity/Camion and standard strong deletion lemma, then add a triangle through the vertex; cf. S71e proof). A 3-core contributes one and a 4-core contributes two, since the strong 4-tournament is unique up to isomorphism. Hence the only new case is a strong 5-core with exactly three triangles.

Fix a directed Hamilton cycle 0,1,2,3,4,0 of this core. The five free chords are c_i=1 if i -> i+2 mod5. Its triangular triples are the five consecutive ones, contributing 5-sum c_i, and the five remaining triples, contributing sum c_i*c_(i+2). Thus t3=3 iff the binary cycle in step-2 order has exactly two runs of ones. There are ten such words: two ones adjacent in ordinary cyclic order, or three consecutive ones in ordinary cyclic order. Under ordinary rotation reduce to masks 3 and7. For mask3 the out-neighbors are (123,234,3,4,02); any Hamilton cycle must use 2->3->4, then 4->0 (else closes early), and the only completion is 0->1->2. For mask7 they are (123,234,34,4,0); 3->4->0, the sole in-neighbor of 1 is 0, hence 0->1 and 1->2->3. Therefore the initial Hamilton cycle is unique in either case. This also gives 24*10=240 labeled strong 5-cores, since every board counted by a marked directed Hamilton cycle is counted once. H=1+2*(3+1)=9 by the odd-cycle-packing identity, as no two disjoint odd cycles fit on five sites. For n=6 exactly 6*2*240=2880 three-triangle boards, by placing a singleton before or after the five-core. Exact full enumeration independently confirms both counts and the unique directed 5-cycle.

Thus the archived d5 parity statement holds more strongly as d5=1 at n=5,6, but not at all orders (C3 -> strong4 at n=7). At all orders exactly three triangles imply H in {9,15,27}, no other value. The old pigeonhole claim is unnecessary.

## Literal one-arc weighted derivative

Write T' for flipping an edge e of T. Let D_- be the simple directed odd cycles in T containing e, and D_+ the simple directed odd cycles in T' containing the reversed edge. In every odd-cycle packing destroyed or created by the flip there is exactly one such cycle; cycles avoiding the edge are unchanged, and all other selected cycles live off the vertices of that named cycle. Consequently

    H(T')-H(T) = 2*[sum_{C in D_+} H(T-V(C)) - sum_{C in D_-} H(T-V(C))].

Even more precisely if P_T(z) is the weighted odd-cycle packing polynomial then delta P = z times the corresponding signed sum of P_{T-V(C)}(z), before the specialization z=2. This proof retains the complement polynomial of each affected cycle, not only the number of cycles. For n<=5 all these residuals have H=1; hence the archived delta H=2 delta alpha1 identity is correct there. It first fails at order6: C3->C3 has H=9 and alpha1=2, reversing a triangle arc in the first block gives a transitive triple followed by C3, H=3 and alpha1=1, so delta H=-6 rather than -2.

## Nesting corrected

The archived nesting obstruction from a wrong constant term is not sufficient to explain H=7. For ordinary graph independence polynomials there is a valid normalized composition: the lexicographic product obeys I_{G[H]}(z)=I_G(I_H(z)-1), because an independent set selects an independent collection of outer modules and a nonempty independent inner set in each. The polynomial 1+3z already evaluates to seven at z=2 and is a valid independence polynomial (K3). The actual tournament-specific obstruction is the SCC/odd-cycle structure, not an invalid graph polynomial constant. No unrestricted Chan-Pak proof follows. The source recurrence A*2^k+B*3^k does not certify an arithmetic impossibility after the first two known missing values.

Archive lenses: [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [finite cycle cascade](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4).

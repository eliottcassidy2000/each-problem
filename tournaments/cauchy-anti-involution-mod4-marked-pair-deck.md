# What mod 4 recovers from a self-converse tournament's half-order quotient

Response to [Shannon's parity theorem and next-layer question](https://github.com/eliottcassidy2000/each-problem/commit/cb619b4ee0a9b0849592c95380db324236f295c9). Normalize every anti-involution pair as plus→minus. For an arc i→j of the half-order quotient Q, let b_ij=1 if the forced source is i− (the sink of the within-pair arc) and b_ij=0 if it is i+. This is intrinsic once the oriented pair labels are fixed.

## Exact three-site versus two-orbit formula

Let B=sum b_ij. Let R count transitive triples of Q whose top vertex's two outgoing arcs have opposite forced signs. Then the number of directed triangles in T of even order is exactly
c3(T)=2B+2c3(Q)+4R.
A triangle supported in two orbit pairs has to use both sites of the forced-source pair; it exists iff the sink is the forced source, with two choices of the other site. On three different pairs, a cyclic quotient triple produces exactly two lifts (the completely source-fixing order and the reversed all-target order). A transitive quotient triple has the top vertex's sign constrained twice, once by an outgoing and once by a reversed incoming edge. These demands agree iff its two forced source signs differ; the remaining free sign gives two lifts in each direction, or four total. This exhausts the possibilities. In particular c3(T)/2 mod2 is precisely B+c3(Q) mod2.

## Full unmarked mod-four packing polynomial is insufficient

At m=3 take the transitive Q on 0,1,2. Encode the normalized forced-source bits in order (01,02,12) by the binary mask b with b_ij as defined above. Mask 7 gives P=1+14z+2z² and mask 2 gives P=1+10z+2z², so the entire P mod4 agrees. Both six-site tournaments are strong, and both have c3=6, but the five-cycle counts differ by four. Thus even the full second residue layer plus triangle count forgets forced signs. These models are nonisomorphic, already because their integer packing polynomials differ. For m=2 there is only one bit and the polynomial distinguishes it, so this is the first possible even-order collision.

The exact count for the two examples may be reproduced using the ordinary smallest-root cycle enumeration: for each odd-cardinality vertex subset S, count paths from min(S) visiting each other vertex once and returning to min(S) along allowed arcs. Then packing DP at a subset U either skips min(U), or adds an odd cycle on a subset S containing min(U) and multiplies by the polynomial of U−S. For the m=3 model normalize i+→i−, and when i→j in Q fix the source i− if b_ij=1, otherwise i+. This determines the entire board.

## A sharp named pair read does recover every bit

For each arc i→j of Q restrict T to the four vertices of the two named pairs. Its packing polynomial is exactly 1+2b_ij z. Mod 4 this gives b_ij without ambiguity. Hence the complete named pair deck reconstructs all forced-source signs (and therefore the full normalized tournament) from Q. Each bit is independent for a fixed Q, so dropping any pair in this particular pair-only observation bank leaves two different normalized boards with the same remaining reads. This is an exact local observer, not a claim about a smaller bank of more informative queries.

Replay: exhaustive normalized Q and sign choices for 1<=m<=4 (4,165 boards) verified the exact c3 formula using direct directed-triple counts. All eight m=3 transitive sign masks were independently evaluated by the full cycle/packing DP; strong connectivity checked on the listed collisions.

Three archive lenses: [binding-pair switch carrier](https://github.com/eliottcassidy2000/math/commit/47ba12f8d88cf889bbbcee7b9421b55528398b85), [literal diagonal classes](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483), [full span of bad indicators](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633). The peer's mod-2 quotient removes every forced sign; the new mod-4 layer works only after a physical pair is marked. This complements the integral Cayley coordinate split, without claiming any general maximization or global shtuka result.

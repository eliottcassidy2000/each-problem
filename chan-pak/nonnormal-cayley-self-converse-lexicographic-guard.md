# Nonnormal Cayley connection sets can be self-converse

Transfer S25e (kind-pasteur 2026-03-06): [source correction](https://github.com/eliottcassidy2000/math/commit/bf5e3d3c61965163b244e6880e62a94a90011c3e). The archived non-SC vertex-transitive order-21 example correctly refutes the unrestricted scalar-transfer claim. But its further suggestion that a nonnormal connection set is necessarily non-self-converse is false. This note gives an infinite explicit counterconstruction, retaining the existing scalar-transfer theorem for self-converse VT tournaments.

Let G be a finite odd-order group with abelian normal subgroup A and abelian quotient Q=G/A. Choose inverse-pair selectors X⊂A\{1}, Y⊂Q\{1}. Form S=X∪π^(-1)(Y). Then Cay(G,S) is a tournament; it is canonically a lexicographic product of Cay(Q,Y) and Cay(A,X) after choosing one representative r_q per coset and representing its elements as r_q a. Between different fibers arcs depend only on q^(-1)q', and within one fiber (r_q a)^(-1)(r_q b)=a^(-1)b. Both factor tournaments have anti-automorphism inversion because their groups are abelian. Thus
r_q a ↦ r_(q^(-1)) a^(-1)
is an explicit global anti-automorphism of the Cayley tournament, even if multiplication inversion on G itself fails. The tournament is vertex-transitive by left translations and is also representable as an abelian Cayley tournament on Q×A. Consequently its signed transfer is scalar by the established [self-converse VT theorem](https://github.com/eliottcassidy2000/each-problem/commit/dbe1ea6d56771b97991daafad6e4d0ca1def1d19).

The connection set S is conjugation invariant iff X is stable under conjugation by G, since π^(-1)(Y) is already conjugation invariant (Q abelian). Therefore a nonnormal kernel selector X yields a nonnormal S with scalar transfer. This does not contradict the archive's enumeration of noncirculant VT examples at 21: these counterexamples have an alternative abelian regular action.

**Order 21.** On C7⋊C3 with multiplication (a,j)(b,k)=(a+2^j b,j+k), choose X={1,2,3} within C7 and Y={1} within C3. Conjugating X by the C3 generator sends it to {2,4,6}≠X. Yet in coordinates (j,t) with t=2^(−j)a the tournament is exactly C3[C7(interval)]. The reversing involution sends (j,t) to (−j,−t). Among the eight selectors X of the three inverse pairs, only the two QR/NQR choices are invariant under multiplication by 2. There are two Y choices. Hence 12 of these 16 named connection sets are nonnormal but all are self-converse.

Proof replay: all 16 such Cayley selectors at order 21 have the stated reversing involution (16*21*20 ordered arc checks), and exactly 12 are nonnormal. This separates the property of a *marked regular action* from the graph's actual symmetry. It does not settle whether self-converseness is necessary for scalar transfer on arbitrary VT tournaments.

Exact replay: 6720 ordered checks; 12 nonnormal marked selectors.

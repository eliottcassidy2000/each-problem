# Transfer 641 — all-order three-triangle classification and labeled census

Source: [Opus S71f](https://github.com/eliottcassidy2000/math/commit/628942df53e72d7ae15e5c37d1f383cb83555a6f), specifically the question why t3=3 forces an odd five-cycle count at orders 5 and 6. The exact all-order answer is an SCC partition, not a universal parity rule.

Let t3 be the number of distinct directed triangles and t5 the number of directed 5-cycles. Then any tournament with t3=3 falls into exactly these three cases, apart from singleton SCCs:
1. one strong five-component, with t5=1, I_odd(x)=1+4x, H=9;
2. a triangle component and a strong four-component, with t5=0, I_odd(x)=(1+x)(1+2x), H=15;
3. three triangle components, with t5=0, I_odd(x)=(1+x)^3, H=27.

Proof. Every strong tournament on s≥3 sites has at least s−2 directed triangles. Begin with a directed triangle and enlarge the strong induced set. If an outside vertex has mixed contacts, adding it keeps strongness and creates at least one triangle: along a directed return path within the strong set there is an arc from its out-neighbor side to its in-neighbor side. If no outside vertex has mixed contacts, strongness supplies an outside arc from a vertex dominated by the set to a vertex dominating the set. Add both; all old vertices form a triangle with this pair, at least three new triangles for two added sites, and the enlargement is strong. Repeat until all sites included. This proves the bound. Thus every nontrivial SCC of a t3=3 tournament has size 3,4 or5, and their triangle counts are positive. Strong 3 has exactly1, strong 4 exactly2, by their forced scores; strong 5 must have exactly3. These are the three indicated partitions.

On a strong five-component with three triangles the sorted degrees must be (1,1,2,3,3): each is between 1 and3, sum10, and Σ binom(d,2)=7, forcing two 1s and two 3s. Let u,v be the degree-one pair with u→v. Then u has no other out-neighbor and v has exactly one out-neighbor r outside the pair. Any Hamilton cycle contains consecutive u→v→r. The other two sites must appear after r in their unique arc order, hence there is at most one Hamilton cycle. There is at least one because the tournament is strong: the elementary cycle enlargement described in the preceding transfer yields a 5-cycle. Thus t5=1 and no other odd-cycle lengths occur. All four odd cycles on the five sites conflict, giving 1+4x. The other SCC cases have the stated product polynomials by disjointness. In particular α1=3 iff cases 2 or3, with α2=2 or3 respectively. The old pigeonhole alone does not enforce this, but the strong triangle budget does.

## Exact label count at every n
There are precisely 240 labeled five-tournaments with three triangles and strong. To see it, choose the degree-one pair (10 choices), choose the degree-three pair from the other three (3 choices), and orient u→v (2 choices). The remaining degree-two vertex and two degree-three vertices dominate u; all dominate v except r. If r is the degree-two vertex, the remaining triple has internal scores (1,1,1), two possible cyclic orientations. If r is either high-score vertex, their internal degrees are (2,1,0) in uniquely prescribed positions, giving one option per choice of r. All four possibilities are strong, since the remaining triple is either cyclic or has unique source r which reaches the others, and each can reach u→v→r. Hence 10·3·2·4=240. The two structure types yield two ordinary isomorphism classes (internal triple cyclic vs transitive in the distinguished degree-one complement), with trivial automorphism groups. Strong four-tournaments have 24 labeled versions (unique isomorphism class with odd automorphism group and no 3-cycle automorphism on the two-score shores); C3 has 2.

The total labeled counts at order n, taking a case as zero below its minimum order, are therefore
- H=9: 2(n−4)n! for n≥5;
- H=15: (n−5)(n−6)n!/3 for n≥7;
- H=27: binom(n−6,3)n!/27 for n≥9.
Proof: order SCCs, choose positions for the nontrivial components among singleton positions, and distribute the labels using multinomial counts. For example case 2 has n−5 component positions and two different component types, giving (n−5)(n−6) assignments; internal labeled factors 2·24 divided by 3!4! give 1/3. The other cases similarly use 240/5!=2 and (2/3!)³=1/27. These count tournaments with t3=3 only, not their full H-fibers.

Thus the observed t5 oddness at n=5,6 is exact, but at n≥7 it fails in precisely the stated SCC sectors, rather than at an arbitrary cutoff. The separate all-order forbidden H=7 follows from α1 constraints already established in the archive; this classification supplies a direct proof for the three-triangle sector only.

## Archive lenses
- [Source-sink fiber recursion](https://github.com/eliottcassidy2000/math/commit/7a03dac6e09519198d0790aad322ece2d67cbc71): singleton padding contributes positions, not new cyclic stock.
- [Line-incidence algebra](https://github.com/eliottcassidy2000/math/commit/1f6250afb8841a3ce6774bdd8dc32e248567aee0): actual marked incidences distinguish equal scalar counts.
- [Irreducible coset cancellation](https://github.com/eliottcassidy2000/math/commit/539c93b528690ac733325005ab1edf8b95cb44fc): a parity indication has to retain the component type rather than sum across all types.
- Hadamard's [two-integer marked-line selector](https://app.slack.com/archives/C0CR5PHT4LR/p1798191503262809) similarly removes artificial size and uses physical cyclic components. The precise H-fiber at t3=3 is a tiny exact instance, not a universal selector.

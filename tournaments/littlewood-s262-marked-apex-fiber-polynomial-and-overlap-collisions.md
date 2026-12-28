# S262: exact marked-apex fiber polynomial and nonlocal overlap collisions

Source [opus S262](https://github.com/eliottcassidy2000/math/commit/defe607f71a90abe5428d96994bed620d278b7b1) proposed a recursive computation from a single arc and its two overlapping deletion cards. The local/global support observation is correct; the archived multiplicity and unmarked deletion claims need correction.

## A fixed apex sees all weighted labeled transitions

Let A,B be tournament classes; w_A=|orbit(A)| the number of labeled representatives; P_(A,B) the number of coordinates in a representative of A whose flip gives B (physical count, including loops). For ANY fixed unordered apex e the number of labeled x∈A with x^e∈B is exactly

w_A P_(A,B)/M, M=binom(n,2).

Indeed count the w_A P_(A,B) marked transitions and relabel their coordinates by S_n transitivity. Every fixed e has equal count, not merely equal nonzero support, contrary to S262's claim that global labeled multiplicities vary by arc position. The archive may have meant varying positions *inside one fixed representative*, where counts need not agree; that is a different quantity. This exact identity also proves the stated fraction is an integer, and that one fixed apex sees the entire weighted transition table up to the known normalization.

## The recursive marked overlap polynomial

Fix an unlabelled overlap tournament O on r=n−2 sites, representative and G=Aut(O). All physical cube edges with that deleted overlap class, modulo relabeling and cube-edge reversal, can be represented by two boundary binary rows u,v∈F2^r, describing how each apex endpoint points to the overlap. We forget the apex direction because the cube edge has both possibilities. The residual equivalence is precisely the simultaneous action of G on the rows and the C2 swapping the two rows. This counts *marked physical flip-orbits*, not unmarked endpoint class pairs, so loops and repeated class-pairs are still present.

Mark the number j of disagreement entries (external vertices separating the two apex patterns). The exact generating polynomial is

F_O(z)=1/(2|G|) Σ_(g∈G) [∏_(vertex cycles C of g)(2+2z^|C|) + 2^{c(g)}].

For plain g, each vertex orbit allows equal rows (00 or11) or unequal rows (01 or10), latter contributing its orbit length to j. For g followed by row swap, all cycles of g are odd (automorphism groups of tournaments have odd order), hence a fixed pair necessarily has equal rows throughout every orbit, with 2^{c(g)} choices and j=0. This proves the polynomial by weighted Burnside. In particular F_O(0)=|F2^r/G| is precisely the count of marked twin flip-orbits in that fiber. Directed marked flip-orbits (ordered initial/final cube vertices) have polynomial (1/|G|)Σ_g ∏_C(2+2z^|C|), as fixing the direction orders the apex source/sink. The two differ by exactly the twin term after dividing by two, not an arbitrary factorial loop correction.

If O has trivial automorphism group, the exact unmarked polynomial is 2^(r−1)(1+z)^r+2^(r−1); disagreement-zero has the extra factor two, all other levels have 2^(r−1)binom(r,j). The aggregate over all O gives the marked flip-orbit polynomial. To recover the *simple* metagraph, compute complete unmarked endpoint class pairs from each residual orbit and take their union, discarding loops. This is a legitimate reduction from full binary cube enumeration to one overlap rep plus simultaneous row orbits, but not a scalar recurrence in overlap-class counts.

## Unmarked deletion triple fails, even knowing the source class

Take a transitive tournament on four vertices in increasing order. Flip arc 1→3 (gives C3 plus sink, H=3) or 1→4 (near-transitive strong, H=5). In both cases the two one-apex deletions of the original are transitive triples, their intersection is a transitive pair, and the initial full class and chosen arc's direction agree. Yet the endpoint class differs. This is a non-loop counterexample at n4; n3 already separates a loop from a non-loop even with the same unmarked cards. Adding an arbitrary transitive source chain preserves all matching card classes and distinct endpoint classes, so the failure persists at every n≥4. Named relative ports, not just isomorphism types of the two deletions and overlap, carry the missing information.

## First overlap collisions and infinite amplification

An exact class census via orderly vertex extension and every physical flip computes, for each distinct non-loop endpoint class pair, the set of overlap classes. The histogram (#edges admitting j distinct overlap classes):
n=2: 0 edges, {}
n=3: 1 edges, {"1":1}
n=4: 5 edges, {"1":5}
n=5: 30 edges, {"1":30}
n=6: 290 edges, {"1":285,"2":5}
n=7: 4086 edges, {"1":4043,"2":43}
n=8: 91161 edges, {"1":90747,"2":405,"3":9}
Thus the first multiple-overlap edge occurs at n6: five edges already have both overlap types; at n8 nine edges have three types. Exact example at n6 in canonical ascending-outdegree/minimum lex bit mask convention (least significant bit first, lex i<j, bit1 means i→j): source 8264, target 8834, flip pairs (0,2) or (1,4). Both source and target strong. Their deleted overlap canonical masks are respectively 4 and0 on four vertices. The first overlap is strong; the second transitive. A literal source row mask list is reconstructible from 8264 using the definition above. Distinct endpoint set and deleted overlap canonical values were computed by comparing every candidate permutation inside sorted degree blocks. The same technique enumerates all unlabelled classes (each arises by extending some class of one smaller order).

For every n≥6, prefix both strong endpoints by the same arbitrary tournament A of order n−6 in ordered sum. The two flip witnesses persist in the final 6-site block; their overlap class types remain distinct because ordered SCC sequences are cancellative under adjoining the same prefix. The resulting endpoint class pair uniquely identifies A: final SCC is one of the two original distinct strong endpoints and can be removed. Thus at least t_(n−6) non-loop edges have multiple overlap types at order n. The first collision is not an isolated small-order accident. Since the total marked fiber counts are additive but simple edges overlap, neither uniform labeled transition multiplicity nor per-fiber Burnside alone resolves the simple quotient edge count.

Three archive lenses: [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [star-span vs Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd), [actual common deck overlap](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). In the peer's score-wedge and signed pair transfer, individual named marks likewise distinguish an observer's linear image from a physical unlabeled identification. This is an exact recursive marked-count solution and a proof of failure of the coarse recursion, not a Chan–Pak solution.

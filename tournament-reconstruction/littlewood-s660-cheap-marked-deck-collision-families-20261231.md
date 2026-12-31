# S660: first cheap marked-score collision and exponentially many strong collision boards

Source: [actual S660 derivative atlas](https://github.com/eliottcassidy2000/math/blob/b1566ea7f1e535bbf485655995a292c9cb7bd47a/04-computation/tournament_deck_derivative_s660.py). Literature clarification: the **full** score-associated deck for tournaments is the tournament restriction of Ramachandran's [1981 N-reconstruction conjecture](https://www.sciencedirect.com/science/article/pii/S0095895681800196); [N-reconstructibility of non-reconstructible digraphs](https://www.sciencedirect.com/science/article/pii/0012365X8390122X) resolves the Stockmeyer examples for that marked deck. We do not claim a counterexample to N-reconstruction. The observer studied below forgets the full card, retaining just its score histogram and the deleted score.

## First failure of the cheap marked-score repair among raw-deck collisions

For root v write its profile as (d(v), (o_j(v))_j), where o_j(v)=number of outgoing neighbors of parent score j. The score-marked card histogram is equivalent to this root profile given the parent histogram: the S659 exact balance formula x_j=prefix(c-a)+1[d<=j] gives the count of inneighbors with parent score j+1. Subtract these and the root itself from a_j to obtain outgoing counts, and reverse the balance to recover c. Hence this observer is strictly cheaper than the full score-associated deck.

At n=8 choose upper-row masks A=0x58a2a1a, B=0xee0a62a, with bit 1 denoting i→j on i<j. They are nonisomorphic and exact converses. Anti-isomorphism A→B has map [4,5,7,6,1,0,2,3]; literal 8! permutation check gives exactly one anti-isomorphism and zero isomorphisms. Both have score histogram 3^4,4^4 and H=645. For each parent, the eight root profiles (score, counts of outgoing score3 and score4 neighbors) are
(3,[1,2]), (3,[2,1]), (4,[2,2]), (4,[3,1]), each twice.
Thus same rooted score-profile multiset, equivalently same multiset of (card score histogram, deleted score).

They also have the same unmarked full deck. The following explicit certificate lists missing A site, missing B site, and an isomorphism map on the remaining A labels (−1 at the missing site):
[0,4,[-1,0,3,1,6,5,2,7]]
[1,5,[0,-1,2,1,6,4,7,3]]
[2,7,[3,5,-1,2,0,1,6,4]]
[3,6,[3,2,0,-1,1,7,5,4]]
[4,1,[3,2,0,6,-1,7,5,4]]
[5,0,[1,7,5,3,4,-1,2,6]]
[6,2,[4,0,3,1,6,5,-1,7]]
[7,3,[0,5,2,1,6,4,7,-1]]

Each map is a bijection on its named remaining sites and preserves every arc; all eight B missing sites appear exactly once. By ordinary subset incidence (each proper k-subset appears in 8-k of the cards), every induced k-deck for k<=7 agrees. Full score-associated decks differ, as the S659 census established. All raw-deck collisions at n<=7 separate by this cheaper observer (exact census from S659; check the four n6 collisions, plus n3,4,5; n7 has no raw-deck pair). Thus this is the first raw-deck collision unresolved by the cheap marked-histogram observer, not a failure of Ramachandran's full marked deck.

## Exponential strong family with common cheap marked deck, spectrum, Hamilton count and seven-deck

Fix k>=1. Take any ordered chain C of k founder blocks, each independently A or B. Between successive chain positions orient every cross-arc from earlier to later. Add two singleton sites x,y and orient C→x→y→C. All resulting tournaments are strong and have N=8k+2 sites.

Both founders are strong: a sink SCC would need at least four sites by min outdegree3; a source SCC at least four by min indegree3. If distinct, each must have size4, but a sink of size4 has mean full outdegree 3/2, incompatible with min3. Thus the SCCs of C are exactly its ordered founders. In the full board x has unique score1, y unique score8k, and every old vertex lies in [4,8k−3]. Any isomorphism preserves x,y, hence their complement C and its ordered SCC chain. Since A≄B, all 2^k sequences give distinct isomorphism classes (at least 2^{k-1} after converse merging).

**Marked histogram observer:** each vertex inside a position gets a fixed external degree increment determined by that position. Its outgoing counts into every other position are either all or none, with each other position having common known shifted degree counts. Its internal profile has the same multiset for A and B. Thus the multiset of full rooted degree-neighborhood profiles ties across all 2^k boards, including x,y. By the balance equivalence above, the cheap score-marked card histogram deck ties.

**Hamilton and run counts:** A and B are converses, so their counts of ordered partitions into r nonempty directed paths agree for every r (reverse each path). For any fixed quotient orientation, a path cover in a substitution is given by macro words of maximal consecutive shore runs and an ordered path cover of each shore assigned to its runs. Therefore all unmarked ordered run counts, especially Hamilton paths, are identical under replacement of any founders by their converse. This applies to the expanded quotient on k+2 physical fiber positions (including x,y).

**All adjacency spectra:** stronger than the regular block-constant argument, valid also for these nonregular founders. Let D be block diagonal of the internal adjacency matrices and U the N×(k+2) matrix of shore indicators; K is the quotient adjacency matrix (diagonal zero). Then total adjacency is D+UKU^T. Over rational functions in z,
det(zI-D-UKU^T)=det(zI-D) det(I-K U^T(zI-D)^(-1)U).
The matrix U^T(zI-D)^(-1)U is diagonal, each entry 1^T(zI-A_i)^(-1)1. Replacing A_i by its transpose preserves both its characteristic polynomial and this scalar resolvent. A converse up to relabeling does likewise. Consequently the full characteristic polynomial of every constructed board agrees. No regularity of founders is needed in this resolvent argument.

**Small induced decks:** for each chosen subset of size at most7, the numbers chosen in the ordered positions determine the quotient orientation; internal induced-type distributions in each position are the same for A and B by their common seven-card deck. Summing over these allocations gives identical induced decks through7 in all constructed boards.

Thus all these scalar and cheap marked registers still admit exp(Ω(N)) nonisomorphic strong boards. We do not claim that the full (N-1)-deck or full score-associated deck of the inflated boards ties.

Three archive lenses: [transpose collision](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138), [two-port run partition](https://github.com/eliottcassidy2000/math/commit/8cf69ac9be3d05b4a80f8342a5a5f4ab2df5b2b6), [marked cycle support](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391). Compare the [recursive DRT15 full marked-run collision](https://github.com/eliottcassidy2000/each-problem/commit/59502977fa283a693a345bd565bf4d50a803c742); this nonregular founder has a different observer and elementary resolvent argument. The cheap score-card histogram, not the full card iso type, is the precise missing data.
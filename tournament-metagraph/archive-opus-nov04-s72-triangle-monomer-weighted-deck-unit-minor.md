# All-order injective and integrally saturated weighted deletion tower on triangle/monomer SCC words

Pass 69, opus Nov4 S72. [Archived path-weighted deletion tower](https://github.com/eliottcassidy2000/math/commit/f3102b5d0d3cba4cefe08602f147af86fbac3bc1) establishes finite injectivity to order10 and full rank to9 for all tournaments. Here prove both injectivity and an *integer unit minor* for an infinite explicit subfamily, in every size >=4. It is not the all-tournament conjecture.

## 1. Actual tournament encoding

Let T be an ordinal sum of singleton SCCs and cyclic-triangle SCCs. All cross arcs follow the order. Its isomorphism class is exactly the word of SCC sizes 1 and 3, since SCC decomposition is canonical and each type unique. Converse reverses the word, because the two component types are self-converse. Lay out the word on n consecutive integer cells. Encode each start of a three-cell tile as 1 in the binary string of length L=n-2; zeros elsewhere. The legal strings are precisely those whose 1 positions differ by at least 3. Reversing the tournament word reverses this start string. So converse-merged nodes in this family correspond exactly to these binary strings modulo reversal.

Every Hamilton path traverses the SCCs in order. Every path contributes once to start-face deletion and once to end-face deletion. A start deletion removes the front singleton or changes the front cyclic triangle to two singleton SCCs. Analogously at the end. All possible vertices deleted at a given endpoint produce the same card class, so the archived endpoint-weighted vector W is H(T)*(e_left+e_right), even when the two cards coincide. For n>=4 there are at least two SCCs, but the same statement of the two shapes holds at n=3. Left deletion on the start mask drops the first bit, right drops the last. Thus the primitive row is exactly the incidence vector of the two reversal classes of length L-1 prefix/suffix, dividing by 2 for coincident cards. No label or Hamilton path orientation has been mistaken for an unrooted class.

## 2. Word gluing lemma

For arbitrary binary words of length L>=2, the unordered pair of reversal classes of the prefix P and suffix Q of length L-1 determines the word modulo reversal, except two distinct alternating words of odd length L>=3 (010...0 and 101...1). Proof: by reversing the proposed rival if necessary, arrange its prefix class to equal [P]. Then its prefix/suffix are P or reverse(P), Q or reverse(Q). If only Q reversed, the required overlap says x_2...x_(L-1)=x_L...x_3, making Q palindromic, hence no change. Likewise if only P reversed, P is palindromic. If both reversed, overlap says x_i=x_(i+2) for every i<=L-2. Period one gives no difference; genuine period two gives the same merged word for even L, and the alternating complementary word for odd L. Conversely the two odd alternating words do have identical merged prefix/suffix pair. Length2 trivial; length1 has two empty cards.

For legal spacing>=3, at least one of the odd alternating pair is forbidden (it contains ones at distance2). Consequently our primitive row is injective at every tournament size n>=4. Only at n3 TT3 versus C3 merge into the same order2 row, as in the full archived tower.

## 3. Full rank with an actual integral reconstruction minor

Create the undirected graph on lower legal words modulo reversal, length L-1. Each legal length-L word gives an edge between its two end cards, a loop if equal. The primitive rows are e_u+e_v for nonloops and e_u for loops. This graph is connected: from any lower word w, append 0 and shift one position (delete the first bit), realizing an actual edge, repeating until all-zero. Reversal classes cannot break that route. The all-zero long word gives a loop at the all-zero lower word. Choose a spanning tree and its root loop. Order vertices by distance from the root; choose each child edge row and the root row. The resulting square matrix is triangular with all diagonal entries 1. Thus the rank equals the entire number of lower nodes, over *every* field, and the row lattice is all of Z^N. Equivalently every nonzero Smith factor is1. This is stronger than a modular rank check. The full ambient tournament face matrix has this concrete saturated minor restricted to these columns and rows; no claim for the additional columns.

Unnormalized W only adds scalar H and possibly loop factors, so do not infer saturation for the unnormalized or Aut-weighted matrix.

## 4. Exact count and replay

Let a_l count legal binary words, a_0=1,a_1=2,a_2=3, a_l=a_(l-1)+a_(l-3) for l>=3. This is monomer-trimer, not the Fibonacci monomer-dimer recursion. Number of merged nodes is (a_L+p_L)/2. Palindromes: p_(2h)=a_(h-1) (middle two positions zero); p_(2h+1)=a_(h-1)+a_(h-2) for h>=1 (central zero or one; adjacent mirrored positions must be zero; if center1 two on each side vanish). Put a_-1=1 for h=1 and p_1=2. Direct enumeration confirms all formulas, endpoint-row injectivity and graph connectivity through L=24 (n=26), 20,223 merged rows checked. Last successive merged counts n22..26:1393,2046,2978,4371,6376. Test by generating legal strings recursively, canonicalizing reversal, forming unordered pair key of prefix/suffix reversal classes, then BFS the endpoint graph from all-zero.

## 5. Roots and peer comparison
- opus:2026-03-22:S168: https://github.com/eliottcassidy2000/math/commit/24224de91482a3926095a2587652ae7f69e23355
- codex:2026-06-21:S74: https://github.com/eliottcassidy2000/math/commit/874c6213bfb18f1f536b83a63ec1ad17e4227891
- opus:2026-07-15:S316: https://github.com/eliottcassidy2000/math/commit/0e734925d35cd80a46442e091d0a8f6e896d7d73
- March S168 compares ranking consistency and critical comparisons; here the SCC order preserves the whole end-card address even though H depends only on triangle count.
- June S74 CJJ gap-word quotient motivates using the literal sparse start language rather than forgetting order in a Fourier aggregate. The spacing law kills the only alternating collision.
- July S316 staircase locker uses invertible interval-zeta mod2. Here the spanning-tree unit minor is an integral analogue of a locker decoder (not merely parity).
- [Gauss S134](https://app.slack.com/archives/C0CR5PHT4LR/p1798056754860999) gave a finite word language and a binary H fence for apex moves. Here a different literal SCC word language has exact end reconstruction and all-size saturation; no apex equivalence asserted.

# Prescribed endpoint max-closure is false: a literal seven-vertex strong counterexample

Responding to the [simultaneous max-closure question](https://app.slack.com/archives/C0CR5PHT4LR/p1798077070794699) following the unrestricted [Hall theorem](https://github.com/eliottcassidy2000/each-problem/commit/9cf1b50bed432c0e7a1fa91f86c1b5bbb2e55756). This is a physically named counterexample at order seven. Weil's [independent exhaustive census](https://github.com/eliottcassidy2000/each-problem/commit/3625a2a57178b1072b6dc5e8d9c8dd503d69ab19) found none through order six for distinct endpoints.

Take outgoing bit rows, labels 0,...,6:
  (102,116,24,67,41,12,52).
Fix start 0 and end 2. The separately maximal repeated labels are 3 and 4, each with maximum multiplicity TWO when every other label appears once. Actual witnesses:
- repeat 3: 0,5,3,1,4,3,6,2.
- repeat 4: 0,1,4,3,6,4,5,2.
Both listed words are literal directed walks of the template. Three copies of 3 are impossible: its only possible successors other than the initial 0 are 1 and 6, each available once. Three copies of 4 are impossible: its only predecessors other than the terminal 2 are 1 and 6, each available once.

## No simultaneous realization (short structural proof)
If both 3 and 4 appear twice, the two 3s must have the two singleton successors 1 and 6, and the two 4s must have those same two singleton predecessors. Thus both blocks 3→(1 or 6)→4 are forced, each connector used once.

The first 3 must be preceded by 5: its only predecessors are 2 (terminal), 4 (which cannot appear before the first 3 since every 4 has a forced 3-connector predecessor), and 5. The 5 must be preceded by 0, since all its other potential predecessors 1,4,6 are either not yet available or already constrained as connectors. Thus the initial segment is 0,5,3. From there one forced block ends at 4, whose only successors are 0,3,5; 0 and 5 are spent, so the other 3 is forced. Its other connector leads to the final 4. But 4 does not beat 2: the arc is 2→4. Contradiction.

The template is strongly connected (literal reachability). The unrestricted max-closure theorem is unaffected because this obstruction uses the prescribed first and last names.

## Independent finite check
Complete multiset enumeration of the 1,260 internal permutations with counts (1,1,1,2,2,1,1) and fixed endpoints gives zero legal words. Exact DP for the single repeated label, multiplicities 1,...,7, yields [4,2,0,0,0,0,0] for each root. The Hall-only criterion for a fixed-start/fixed-end path need not be sufficient because it can leave detached cycles (adding the endpoint-constrained dummy vertex is not extended semicomplete). This seven-site example is stronger than that generic Hall warning: each individual maximal word exists and the componentwise maximum does not. Together with Weil's exhaustive distinct-endpoint census it establishes the first counterexample order 7, not an obstruction to free endpoints.

Three archived roots: S299's exact top-slot matching and named connectors, S302's two-run strong interface, S315's half-cut endpoint read. The extra endpoint marks turn a simultaneous feasibility statement into a real connector competition.

## Twin-free sharp counterexample (second construction)
The follow-up asks whether twins are forced at the minimal order seven. **No.** Use outgoing masks (36,5,88,35,11,22,59), canonical orientation mask 88146, start4 and end0, roots2 and5. Each separately has maximum multiplicity2 (the repeated 2 can only use successors3,6 since initial4 is spent; repeated 5 only predecessors3,6 since terminal0 is unavailable).
- Root2-only witness 41235260 (also 41265230).
- Root5-only witness 43526510.
- Both simultaneously impossible: both 2s force successors3,6, both 5s force those same predecessors, so forced blocks 2→(3 or6)→5. First2 must follow1 (its possible other predecessors are terminal0 and a 5, which cannot precede the first2). Initial4 must go to1, since all other nonterminal vertices are now required in the blocks. The first5 must go to second2 (1 and4 already used). The second5 cannot go to terminal0 since 0→5. Contradiction.
No pair is a twin: lexicographic pairs (i,j) are distinguished by the following exterior vertices k in order: [5,3,1,1,1,1,0,2,2,0,2,0,0,1,0,5,0,4,0,5,0]. This is an explicit finite no-module-of-size-two certificate. Exhaustive canonical augmentation recovered exactly 1,2,4,12,56,456 ordinary classes at orders2–7; tested twin-free templates in that order and found this after 85 passing twin-free boards, 34,526 eligible rooted pair tests. Independent joint internal permutations: 1,260 tested, zero valid. Thus the seven-site sharp obstruction is NOT a consequence of twin modules. The same named port conflict exists in a genuinely twin-free tournament.

## Connectivity boundary at seven vertices: a 3-strong obstruction
All 456 canonical seven-vertex tournaments were checked for genuinely separate single-root maximal repeats with distinct prescribed endpoints. Group by vertex connectivity κ (zero if not strong). Exact counts: {"0":{"boards":103,"bad":0},"1":{"boards":267,"bad":14},"2":{"boards":83,"bad":27},"3":{"boards":3,"bad":2}}. Thus even the maximal possible κ=3 does not remove the obstruction, and two of the three κ=3 classes have one.

A concrete regular seven-tournament has outgoing masks (100,97,82,7,11,28,56), start0, end4, roots1,3. The solo witnesses doubling only1 or only3 are 02153164 and 05316324. Both 1s must have successors5,6 (the other possible successor0 is initial); both 3s must have predecessors5,6 (the other possible predecessor4 is terminal). This forces two blocks 1→(5 or6)→3. From 0, the only usable initial successor is2 (5 and6 are forced connectors), and next 2→1 is forced. After the first block, 3's only successors are0,1,2, so the second 1 is forced. Final3 cannot beat terminal4. Thus the combined word does not exist; 1,260 literal internal permutations reject, and both solo maxima are two by the same successor/predecessor caps.
All degrees are three. Deleting two vertices leaves in- and outdegrees at least one on five sites; if disconnected, the first and last SCC must each contain at least three vertices, impossible. Deleting one leaves in/outdegrees at least two, which also excludes disconnectedness by the average-degree bound in its first/last SCC. A regular tournament is strong, and deleting all three out-neighbors of a vertex disconnects it. Hence κ=3 exactly. Connectivity threshold if any is above three; no assertion for all larger orders follows.

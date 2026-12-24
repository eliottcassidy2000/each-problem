# Six maximum-H classes at order eight and their exact Paley-repair distances

Transfer 294/5413, actual index 30, [Opus S10](https://github.com/eliottcassidy2000/math/commit/1fe24bf02b2d70da85c121fb9c72d352e63b39f9). The archived H=661 specimen is real, but the maximum has six nonisomorphic representatives, not just the archived self-converse one. Its distance to a Paley deletion is atypical.

## Exact census

Canonical masks use ascending score vertex order, then minimum unsigned mask over permutations within tied score classes; bit k of the lexicographic pair list i<j is 1 iff i→j. Enumerate all one-site extensions starting from the singleton, canonicalizing each by that rule. The class counts 1,1,2,4,12,56,456,6880 provide independent completeness controls. Endpoint subset DP gives every H and marked deletion card. The maximum is 661, achieved by precisely six classes, each rigid. Two are self-converse and two pairs are exchanged by converse. All are near-regular. Consequently there are 6·8!=241920 labelled maximizers.

| mask | converse | c3,c5,c7 | disjoint 3+3,3+5 | min flips to P7 deletion | named deletion counts |
|---|---|---|---|---|---|
| 17086562 | 17086562 | 20,68,98 | 40,32 | 3 | 133,131,151,151,151,151,131,133 |
| 17110116 | 17110116 | 20,80,110 | 34,26 | 1 | 141,137,153,159,159,153,137,141 |
| 17641953 | 17896273 | 20,78,106 | 35,28 | 1 | 145,159,151,129,159,159,131,135 |
| 17896273 | 17641953 | 20,78,106 | 35,28 | 1 | 131,135,159,159,159,151,129,145 |
| 17371496 | 8795234 | 20,83,113 | 32,25 | 1 | 127,153,151,159,159,159,139,141 |
| 8795234 | 17371496 | 20,83,113 | 32,25 | 1 | 141,139,159,159,159,151,153,127 |

All six I(Omega,x) are degree two: I=1+(c3+c5+c7)x+(d33+d35)x². Four distinct polynomials yield H=661:
* 1+186x+72x², 1+210x+60x², 1+204x+63x², 1+216x+57x².
The archives counted one cycle per support: the full actual cycle count differs. All six have 20 triangles but the longer cycles and disjoint-pair counts compensate exactly at x=2. The two paired classes necessarily have the same polynomial.

The induced maximum level flip metagraph has four components: a loop of multiplicity 1 on 17086562, the completely isolated 17110116, the pair 17641953–17896273 (one flip each way), and the pair 17371496–8795234 (two flips each way). The loop reverses twins and is not an automorphism of the oriented board. No edge connects distinct converse-orbits.

## Paley proximity

Exactly five maximizers are one arc from a P7 extension. Their eight individual distances (minimum over all 7! assignments on each deletion card) are:
* 17086562: (3,4,5,4,5,4,4,3)
* 17110116: (4,3,3,1,1,3,3,4)
* 17641953: (3,3,4,3,1,2,3,3)
* 17896273: (3,3,2,1,3,4,3,3)
* 17371496: (5,2,3,1,2,1,4,3)
* 8795234: (3,4,2,1,1,3,2,5)

Among these one-flip repairs there are exactly two target classes (16847976 and 1193058), both H=657, rigid, non-self-converse; they are not the self-converse twin extension of [pass 292](https://github.com/eliottcassidy2000/each-problem/commit/42f05e5c90b2a84b60033e3433d5b3b899d44a16). The edge census is:
* 17086562: none
* 17110116: flip 04 -> 16847976, Paley deletion 3; flip 37 -> 1193058, Paley deletion 4
* 17641953: flip 37 -> 1193058, Paley deletion 4
* 17896273: flip 16 -> 16847976, Paley deletion 3
* 17371496: flip 15 -> 16847976, Paley deletion 3; flip 34 -> 1193058, Paley deletion 5
* 8795234: flip 24 -> 16847976, Paley deletion 3; flip 36 -> 1193058, Paley deletion 4

The historically used T661 rows (0/1 strings) are 00001110,10000101,11000011,11100001,01110000,00111000,01011100,10001110. Its exact deletion H deck is (151,151,131,133,133,131,151,151), not the archived weighted-load deck. Its Paley distances in this labeling are (4,5,4,3,3,4,5,4). Two shortest 3-arc masks reach H657 with a Paley deletion: {57,04,02} and {57,37,02}. Flipping 57, then 02, then 04 gives H values 661,657,661,657. The initial H661 board has only one H-neutral arc, 07, which exchanges the twins. The next highest neighbor H is 657 (four choices), so the best bottleneck on a path to Paley-deletion territory is exactly 657; initial neutral twin swaps cannot escape this ceiling.

## Replay recipe
1. For every canonical mask n, extend all 2^n ways; sort score blocks and enumerate all within-block permutations, keep minimum lex pair mask. Canonical equality is iff isomorphism since every isomorphism preserves scores. This covers all (n+1)-classes by deleting the last site.
2. h[{v},v]=1; h[S∪{w},w]+=h[S,v] for v→w. Sum endpoints to obtain H(S), for all S. Retain H(V)=661 and mark the maximum over the entire census.
3. Enumerate all permutations for Aut and anti-Aut. Enumerate cycle paths from their smallest site (no repeated vertices), count closed odd cycles, form all unordered disjoint pairs by support bit mask.
4. For each deletion, enumerate all 7! site permutations and compare all 21 arcs to the fixed QR(7) table. Count minimal mismatches. Independently detect P7 in all single-flip boards by regular scores 3 and common outdegree 1 for every pair of remaining vertices. Canonicalize all 28 neighbors to form the level metagraph.
5. Check all eight vertices against every orientation of the fixed QR table (6×8×5040 permutations), and all 168 one-arc neighbors. The two repaired target classes also have H computed independently by subset DP.

Archive connections: [Paley maximizer S10](https://github.com/eliottcassidy2000/math/commit/1fe24bf02b2d70da85c121fb9c72d352e63b39f9), [flip-rank criticality](https://github.com/eliottcassidy2000/math/commit/2fb49f36b6b176316215a00c54f43a447d417e76), [Hamilton ranking versus Fibonacci product](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a). Peer [three deletion moments](https://github.com/eliottcassidy2000/each-problem/commit/3296942313686ca8690ea79e672b129076eb44d5) separates perfectness at n7; here the entire deletion deck differs between the two self-converse maximum classes. This separates rare extremal degeneracy from the uniform Walsh limit, and makes no general Paley maximizer assertion.

# Independent low-height strong recursion certificate for self-converse spectrum through 73

This independently verifies [the peer's Busch-cutoff anti-involution census](https://github.com/eliottcassidy2000/each-problem/commit/1725ce623516ad31b3859b264b0446eb4c8d1b37) without relying on the cited external lower bound or enumerating anti-involution masks. The proof uses strong deletion and monotonicity instead.

Every Hamilton path in an induced tournament extends to at least one Hamilton path upon adding one vertex: if the new vertex beats the first, prepend; if the last beats it, append; otherwise the path starts with a vertex beating the new one and ends with a vertex beaten by it, so some consecutive pair straddles those signs and admits insertion. Distinct paths have disjoint extension sets since deleting the added vertex recovers the old path. Hence H never decreases on vertex addition. The [strong cycle-extension argument](https://github.com/eliottcassidy2000/proven-conjectures/commit/a760f408f448a0a4a6df5a8a4042d1b49311812a) implies each strong n≥4 has a strongly connected (n−1)-card. Thus recursively retain only strong T with H≤73, extend by every nonempty proper new out-neighbor mask, and discard anything above73. Canonicalize under degree-sorted permutations, compute H by subset DP. This retains every relevant strong class and proves the cutoff as soon as a level is empty.

```
n,retained strong classes,self-converse among them,mixed extensions,next min H
3,1,1,6,5
4,1,1,14,9
5,6,6,180,15
6,35,9,2170,25
7,111,19,13986,45
8,53,5,13462,75
9,0,0,-,-
```

No order9 or larger strong tournament has H≤73. Indeed the last mixed extension bank has minimum75; any larger strong board contains a strong 9-card by repeated deletion. Testing converse by canonicalizing all reversed arcs, the strong self-converse heights together with singleton1 are 1,3,5,9,11,13,15,17,25,27,29,31,33,37,41,45,49,51,57,61,65,67,69,71,73. At H63 the only two strong masks at any order are the order8 distinct converse pair:
0001000001000000000000001000
0001000000000000001000011000.
A self-converse tournament has SCCs paired in reverse order by an anti-isomorphism, so H is a square multiplied by the H of a central self-converse strong SCC, or 1 for no nontrivial central SCC. At H≤73 only square multipliers 1,9,25 are attainable (the paired factor H≤sqrt73 can only be1,3,5 because H7 is excluded). All those products can be realized via ordered SCC sums. This exactly reproduces the peer's excluded values 7,19,21,23,35,39,43,47,53,55,59,63, including globally no self-converse H63. Ordinary H63 is realized by the displayed pair.

Positive witnesses (lexicographic score-sorted upper-triangle strings with 1 meaning smaller→larger):
```
1,1,(singleton)
3,3,010
5,4,001000
9,5,0001000000
13,5,0010001000
15,5,0001010000
11,5,0010010001
17,6,000010000000000
33,6,000100001000000
37,6,000010010000000
41,6,000110001000000
29,6,010000010100010
45,6,010010010100010
51,7,000001000000100000000
49,7,010000100001010010001
67,7,100000001100100000101
25,7,001000000000000001000
31,7,000100000000100000010
69,7,001000000100000001000
71,7,100000011000100010101
65,7,010000000100100000010
27,7,010000000000100000010
61,7,010000010001000110010
73,8,0010000010000000000010010001
57,8,0100000000000100001000100010
```
The additional independent explicit anti-involution enumeration at n9 (2^20=1,048,576 orientation orbits, of which 1,015,168 strong) found no H<64; it is redundant given the strong H-cutoff above. No claim about unrestricted higher self-converse heights beyond this certified range.

Credits: independent peer proofs of the exclusion by Busch cutoff and anti-involution orbit enumeration already preceded this result. This supplies an alternate finite monotonicity certificate.

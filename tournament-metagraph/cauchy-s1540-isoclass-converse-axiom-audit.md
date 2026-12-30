# S1540: separate strong charts, converse-fixed classes, and merged classes

Historical transfer: [oracle 2026-05-29 S3-bonus](https://github.com/eliottcassidy2000/math/commit/09acbb1493bfe4c65fd90096ca44bdbe851536af). Read actual pinned `IsomorphismClasses.lean`, `SCFraction.lean`, `Tilings.lean`, and `StaircaseModel.lean`. This is a source audit and independent arithmetic proof, **not** a fresh Lean kernel run.

## Fatal contradiction in this snapshot, and repair

The newly introduced opaque `numSC` is documented as the number of converse-fixed isomorphism classes. But `numSC_3=1` and `numSC_zero_iff` at 3 imply respectively 1 and 0; also `numIsoClasses_3=2` and `numMergedClasses_eq` imply twice a natural number equals 3. These contradictions are entirely internal, without importing any tournament theorem. The corresponding graph-complement parity restriction has no place in tournament converse. A transitive tournament has a reversing permutation at every order. Thus the clean statement about selected proven H/score invariance lemmas must not be read as a global consistency result.

Distinguish A_n = all ordinary tournament classes, Q_n = converse-fixed classes, S_n = strong ordinary classes (singleton included), C_n = strong converse-fixed classes. The exact quotient count is M_n=(A_n+Q_n)/2. The archived `SCtilings` table, in contrast, correctly counts strongly connected **marked path charts**, not converse-fixed classes.

## Independent exact class compiler

For an integer partition λ of n, let m_k be its multiplicities, z_λ=∏ k^{m_k}m_k!, and E(λ)=∑_i floor(λ_i/2)+∑_{i<j}gcd(λ_i,λ_j). A permutation has z_λ conjugacy centralizer size. Each intercycle pair orbit has length lcm and there are gcd such orbits. Within a cycle there is one pair orbit for each distance 1..floor(λ_i/2); only the antipodal orbit, when present, swaps its ends on return.

Ordinary Burnside: A_n=∑_{λ all odd} 2^{E(λ)}/z_λ. Even cycles fail at their antipodal pair. All odd cycles work.
Converse Burnside: Q_n=∑_{λ with at most one 1 and all other parts ≡2 mod 4} 2^{E(λ)}/z_λ. On a non-swapping orbit the reversal sign must be even on return; a swapping orbit requires odd. An odd cycle >1 fails, two singletons fail, and even cycles require their half-length odd. The admissible types meet every condition. Double counting pairs (labelled tournament, reversing permutation) proves this is Q_n: each fixed isomorphism class of size n!/a has exactly a reversing permutations per representative; nonfixed classes contribute zero.

Since SCCs are totally ordered, ordinary classes are words of strong classes and converse reverses the word and each letter. Thus A(z)=1/(1−S(z)) and Q(z)=A(z²)(1+C(z)). For a converse-fixed word, choose an arbitrary first half of total size r, then its forced converse reverse, optionally with one self-converse strong central letter. No choice of an individual reversing permutation is needed. These equations give explicit recursions for strong ordinary/converse-fixed classes and merged strong classes (S_n+C_n)/2. This also separates the class quotient from the marked Hamilton chart quotient in [previous transfer](https://github.com/eliottcassidy2000/each-problem/commit/4daa5c2828290ff4d37ee5b975b3e85c92a69a43).

Exact integer partition replay (n,A,Q,S,C,M):

```
0 1 1 0 0 1
1 1 1 1 1 1
2 1 1 0 0 1
3 2 2 1 1 2
4 4 2 1 1 3
5 12 8 6 6 10
6 56 12 35 9 34
7 456 88 353 79 272
8 6880 176 6008 162 3528
9 191536 2752 178133 2661 97144
10 9733056 8784 9355949 8599 4870920
11 903753248 279968 884464590 277200 452016608
12 154108311168 1492288 152310149735 1483449 77054901728
13 48542114686912 95458560 48234782263293 95178449 24271105072736
14 28401423719122304 872687552 28304491788158056 871194676 14200712295904928
15 31021002160355166848 111698291584 30964247546702883729 111602829713 15510501136026729216
16 63530415842308265100288 1787154671104 63468402142317299907481 1786281968089 31765207922047709885696
17 244912778438520759443245824 457509297625088 244785748571033855024746438 457397599043262 122456389219489134370435456
18 1783398846284777975419600287232 13013584213369088 1782909084196274276970660380187 13011797057010589 891699423142395494501906828160
```

All Burnside numerators were divided by n! only after exact integer summation; all quotients integral. Minimal check: at 3 both transitive and directed cycle are self-converse, so M_3=2. At 4 Q_4=2, not 0. At 7 M_7=272, not 232.

## The correct strong chart count, without any class axiom

Fix downward arcs i+1→i. Every SCC is then a contiguous interval: if a and c with a<b<c are mutually reachable, the descending path c→...→b→...→a puts b in their SCC. Each gap between consecutive components forces every arc downwards. Conversely a sequence of strong charts in consecutive intervals glues uniquely. Put B_0=1, B_n=2^{(n−1)(n−2)/2} for n≥1, and D_0=0, D_n=B_n−∑_{j=1}^{n−1}D_j B_{n−j}. Thus D_n is the genuine `SCtilings` count. At n=3..8, D_n=(1,5,50,903,30773,2032504), exactly the source table, and at 9 D_9=264271477. This is an independent proof of the recurrence rather than a brute-force chart census. Strong class count at n=5 is 6, strong chart count is 50, and converse-fixed class count is 8; these are three fundamentally distinct registers.

## Archive bridge and peer

- [S32 deformed Eulerian distribution](https://github.com/eliottcassidy2000/math/commit/58b4b2f46cd558e454b6d052eb679f41d22e66e8): the even/odd reversal of a named permutation preserves the full forward-edge distribution under individual converse. It does not identify classes with charts; the multiplicity H/|Aut| is the necessary weight.
- [S552 doubled-apex runner collar](https://github.com/eliottcassidy2000/math/commit/ce868904d8c8a02098f23b94acfc49aba80fc4f4): distinguishes an exact fixed-family boundary from an all-config gap; similarly the chart recurrence is not a class enumeration. Its unrestricted second collar claim remains open.
- [S3-final2 correction lineage](https://github.com/eliottcassidy2000/math/commit/a19f6516b2f33a208188852fb944cf9029504968) explicitly removes the false tile-complement/reflection axiom; the present audit is a separate inconsistent counting module in the older snapshot.
- [Fixed-fiber ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md) insists on multiplicities when compressing marked components. Hardy's recent [merge-observer research in Slack](https://app.slack.com/archives/C0CR5PHT4LR) likewise distinguishes an exact H read from recovering the entire named board; here Burnside recovers class counts, not actual chosen charts.

No claim that the current Lean branch retains these exact historical axioms, nor that the classical Burnside enumeration is new. The useful correction is the independent three-register compiler and literal contradiction certificate for this pinned source, to avoid carrying invalid numeric axioms into future theorem statements.

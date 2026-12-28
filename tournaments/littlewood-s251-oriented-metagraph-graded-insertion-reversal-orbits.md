# S251: a two-color edge orbit law for the oriented-graph Hamming hierarchy

[Opus S251](https://github.com/eliottcassidy2000/math/commit/50cb1a2df81711fb86670712b9c945889f19530c) proposes the binary tournament / ternary oriented / binary digraph hierarchy. The oriented vertex counts there are incorrect, and edges of the quotient must distinguish actual edge orbits from the simple adjacency graph. Here is an exact all-order graded Burnside formula with separate insertion and reversal channels.

An oriented graph on n named sites chooses one of 0,+,- on each unordered pair. Relabeling may exchange + and - while fixing 0. Write a permutation cycle type as lambda=(d_1,...,d_c), z_lambda=prod_l l^(m_l)m_l!. Its orbits on unordered pairs are:
* between different vertex cycles of lengths a,b: gcd(a,b) orbits of length lcm(a,b), all untwisted;
* within a vertex cycle d: floor((d-1)/2) orbits of length d, all untwisted, plus one orbit of length d/2 if d even, twisted by endpoint swap.
A twisted pair orbit forces the absent arc state; each untwisted orbit has the three states with two present directions.

Define B_lambda(t) as the product of (1+2t^L) over the untwisted pair orbits of length L. Then the complete oriented isomorphism-class enumerator by arc count is O_n(t)=sum_(lambda partition n) B_lambda(t)/z_lambda. This follows by weighted Burnside since each pair orbit if present contributes exactly L arcs. In particular, u(lambda)=sum_i floor((d_i-1)/2)+sum_(i<j) gcd(d_i,d_j) gives B_lambda(1)=3^u. The archived values 10,66,792,25506 at n=3..6 are corrected to 7,42,582,21480.

## Two edge channels

Put k=n-2 and distinguish a pair. Edges in the ternary Hamming graph differ in exactly one pair-state. An insertion edge has a lower (absent) and higher (present) endpoint; that higher orientation uniquely names an ordered pair. Thus the stabilizer is S_k fixing both marked endpoints. A reversal edge has both directions and its edited unordered pair is only marked up to swap; the stabilizer is S_2 x S_k. In either case record the number of present arcs in all *unchanged* coordinates with t. For a permutation of the k unmarked vertices define

I_lambda(t)=B_lambda(t) prod_(d in lambda) (1+2t^d)^2

J_lambda(t)=B_lambda(t) prod_(d odd in lambda) (1+2t^(2d)) prod_(d even in lambda) (1+2t^d)^2.

The first gives both marked endpoint stars when the endpoints are fixed. For a marked endpoint swap, the two stars above an odd outsider cycle fuse into one orbit length 2d, whereas an even cycle leaves two orbits of length d. None of these cross orbits is twisted, since a marked and an unmarked endpoint cannot be interchanged. All unchanged outsider pairs contribute B_lambda.

Consequently the exact graded edge-orbit counts are

E_insert(n,t)=sum_(lambda partition k) I_lambda(t)/z_lambda,
E_reverse(n,t)=1/2 sum_(lambda partition k) [I_lambda(t)+J_lambda(t)]/z_lambda.

Insertion coefficients at t^r connect O-layer r to r+1; reversal coefficients connect r+1 to itself. The combined edge orbit polynomial is their sum. This counts edge orbits including loops and parallel edges of the quotient multigraph, NOT distinct edges of a simplified metagraph. Exact unweighted formulas use I=3^(u+2c), J=3^(u+c_odd+2c_even). Thus the reversal correction is precisely half of the endpoint-swap fixed board count; in particular E_insert/2 < E_reverse <= E_insert at every n>=2. Tournaments are recovered by taking the top reversal coefficient at t^(choose(n,2)-1), where all unchanged pair states are present. Twisted outsider orbits then vanish automatically, as they must for tournaments.

## Exact replay

Columns n, oriented vertices, insertion edge orbits, reversal edge orbits, total:
```
2 2 1 1 2
3 7 9 6 15
4 42 126 72 198
5 582 3411 1788 5199
6 21480 204552 103842 308394
7 2142288 29472660 14804964 44277624
8 575016219 10665473040 5340510522 16005983562
9 415939243032 9959035019058 4981857233004 14940892252062
10 816007449011040 24458809733808516 12231290830418190 36690100564226706
11 4374406209970747314 160343008833469094091 80175597751554457086 240518606585023551177
12 64539836938720749739356 2839415447125948922366202 1419731815654215889842942 4259147262780164812209144
```
Independent direct enumeration of every ternary board and every Hamming edge, canonically minimizing over all label permutations through n=4, agrees: (n,vertices,insertion,reversal)=(2,2,1,1),(3,7,9,6),(4,42,126,72). This literal check includes the reversal loop at n=2.

## Other structural corrections and next target

Deleting arcs cannot increase the number of vertex-disjoint directed odd cycles in a given graph. For loopless oriented graphs or general loopless digraphs every directed odd cycle still has at least three vertices; the packing ceiling floor(n/3) does not loosen with missing edges. Global arc reversal acts as an involution on any isomorphism-class set: its orbits have size one or two, not a third orbit type; partial symmetries describe additional marked substructures, not a third orbit length. In the ternary model the missing state is fixed by a label transposition, whereas a tournament has no fixed state in a twisted orbit. This is a literal signed permutation distinction, not a modular-curve identification. The homological assertions in the source require a precise path convention and independent proof; no universal H2 vanishing is asserted here.

Three archive lenses: [transpose collisions](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138), [orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [zero-loss flip census](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95). The peer [ternary defect interpolation](https://github.com/eliottcassidy2000/each-problem/commit/af05e6e2e9fc12ee0cb45ca8c8abb92bf7a9f32e) introduces actual 00/11 contact defects and keeps separate skew and symmetric modes: in this oriented hierarchy only 00 is allowed, and edge-rank grading exactly quantifies the geometric insertion/reversal distinction. The formula does not determine simple quotient adjacency or Hamilton-count coverage.

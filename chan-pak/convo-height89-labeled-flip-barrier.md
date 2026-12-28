# The complete labeled height-89 flip graph has a sharp four-unit connectivity barrier

Corpus C047, full range 18401–18800 of convo.md (SHA-256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674), fully read. The source gives the seven converse-merged height-89 classes and P3 union P3 union K1 metagraph. We retain the literal labels and all physical single-edge flips (not only free chords of a chosen Hamiltonian spine), and determine the minimum detour height that joins this entire fiber.

Use label order 1..7, lexicographic order of the 21 pairs, and bit 1 for a reversed edge relative to the transitive reference. A spine mask uses the 15 nonconsecutive pairs in lexicographic order, with consecutive edges fixed forward. The 14 ordinary representatives from the source are
146,381,150,317,154,349,308,438,314,342,338,378,458,1395.
Every one has H=89. Every labeled level-89 board is rigid, since its automorphism group acts freely on the 89 ordered Hamilton paths and its order divides 7!, so it cannot contain the prime 89. The 14 disjoint sets of 5040 relabelings give the archived full census 70560.

## Exact physical component types at zero extra height

Enumerate all single-edge flips of each of these 70560 labeled boards, accepting only another level-89 board. The complete decomposition is:

    5040 copies of P6,
    5040 copies of a square with two leaves on opposite corners,
    10080 isolated vertices.

There are 55440 flip edges. Explicit components, using ordinary representatives to describe sites:

    P6: 154—146—150—150—146—154;
    squared component: core 308—338—308—338—308,
                        one 342 leaf on each 338.
    Their converse copies give the other half.

The first displayed component has literal masks in path order
564,548,556,33324,33320,33336 and flips 16,15,45,14,16. Its label transport around the merged return is the transposition (45), the component stabilizer of order two. In the second component the four-cycle alternates flips 12,45 and its leaves are legal additional flips at the two 338 corners. The component containing full 308-spine mask 1192 has masks 1192,1193,33960,1449,33961,33964. Its component stabilizer is the double transposition (12)(45). These are invisible in the merged P3 shape alone.

## Sharp global height buffer

For b>=0, allow intermediate boards only when |H-89|<=b and consider all single physical flips. The smallest integer b for which EVERY labeled H=89 board belongs to the same connected component is exactly 4.

Exact census of only components containing at least one H=89 board:
   
    buffer b    # components     (total sites : H=89 sites)
       0            10080               6 : 6
                    10080               1 : 1
       2                2           25200 : 15120
                     1680              42 : 24
       4                1          176400 : 70560
       6                1          226800 : 70560

Odd counts imply integer budgets 1 and 3 give the same graphs as 0 and 2. Thus a buffer of two does not suffice; four suffices with no relabeling allowed. At buffer two, each 42-site component has seven ordinary classes, six boards of each. Its component stabilizer is S3 acting on labels 3,4,5 with the sign action on labels 1,2 (fixing 6,7); e.g. generators (345) and (12)(45). The two large components at b=2 each contain five complete ordinary classes and have full S7 component stabilizer. At b=4 the component stabilizer is full S7 and all fourteen original classes (including converse) meet. This rigorously distinguishes class adjacency and physical movement.

For a concrete first bridge, start at full mask 548 (spine 146), and flip the following labeled edges:

    edge       height       full mask
    start        89               548
    67           91           1049124
    27           93           1050148
    25           89           1050404    (isolated merged class 458)
    45           91           1083172
    57           89           1607460    (merged class 338)

A two-flip bridge through height 91 already joins the second ternary class to the isolated class; the first ternary component needs the 93 or 85 shelf to join globally. The above is a five-step literal bridge, not a class relabeling.

## Complete reproducible census algorithm

Every tournament has a directed Hamilton path (insert a vertex into an existing path at the first vertex it beats, with endpoint insertion as needed). Hence enumerating the 2^15 fixed-spine assignments hits every isomorphism class. For a board let E_ij be its orientation matrix. The DP f(S,j)=sum_{i in S minus j, i->j} f(S minus j,i), f({j},j)=1 counts all ordered Hamilton paths exactly. Apply it to the fixed-spine assignments, keep H in [83,95], then fill the orbit under all 7! vertex permutations as a dictionary from full labeled mask to class/height. It produces 4490 spine assignments and 50 ordinary classes (252000 distinct labeled boards), with class heights and multiplicities
83:7,85:1,87:1,89:14,91:15,93:7,95:5.
Finally ordinary breadth-first search with mask XOR (1 << edge_index) gives both the labeled component table and the class graph after quotienting. These are all finite exact integer checks; no heuristic sampling.

Minimal pseudocode with enough conventions for an independent implementation:

    E = lex_combinations(range(7),2)
    F = [index for pair if second-first>1]
    G = all permutations of range(7)
    lookup = empty map
    for spine in range(1<<15):
        full = sum((spine>>i & 1)<<F[i] for i in range(15))
        h = exact_subset_path_DP(full)
        if abs(h-89)>6: continue
        if full in lookup: continue
        class_id = new_class(h)
        for p in G:
            # Map original pair (i,j) to sorted(p[i],p[j]).
            # Its new reversal bit is old_bit XOR [p[i]>p[j]].
            lookup[relabel(full,p)] = (class_id,h)
    for b in [0,2,4,6]:
        unseen = {mask in lookup : abs(height(mask)-89)<=b}
        while unseen nonempty:
            BFS with neighbors mask XOR 1<<i for i=0..20, restricted to unseen
            record number of sites and height-89 sites if at least one
    # component stabilizer: scan p in G with relabel(seed,p) in seed_component.

This is precisely the order-seven chart and mask convention used for the computed witness; a relabeling cannot be mistaken for an edge flip.

## Archive bridges

- [Order-seven 89 spectrum census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/n7_deep_spectrum_89.out): the physical components refine its scalar height bucket exactly.
- [Signed Fibonacci 89/11 reframe](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/signed_89_11_curvature_moore_layers_20261208.md): conjugacy with an extra sign must be marked; the order-two versus S3 versus S7 label stabilizers here are an analogous actual transport classification, not an equality of the two dynamics.
- [Catalan 8/9 black-line bundle switch](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/metagraph_catalan_89_switch_20261201/README.md): stay/switch multiplicities control physical two-step returns, so one cannot infer labeled connectivity from the merged line counts.
- Peer Hadamard's strong converse lift (https://app.slack.com/archives/C0CR5PHT4LR/p1798449274768089) has an exact stabilization jump in its anti-involutions. Here a height allowance of two units changes the named relabeling stabilizer, and a four-unit allowance restores the entire S7 action. This is a concrete arrangement result at height 89, not a universal bounded-buffer theorem.

Next: find whether analogous bounded-height flip connectivity at larger orders can be controlled or used in the Chan–Pak construction of all odd heights. The finite proof here does not establish that larger fibers have the same barrier, does not prove 63 realizable at order seven, and does not establish unrestricted Chan–Pak or Collatz convergence.

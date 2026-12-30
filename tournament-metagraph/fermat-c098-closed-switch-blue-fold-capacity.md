# C098 / mail transfer — independent closed switches, universal seven-faces and the blue-fold capacity

Source: owner-supplied conversation F0D0483V8P9, checksum d581282c, 1,147,554 UTF-16 code units. Actual manifest C098=[977542,989528), read in full. Correction to the earlier C097 receipt: the actual C097 range was [970205,977542); the earlier read extending to 982168 covered it fully **plus** the initial 4626 units of C098. This does not change C097's proof. C098 covers the quantitative abc conditional, the 3,7,31 factorial roots, Chan–Pak's marked valuation, blue odd/even tower and strong-core distinction. Integrates the publicly posted [optimal seven-face atlas](https://github.com/eliottcassidy2000/each-problem/commit/62deb65e24c160acc28a84266a2f9bc772c24f56), [closed face cut theorem](https://github.com/eliottcassidy2000/each-problem/commit/4d91c02539c5bcf856eadb361e56fcd61d86f90a), and [AP/V* nonlocal threshold theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/117a0281a37719d60fbf6816d58f412cbea67d2d), read at the exact commits. These are different quantifiers: universal fixed faces hit all unlabeled tournament classes; fixed-score capacity demands a completion for every physical input; closed-switch capacity keeps the partial orientation itself transitive for every setting.

## 1. Exact independent closed switch theorem

Let P be a partial orientation with a specified set of comparable unordered pairs. Some oriented comparisons are allowed to vary independently, while the other comparisons, and which pairs are absent, are fixed. Every assignment is transitively closed iff:

* the varying edges are a matching;
* in one member of the cube, the endpoints of every variable edge have identical comparisons to every vertex outside that pair, including the absent comparison status (comparable twins);
* that member is a strict partial order.

Necessity: two incident independently variable edges can be oriented into a directed two-step path. Its shortcut is either absent, fixed in one direction (the reverse path then fails), or independently variable (choose its opposite). Therefore variable edges are disjoint. If a~b is variable and a→z is fixed, orient b→a; closure forces b→z. The same argument for incoming and reverse comparisons, and absence, forces identical exterior relations. No other comparison at a,b to z can be variable by the matching condition. Sufficiency: contract each variable pair. The inherited comparisons form a strict partial order between the blocks. Expanding each pair to its arbitrarily chosen two-element chain preserves closure. The variable orientations are related by independent pair transpositions of the labels, so all settings are isomorphic.

The largest dimension (independent closed switches) is floor(N/2). A disjoint matching attains it. If one also requires every orientation to extend to one fixed near-regular score vector, the same dimension holds for N≥3, while N=2 has dimension zero. For odd N, use a maximum matching within the two saturation cliques from [fixed-score cut capacity](https://github.com/eliottcassidy2000/each-problem/commit/fd574f0227e14942fb98b3ea3bf4b035bd0da609) (clique sizes consecutive, total odd). For even N=2m with even m, use within the two score shores. If m≥3 is odd, take any perfect matching: for a cut S use a=min(|S|,N-|S|)≤m; its marked cut has at most a edges, while the near-regular cut capacity is at least a(N−a−1)/2≥a. N=4 is the even-m case. Thus fixing the actual score and requiring all partial orientations closed reduces the quadratic literal-bit capacity to a linear one.

If a baseline P is a universal fixed face, every member of such a switch cube remains universal since the pair transpositions give isomorphic P. A disjoint matching is universal (it embeds into every tournament by choosing disjoint pairs and labeling each pair by its orientation). This switch dimension is NOT the number of arbitrary free edges in a universal face. With fixed extra partial arrows F and variable matching H, fixed scores d are possible for every assignment exactly when, for every S, e_F(S,S^c)+|δ_H(S)|≤b(S) and e_F(S^c,S)+|δ_H(S)|≤c(S)−b(S) in the notation of the fixed-score cut theorem. The same edge-tail Hall proof applies. In particular if d is unchanged by all twin transpositions, it suffices to find one physical completion.

### Seven-site exact universal closed spectrum

For 7 sites, universality and closure force ≤6 comparisons by the public Paley/carousel theorem. Our independent full orbit intersection considers **all** 30,234 all-forward transitively closed masks with at most seven comparisons, not merely subfaces of the optimal nine-mask bank. Intersecting with all 456 labeled tournament orbits leaves 8,772 all-forward masks. Canonicalization under relabeling yields the following numbers of isomorphism classes, by comparable-pair count e and maximum switch dimension k:

| e | k=0 | k=1 | k=2 | k=3 |
|---:|---:|---:|---:|---:|
|0|1|0|0|0|
|1|0|1|0|0|
|2|2|0|1|0|
|3|3|3|0|1|
|4|7|5|3|0|
|5|8|8|2|1|
|6|0|4|3|0|

There are seven optimal closed types of six comparisons; **all are switchable, four of dimension one and three of dimension two**. Canonical masks in the same lex upper-triangle convention:
- dimension 1: 2520, 37418, 39448, 39472;
- dimension 2: 39441, 39464, 41824.
The sole five-comparison, three-switch type is 39456, a 3-chain and two disjoint 2-chains. The full 15-dimensional ordinary universal face at six fixed comparisons is different from these internal switch dimensions.

The tradeoff at k=3 has a short analytic proof: with three variable twin pairs plus singleton, any quotient relation between two twin pairs would force a transitive four-subtournament. Paley7 has none, since two vertices in a transitive four would have two common out-neighbors. Hence every additional comparison involves the singleton. Relations on both sides of the singleton would force a pair-to-pair relation by closure. Two comparable pairs on the same side would require ≥4 incoming or outgoing arcs at the singleton, impossible in the regular Paley host. So at most one pair is comparable to the singleton, and e≤3+2=5; equality is precisely the stated 3-chain plus two pairs. This is universal since every tournament on ≥4 vertices contains a transitive triple. Two disjoint transitive triples similarly embed into every seven-site tournament (after removing one, four remain), giving the six-comparison two-switch witness 39441. This explains the linear-versus-quadratic constraint rather than forcing symmetry on the asymmetric nine-fixed universal masks.

### Independent exhaustive replay pseudocode
Use the 21 edge lexicographic bits, T enumerated over 0..2^21−1, and all 7! permutations. Mark all labeled orbit members and retain one representative; exactly456. For each mask P with at most7 one-bits, discard unless every included (i,j),(j,k) implies included (i,k). At each representative T retain P iff some labeled image T' has (P & T')==P. This returns 8,772. To canonicalize P, relabel all arcs under all permutations, keep only forward images, take least mask; delete all forward images of each class. For each retained representative find the edges (a,b) whose exterior signed rows (1 for out, -1 for in, 0 absent) agree off a,b, and take the maximum cardinality of a disjoint subset. This produces the table directly. The independent JS computation uses 3 seven-bit relabel lookup tables and 21 bitsets of orbit incidence for each orbit. All 2^21 labeled hosts were covered by the 456 orbits. The finite census is not needed for the all-order switch theorem.

## 2. A bijection, not just a blue-square coincidence

Index the fixed Hamilton spine by 0,...,N−1. Blue coordinates are reflection orbits of chords (i,j), j≥i+2, i+j≤N−1 in a canonical representative. Reflection is (i,j)↦(N−1−j,N−1−i). Define
    (a,b)=(j−i−2, i+j).
Then 0≤a<b≤N−1 and a≡b mod2. Conversely for such a,b,
    i=(b−a−2)/2, j=(a+b+2)/2.
The bounds and parity ensure an actual chord with i+j≤N−1. Thus there is an exact marked coordinate bijection from blue chord orbits to the edges of the two cliques on the even and odd labels. It is precisely the maximal **literal** fixed-score capacity chart: sizes m+1,m at odd N and m,m at even N, with these as score shores in the even case. Consequently their equal dimension floor((N−1)^2/4) has a constructive geometric explanation. The reflection-fixed chords are exactly b=N−1; they map to the edges incident with the last label on its parity shore. Growth N→N+2 preserving the canonical representatives becomes adjoining one vertex to each shore, adding exactly N new edges. The coordinate calculation is not an isomorphism of tournament adjacency, Hamilton path or algebra of marked product; it transports named bits only. Explicitly checked all 82,075 chord-orbit/edge pairs for N=2..100. This implements the square/oblong distinction in C098 without computing H(T) on any tiling.

## 3. Gaussian -29/16 and a general local remote-peak family

The second public source establishes the AP/V* shelf at 2/29. Here is a literal arithmetic generalization rather than an inference from the number of tournament classes.

Let n≥7, c=n−1, q=2n+3=2c+5 and gcd(c,5)=1. Put A={1,...,n}, B=A minus {c}, plus {2c}. Choose p∈{1,...,q−1} with pc≡1 modq. At t=p/q the only speed in A with distance 1/q is c (the other congruence class q−c>n is missing), so f_A(t)=1/q. B contains no speed of distance 1/q, and both 2c and 5 attain distance 2/q, because (2c)p≡2, 5p≡−2 modq. All other B speeds have distance at least 3/q, since the only two ±2 residues in this range correspond to 5 and 2c. Therefore B has a strict local triangular peak of height 2/q with slopes +2c (left) and −5 (right), with the reflected peak having reversed slopes. For any sufficiently small δ>0 the B-only safe interval at level 2/q−δ in this neighborhood has length δ(1/(2c)+1/5)=qδ/(10c), and the reflected copy gives qδ/(5c). This is a local statement; the source proves absence of additional unequal intervals throughout the particular n=13 shelf.

The exceptional *order-four root* occurs exactly at n=13: c²≡−1 modq iff q divides 29, because 4(c²+1)≡25+4=29 modq and q is odd. Thus q=29, c=12. Here (5+2i) has norm 29 and
    −29/16 = −Norm_{Q(i)/Q}((5+2i)/4).
Modulo the Gaussian prime defined by 5+2i=0, i≡−5/2≡12 mod29. Its conjugate is 17, the two exact safe-time numerators. This links the actual slopes, Gaussian norm and −29/16 scale; the count of 12 order-five tournament classes is a separate count, not a reason for the peak. At n13 the local coefficient q/(5c)=29/60 matches the complete shelf in the reviewed theorem. Verified all 796 admissible n≤1000 by exact modular residues, with only (13,12,29) passing the norm congruence. No general LRC, Collatz or Chan–Pak conjecture is claimed.

## Status
All three statements (closed-switch classification, seven-site census, marked blue bijection and local Gaussian peak family) are scoped exact results. They treat source themes from the latest research-source intake without reproducing any private email, and distinguish the fixed-score, all-host and closure requirements. The next mathematical question is which universal posets maximize fixed comparisons when a prescribed number of internal twin switches is required at larger order; the explicit seven-type block is a finite seed. No claimed solution of 7/21 moat, general Hamilton-height coverage, factorial triangularity, or Collatz.

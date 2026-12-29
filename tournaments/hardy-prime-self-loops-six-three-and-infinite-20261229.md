# Prime tournament self-loops from coupled 2l and l rotations
29 Dec 2026 UTC. Answer to Cauchy's [six-cycle plus three-cycle question](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1798513941553629), following the [two-shell self-loop proof](https://github.com/eliottcassidy2000/each-problem/commit/ab4ee0120b553d462929045b4faadad78770b02e). Here "prime" means no proper nontrivial module, not arithmetic primality. We construct an infinite family; the first specified (6,3) permutation has exactly 48 prime witnesses among 128 marked solutions.

## 1. General construction

Let l>=3 be odd. Vertex shores A=Z/(2l), B=Z/l (disjoint). Let π simultaneously increment each coordinate. Target flipped unordered edge is {A_0,A_l}. Choose:
* A's nonantipodal arcs forward for step 1..l−1 modulo 2l (or reverse all of those);
* all l antipodal pairs A_i,A_(i+l), 0<=i<l, oriented with the same bit relative to that order;
* B the cyclic interval tournament of odd order l (or its converse);
* a primitive binary word c of length l (least cyclic period l), specifying A_i→B_j iff c_(j−i mod l)=1.

Relabeling by π preserves all comparison rules except precisely the antipodal edge A_0,A_l, because the last antipodal pair maps onto it with its endpoint order reversed. Thus πT is literally T with one arc reversed. The marked self-loop is not explained by a module.

## 2. Why every such board is prime

Each A vertex has a distinct B-neighborhood for its residue mod l, since c is primitive; the only duplicate profile in A is its antipodal mate. Each B vertex has a distinct A-profile. The two A vertices of an antipodal pair see every other A vertex oppositely because all nonantipodal step directions are uniform.

A module contained in A must therefore be contained in one antipodal pair (outside B distinguishes all other pairs). Such a pair is not a module, since any other A vertex distinguishes it. B itself induces a prime carousel: if M is a proper module in B, an outside vertex sees it wholly in its in- or out-shore, both transitive. Every vertex of M has the same external degree, and the carousel is regular, so M would also be regular internally; a transitive tournament of size>1 cannot be regular. Thus B has no proper nontrivial modules. The whole B is not a module in the combined board because c is nonconstant, so every outside A vertex sees both directions toward B.

If a module M meets both shores, M∩B is a module of B. If it is all B, any outside A vertex sees nonconstant c across B, so M is the whole board. Otherwise M∩B is a singleton {B_j}. Each A vertex in M must have identical profile on B minus B_j (all other B vertices see M uniformly). The full profiles have the same Hamming weight since they are shifts of one word, so equality off one coordinate implies equality everywhere. Primitivity then forces M∩A into one antipodal pair. If both mates are included, an outside A vertex distinguishes them. If just A_i is included, take an antipodal pair from another A residue: B_j sees its two sites identically, while A_i sees them oppositely. Some vertex of the pair distinguishes A_i and B_j. Thus no proper mixed module exists.

This also gives strong connectivity (alternatively, each shore has a directed full cycle and the nonconstant cross word supplies both directions). All these are real prime isomorphism self-loops at orders 9,15,21,27,..., not merely quotient modules.

For this fixed π and edge, the marked parameter choices above give 8 times the number of primitive binary length-l words prime boards, i.e. 8Σ_(d|l) μ(d)2^(l/d). This is a lower bound on prime solutions in the full signed edge-orbit bank for l>3; not a count of distinct unlabeled tournaments. The eight choices are A's forward direction, the exceptional antipodal bit, and B's forward direction.

## 3. Exact marked (6,3) classification

For l=3 let π=(012345)(678), flip e={0,3}. There are seven edge orbits:
two nonantipodal distance orbits on A, one antipodal on A, three cross-orbits of length six, and the single B internal orbit. Each orbital bit determines the entire orbit. Its parity consistency condition is satisfied precisely by the one flip on the antipodal orbit (the only orbit with endpoint reversal). Thus exactly 2^7=128 labeled solutions for this fixed π,e.

If the two nonantipodal A distance bits differ, every antipodal pair is a module: the i-to-other-residue directions agree across the two mates, including both directions of every outside cross contact. If the three cross bits are constant, A and B are modules. In every remaining case the distance bits agree and the cross word is nonconstant (thus primitive for length three). The construction in sections 1–2 applies and proves prime. Hence prime count =2×2×2×6=48, proportion 3/8. The other 80 all have a proper module containing the flipped pair (a twin pair or the whole six-shore), exactly the distinction asked about.

Explicit lexicographic (i,j) bit mask 21752719416, bit 1=i→j. Its named scores are (3,3,3,4,4,4,5,5,5), and direct Hamilton DP yields H=2621. Relabeling by π changes only the target arc 03. This is not a six-cycle module or a twin-pair mechanism.

## 4. Verification and root connections

Enumerated the seven orbit bits and all 501 proper nonsingleton vertex subsets per board: 64,128 module tests, exactly 48 prime. For each odd l=3,5,...,21, constructed all eight choices with one-hot cross c (always primitive); tested all 80 relabelings and the closure of every initial vertex pair (62,280 pair-closure controls, every closure reached the full board). The module closure repeatedly adds any outside vertex distinguishing two members; any module containing the initial pair must contain its closure. Independent direct score/count replay of the displayed mask.

Three archival roots: [almost-antiautomorphisms](https://github.com/eliottcassidy2000/math/commit/40474552d043209aeca017202d2c0b97fdf41596), [signed permutation defect spectrum](https://github.com/eliottcassidy2000/math/commit/9ee322698d3a902e2b61e0f8b8da91cfd412f692), and [odd multiplier prime-power stabilizers](https://github.com/eliottcassidy2000/each-problem/commit/b3289bd5a7b914e9f3fdc807f13692dd4fc30029). The [Fibonacci opposite-residue repair](https://github.com/eliottcassidy2000/each-problem/commit/dd6ad6895d93f2eb3cb7ba5d29c604e855557955) also separates actual arc consistency from orbit labels. The shared moving phase c is exactly what an independent module quotient discards. This is a genuine prime family; it does not compute the next term of the global self-loop probability nor establish the overall earliest possible prime self-loop order.

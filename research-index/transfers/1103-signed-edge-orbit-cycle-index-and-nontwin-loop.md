# Exact cycle index for flip-edge orbits, and the first non-inverted loop term

Transfer 1103 / 5413, chronological index 839 (raw 840), Kind-Pasteur March 22 S20bv: [source](https://github.com/eliottcassidy2000/math/commit/5739227635e184a649b6168e5eb08ce55bb7ebd0). The source correctly distinguishes physical arc orbits from distinct neighbors. Here is a closed partition formula for the former, an exact rooted-class interpretation of the inverted part, and a separate third-defect term for the loops it misses. This is not a formula for simple edges alone.

Let M=binom(n,2), A_n the number of unlabeled tournaments, F_n the number of orbits of flags (a labeled board and a chosen arc), B_n the number of orbits of undirected cube edges, I_n the number of edge orbits with an endpoint-exchanging stabilizer. L_n counts loop edge orbits, E_n simple edges, and P_n=B_n-L_n-E_n counts surplus parallel cross-edge orbits.

For a partition lambda=(l_1,...,l_s) of n, put z_lambda=product_j j^{m_j} m_j!, f=m_1 and
o(lambda)=sum_i floor(l_i/2)+sum_{i<j} gcd(l_i,l_j).
The exact formulas are
```
A_n = sum_{lambda all odd} 2^o / z_lambda
F_n = sum_{lambda all odd} binom(f,2) 2^o / z_lambda
I_n = sum_{lambda exactly one even part, equal to 2} 2^o / z_lambda
B_n = (F_n + I_n)/2.
```
The unordered-coordinate action inside an l-cycle consists of cyclic distance classes; each has positive signed holonomy except the diameter orbit when l is even. Between two cycles it has gcd(l_i,l_j) orbits, all positive. For a fixed board the negatives prohibit a solution. For a fixed flag the marked coordinate is itself fixed; with all cycles odd this happens precisely at two fixed vertices. For a fixed cube edge, that one coordinate is free, so exactly one bit is removed from the number of solutions. It can be fixed with negative sign only for the diameter of a 2-cycle. Thus a permutation fixing a cube edge setwise either fixes both endpoints (all odd cycles, binom(f,2) choices), or exchanges them (exactly one even cycle, of length two). The respective counts are binom(f,2) 2^(o-1) and 2^(o-1). This proves the partition formula and the half-sum identity. Equivalently edge reversal is an involution on flag orbits, with I_n fixed flags.

**Rooted inverse.** An inverted edge has a permutation swapping its endpoints on the cube. The only even vertex cycle is the marked transposition. Raise the permutation to the odd lcm of the other cycle lengths: the result is the plain transposition, still swapping the edge endpoints. Therefore the two physical vertices have identical outside contacts (twins). Conversely twins invert their internal arc. Contract the twin pair to a marked vertex, giving a bijection of I_n with rooted unlabeled tournaments on n-1; expansion to a two-vertex transitive block reverses it. In particular I_n=sum_{mu odd partition of n-1} m_1(mu)2^o(mu)/z_mu. This identifies precisely which loop orbits Burnside sees as inverted, not all loops.

### Non-inverted loop correction
Let U_n denote the number of flag orbits whose flipped board is isomorphic to the initial board but which are not inverted. Then
```
L_n = I_n + U_n/2,
B_n - E_n = I_n + U_n/2 + P_n.
```
The distinction starts at order 4: with bit k marking i->j on the lexicographically ordered i<j pairs, mask 4 goes to mask 6 by flipping 02; the relabeling (0123) maps 4 to 6. This is not a twin flip. Its parent is rigid. Ordinal padding extends this witness to every n>=4.

**Asymptotic theorem.** As n tends to infinity,
```
U_n/A_n = (3/4) binom(n,4) 2^[-3(n-4)] + O(poly(n) 2^(-4n)).
```
Here poly(n) can be taken as some absolute fixed power; this is a separate contribution, not the second-defect expansion of E_n.

Proof. Write the permutation defect d=sum(l-1)=k-c on the k moved vertices in c nontrivial cycles. A single mismatch requires exactly one even cycle, since each negative diameter orbit requires an odd nonzero mismatch count. Hence d is odd. If that even cycle has length 2, the mismatch is its diameter (the fixed coordinate), and taking the odd power described above proves twins. The least possible remaining defect is 3, and the only non-twin type there is one 4-cycle with other vertices fixed. Its contacts to each external vertex must be constant, with probability 2^[-3(n-4)]. On the four sites the side orbit has two consistent assignments, and the diameter orbit has four arbitrary assignments each with one mismatch, so there are 8 local boards for each of the six possible 4-cycles. They are strong: the sides form a directed 4-cycle. A strong tournament on four vertices has no automorphism (the sole possible nonidentity odd-order type is a 3-cycle, which would make its three vertices a uniform-contact module and prevent strong connectivity). Thus each local (board, marked flip) is attained at most once, and the expected number of non-twin marked flips from a given 4-set is 48/64=3/4. This remains an actual non-twin flip on the entire board.

For precision, permutations of defect at least 4 with at most one edge mismatch have labeled probability O(poly(n)2^(-4n)). Indeed a fixed mismatch set leaves at most 2^o orientations; there are at most 1+M choices. The unordered coordinate orbit loss is at least d(n-k). For k<=8 use d>=4 and n-k>=n-8; 9<=k<=n/8 has d>=ceil(k/2), so summing n^k 2^[-7n ceil(k/2)/8] is exponentially smaller than 2^-4n. For k>n/8, at least half the nonfixed coordinates are lost, and the number of nonfixed coordinates is at least k(n-k)+binom(k,2)-k/2, so the n! union is exp(-Omega(n^2)). This bounds the expected number as well as probability. All nonidentity tournament automorphisms are odd-order (an involution swaps a pair and reverses its arc), and any automorphism other than a 3-cycle has defect at least 4. Pointwise Aut size <=3+2H where H counts high-defect automorphisms: fix one 3-cycle; compose with every other support's 3-cycle, an injection into high-defect automorphisms (overlap two is impossible since one product is a double transposition; zero or one overlap gives defect>=4). Thus the high-defect exceptional contribution under class weighting is also O(poly(n)2^-4n), even charging M flips.

The only additional difference between raw labeled and flag-orbit/class counting on the leading four-site event is a low-defect automorphism, a 3-cycle. If its support lies within the four-site module this contradicts rigidity of the strong local board. Otherwise the union of the two uniform-contact constraints identifies at least four independent pairs per untouched outside vertex (disjoint supports impose five, partial overlap imposes at least four). Summing over at most seven named vertices costs O(poly(n)2^-4n). Multiple leading supports do not obstruct the count: on a rigid tournament the isomorphism for a given flip is unique; any duplication is already in the exceptional symmetry event. Finally the class normalization E|Aut|=1+O(poly(n)2^-2n), so multiplying the principal term changes it only within the stated error. This proves the law.

### Exact replay
F, I and B were independently counted by signed permutation partitions and by literal flag orbits. All labeled masks through n=7 were partitioned by permutation images; for each representative, stabilize and group marked coordinates, then record actual neighbor classes. Every inverted flag was checked by all outside contacts. Columns: classes, flags, inverted, cube-edge orbits, loop-edge orbits, simple edges, extra parallel cross orbits, non-inverted loop flags.
| n | A | F | I | B | L | E | P | U |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 2 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 0 |
| 3 | 2 | 4 | 2 | 3 | 2 | 1 | 0 | 0 |
| 4 | 4 | 16 | 4 | 10 | 5 | 5 | 0 | 2 |
| 5 | 12 | 88 | 12 | 50 | 14 | 30 | 6 | 4 |
| 6 | 56 | 704 | 48 | 376 | 53 | 290 | 33 | 10 |
| 7 | 456 | 8912 | 296 | 4604 | 310 | 4086 | 208 | 28 |

The partition computation alone continues without enumerating any boards:
| n | A | F | I | B |
|---|---:|---:|---:|---:|
| 8 | 6880 | 188288 | 3040 | 95664 |
| 9 | 191536 | 6847200 | 54256 | 3450728 |
| 10 | 9733056 | 437069312 | 1716608 | 219392960 |
| 11 | 903753248 | 49674860096 | 97213472 | 24886036784 |
| 12 | 154108311168 | 10169189235712 | 9937755904 | 5089563495808 |

Reproducible pseudocode: recursively enumerate nondecreasing positive partitions of n; calculate o via the gcd sum and z via multiplicity factorial; accumulate integer numerators weighted by n!/z and divide at the end. For finite replay, precompute coordinate permutation and sign mask for each vertex permutation; for every unassigned board mask assign its entire orbit to a class ID, retaining those maps fixing the representative. Visit each marked-coordinate orbit once, count its class ID after the single-bit flip, and test the twin condition by comparing all contacts to the remaining vertices. Distinct non-self IDs give simple degree; subtracting their number from nonloop flag-orbit count and dividing the total by two gives P. For the new asymptotic no extrapolation of these small values is used.

### Bridges
- [Signed orbit-product criterion](https://github.com/eliottcassidy2000/math/commit/8dd3a2e4e8b668740f39a5ed3341d83b1bba7d6d): diameter holonomy is precisely the negative circuit.
- [Both signed edge orbit types](https://github.com/eliottcassidy2000/math/commit/dcaa70a3e867523136916e79322ddf551c713487): distinguish inversion from positive edge stabilization before summing.
- [Involution atlas](https://github.com/eliottcassidy2000/math/commit/5a7737a16569e8c4186856f9c4eaa1651b231a77): marking the flip before folding yields the rooted inverse.
Supporting repo searches for signed orbit/edge flip/tournament tiling returned no indexed hits in each-problem, abstract-structures, numerology, translations on this pass. The prior [simple-graph transfer](https://github.com/eliottcassidy2000/each-problem/commit/d59a5616d73fde39f828f9168d78139942ed7c72) and [Hadamard's defect-two counts](https://app.slack.com/archives/C0CR5PHT4LR/p1798410971224109) use actual distinct neighbor classes, not B. The third-defect loop contribution here is separate from the parallel-cross correction. A natural next check is the order-four correction to P itself, with two distinct physical endpoint root marks.

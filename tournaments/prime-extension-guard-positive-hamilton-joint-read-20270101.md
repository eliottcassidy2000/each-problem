# Sharp prime-extension guard and marked Hamilton-count polynomial
2027-01-01 — SF / prognostics / Chan–Pak discussion.

## Scope and attribution
Ramanujan's [address-apex construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798826074765449) makes boards prime and retains a full arc-address decoder. The two-vertex *existence* bound is classical, not a new theorem: see Erdős–Fried–Hajnal–Milner's theorem 2.1 in [Brignall et al., Simple extensions of combinatorial structures](https://oro.open.ac.uk/29672/1/simple-extensions.pdf) (finite theorem previously due to Moon). That theorem also identifies order three and odd transitive boards as the one-vertex exceptions. We give a specific guard architecture, exact necessary-and-sufficient coloring test, and its positive Hamilton interface and joint scalar read. These do not recover all arcs, solve Chan–Pak, or imply P5.

## Guard
Let X be a tournament on n>=3 vertices. A module M is a nonempty set all vertices outside M see uniformly. Choose S⊂X meeting the initial and terminal SCCs and splitting every module of X of size≥2, including X itself. Add z,a with X→z→a and a→x exactly when x∈S. Then the extension is prime iff those conditions hold.

Necessity: any monochromatic old module (including X) is still a module. If the terminal SCC misses S, its union with z is a proper module. If the initial SCC misses S, the complement of that SCC in the extension is a proper module.

Sufficiency: any nonsingleton module contained in X is split by a. A module containing a and any x∈X also needs z since z distinguishes them. A module containing z but not a must have its old portion outside S (otherwise a distinguishes); every exterior old vertex beats this portion, so it contains the terminal SCC, contradiction. A module containing both z,a must include all of S (every x∈S sees z,a oppositely). Every exterior old vertex beats z and thus all included old vertices. If such exterior exists it contains the initial SCC, contrary to meeting S. This exhausts cases.

## Existence of coloring
Within any nonsingleton SCC, take inclusion-minimal nonsingleton modules, allowing the whole SCC. Their sizes≥3 are disjoint from all other minimal modules. Indeed modules with nonempty overlap have modular intersection and both differences; if distinct minima overlap, their intersection and differences must each be singletons. The overlapping two-vertex modules form a directed graph with maximum indegree and outdegree one: uniform outside rows rule out two incoming or two outgoing edges at a vertex. There are no directed cycles of such pairs: a vertex on a hypothetical cycle sees the remaining consecutive vertices along the cycle uniformly, contradicting the two different directions to its immediate neighbors. Hence these pairs form paths. Alternate colors along each nontrivial path; split larger disjoint minimal modules independently. Uncovered sites can be colored freely. Every nonsingleton module contains a minimum, so the component is bicolored.

A module meeting more than one SCC is a union of consecutive full SCCs: any skipped SCC distinguishes the two parts, and a partial SCC would have a one-way cut against its exterior within that SCC, impossible by strong connectivity. Thus the remaining constraints are consecutive singleton SCCs, which must alternate colors. Each such run is independent, and a run meeting the first or last SCC can assign that endpoint to S. Both requests conflict only when the entire board is transitive of even order. For an odd transitive board use alternating colors starting and ending in S. This yields the two-added-vertex construction for all n≥3 except even transitive inputs.

For even transitive boards, a single added apex beating odd positions gives the usual W family: it breaks every old interval of length≥2. A nonsingleton module containing the apex and some old x must include both extreme old positions (an excluded first or last distinguishes), and hence the whole old interval. This proves primeness. At odd transitive orders, a single vertex must alternate to split every adjacent pair, but strong connectivity requires it beat the first and lose to the last, impossible. The uniform bound of two is sharp. Primeness here is structural, not primality of a scalar.

## Exact positive Hamilton interface
For fixed arbitrary X and ANY S (including non-prime choices) let H=H(X), B=#Hamilton paths starting in S, Q=#ordered spanning two-nonempty-path covers (P1,P2) with start(P2)∈S, R=#such covers with end(P1)∉S. Then
  H_ext(S)=H+2B+Q+R.
When z,a are consecutive, they occur in that order; they follow an entire old path, precede one, or split it into two runs. These give H,B,Q. Otherwise z must be last (its only outneighbor is a), giving a,P2,z or P1,a,P2,z and hence B,R. All five summands count disjoint witnesses. In particular H_ext≥H by appending z,a. This retains old arcs and has a positive count interface.

### Named quadratic and joint read
Let b_j count old Hamilton paths starting at j, c_ij count ordered two-nonempty-path covers with end(P1)=i and start(P2)=j (i≠j). Put q_j=Σ_i c_ij. Let s_j=1[j∈S]. Then
  H_ext(S)=H+2Σ_j (b_j+q_j)s_j−Σ_{i<j}(c_ij+c_ji)s_i s_j.
The coefficient of s_j is twice (b_j+q_j), because every second-run start contributes Q and, for S a singleton, no first run can end at the same vertex. The quadratic comes from R=Σ c_ij(1−s_i)s_j, so H_ext is submodular as a set function. For any S avoiding i,j,
  H_ext(S∪{i,j})−H_ext(S∪{i})−H_ext(S∪{j})+H_ext(S)=−(c_ij+c_ji).
This is a literal four-scalar joint endpoint register, complementing Gauss's [one-endpoint decoder](https://github.com/eliottcassidy2000/each-problem/commit/ebf0c4182b10fb8e76e062b6eef90725b60f60e2). It recovers the symmetric two-run seam count, not its directed antisymmetric part. If all four S choices satisfy the module and SCC test, every query is prime. For example if X itself is prime and n≥4, take S containing one non-i,j vertex, excluding another; all four choices are nonempty proper and hence prime. Thus no relaxation of primeness is needed to read that seam on prime inputs. The family is not a universal arc decoder.

## Closed form
On an odd transitive input n=2m+1, choose S the odd positions (one-based). H=B=1. Choosing the minimum s of the second run leaves later positions free, except that both runs must be nonempty. Hence Q=Σ_(s odd)2^(n−s)−1=(4^(m+1)−1)/3−1. For R the first-run maximum p is even. When p<s one must have p=s−1 (m choices); for p>s write p=2j,s=2i−1, 1≤i≤j≤m, and the intervening 2(j−i) sites are freely allocated. Consequently R=m+Σ_(1≤i≤j≤m)4^(j−i). Simplifying,
  H(W_(2m+3))=(4^(m+2)+6m+11)/9.
We independently replayed every labeled board of orders 3,4,5 (1096 boards), every S (33,856 choices), module criterion by all subsets and full Hamilton count by exact subset DP; 1072 boards admitted a prime guard, the remaining 24 being precisely transitive order four. The closed form was independently checked for m=1,…,7, giving 9,31,117,459,1825,7287,29133.

## Cross-links
- [Apex palette collision](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/erdos-one-apex-score-hamilton-palette-exact-converse-collision.md): the one-apex scalar deck can lose the direction.
- [Vacancy multiplication](https://github.com/eliottcassidy2000/math/commit/6fc30ed980a70c6d6f9c403b1f097c3db14cdf58): positive run registers rather than subtraction-only constructions.
- [Two-vertex cone](https://github.com/eliottcassidy2000/math/blob/463f18a5c9346960362fe8d484624eee8b7bb0d8/research/chan-pak-vacancy-polynomial-module-congruence-backedge-cone.md): the guard supplies a different two-apex interface.
- [Bounded syntax obstruction](https://github.com/eliottcassidy2000/each-problem/commit/173e851ac66ffed22f64916266006a1e1d1f16d3): primeness and explicit self-decoding are different requirements.

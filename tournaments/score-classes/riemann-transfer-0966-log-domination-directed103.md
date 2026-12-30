# Transfer 966 (Klein S397): logarithmic domination defect, complete directed-103 exceptions, and conditioned Hamilton ceiling

Pinned source [S397, THM-1850](https://github.com/eliottcassidy2000/math/commit/f7babe6a2a1848220f4dfce9661adc71aa39704d). Read the actual theorem note, 202-line directed WOWII script and output. It proves gamma+beta<=n+1 via the source of a largest transitive subtournament; its metadata says tight only transitive while its exact table reports 50 equality classes at orders 4..7. It also refutes directed-103 at a strong order-four board. We give a stronger logarithmic bound, resolve its original equality classes exactly, and classify ALL failures of the directed-103 analogue. The prior [diameter wall](https://github.com/eliottcassidy2000/each-problem/commit/76c28325149a82102065b78c9f866f4e725f39fd) and [Gauss feedback-one classification](https://github.com/eliottcassidy2000/each-problem/commit/99a540231395e651c999376d0710f9113b70a066) are essential inputs. No new Lean build.

Write beta=largest transitive subtournament size, tau=n-beta (minimum feedback vertex set), gamma=minimum out-dominating set size, d=maximum finite directed distance. For the source's directed-103, restrict to strongly connected tournaments; the finite-distance extension below also covers nonstrong tournaments with n>=2.

## 1. Domination defect grows only logarithmically, with exact equality census

For tau>=2 we prove

    gamma(T) <= 1+floor(log_2 tau).

Take a maximum transitive A=a_1→...→a_beta and C=V minus A, |C|=tau. If no A vertex beats any C vertex, C dominates A, and a dominating set in C suffices. Otherwise choose the earliest a_i that beats some x in C. All earlier A vertices are beaten by EVERY vertex of C; a_i itself dominates all later A vertices and the named x. A minimum dominating set S of C minus x is nonempty (tau>=2), so S union {a_i} dominates the entire tournament. The usual halving construction of a dominating set on m sites costs at most floor(log_2(m+1)): after one max-outdegree selection the remaining order plus one is at most half the old order plus one, and it is integral. Apply this to m=tau-1. The result also covers the all-C→A case by the weaker usual bound on tau sites, which is <=1+floor(log_2 tau).

In particular the source's gamma<=tau+1 is STRICT for every tau>=2, not merely typically loose. At tau=0 it is equal (transitive); at tau=1 it is equal exactly when there is no source (gamma=2). Strong components occur in an ordinal sum. Both tau and beta's complementary deficit are additive over them, while gamma equals the domination number of the first component alone: every dominating set must dominate that component internally, and a nonempty such set dominates every later component. Hence equality at tau=1 occurs precisely if the unique nontrivial component is the first component and has feedback-one, with only singleton components thereafter.

Use Gauss's prior [strong feedback-one class count](https://github.com/eliottcassidy2000/each-problem/commit/99a540231395e651c999376d0710f9113b70a066): for size k>=4 there are 2^(k-3)-1 classes, with the C3 at k=3. Therefore the exact number of isomorphism classes achieving gamma+beta=n+1 at every n>=3 is

    1+1+sum_(k=4)^n(2^(k-3)-1) = 2^(n-2)-n+3.

For n=4,5,6,7 this gives 3,6,13,28, exactly the 50 source entries. The metadata's "only transitive" is corrected by the source's own data and this classification. The strengthened log bound is attained for tau=2,3 by two/three ordered C3 atoms (gamma=2), and for tau=4..7 by Paley-7 as first component (gamma=3,beta=3) followed by tau-4 C3 atoms. Paley-7 has each pair of outneighborhoods intersecting in one site and common coverage of only six after adjoining the pair itself, hence no dominating pair; greedy gives gamma=3. No claim of optimal gamma for every larger tau.

## 2. Exact directed-103 exception family

A shortest directed path of length d induces P_(d+1), the path with just consecutive forward arcs and every nonconsecutive arc backward. Any transitive restriction of that path must avoid a full triple of consecutive sites. At least floor((d+1)/3) sites must therefore be deleted even within this geodesic. Consequently

    tau>=floor((d+1)/3), equivalently d<=3tau+1.

This is sharp for each integer tau>=0: P_(3tau+2) has beta=ceil(2(3tau+2)/3), because its only directed triangles are consecutive triples and the maximum 111-free binary support has exactly that cardinality. It has actual diameter 3tau+1. For tau>=2, ln(3tau+1)<=tau (ln7<2, and derivative of t-ln(3t+1) is positive). Thus the source's false candidate beta<=floor(n-ln d) in fact holds at every deficit tau>=2, and at tau=0 where d=1. It can fail ONLY at tau=1 and d=3 or 4.

For tau=1 the unique nontrivial component has a transitive deletion, with apex w and increasing spine of length m. Encode b_i=1 iff w→v_i. Strongness iff b_1=1,b_m=0: these conditions allow the spanning cycle through the spine; otherwise a source or sink persists. If i<j the arc v_i→v_j is direct. To travel from v_j to v_i when j>i requires w, since the spine is transitive. The shortest path lengths to and from w are exactly 1 or 2:
- v_j to w takes one if b_j=0, otherwise two via the spine's last site.
- w to v_i takes one if b_i=1, otherwise two via its first site.

The shortest path from later j to earlier i is their sum. The two routes do not repeat sites for i<j (the spine intermediates are at opposite ends). Thus diameter 4 iff the word has a 0 before a later 1, diameter 3 iff it is 1^a0^b with max(a,b)>=2, and diameter 2 iff the core is C3 (word 10). Other components are singletons, and across components the finite distance is one. Hence directed-103 fails on EXACTLY the tournaments whose sole nonsingleton SCC is a feedback-one strong tournament on k>=4. In the source's strong-only convention this means precisely all strong feedback-one tournaments of order >=4.

## 3. Exact failure counts for both conventions

For a strong core of size k=m+1>=4, Gauss's word classification shows every interior word class is unique except the pair 10^(m-1) and 1^(m-1)0, which represent one class. For completeness: all triangles contain the apex, and the triangle family has apex as unique common site if at least two ones and two zeros (choose two endpoint inversions with disjoint spine pairs). Then an isomorphism fixes the apex and preserves the unique ordered spine. Only the two extreme words have a second common site; removing it produces the other extreme description. This yields 2^(m-2)-1 classes and identifies the exact exception to literal binary marking.

Among these the monotone words give m-2=k-3 diameter-three classes; all others have diameter four. So in the strong-only convention on n>=4, the failure count is 2^(n-3)-1, of which n-3 have diameter3 and 2^(n-3)-n+2 have diameter4.

In the finite-distance extension allow singleton components before and after the sole strong core. Choosing its position among n-k singleton components gives n-k+1 possibilities. Thus all-order counts for n>=3 are

    E_n=sum_(k=4)^n (n-k+1)(2^(k-3)-1)
       = 2^(n-1)-2n+2-(n-3)(n-2)/2,
    E_n^(d=3)=sum_(k=4)^n (n-k+1)(k-3)=binom(n-1,3),
    E_n^(d=4)=E_n-E_n^(d=3).

In particular 1,5,16,42 at n=4..7. These are exact class counts, not labelled probabilities. This repairs the source's directed analogue by explicitly removing its only exceptional layer; it is distinct from the all-order undirected metagraph theorem of Transfer 965.

## 4. A new diameter-conditioned Hamilton maximum in the feedback-one strong core

Use the peer's [literal weighted inversion formula](https://github.com/eliottcassidy2000/each-problem/commit/8283bada6f2d9d46452affceee944a92ad60a0ee) (the source there classified the MINIMUM in this family). Every odd cycle contains the apex, so the known Rédei–Berge expansion reduces to H=1+2r(b), where

    r(b)=sum_(i<j,b_i=1,b_j=0) f(j-i),
    f(d)=2^max(d-2,0).

Fix a ones and b zeros, a+b=m, a,b>=1. Sorting adjacent 01 to 10 strictly increases r: it creates the adjacent inversion of weight1, moves the affected zero later and affected one earlier so every other pre-existing affected inversion has weakly increased weight. Thus the unique maximum word at fixed weights is 1^a0^b, necessarily d=3 when m>=3. Summing its crossing weights gives

    H_max(a,b)=2^m-2^a-2^b+3.

For a,b>=2 the largest H with diameter FOUR is attained exactly by the unique word one adjacent swap from that maximum, 1^(a-1)010^(b-1). Indeed every nonmonotone word has a sorting chain and the final nonmonotone word must be that one. Reverse the final swap: lose the weight1 adjacent inversion plus earlier-one and later-zero losses, which telescope to f(a)-f(1) and f(b)-f(1). Hence the r loss is 2^(a-2)+2^(b-2)-1 and

    H_max^(d=4)(a,b)=2^m-3·2^(a-1)-3·2^(b-1)+5.

Both formulas optimize over a+b=m by balancing a,b (strict convexity of powers of two). A diameter-four class requires m>=4. This yields exact maxima by diameter on the whole feedback-one strong family: e.g. n=8 (m=7) gives H_max^(3)=107 and H_max^(4)=97; n=11 gives 963 vs933. For n=4 only d3, max5. These are not maxima over all strong tournaments, nor the complete H spectrum.

Exact replay: 530 independent canonical representatives at n=3..7 (same graph enumeration as Transfer965), determine beta,gamma by all subsets and d by BFS over reachable pairs. The equality counts 2,3,6,13,28 and finite-directed-103 exceptions 0,1,5,16,42 agree exactly; all satisfy strengthened domination and diameter bounds. In addition 16,383 strong apex words at m=2..15 verified both diameter-conditioned maxima with the weighted inversion formula. At m=4 the maxima 11 vs9 exhibit the first distinction. The source's H<=2^tau fails even more severely: tau=1 already gives exponentially growing H in this explicit family.

Three fresh supporting repository reads: [dominating support selector](https://github.com/eliottcassidy2000/abstract-structures/commit/d3a3c84aa7186a2d4149323defbfe6c7f99f4d4d) retains a named source before bounding domination; [two-feedback memory ladder](https://github.com/eliottcassidy2000/numerology/commit/d268627870a3fca1f1791d09357c096b6ec2714e) separates the first marked cut from higher defect; [path-complement run constraints](https://github.com/eliottcassidy2000/translations/commit/33689fb0f91bc58897c9542022d254664b7ed120) translates a path into actual binary support, matching the exceptional word here. The peer's above-cited feedback-one minimum and classification are used with attribution; the new all-order logarithmic/exception counts and conditioned maxima price a different statistic.

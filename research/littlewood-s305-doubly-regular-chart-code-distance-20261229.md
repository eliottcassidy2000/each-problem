# S305: regular and doubly regular tournament chart codes; quadratic diameter

Source: [March 24 S305](https://github.com/eliottcassidy2000/math/commit/a297ac67f0e847390666a948b767664293825839). The archive suggests interpreting tournament chart fibers as codes and conjectures linear diameter n−2. The latter is false: by [S304](https://github.com/eliottcassidy2000/each-problem/commit/3e38273016676d7c500bb5bc3513de3f7948c88f), for N=binom(n,2) the ordinary or merged physical quotient diameter is N/2−O(sqrt(Nn log n)) to N/2, hence asymptotic n²/4. Here is an exact structural coding theorem, rather than a numerological identification with Golay.

## Regular chart words lie in a cycle-code coset

For two pinned chart words representing regular tournaments on the same vertex set, let F consist of all reversed free arcs, directed as in the first tournament. As both labeled score vectors are identically (n−1)/2, every vertex has equal indegree and outdegree in F. Hence F decomposes into directed cycles. In particular the Hamming difference has even undirected degree at every vertex, giving membership in the binary cycle space of the free-arc graph (complete graph minus the Hamilton spine). This applies to any two regular chart words, whether isomorphic or not. Thus the regular words lie in one affine cycle-code coset, and their ordinary or converse-merged class fibers have minimum distance at least 3. This condition is necessary, not sufficient: binary even degree forgets the directed balance.

For n≥4 the free graph is connected (for n=4 it is the path with edges 02,03,13; adding further vertices preserves connectivity). Its binary cycle space has dimension M−n+1, M=binom(n−1,2). Hence each regular chart fiber lies in a coset of a code with that exact dimension. The cycle-code containment alone is weaker than the directed constraint.

## Doubly regular words have larger minimum distance

Let S,T be skew sign matrices of two distinct doubly regular tournaments of order n≡3 mod4, n≥7, expressed in a shared physical labeling (pinned chart is a special case). For a doubly regular tournament, S1=0 and S²=J−nI; the same holds for T. Write T=S−2E, with E equal to S on flipped pairs and zero elsewhere. The flip directed graph is Eulerian, so E1=0. Let V be its nonisolated vertices and r the number of flipped arcs.

Expanding T²=S² gives SE+ES=2E². In the outside-to-inside block of this identity, E has zero outside rows and columns. Consequently for each vertex v∈V the column e=E_{*v} has S e supported on V. This column contains g_v=deg_F(v) nonzero ±1 entries and sums to zero. Since S is skew and S²=J−nI,

||S e||²=n||e||²=n g_v. Each coordinate of S e has magnitude ≤g_v, and only |V| coordinates can be nonzero. Thus n g_v ≤ |V| g_v², so |V|g_v≥n. Choose a minimum-degree v; since Σ g_v=2r, this gives **r≥ceil(n/2)**.

## Exclude all 3-, 4-, and 5-edge changes

The Eulerian flip graph of size r≤5 must be a single directed cycle of length 3,4, or 5. Its restricted skew matrix E_V has kernel determined by x_{i+1}=x_{i−1} in cycle order. For odd cycle length k (3 or 5), its kernel is the constant line. Outside-to-inside equation S_{w,V} E_V=0 then makes every outside vertex's sign vector constant over V: V is a tournament module.

A doubly regular tournament cannot have such a proper module of odd size k≥3. Uniform outside contacts and global regularity force the induced module to be regular of degree (k−1)/2, with exactly (n−k)/2 outside vertices dominated by it. Every pair inside the module therefore has exactly (n−3)/4−(n−k)/2=(2k−n−3)/4 common outneighbors inside it. But the mean number of common outneighbors of pairs in any regular k-tournament is (k−3)/4, by counting pairs dominated by each vertex, a contradiction unless n=k.

For a four-cycle the kernel consists of vectors constant within each of the two opposite-vertex pairs. Hence outside vertices do not distinguish the two opposite vertices. In a doubly regular n-tournament any two vertices differ in their contacts to exactly (n−1)/2 of the remaining vertices: subtract their equal common outneighbors and indegrees, accounting for their mutual arc. For n≥7 this is at least three, but only the other two cycle vertices are available to distinguish them. Contradiction.

Thus every two distinct doubly regular words differ in **at least max(6,ceil(n/2))** physical arc orientations, a fortiori for distinct chart words in one DRT class. This is a nonlinear code lower bound; it does not assume the fiber is a linear code.

## Exact Paley-seven code

The Paley order-seven tournament has connection steps {1,2,4} on Z/7. Its pinned chart words in lex free-bit order are masks 7059,7477,9562,14518,18325,19161,19789,22652,25276 (nine). Their unordered pair-distance histogram is {6:18, 7:1, 9:7, 10:9, 12:1}; this saturates the 6 bound. The fiber is therefore a length-15, size-9, minimum-distance-6 code. Since 9 is not a power of two it is not itself a binary linear code, and the statement does not identify a Golay code. The nine masks can be recovered by enumerating every Hamilton path in the fixed Paley tournament, expressing the other arcs in that order, and deduplicating; then count XOR weights. They include the unique weight-seven mask in the [Paley diameter certificate](https://github.com/eliottcassidy2000/each-problem/commit/107c1af81e35f5a464514bf97dfcc1440ea1b79a).

The result relates the archive's suggested class-code viewpoint to a genuine oriented balance condition and a matrix energy bound. It does not assume arbitrary range neutrality laws, identify tournament fibers as linear codes, or claim an all-order classification of DRT trades.

Independent proof review and Paley mask enumeration confirmed all stated bounds.
# Every restricted Pollard truncation on odd cyclic skew transversals

For any odd C=2m+1, choose A containing one of each nonzero antipodal pair. Let r(s) count unordered distinct pairs in A summing to s. For 1<=t<=floor(m/2),
    
    sum_s min(t,r(s)) >= t(2m−2t−1).

An affine step unit multiple of {1,...,m} attains all bounds. This extends the [prime result](https://github.com/eliottcassidy2000/proven-conjectures/commit/9cd0cd73c5616f2352d3e9b505d652bf27e689b7) to all odd cyclic moduli **for skew transversals**, and complements the independent squared-energy proof via the shore. It does not extend to arbitrary composite subsets or raw repeated speeds.

## Proof

Orient the induced Cayley tournament on A by x→y iff y−x belongs to A. Let i(s) be the indegree of s∈A and d(s)=|A∩(A+s)|. Then d(s)=m−1−i(s) when s∈A, since adding s to a vertex of A counts the outneighbors of s. For nonzero s, the skew identity gives a full convolution r_ordered(s)=m−f(s)−d(s), with f=1_A: replace f(s−x) by 1−1_{x=s}−f(x−s) for x∈A. Remove the diagonal term f(s/2) to get 2r(s). Consequently 2r(s)=i(s)−f(s/2) for s∈A, and integrality forces f(s/2)=i(s) mod 2. By d(−s)=d(s) and skewness at s/2, we obtain the paired reads

    (r(s),r(−s))=(floor(i(s)/2),ceil(i(s)/2)).

Also r(0)=0. Therefore the whole cap sum is precisely sum_{s∈A} min(2t,i(s)). Write i_1<=...<=i_m for sorted indegrees. For each k, sum_{j<=k} i_j>=binom(k,2), because the first k vertices already contain that many internal arcs. The cap sum at c=2t is

    min_{0<=k<=m} [sum_{j<=k} i_j+(m−k)c],

so it is bounded below by the same expression for a transitive shore. The latter is attained by A={1,...,m}, where every increasing difference lies in A. Substitution gives t(2m−2t−1).

## Equality

For c=2t<m, the transitive minimum occurs precisely at k=c,c+1 (clipped to m). Equality for that cap is equivalent to having an ordered SCC boundary at one of those indices: equality of the sorted prefix sum means there are no incoming arcs from its complement. Conversely a union of the initial SCCs attains the sorted-prefix floor. If c>=m−1 the cap is automatic.

All caps are tight iff the ordered SCCs consist of singletons and directed triangles, with each triangle beginning after an even number of vertices. Indeed a component of size at least four has at least three consecutive internal cuts, containing one of the forbidden pairs (2t,2t+1). A component of size two is impossible. A triangle after an odd number of vertices blocks one forbidden pair; a triangle after an even number blocks none. The trivial initial and terminal cap cases obey the same rule, including m=3. Equivalently, the paired representation histogram is unchanged when a transitive triple of indegrees (2a,2a+1,2a+2) is replaced by three copies of 2a+1.

Since squaring on 0..K is an affine function minus a positive sum of caps at 1..K−1, the same condition characterizes energy equality. For even m, that forces a unit interval by the [perfect-sum divisor argument](https://github.com/eliottcassidy2000/each-problem/commit/143c23283deedf06fbb98117f975674697c53386). For odd m, the SCC criterion is exact but does not yet classify all residue transversals realizing it. In particular it permits the directed triangle shore at C=7.

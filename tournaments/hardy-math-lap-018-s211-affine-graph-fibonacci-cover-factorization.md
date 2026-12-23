# S211: all-budget path-cover polynomial of the +2/doubling graph

[Archive](https://github.com/eliottcassidy2000/math/blob/efd43a6a032dea08adc8ac8b51bc5b8b0e144f31/session211/arithmetic-cover-bridge/PROOF.md) proved that the arithmetic digraph D_N with arcs x->x+2 and x->2x on 1..N has exactly two unordered minimum path covers for N>=3, each with two paths, and gate Gamma(D_N) has four Hamilton paths but zero Hamilton cycles. We recover the ENTIRE cover polynomial and the exact next-cover budget; the graph is not a tournament.

## Theorem

Let M=N-4, for N>=4. For m>=1 define the path matching polynomial

    F_m(z)=sum_(k=0)^m binom(2m-k,k) z^k.

For odd o in 1..M, let m_o=1+floor(log2(M/o)). The generating polynomial for unordered directed path covers, counting retained arcs by z, is

    R_N(z)=(1+2z)(1+z) product_(o odd <=M) F_(m_o)(z).

At N=3 it is 1+2z. In particular the number c_l(N) of unordered covers with l paths is [z^(N-l)]R_N(z), and the archive's ordered potentially-empty-bin polynomial is exactly

    P_D(q)=sum_l c_l(N) q(q-1)...(q-l+1).

For all N>=4, c_2(N)=2 and

    c_3(N)=4(N-4)+3-2 popcount(N-4).

For each fixed r>=0, as N tends to infinity,

    c_(2+r)(N)=2*(2N)^r/r! + O_r(N^(r-1) log N)       (r>=1),

with c_2=2 exactly. Thus allowing a third path already creates a binary digit-sum defect in the linear growth; more slots have a controlled polynomial growth law.

## Proof

A directed path cover of an acyclic digraph is a matching between the left (outgoing) copies and right (incoming) copies of old vertices. Each chosen arc joins the two copies; matching means indegree and outdegree at most one. Since all arcs strictly increase the original integer labels, directed cycles cannot occur. A matching with k arcs has N-k path components including singleton vertices. This is a literal bijection, so matching polynomials multiply over bipartite components.

For N>=4, the left vertex 1 joins right vertices 2 and 3, forming the isolated three-vertex path P3. Right vertex 1 and left vertices N-1,N are isolated, and contribute 1. Every remaining left vertex is x=2+h, 0<=h<=M, with right counterpart x+2=h+4. Index the right vertices by h as well. Its two allowable edges are L_h R_h and L_h R_(2h) if 2h<=M. At h=0 these coincide, making a single independent edge. Every positive h belongs to a unique doubling chain o,2o,...,2^(m_o-1)o with o odd. The matching graph on that chain is literally a path on 2m_o vertices, alternating L_o,R_2o,L_2o,... with R_o and the last L at the ends (read in reverse if desired). Hence its number of k-matchings is binom(2m_o-k,k), by the standard nonadjacent edge-index bijection. This proves the factorization and c_l relation; ordering the components into distinct bins gives the falling-factorial transform.

Each even path has a unique perfect matching, while P3 has two maximum matchings. Thus maximum size is N-2 with coefficient 2. Decreasing size by one has three possibilities: remove P3's sole selected edge (1 way), remove the h=0 edge (2 ways), or use one fewer edge in a positive chain (2 binom(m_o+1,2) ways). Summing the latter triangular sizes:

    sum_(o odd) binom(m_o+1,2)
      = sum_(h=1)^M (v_2(h)+1)
      = M+v_2(M!)=2M-popcount(M).

This proves c3=4M+3-2 popcount(M). It also exhibits the staircase as a union of triangular Young slices, not the original graph's planarity alone.

For fixed excess r, reverse each matching factor about its top degree. The resulting polynomial is (2+t)(1+t) product_o sum_(a=0)^m_o binom(m_o+a,2a)t^a, and c_(2+r) is its t^r coefficient. Divide by 2 to normalize constant term. Its sum of linear coefficients is 2M-popcount(M)+3/2. For each fixed a, the sum of the absolute size of the t^a coefficients over the factors is O_a(N): the number of chains of size >=m is <= M/2^(m-1), and each coefficient grows polynomially in m. In particular the sum of squares of the linear coefficients is O(N). The ordered selection of r linear terms from distinct factors thus differs from the rth power of their sum by O_r(N^(r-1)); selecting any higher-degree term uses at most r-1 distinct factors, likewise O_r(N^(r-1)). The normalized coefficient is therefore (2M-popcount(M)+3/2)^r/r!+O_r(N^(r-1)). Replacing the base by 2N costs O_r(N^(r-1)log N), as claimed.

## Exact checks

Independent JS replay: 90 matching polynomial coefficients through N=14 from direct subset DP over right-side occupancy, compared to the Fibonacci factorization. Tested c2 and c3 at all 197 sizes 4..200 via exact polynomial multiplication. Reproduce by forming for each x the set of targets {x+2,2x} within N; initialize dp[0]=1; iterate x, either leave x unmatched or set an available right-target bit, summing counts. At the end group by popcount of occupied bits. This is independent of the chain factorization. No Hamilton-path count for arbitrary undirected graphs is inferred.

## Crosswalk

- The archive's literal BA=A²B vs odd-core rectangle BR=RB now has a third exact carrier: shifting source coordinates by 2 diagonalizes the bipartite matching board into odd doubling chains. It does NOT turn the original graph into independent components.
- The prior Zeckendorf/Ferrers staircase manifests in triangular chain lengths and v2(M!)=M-popcount(M); this gap is exactly the third-cover correction.
- Hadamard's S125 rooted-forest Fibonacci endpoint/gap expansion is complementary. The present product is literal path matching (even-path F_m), not the same rooted-forest polynomial; it explains why a Fibonacci recurrence appears even in the nonplanar arithmetic carrier.
- The square-sum birth S211 uses separately marked two-path cover components; our formula counts all covers but does not recover endpoint pairing. A sharper arbitrary-port receiver is the next task.

This exact arithmetic graph theorem does not settle the square-sum problem, Chan–Pak, or Collatz.

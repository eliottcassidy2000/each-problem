# Odd square-sum circuits: exact parity obstruction and an integer count after removing it

The graph on positive integers joining x,y when x+y is a square and x,y are not both even is bipartite. Its two shores are residue classes {0,3} and {1,2} modulo 4. Indeed odd-square sums connect 0–1 or 2–3; even-square sums, excluding even–even pairs, connect 1–3. In particular there are **no fully primitive odd square-sum cycles**: requiring gcd(x,y)=1 on each edge imposes the bipartite restriction at 2. This obstruction is independent of all odd-prime Euler factors. For example (23,2,98) is an integer triangle with square sums 25,100,121 and edge gcds 1,2,1: it survives every odd prime while failing at 2.

## The actual integer asymptotic for odd unicyclic supports

Fix a finite simple connected unicyclic graph G whose circuit length is odd; trees may be attached to its cycle vertices. Write e=|E(G)|. Count injective labeled embeddings into [1,N] such that every edge sum is a square. There is a shape volume V_G>0 and the raw count is
```
(1/2) V_G N^(e/2) + o_G(N^(e/2)).
```
If every edge gcd is required to be a power of two (including 1), the count instead is
```
(1/2) V_G N^(e/2) product_(odd p) L_G(p) + o_G(N^(e/2)),
```
where L_G(p) is precisely the local primitive fraction previously computed by [the grafted odd-circuit transfer](https://github.com/eliottcassidy2000/each-problem/commit/120ed90507a9db21405ecb98c9012aa21941b2a4). The product is strictly positive. This connects those odd-prime local factors to an integer model, with the two-adic condition explicitly separated. No claim for even unicyclic graphs or growing G.

To prove the count, parameterize an embedding by positive edge square roots k_e. An odd cycle has a unique solution of x_i+x_j=k_e²: each cycle coordinate is a signed alternating sum of all cycle squares divided by two. Tree coordinates follow by subtraction of the previous vertex label from the edge square. Thus every coordinate has coefficient +1/2 or −1/2 on every cycle square. The coordinates are integral iff the sum of the cycle k_e is even. After scaling k by sqrt(N), the allowed region in [0,sqrt(2)]^e is cut out by requiring all resulting quadratic coordinates to be in [0,1]. Define V_G as its volume. At all edge coordinates 1, every vertex coordinate is 1/2, so the region has interior. Its boundary has measure zero. Vertex coincidences lie on nonzero quadratic hypersurfaces, since the system is invertible (the graph has equally many vertices and edges, and the homogeneous equations force zero by the odd cycle and then by the trees). They affect no leading coefficient.

Riemann sums in each residue class give equidistribution for every fixed modulus. The integrality half-density at 2 is independent of the odd residue constraints. For odd p, reduction of the same invertible linear system in the k_e² gives exactly the root-labeled circuit-and-graft configuration counted by the local trace. In the raw model there are p^e choices of edge residues, since an odd cycle imposes no constraint on them at odd p. The local probability that an edge has both endpoints zero is at most 2/p²: force its root to be zero, and solve one quadratic congruence in another cycle root. All local factors are positive (choose all k_e=1 so all vertices are 1/2 in F_p); the union bound 1−L_G(p)<=2e/p² proves convergence and positivity.

For tail control put M=floor(sqrt(2N)). If p>P is an odd prime dividing both endpoints of an edge, it divides the positive k_e, hence p<=M. Choose some other cycle edge f. Holding all other roots fixed, the condition x_i=0 mod p is a quadratic congruence with nonzero leading coefficient +/-1/2 on k_f², so k_f has at most two classes. The bad assignments for this edge and p are at most
```
O_G(M^e/p² + M^(e−1)/p).
```
Summing gives O_G(M^e/P+M^(e−1) log M). First let N grow with P fixed, then let P grow. This is a direct large-prime bound, not an independence assumption for the circuit.

Previous parity work on [mod-eight square-sum seams](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/session131_reflection_numeration_moonshine_20261031/square_sum/PROOFS.md) concerns unrestricted cycles; the removal of all even–even edges is essential to the bipartite statement here.
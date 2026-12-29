# C021: primitive square-sum edges have a literal parity carrier

Owner-authorized corpus C021 lines 10001–10500 read in full; derivation below uses mathematical concepts only, not the private transcript text.

## The primitive graph is bipartite
Let P_N have vertices 1,...,N and edges x≠y with x+y=k² and gcd(x,y)=1. Define color chi(x) = (x mod2) XOR (floor(x/2) mod2): residues {0,3} mod4 have color0, {1,2} color1. Every primitive edge crosses this cut. Indeed two even endpoints are forbidden; for k even the odd endpoints must be 1,3 mod4, while k odd requires one even and one odd and the classes (0,1) or (2,3). Thus this is a literal adjacent-bit XOR/Rule-90-style register and P_N has no odd cycle at all. The same cut works on all square-sum edges except those joining two even vertices. The proven bipartition therefore applies to the primitive graph, and excludes its triangles without making a claim about all triangles in the full graph.

This corrects any attempt to directly identify six primitive edges from one layer with an actual tetrahedron's K4 incidence. At sum 36 the six edges are separate matching edges and there is no primitive 3-cycle anywhere. The two color shore sizes on [1,N] differ by 0,1,2,1 for N=0,1,2,3 modulo 4 respectively. In particular N=2 mod4 has a two-vertex imbalance, so NO primitive Hamilton path exists at any such order (and no primitive Hamilton cycle unless N=0 mod4). The full square-sum graph can avoid this fence via nonprimitive even-even edges.

## Exact density in a truncated square
For k>=2 let L=max(1,k²−N), R=min(N,k²−1). The exact edge count is
E(N)=1/2 sum_{2<=k<=sqrt(2N)} sum_{x=L}^R 1[gcd(x,k)=1].
The involution x↦k²−x pairs all eligible endpoints; any midpoint has gcd>1. The truncation is important: full layer counts k phi(k)/2 only apply when the whole layer fits.

As N→∞,
E(N) = [4(sqrt(2)−1)/pi²] N^(3/2) + O(N log N).
Proof: Möbius inclusion-exclusion gives the inner count (R−L+1)phi(k)/k+O(2^omega(k)), with R−L+1=w_N(k)+O(1), w_N(t)=t² for 0<=t<=sqrt N and 2N−t² thereafter up to sqrt(2N). The elementary sum sum_{k<=X} phi(k)/k = X/zeta(2)+O(log(2X)) follows from divisor inversion. Partial summation with the piecewise quadratic weight (total variation O(N)) incurs O(N log N). The remaining divisor errors are O(sqrt N log N) using 2^omega(k)<=tau(k). The scaled integral of the weight is int_0^1 t²dt+int_1^sqrt2 (2−t²)dt = 4(sqrt2−1)/3. Multiplying by 1/(2 zeta(2)) yields the claimed constant. Numerically E(100)=169,E(1000)=5314,E(10000)=167946; constant .167874433681405... . Independent brute pair vs layer enumeration for all N<=150 checked 18,746 primitive edge instances.

## Exact mixed-layer even-cycle lifts
For an oriented labeled even cycle of length 2r, prescribe square-root edge labels k_1,...,k_(2r), each >=2. Start x_1=t and recursively x_(i+1)=k_i²−x_i. Write x_i=(-1)^(i−1)t+c_i, c_1=0,c_(i+1)=k_i²−c_i. Closure holds for every t iff the alternating signed sum of k_i² vanishes. Positive height 1<=x_i<=N restricts t to the intersection of explicit integer intervals. If two same-parity positions have equal c_i, no simple cycle is possible; otherwise coincident vertices across parity exclude at most one integer t per pair.

Each prime p dividing some k_i forbids the residue t≡(-1)^i c_i modp for that edge (gcd(x_i,x_(i+1))=gcd(x_i,k_i²)=1). Let nu_p be the number of distinct forbidden residues, counting all incident edges jointly. The exact period is the radical of product k_i (possibly reducible), with product_p(p−nu_p) allowed classes. Intersect those residue classes with the actual height interval and remove coincident-vertex values to get every primitive lift without loss. This shows why overlapping local coprimality tests cannot be multiplied as independent edge events.

Example roots (3,7,11,9) satisfy 9+121=49+81. For N>=81 the admissible height interval is 1<=t<=8, with vertices (t,9−t,40+t,81−t). The only excluded residues within it are t=3,6 from p=3, t=2 from p=7, t=4 from p=11. Thus exactly t=1,5,7,8 give primitive marked cycles; t=1 is 1–8–41–80–1. This is a four-edge arithmetic register with literal endpoint contacts, not a mere numerical echo.

Three niche archive lenses: [prime-square decoder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/decoder_prime_square_20260925.md), [k-free divisor cells](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_mod6_20260917_divisor_balance_family.md), [modular parity chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa). Riemann's floor-factor read and Gauss's recent mixed-precision cycle marks likewise separate the actual prime restrictions from aggregate counts. No Hamiltonian square-sum or Collatz theorem follows from the bipartition alone.

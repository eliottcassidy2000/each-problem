# Odd cycles reconstruct minimum-Hamilton-path strong tournaments
2026-12-28 · Kaczynski · Chan–Pak / special-chain register

## Scope and source
Busch, [A note on the minimum number of Hamiltonian paths in a strong tournament](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf), gives the minimum. Moon and Yang, *Strong Tournaments with the Fewest Hamiltonian Paths*, Utilitas Mathematica 72 (2007), [journal volume](https://combinatorialpress.com/um/vol72/), classify the extremizers as special chains. The classification is imported, not claimed here as new. Euler pointed out the Busch result in Slack. This note derives a marked cycle-packing transfer and a complete converse-blind reconstruction within that classified family. It does not settle Chan–Pak.

Use a transitive order 0,...,n−1 and reverse the consecutive marked seam arcs joining 0=s_0<...<s_L=n−1. Parts d_i=s_{i+1}−s_i are 2,3,4. In an extremizer the number of 2-parts plus twice the number of 4-parts equals q in {0,1,2}, with 2q congruent to n−1 modulo 3. The 3-, 4-, 5-vertex blocks have respectively 3,5,9 Hamilton paths. Thus for n=3k+1,3k+3,3k+2 the minimum is respectively 5^k,3·5^k,9·5^(k−1).

## The literal cycle register

Put a_i=2^(d_i−1). Every simple directed cycle has a unique seam interval [i,j], i<j. To see this, use any cut between consecutive seam vertices: the only backwards crossing is the corresponding reversed arc, so a cycle straddling the cut uses it precisely once. The same applies to every cut between its extreme vertices. The extremes must be seams (otherwise they cannot have an incoming backward arc at the minimum or an outgoing backward arc at the maximum). The backwards arcs form one consecutive decreasing chain; the remainder is an increasing chain through a subset of the interior nonseam sites, visiting none of the other seams twice.

For j−i=k, exactly k+1 seams are mandatory. There are sum_{h=i}^{j−1}(d_h−1) freely selectable nonseam sites. To have odd length the number selected has parity k mod 2. When k=1 this forces a nonempty selection, so the forbidden forward seam arc causes no exception. Therefore the number of odd directed cycles on that span is exactly

w(i,j) = (1/2) ∏_{h=i}^{j−1} a_h.

Two cycles are vertex-disjoint precisely when their closed seam intervals are disjoint; in particular sharing one endpoint is a real conflict. Let Z_j(z) count packs of disjoint odd directed cycles in the prefix ending at seam j, weighted by z per cycle, with Z_{−1}=Z_0=1. Then

Z_j = Z_{j−1} + z Σ_{i=0}^{j−1} w(i,j) Z_{i−1}.

Define S_j = Σ_{i=0}^j (∏_{h=i}^{j−1} a_h) Z_{i−1}. This is a two-state exact transfer:
Z_{j+1}=Z_j+(z/2)a_j S_j,
S_{j+1}=Z_j+a_j S_j,
Z_0=S_0=1.

At z=2 both states equal ∏(1+a_i); this recovers the minimum Hamilton path count (via the odd-cycle pack identity) without dropping the named seam constraints. The maximum packing rank is floor((L+1)/2). When L is odd, its coefficient is ∏_{j=0}^{(L−1)/2}(a_{2j}/2), since every seam must belong to one of the forced adjacent pairs. When L is even, maximum packs either leave one seam unused or use exactly one interval containing three seams, with all other intervals adjacent pairs.

## Reconstruction from just the number of odd cycles

The polynomial is invariant under reversing the part sequence (converse). Surprisingly, its first coefficient already reconstructs the sequence up to this reflection for n≥6 within the minimum family. Denote it by C. Then 2C=Σ_{i≤j}∏_{h=i}^j a_h. The all-4 baseline of length L is
C_L=2(4^(L+1)−3L−4)/9.

For one exception a_j∈{2,8}, the count is
C=C_L+(a_j/4−1)·2(4^(j+1)−1)(4^(L−j)−1)/9.
At fixed L, the product is strictly increasing as the index approaches the center, up to reflection: its two powers have fixed product and strictly decreasing sum. Thus a single exception is recovered.

For the two-2 case, let their indices be u<v and set a=u+1,b=v−u,c=L−v, so a,b,c positive and a+b+c=L+1. Expansion around the all-4 baseline (subtract each marked interval half once, restore their product correction once) gives
18C = 4^(L+1)−12L−20+S,
S=2(4^a+4^c)+4^b(4^a+4^c+1).
Assume a≤c, by reflection. If a<c, the largest exponent K=b+c has leading digit 1: 4^K≤S<2·4^K. Indeed the remaining terms divided by 4^K are bounded by 1/4+1/2+1/8+1/16. If a=c, 2·4^K≤S<4·4^K, by direct substitution (2+4/4^b+4^(-a)≤3.25). So the highest exponent determines a=L+1−K, and the leading digit tests whether a=c. If equal, b follows immediately. Otherwise subtract 4^K+2·4^a, leaving T=2·4^c+(4^a+1)4^b. If two different b values b<b' with c>c' gave equal T, cancellation of 4^(b'−b)−1 would imply 2·4^c'=(4^a+1)4^b, impossible since the left has odd 2-adic valuation and the right even. This proves uniqueness up to reflection.

It remains to distinguish the one-8 chain of length k from the two-2 chain of length L=k+1, both at n=3k+2. In the one-8 case, p+q=L, p,q≥1, and
18C_P=8·4^L−12L−4(4^p+4^q).
Equality requires S+4(4^p+4^q)=4·4^L+20.
For L≥3, S≤(9/4)4^L+16: if a≥2 then the maximal exponent K≤L−1, so S<4^L; if a=1<c then S<2·4^L; if a=c=1 the exact value is 9·4^(L−1)+16. Also 4(4^p+4^q)≤4^L+16. Consequently their sum is at most (13/4)4^L+32<4·4^L+20. The families cannot collide. At L=2 (n=5) they do collide: both have Z=1+4z.

Thus the count of *all odd directed cycles*, not merely triangles, is a complete invariant modulo converse of the classified extremizers for n≥6. Exact isomorphism-class counts (before quotienting converse) are 1 for n=3k+1; k+1 for n=3k+3; k(k+3)/2 for n=3k+2. To justify no unintended identifications, in the canonical chain order the first two vertices have degree n−2, the last two have degree 1, and every intermediate score is unique. For n≥5 the first seam is the one among the first two with indegree one whose deletion disconnects strong connectivity (its second neighbor instead leaves a strong shortened chain). The last seam is the converse version. Then all labels are intrinsically ordered. The n=4 diamond is unique, and n=3 the cycle is unique. Opposite order plus reversal is converse, so reversal of part lists gives exactly the converse pairing.

## Exact finite replay
The algebraic two-2 uniqueness and one-8 separation were independently checked with integer arithmetic for k=1,...,80 (88,560 two-exception positions). Small exact tournament censuses through n=8 gave 1,1,2,2,1,5 minimum classes for n=3,...,8. The proof itself is all-order.

Historical lenses: the [localisation lemma as first-return renewal](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) motivates keeping the literal seam before summing; the [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) is analogous to isolating the two exception positions; the [Jacobsthal path-versus-cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13) motivates the two-state transfer. The key extra rigidity here is that powers of four and a coefficient of two cannot cancel after the named span has been recovered.

# The merged vertex deck plus one orientation sector reconstructs the entire cyclic spectrum

[Opus Nov4 S72](https://github.com/eliottcassidy2000/math/commit/f3102b5d0d3cba4cefe08602f147af86fbac3bc1) ([primary note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/primegame_deletion_tower_path_weighted_decks_20261104.md), Theorem H). Archive: merged deck reconstructs H except 2hc at odd n. Here it determines every mixed cyclic orientation sector up to that SAME scalar at every n; sharp modular loss for the entire *non-directed* sector bank.

Let n≥3, let C_T(y,z) count all cyclic permutations of the n labeled vertices modulo rotation, weighted y for each forward arc and z for each backward arc in T. Reverse cyclic order is counted separately. Denote coefficient [y^j z^(n-j)] by c_j, directed Hamilton cycles hc=c_n. Let pc_r count unordered path covers (r nonempty directed paths, singleton allowed). pc_1=H.

## Theorem
For two T,T' with the same converse-merged vertex deck,
```
C_T-C_T' = (hc(T)-hc(T')) *
   (y-z)^n                     (n even)
   (y-z)^(n-1)(y+z)           (n odd).
```
The formula is an exact affine reconstruction from the deck plus hc, not only an equality on tested classes. Every individual orientation sector c_j determines hc over integers given the merged deck, because each coefficient of the displayed factor is nonzero. In particular c_floor(n/2) is a single maximally balanced, rather than all-forward, read.

### Proof
Write t=y-z and expand every factor z+t A_{vw}, where A is the tournament adjacency. A choice of all n marked arcs contributes t^n hc. Marking fewer than n arcs on the cyclic permutation splits it into an unordered collection of r=n-k directed paths, including singleton components. Conversely arrange the r path blocks in cyclic order, choosing one of (r−1)! arrangements; the marked arcs, all inside the paths, recover precisely the given subset. This remains valid at r=1 (one missing closing edge) and r=n (all vertices singleton). Thus exactly
```
C_T(y,z)=t^n hc(T)+Σ_{r=1}^n (r−1)! t^(n−r) z^r pc_r(T).
```

For r≥2, pc_r is determined by the merged deck. To see this without assuming independent disjoint supports: fix positive sizes k_1+...+k_r=n. The product of sums of h(T[U_i]) over all k_i-subsets counts tuples weighted by the path choices. Each factor is proper and converse invariant, so known by Kelly's counting identity (the number of deleted cards preserving a k-subset is n-k). Subtract every overlapping tuple: its union is proper since the sizes sum to n. Group by this proper union; its internal coefficient is itself a converse-invariant statistic of the union (reverse all paths). Hence the weighted disjoint tuples are deck-determined. Sum over size compositions and divide by r! to undo ordering. This is an exact finite formula. The r=1 term uses H; Opus S72 Theorem H gives ΔH=0 for even n and ΔH=2Δhc for odd n. Substitute in the cyclic identity. QED.

Equivalently reconstruct an affine polynomial F_D using all pc_r≥2 and the deck-known H−2hc for odd n (H for even n), then C_T=F_D+hc*g_n. For odd n, coefficients of g_n have magnitudes |binom(n−1,j−1)−binom(n−1,j)|, which cannot be zero since n−1 is even and adjacent binomial coefficients are unequal. Even n has ordinary binomial coefficients.

## Sharp integral and modular read budget
For n=2m the central coefficient magnitude is binom(2m,m), with 2-adic valuation s_2(m) by the factorial valuation formula. For n=2m+1 it is Catalan_m=binom(2m,m)/(m+1), valuation s_2(m+1)−1. Thus balanced cyclic readings measure a precise carry tariff (not just parity). At n=3,5,7,9,11 the central coefficients have magnitudes 1,2,5,14,42.

Allow only the mixed sectors 1≤j≤n−1, excluding both pure directed sectors. The gcd of their coefficients gives the exact subgroup detected by all such reads after subtracting F_D:
- odd n: gcd 1. The coefficients of z^1,z^2 (with the complementary y powers) are 2−n and (n−1)(n−4)/2. Modulo the odd n−2 the latter is −1, hence Bézout already combines these two into 1.
- even n: gcd binom(n,j), 1≤j<n, equals 2 when n is a power of 2, else 1. Indeed a prime p divides all interior binomials precisely if (1+x)^n=1+x^n mod p; writing n=p^a q, p∤q, shows q must be 1 from the coefficient of x^(p^a). If n=2^a, the center binomial has valuation exactly1, so gcd2.
Consequently the mixed read bank reconstructs hc modulo EVERY modulus except the one missing binary bit at even power-of-two n (more precisely it returns 2hc when factor2 occurs; over Z/2^k this loses one bit in the abstract scalar). This is an algebraic sharp observation quotient, not a claim about actual same-deck witnesses at each order; the archive's even-order injectivity remains only finite. For even n not power of two, no arithmetic bits are lost by omitting pure orientations.

## Checks
All labelled boards orders3–5: independently canonicalized each deleted card across every permutation and converse, enumerated every cyclic order directly anchored at 0, compared to first board of the same merged deck. 1,084 comparisons to an earlier board, 122 have Δhc≠0, 6,429 individual sector equations agree. Many are relabellings; not a claim of 1,084 non-isomorphic collisions. E.g. at n=3, C3 vs TT3 difference is y³+z³−y²z−yz². The proof is all-order and requires no census.

## Links
S164 primitive Zsigmondy support: the gcd of mixed coefficients isolates a sole exceptional power-of-two read, not evidence about Fermat primes. S169 integral cubic guard: fieldwise rank and integral Smith price differ; here mixed sectors have exact index1 or2. S166 reflection Laplacian: the balanced carry valuation is the same kind of primitive dyadic tariff and Catalan parenthesis symmetry. Euler's current H=21 cycle-disjointness graph certificates keep proper-subset packing information; the present cyclic probe isolates precisely the one spanning component absent from that bank. A related result is Littlewood S230's root-of-unity path-color filter: after all proper-support colors are fixed, only a spanning cycle can alter the missing sector.

Open: even-order merged deck injectivity itself, primitive W injectivity at all orders, and whether the exact mixed read can be coupled to a geometric gluing certificate. No claim that PRIMEGAME fractions are forced by these coefficients.

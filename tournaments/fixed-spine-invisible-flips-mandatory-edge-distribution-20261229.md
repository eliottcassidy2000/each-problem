# Exactly the invisible physical flips in the fixed-spine tiling graph

Transfer 1245 revisits [Opus S233](https://github.com/eliottcassidy2000/math/commit/a48978aa849bc0a0eb5a96f13d2fbd403712b11c), which compares hypothetical products of tiling fiber sizes to actual metagraph edges. The correct two-endpoint conductance was established in [the common Hamilton path bridge](https://github.com/eliottcassidy2000/each-problem/commit/e821894d0c94120e19ce7ff5cd8bb3e4f852e5b5): a physical flip survives a fixed-spine chart exactly on Hamilton paths avoiding the flipped arc. We now classify which physical flips are completely invisible, and count them at every order.

## Theorem
Let e be an oriented arc of a tournament T. Every Hamilton path of T uses e if and only if e joins TWO CONSECUTIVE SINGLETON SCCs in the ordered strong-component decomposition. Thus the fixed-spine cube represents every nonloop edge in the ordinary and converse-merged metagraph; no genuine adjacency between distinct classes is lost by the conditioning. The only individual physical flips that cannot be transported to any fixed-spine chart are adjacent singleton swaps, which are already ordinary isomorphism loops.

**Proof.** Hamilton paths factor as a concatenation of paths in the ordered SCCs. Inside a nontrivial strong component, choose a directed Hamilton cycle; a cyclic rotation of that cycle omits any prescribed internal edge (and if the edge is not on the cycle all rotations omit it). Between nonconsecutive components no Hamilton path can use that arc as a step, because intermediate SCCs have to be visited in order. For consecutive components, every vertex of a nontrivial SCC can begin or end a Hamilton path (rotate its Hamilton cycle). Thus if either side has more than one vertex, changing its endpoint gives a path avoiding the prescribed intercomponent edge. If both components are singletons their connecting edge is necessarily traversed. Reversing that mandatory arc just swaps the two singleton positions in the ordered SCC list, giving the same class. For every other physical flip, some common Hamilton path survives, which can be relabeled to the fixed spine.

More quantitatively, for an arc u→v joining consecutive SCCs A,B, the number of common Hamilton paths is
`H(T)(1−E_u(A)S_v(B)/(H(A)H(B)))`,
where E and S count paths ending and starting at the indicated endpoint. For nonconsecutive SCCs the common count is H(T); for an internal arc the common-path count of its own component is multiplied by the H of every other component. These formulas are exact, preserving the physical path-conditioning weights rather than simply multiplying endpoint fiber sizes.

## All-order moment count of invisible flips
Write M(T) for the number of mandatory arcs, and let ℒ_n be the set of all labeled n-site tournaments. Then
`Σ_{T∈ℒ_n} M(T)=n(n−1)Σ_{k=0}^{n−2} binom(n−2,k)2^[binom(k,2)+binom(n−2−k,2)]`.
Choose the ordered pair of consecutive singleton SCCs, choose the sites before it, and independently orient the two remaining groups. All cross arcs are forced, giving a bijection.

For a complete distribution let S(z) be the EGF of strong labeled tournaments (including singleton), B(z)=S(z)−z, and T(z)=1/(1−S(z)) the EGF of all tournaments. Mark each adjacency between successive singleton components with t. A possibly empty singleton run has generating function R=1+z/(1−tz). Unique SCC order gives the bivariate EGF
`F(z,t)=R/(1−BR)`.
Indeed a sequence of nontrivial components is separated (and bordered) by possibly empty singleton runs. A run of length l≥1 contributes z^l t^(l−1). Thus F(z,1)=T(z), F(z,0) counts tournaments with no invisible physical flips, and the entire statistic is recoverable coefficientwise. Differentiating:
`F_t(z,1)=z² T(z)²,`
`F_tt(z,1)=2z³T(z)²+2z⁴T(z)³.`
The second identity follows from R'=z²/(1−tz)², R''=2z³/(1−tz)³ and 1−S=1/T, or decomposing two ordered marked adjacency occurrences into overlapping and nonoverlapping pairs. The weighted moments here are of actual mandatory edges, not of all isomorphism loops.

Consequently a random labeled tournament has any mandatory arc with probability asymptotic to
`n(n−1) 2^(-2n+4)`.
To see this, the first marked-pair count is asymptotic to 2n(n−1)2^binom(n−2,2), since the endpoint splits k=0,n−2 dominate (all other binomially weighted splits incur an exponential cross-edge cost). The second factorial moment is exponentially smaller: for a fixed number of factors in T^j the endpoint concentrations dominate by the same estimate, so the two terms start at orders n³2^binom(n−3,2) and n⁴2^binom(n−4,2). Bonferroni gives the claimed probability after dividing by 2^binom(n,2). Thus a fixed spine preserves every true class adjacency even at small orders; the specific invisible physical swaps themselves form an exponentially rare feature.

## Finite exact check
The first two unnormalized factorial moments:
```json
{"2":["2","0"],"3":["12","12"],"4":["72","144"],"5":["560","1440"],"6":["6480","15360"],"7":["126336","201600"],"8":["4644864","3795456"],"9":["343793664","124685568"]}
```
Exhaustive labeled boards through n6 checked these directly: compute all Hamilton paths by subset DP, then the count using each named internal edge by multiplying the prefix and suffix DP tables at every occurrence, count e for which that number equals H, and sum the first two factorial powers. All counts agree.

Finally distinguish two tiling conventions: the literal fiber mass of a converse-paired class in the fixed-spine cube is 2H/|Aut|, whereas summing one representative's H/|Aut| per merged node gives (2^D+SC_tiling_mass)/2. Both are valid if labeled accordingly. Neither is a product formula for conductance. The zero-versus-positive support theorem above is independent of this normalization and does not assert equal weights, lumpability, or an unrestricted Hamilton-extremal result.

# Transfer 2506 — exact lattice tariff for the Kuratowski mediant

Source: mac-mini S58, https://github.com/eliottcassidy2000/math/commit/f0a387b1f3b69e649af97888634ef82e762a7765. The disjoint-union additive/multiplicative parallel is valid. The arithmetic occurrence of 7 can be given a precise tariff rather than a causal interpretation.

For reduced p/q∈[3/2,2], a disjoint union m K5 ⊔ n K3,3 has density p/q iff
m:n=(6p−9q):(10q−5p).
Set G=gcd(6p−9q,10q−5p). Taking the linear combinations giving total vertices and edges shows G divides both 15q and 15p, hence divides 15. Moreover 3|G iff p+q≡0 mod3, and 5|G iff p+q≡0 mod5. Thus G=gcd(15,p+q). The exact least vertex and edge counts are 15q/G and 15p/G and all other solutions are positive integer multiples of this primitive pair. At p/q=7/4, G=1, so the first disjoint-union realization is 6K5+5K3,3, 60 vertices and 105 edges. This also accounts for the endpoints 3/2 and 2.

For arbitrary two graph generators (v1,e1),(v2,e2) with type 1 having higher density and type 2 lower, the formula is m:n=(p v2−q e2):(q e1−p v1), and Δ=e1 v2−e2 v1>0. The exact least vertex count is Δ q/gcd(the two numerators), with gcd dividing Δ. This is the integer index of the rank-two lattice, not merely the slope of a Farey tree.

If one connects the original m+n blocks by a tree of bridges (no additional vertices), density becomes (11m+10n−1)/(5m+6n); at 7/4 this forces 9m−2n=4, so m is positive even and n=(9m−4)/2. The smallest such connected realization has m=2,n=7 and 52 vertices,91 edges. Both types of obstruction survive as subgraphs, while the bridge tariff shifts the primitive solution. The independence polynomial is multiplicative for actual disjoint unions; it is not generally multiplicative across bridges, so the graph-side correction has no automatic tournament Hamilton-count counterpart. In particular the shared 7 is a number occurrence, not an LRC or Hamilton obstruction theorem.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/91ddac65b4917c8132b5146787b13325e30310f5 — transitive H=1 neutral atoms: multiplying a scalar can erase the physical amount of padding
- https://github.com/eliottcassidy2000/math/commit/04489ebd006259948f960010e50cd035289b51f7 — global-witness floor correction: the correct observable must be fixed before comparing numerical thresholds
- https://github.com/eliottcassidy2000/math/commit/d3fce53f96b747e4e0c65ac91c5ed0c54b8b29a7 — far-count dispatch: count physical pieces before combining them

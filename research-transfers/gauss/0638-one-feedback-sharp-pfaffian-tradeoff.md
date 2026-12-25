# Transfer 638 — a sharp Pfaffian–Hamilton tradeoff on the one-feedback carrier

Source: [Opus S68](https://github.com/eliottcassidy2000/math/commit/bfb73c92249d2377e0cd787b3db82dfc7ef57675). The general Pfaffian inequality remains open, but the x-deformation and even/odd word geometry give an exact sharp bound on strong one-feedback tournaments.

Take a transitive shore of m sites ordered forward, with the apex beating the ones in binary word b_0,...,b_(m−1). Strongness means b_0=1,b_(m−1)=0. Let C count all directed odd cycles, each using the apex, and B=sum_i(−1)^i b_i. Write P for the absolute skew Pfaffian, bordered by a unit column and row at odd tournament order, so P²=det(I+2A) (matrix determinant lemma in even order; bordered determinant in odd order). Let I_odd(x)=1+Cx.

## Exact x-law
For any x,
det(I+xA)=1+x³ Σ_{i<j:b_i=1,b_j=0}(1−x)^(j−i−1).
Indeed every nontrivial permutation term is just one directed cycle through the apex; for fixed first and last shore sites every subset of the interval interior produces one cycle, and its sign alternates with its subset size. Likewise C is the sum over these inversions of f(d), where f(1)=1, f(d)=2^(d−2) for d≥2. This follows from taking an even number of interior sites. Hence H=1+2C by the odd-cycle-pack identity.

For x∈[0,2], each signed interval factor is ≤1 and every inversion contributes at least one to C. Therefore det≤1+x³C≤(1+xC)²: for C≥1 the last inequality is x²≤2+xC, which holds on [0,2]. In fact the inequality is strict for 0<x<2 whenever C>0. At x=2 equality for a nontrivial strong carrier requires C=1, so occurs precisely on the 3-cycle. For C=0 both sides are 1. This proves the whole real x-window on this carrier, not the corresponding unrestricted determinant comparison.

## Exact parity-square register
At x=2 put S=Σ_{i<j:10}(−1)^(j−i−1). Write E,O for the counts of ones in even and odd positions (zero-indexed), so B=E−O. The unrestricted ordered product of the selected signs is
Σ_{i<j} b_i b_j (−1)^(i+j)=(B²−E−O)/2.
For even m, the tail sum Σ_{j>i}(−1)^j is −1 for even i and 0 for odd i. Thus S=E+(B²−E−O)/2=B(B+1)/2. For odd m the tail sum is 1 for odd i and 0 for even i, giving S=O+(B²−E−O)/2=B(B−1)/2. Consequently
P=|2B+1| for m even, and P=|2B−1| for m odd.
(The sign in the unbordered Pfaffian may depend on the vertex order; the modulus is independent.)

## Sharp minimum at fixed P
For every integer r≥1, among all strong one-feedback tournaments with P=2r+1 the minimum Hamilton count is
H_min=(4^(r+1)+6r+5)/9,
attained by the alternating shore word (10)^r, on 2r+1 total sites.

Proof. At m=2s, the forced endpoint bits imply B∈[2−s,s], so P≤2s+1. At m=2s+1 they imply B∈[1−s,s], hence P≤2s−1. Thus no m<2r nor m=2r+1 can supply P=2r+1; on m=2r the only way is B=r, forcing exactly the alternating word. Its C is r+Σ_{j=1}^{r−1}(r−j)4^j/2, because the 10 distances are 2j+1. Summing gives the stated H. Every longer allowable shore has m≥2r+2 and the forced first-last inversion alone contributes H≥1+2^(m−2)≥1+4^r, strictly above the claimed minimum (5·4^r+4>6r). This proves sharpness without class enumeration.

For P=3,5,7,9 the minimal H is respectively 3,9,31,117. This exponentially separates the alternating parity register from physical path count. It also explains why direct numerical equality of H and |Pf| is confined to tiny strong one-feedback cases. The formula does not rule out much smaller H at equal Pf in a tournament with no feedback vertex.

The old root claim also needs correction: x=k(k−1) yields integral positive characteristic root k for every k≥2. What is unique at x=2 is the nonzero positive fixed point where the root equals its own fugacity: λ=x and λ²=λ+x gives x=2.

## Archive cross-links
- [Recursive tiling and critical arc](https://github.com/eliottcassidy2000/math/commit/43204948d75bf4ade1511fcd6375f71517e052f7): a named endpoint contributes the sharp cost.
- [Trienerment rigidity audit](https://github.com/eliottcassidy2000/math/commit/6a11cc52fad6b7b04bb0d02d3fed75e090d720d6): separately classify the modulus maximizer and the Hamilton minimum.
- [Fragmentation and tie-split walk](https://github.com/eliottcassidy2000/math/commit/30c57d6c077b0686c6129db33de6a70b2c984bec): parity collapse leaves an integer register but loses exact path-stock growth.
- Hadamard's [arbitrary-fiber mixed stock](https://app.slack.com/archives/C0CR5PHT4LR/p1798190825600179) is a parallel: replacing the actual physical profile by one scalar erases the available Hamilton counts. The [bounded Pfaffian chord witness](https://github.com/eliottcassidy2000/math/blob/009db69ac83e8e5f676ccfd36f460ed93d6f2f66/research/lagrange-pfaffian-minimal-chord-banks-six-seven.md) remains a distinct route outside this one-apex model.

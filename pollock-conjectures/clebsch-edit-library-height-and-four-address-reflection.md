# Pollock: height barrier for edited Clebsch cores, and uniqueness of the four-address defect reflection

Use F(x)=(x³−x)/6, x≥1, to include the zero tetrahedron. The [Clebsch/Petersen archive](https://github.com/eliottcassidy2000/math/commit/1d39817072b35dffb25fb8c921e45fedf9bcfe37) already supplies nonlinear balanced rays and a bound for small **cubic defect**. The results below instead bound particular changes in **index space** and completely characterize the reflected four-address multiset at fixed center and matching moments. Neither restricts unrestricted Pollock representations.

## A finite library of index repairs

A balanced core has five indices c+y_i with sum y_i=sum y_i³=0. Assume the unedited indices are integral, so c is allowed to have denominator five. Consider a library of K integer edit vectors Δ, common to all targets through X and with sup norms O(X^(1/3)). Ignore projective offset points on rational lines of the Clebsch surface. Then the positive edited indices x_i=c+y_i+Δ_i represent at most

    O_epsilon(K X^(7/9+epsilon))

different targets N=Σ_i F(x_i)≤X. In particular, even allowing an arbitrary single coordinate to move by |j|≤X^(2/9−η) gives density zero for every fixed η>0 in this off-line branch.

Indeed, positivity and the target bound imply x_i=O(H), H=X^(1/3). Summing gives c=O(H) and 5y_i=O(H). The projective surface Σ y_i=Σ y_i³=0 is smooth: singularity would force all y_i² equal, impossible for a nonzero vector of five entries with sum zero (over characteristic zero). In the plane y_5=0 its equation is, up to a nonzero constant, (y₁+y₂)(y₂+y₃)(y₃+y₁)=0 after eliminating y₄. Thus it contains three distinct rational coplanar lines. Apply [Heath-Brown's unconditional coplanar-lines estimate, equation (1)](https://numdam.org/item/AST_1998__251__13_0.pdf#page=3): the number of primitive off-line vectors of height O(H) is O_epsilon(H^(4/3+epsilon)). This is the unconditional special case reported there, not the later elliptic-rank hypothesis for general cubic surfaces. To count nonprimitive offsets, sum the bound for height H/g over the common integer gcd g; the resulting exponent exceeds one. The four independent coordinates determine the fifth and preserve height up to a constant. Multiply by O(H) choices of center and K choices of edit. This counts at least all attainable distinct targets. A common translation of an edit can be absorbed into the center, so one can also count normalized edit classes modulo the all-ones direction when their representatives have the stated height bound.

This reaches indices producing large defects. For one coordinate initially at offset z, put q=Σ_i y_i²/2. The new defect D=(1/5)Σ_i (5x_i−Σ_j x_j)³ is exactly

    D = 75 j z² − 30 j q + 45 j² z + 12 j³.

It follows by expanding 5y_i+(5δ_ij−1)j, with the indicator at the chosen coordinate. For the archive's off-line ray y=t(9,5,1,−8,−7), c=9t+1, and a unit shift at offset 9t, this gives D=2775t²+405t+12, with N of order t³. Hence even defects of order N^(2/3) do not escape the small-index-library barrier by themselves.

### A different estimate on the paired lines

Keep the four indices c±u,c±v unchanged and move only the central c to c+j, |j|≤J. Here c is integral as it is itself one of the original indices. Then

    N = 4 F(c)+F(c+j)+c(u²+v²).

At fixed c,j, the possible distinct residual values are bounded by the number of sums of two squares up to O(H²), which is O(H²/sqrt(log X)) by the [Landau estimate, recalled in §1 of Gorodetsky's paper on sums of two squares](https://msp.org/ant/2023/17-3/ant-v17-n3-p06-s.pdf#page=1). There are O(H) centers and 2J+1 shifts. The paired-central branch therefore covers O((J+1)X/sqrt(log X)) distinct targets, density zero when J=o(sqrt(log X)). This does not cover perturbations of an off-center member of an opposite pair: after such a shift the two quadratic coefficients generally differ and vary with the center.

## Four addresses: no alternative reflection can evade the lattice obstruction

Subtract the common mean c and write centered coordinates as (u+v+w,u−v−w,−u+v−w,−u−v+w). The moments are

    p₂ = 4(u²+v²+w²),
    p₃ = 24uvw,
    p₄ = 4(u⁴+v⁴+w⁴)+24(u²v²+v²w²+w²u²).

A single sign change flips p₃ and fixes p₂,p₄. In fact on unordered addresses it is exactly the **central reflection**, not a second geometric route: changing two modes permutes the four points, so changing just one differs from changing all three by a permutation.

There is also a uniqueness statement without making any assumption about the transformation. Newton's identities give the centered multiset polynomial

    Z⁴ − (p₂/2) Z² − (p₃/3) Z + p₂²/8 − p₄/4.

If another centered four-tuple has the same p₂,p₄ and opposite p₃, its polynomial is precisely the original evaluated at −Z. Therefore every matching opposite-defect frame at the same center is the reflected multiset (multiplicities included). For integer addresses of total S=4c its entries are S/2−x_i. Such a frame is integral iff S is even. If positive indices are required, it must also satisfy max x_i≤S/2−1. When the partner exists, the difference of the two unreflected and reflected tetrahedral sums is p₃/3=8uvw, since all the other terms in Σ F(c+y_i) agree.

For {2,4,6,8} and {1,3,5,7}, the modes are (−2,−1,0): opposite pairs and no defect, with the sets related by a translation. For {2,3,5,7}, the modes are (−7/4,−3/4,1/4), p₃=63/8. The reflection is {3/2,7/2,11/2,13/2}. **No alternate integer four-address multiset** can realize its opposite cubic defect at the same center with matching quadratic and quartic moments. This proves an exact limit of the template, not a statement about Fermat-prime counts or primes in square intervals.

## Connected sources

- [Rotating-core mod-four classification](https://github.com/eliottcassidy2000/each-problem/commit/3e189c9b34b7a18c48b8fdbb71974ef390fa4bd9): legitimate geometric motion and integrality are separate constraints; the four-address polynomial now makes the reflected sheet unique.
- [Golay diagonal fibers](https://github.com/eliottcassidy2000/math/commit/d60cff1b231e203939c2e9c1f4c347ca2a361d37): size in an entire union can hide a small conditioned fiber. Here height counts are for each common normalized edit before adding the union bound.
- [The cuff double](https://github.com/eliottcassidy2000/math/commit/12990671b75180477e70756b43697d6f270bbebd): a marked change of sheet is retained even when a lower register ties.
- [Grid-invisible pinches](https://github.com/eliottcassidy2000/math/commit/a81a726d0e4d6e6afd13be46c553617ea58b2595): an exact real condition need not align with the intended integral grid. The four-address half-step is such an obstruction, proved here by uniqueness rather than analogy.

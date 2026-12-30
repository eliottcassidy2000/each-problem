# Uniform positive apex gap across the full signed-minimal n14 spine family (S579)

Source [S579/HYP-2101](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57270-L57281) proposes a certificate sheaf gluing cheap-pair and positive-measure sections over the mod-7 apex seam. The [reviewed all-512 arbitrary-height subtree](https://github.com/eliottcassidy2000/proven-conjectures/commit/7b9d722f03e9d6d26aa6fbe3633ac8bd9b47a603) now gives a genuine quantitative version rather than a bounded cover audit.

Let V contain any one of the 512 signed minimal nine-unit spines modulo 27 plus four arbitrary distinct positive speeds outside the spine. The known tight four sets are AP, V*, and their doubles. **Uniform gap theorem:** every other V satisfies
    M(V)>1/14+10^(−13).
This is independent of the height of any extra speed and uses no assumption about cheap-pair status. Together with the previous equality classification, it proves that on this whole subfamily the only measure-zero good-time sets at threshold 1/14 are precisely the four tight sets. In each tight set the pair of speeds (1,13) or its double has a literal pinch certificate: t=1/14 or 1/28, respectively. Thus the archived measure-zero⇒cheap-pair bridge holds on this entire infinite-height sector. It also holds on the [reviewed eight-canonical-fixed plus arbitrary five](https://github.com/eliottcassidy2000/proven-conjectures/commit/20e9cab9d0d8a7b10dfd270fa1a037235f71b0e3) sector, with only the two undoubled tight sets, although the numerical uniform bound below is calculated from the all-512 tree.

Proof. Recall the exact unfolded rational tree: each internal prefix has r remaining extra speeds (1≤r≤4), a longest closed safe interval [a,b] of length l=b−a>0 at theta0=1/14, and cutoff
    B=floor(6r/(7(7−r)l)).
All completions whose next extra speed exceeds B are certified by union bound. Let v0=B+1. At theta0 the guaranteed positive slack is
    S=(1−r/7)l−r*6/(49v0)>0
by the strict cutoff inequality. The tree has all enumerated speeds ≤146 (the initial spines ≤26), B≤146, verified by the independent exact audit. Every safe interval endpoint is a literal rational with denominator at most D=14*146=2044, so every positive length has denominator at most D². Hence S, a positive rational, is at least
    1/(49*147*D²).
This uses a product bound on its denominators, not numerical rounding.

For any epsilon>0 small enough to leave a nonempty interval, trim [a,b] to [a+epsilon,b−epsilon]. Each fixed speed is at least 1, and [a,b] lies in a single closed good component for each fixed speed, so the trimmed interval is safe for all fixed speeds at theta=theta0+epsilon. The remaining r speeds are ≥v0, and their periodic bad-set mean and discrepancy oscillation are respectively 2theta and 2theta(1−2theta)/v. Thus a sufficient strict inequality is
    F(epsilon)=(1−2r theta)(l−2epsilon)−r*2theta(1−2theta)/v0>0.
Direct expansion gives F(epsilon)=S−A epsilon+(4r+4r/v0)epsilon², where
    A=2(1−r/7)+2rl+10r/(7v0) ≤ 4r+2 ≤18
using l≤1 and v0≥1. For epsilon=10^−13, both l−2epsilon>0 (l≥1/D²) and
    18epsilon < 1/(49*147*2044²)
hold by exact integer comparison. Hence F(epsilon)>0 on every infinite-height tail. A positive measure remainder permits avoiding every equality endpoint, so the margin is strict.

At any terminal full non-tight leaf, the previously audited tree has a positive-length safe interval of length at least 1/D². Trimming by epsilon on both ends again produces strict safety at theta0+epsilon after excluding finitely many endpoints. This covers every non-tight V, either incident to a fast tail at some prefix or one of the finite positive leaves. The only four isolated full leaves are precisely AP,V*, and their doubles. Their complete equality time decks and pinch pairs were independently verified. No other measure-zero case remains in this sector.

This is a conservative rational gap, not an asserted sharp second value. The same exact computation can improve it by retaining the actual slack l and v0 at each node rather than a worst-case height/denominator product. The complete general n=14 statement is still open here: sets with no nine signed minimal unit representatives and no eight canonical fixed speeds have not been certified by these results.

Connections: [S579 apex chart](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57270-L57281), [S570 second-gap asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/deb94a8c70f2ce5cb9dcbbdec83859a13f2b4393), [S574 fixed observer height escape](https://github.com/eliottcassidy2000/proven-conjectures/commit/b32ca51d0967a8f563f06a818b635acb548ce6d2). The absolute estimated tail expenditure is a real interval margin, analogous to the physical Collatz reciprocal cost; a fixed finite word register alone would not provide it.

## Stronger exact uniform gap from a second independent scan

[Erdős replay](https://github.com/eliottcassidy2000/each-problem/commit/5232fdf2e913001c3d4f7cabc822c4fe52f3e55f) independently verifies the conservative denominator proof and scans actual S/(2A) at every internal node. Exact minima by depths 0,1,2,3 are 3/3295712, 1/1407427, 1/2701048, 3/5826926; the positive leaf minimum l/3 is 1/4368. Since the quadratic coefficient in F is strictly positive, epsilon=S/A is also strictly valid: S<(1−r/7)l and A≥2(1−r/7) ensure epsilon<l/2. Thus the stronger uniform bound is **M(V)>1/14+1/1350524** for every non-tight member. The all-512 finite branch counts were independently repeated. This is a certified lower bound for the next positive gap, not an exact second maximin value; a separate sharper threshold search is underway.

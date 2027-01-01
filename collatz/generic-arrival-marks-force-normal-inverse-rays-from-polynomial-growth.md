# Terminal marks force parity normality on every sufficiently growing inverse ray

Let T(n)=n/2 on evens and (3n+1)/2 on odds. Fix y≥1. A physical first-visit ray is an infinite string of positive integers x_0=y, T(x_i)=x_(i−1), x_i≠y for i>0. Its vertices are distinct. Write

    θ=log₂3,   γ=1−θ/2,   p=1/θ,   h=H₂(p),
    D_z = 3^j z/(2^t y) for first arrival at y in t steps with j odd departures.

The ray mark v=lim D_(x_i) exists: each extra edge multiplies by 1 on evens or 3x_i/(3x_i+1) on odds.

**Theorem.** Outside a set of marks of zero Hausdorff measure for g(r)=r(1+log(1/r)), every such ray with x_i ≥ c i^a eventually for some c>0 and

    a > 1/(1−h) = 19.98222668...     (so a=20 works)

has, simultaneously for every fixed nonempty binary word w, the following estimates. Count overlapping occurrences in the parity letters of x_1,...,x_n:

    #w = n/2^|w| + O_(ray,w)(√(n log n)),
    log₂ x_n = γ n + O_ray(√(n log n)).

Here 1−h=0.05004447...; the inequality for 20 can also be checked by truncating log x = 2 Σ_{k≥0} t^(2k+1)/(2k+1), t=(x−1)/(x+1), after 40 terms at x=2,3,p,1−p with the geometric remainder. In particular all sufficiently growing rays with the same generic mark have the same normal frequencies. This is not injectivity.

**Application to Plasma.** Use the [terminal support theorem](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/arrival_profiles.tex#L535-L567), its [minimum partition and closure lemma](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/arrival_profiles.tex#L820-L890) and [gauge argument](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/arrival_profiles.tex#L948-L978) as source premises. For 3∤y, for μ_y-almost every v there exists at least one such ray, and the theorem applies to all qualifying rays over it. Indeed μ_y ignores g-null sets, so in particular the closure remainder of dimension <1 and all countably many finite marks. A fixed minimizing site z then suffices along a sequence of paths approaching v. Their lengths tend to infinity and the reverse tree is finitely branching. Pass to a diagonal limit of reverse prefixes. At distance i before z each vertex exceeds 2^(i/16)z; the mark error after truncation is bounded by the remaining geometric sum of 1/(3x_i). Thus this physical ray has mark v and exponential growth. The deterministic exceptional-set theorem below is independent of the source's density and profile theorems.

## Step 1. A tail record has a small mark interval

Call i a record if x_j≥x_i for all j≥i. There are arbitrarily late records, and the minimum on any infinite tail is one. For z=x_i at a record,

    0 ≤ D_z−v ≤ Σ_(j>i) 1/(3x_j).

For polynomial growth as above the right side is O_(ray)(z^(-1+1/a)): split the sum of 1/max(z,c j^a) at (z/c)^(1/a). For exponential growth it is O_(ray)((1+log z)/z) instead. These bounds concern the actual ray, not an independent walk.

## Step 2. Bootstrap polynomial growth to exponential growth

It suffices to take countably many rational a above the threshold and integer bounds for the implied constants. Fix one a, and choose 1/2<q<p such that H₂(q)<1−1/a. On 2^m≤z<2^(m+1) put L=m−l with l fixed and 2^l>y. For z=x_i one has i≥L, because T^k z≥z/2^k.

The number of z in this bin with more than qL odd departures in their first L steps is O_l(2^(m H₂(q))). This uses the binomial bound and the parity bijection mod 2^L: the two lifts of a length-k residue differ at step k by an odd power of 3 and so split at the next letter. It does not assume independence along a ray.

Around D_z of each such exceptional visitor put an interval of radius M 2^(-m(1−1/a)), M a fixed integer. The g-cost summed over all m is finite by the strict entropy inequality. Thus the limsup has g-measure zero, also after union over M. Outside that set every sufficiently large record has at most qL odd steps in its first L forward steps.

For those records, T^L z ≤ 3^(qL) z/2^L + (3/2)^(qL) − 1, by moving all odd updates last to maximize the affine intercept. Hence for some fixed ρ<1 and large m, log₂ T^L z ≤ ρm. Choose k∈[0,L] minimizing T^k z. Then k>0, and i−k is again a tail record: we minimized over the intervening segment and all sites after i are ≥z. Its bin index is at most ρm.

Iterate. The distance back to a bounded bin is ≤m/(1−ρ), summing the lengths of the blocks. The ray has only finitely many visits to bounded bins. Therefore i=O_ray(m) at every large record. For any other i take the minimum x_j over j≥i: it is a record and x_i≥x_j≥2^(c' j)≥2^(c' i) for some c'>0 eventually. This proves the bootstrap.

## Step 3. Control all intervening prefixes, not just one endpoint

For each fixed word w of length b, apart from O_b(2^m m^(-6)) integers in the m-th bin, its count in **every** prefix of length k≤L differs from k/2^b by at most C_b √(m log m). Indeed in independent fair bits group starting positions by residue mod b, so indicators within a group are independent. The exponential bound for sums of bounded independent indicators (or the exponential moment with centered single-letter bound exp(t²/8)) gives a tail ≤2b exp(−2u²/(b²m)) at deviation u, up to the bounded end effect. Sum over k and increase C_b. The parity bijection gives the claimed integer count.

For exponential rays the record intervals now have radius at most M(m+1)2^(-m). Their exceptional g-cost per bin is O_(M,b)(m^(-4)), summable. Remove the countable union of the resulting null sets. Use the same descending record chain from Step 2. Each block is read in reverse, so use the estimate for the reversed word. Any subinterval is a difference of two prefixes up to O(b) boundary occurrences. Thus every block, even a partially retained one, costs O_b(√(m log m)) in discrepancy. The bin sizes decrease geometrically and there are O(log m) joins; their combined error is O_b(√(m log m)).

To stop at any requested n, begin the chain at the minimum x_j over j≥n. Its bin index satisfies m≤log₂ x_n≤n+log₂ y since a reverse step at most doubles. Intersect the blocks with [1,n], retaining a bounded initial piece. This proves the assertion for all n. Finally log₂ x_n=log₂ y+n−θ J_n+log₂ D_(x_n), where J_n counts odd sites. Exponential growth makes the last term bounded by convergence of the correction product to a positive number. The one-letter case now gives the height estimate.

The threshold comes from the entropy cost of a slow prefix versus the diameter of a record's possible remaining mark. It is sufficient, not asserted sharp. We neither exclude slow rays over the same mark nor imply that all forward starts reach y.

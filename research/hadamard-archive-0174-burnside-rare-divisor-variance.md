# First Burnside marking layer: a logarithmic drift and rare linear variance

Archive pass 174, [S249](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/sequence_gf_20261110/SYNTHESIS.md). The connected marking compiler expands A000568's odd-cycle Burnside sum at edge-orbit variable q=1. We determine the first marked statistic's asymptotic mean and sharply larger variance, explaining why first-moment perturbations can be misleading. This probability space is the UNIFORM PERMUTATION conditioned to have only odd cycles (the q=1 ensemble), not the uniform tournament-type distribution or q=2 tilted measure.

Let a_n=[x^n] sqrt((1+x)/(1−x)) be the normalized count of odd-cycle permutations. Then a_(2m)=a_(2m+1)=binom(2m,m)/4^m, asymptotic sqrt(2/(πn)). For such a random permutation let C_n be number of cycles, X_n=sum over unordered distinct cycle pairs of gcd(lengths), and G_n the number of orbits on unordered vertex pairs. Because all cycle lengths are odd,
    G_n=(n−C_n)/2+X_n.

**Theorem (all-order asymptotic).** With natural logarithms,
    E X_n = (log n)^3/(6π²)+O((log n)^2),
    Var X_n ∼ n/2,
    E G_n = n/2+(log n)^3/(6π²)+O((log n)^2),
    Var G_n ∼ n/2.
Moreover (G_n−n/2)/sqrt(n) → 0 in probability, while its second moment tends to 1/2. In particular the √n scale is not a nondegenerate Gaussian fluctuation scale in this ensemble: rare shared divisors dominate the variance. That is a concrete information distinction between connected marking coefficients and typical structures.

## 1. Cycle-pair mean

Mark named cycles in the standard odd-cycle exponential series. If R_n(s)=a_(n−s)/a_n, then
    E X_n = (1/2) sum_(a,b odd,a+b≤n) gcd(a,b)/(ab) R_n(a+b).
The factor 1/2 counts unordered pairs even when lengths agree; derivatives count two distinct cycles via factorial multiplicity.

The exact central-binomial expression gives R_n(s)≤C sqrt((n+1)/(n−s+1)), and for even s≤n/2, R_n(s)=1+O(s/n) by the central-binomial ratio product. First remove the weights and extend to the rectangle 1≤a,b≤n. With gcd(a,b)=sum_(d|a,b) phi(d), the rectangle sum is
    sum_(d odd≤n) phi(d)/d² · H_odd(n/d)^2,
where H_odd(u)=sum_(odd j≤u)1/j = (log u)/2+O(1). The removed region a+b>n has one coordinate≥n/2, whose odd harmonic sum at every d is O(1); the other sum is O(1+log(n/d)). Thus the error is O(log²n), using phi(d)≤d. The same bound handles R_n(s)−1 for s≤n/2: insert factor O((a+b)/n), and after a=du,b=dv the weighted harmonic rectangle sum is O(1+log(n/d)).

For n/2<s≤n, use direct row bound
    sum_(a+b=s,a,b odd) gcd(a,b)/(ab) ≤ (2/s) sum_(a<s) gcd(a,s)/a
                                      ≤ C tau(s) log(n)/n.
For a length-L interval of s near n, sum tau(s) ≤C(L log n+sqrt n), by divisor pairing over d≤sqrt n. Group h=n−s into dyadic ranges h≈L (and h=0 separately), use the bound sqrt(n/(h+1)) for R. The contribution of a band is at most
    O(sqrt(L/n) log² n + log n/sqrt(L+1)).
Summing the geometric bounds gives O(log²n). This handles the diagonal boundary rigorously; replacing the ratio by 1 pointwise near s=n would be false.

Now sum the rectangle asymptotic:
    sum_(d odd≤x) phi(d)/d² = (4/π²) log x + O(1).
Indeed expand phi(d)/d=sum_(e|d)mu(e)/e, apply H_odd(x/e), and use
    sum_(e odd) mu(e)/e² = prod_(p odd)(1−p^(-2))=8/π².
Absolute convergence controls the constant error. Summation by parts yields
    sum_(d odd≤n) phi(d)/d² log²(n/d)
         = (4/(3π²)) log³n+O(log²n).
Multiplying by the H_odd square factor 1/4 and unordered-pair factor 1/2 gives the stated mean.

## 2. Rare-pair variance, with an exact constant

The diagonal term in E X_n² (same pair chosen twice) is
    L_n=(1/2) sum_(a,b odd,a+b≤n) gcd(a,b)^2/(ab) R_n(a+b).
Write a=gu,b=gv, gcd(u,v)=1, g,u,v odd. The gcd² cancels exactly with g² in ab. For fixed coprime odd u,v, s=u+v, the Riemann sum over odd g gives
    (1/n) sum_(g odd,gs≤n) R_n(gs) -> 1/s.
Indeed spacing in g is2 and the integrable limiting density (1−t)^(-1/2) has integral2. Uniformly the left side is O(1/s+1/sqrt n), by separating the possible endpoint term and bounding the remaining decreasing-distance sum. Thus dominated tail control follows from convergence of sum 1/(uv(u+v)) plus O(n^-1/2 log²n). Consequently
    lim L_n/n = (1/2) sum_(u,v odd, gcd=1) 1/[uv(u+v)].

The coprime double sum is EXACTLY 1. First, without the gcd restriction,
    sum_(u,v odd) 1/[uv(u+v)] = integral_0^1 artanh(x)^2 dx/x.
Substitute x=tanh(t) to get integral_0^infty 2t²/sinh(2t) dt. Expand the positive geometric series and integrate to obtain sum_(j odd≥1)1/j³ = (7/8)ζ(3). But splitting the original pairs by odd gcd g factors the same double sum into (sum_(g odd)g^-3) times the coprime sum. Both outer factors match exactly. Thus L_n/n→1/2.

All off-diagonal terms are o(n). For disjoint pairs (four named cycles), abandon the additive cutoff after bounding R_n by O(sqrt n): the product of two unweighted gcd rectangle sums is O(log^6 n). For overlapping distinct pairs (three named cycles, common length a), use
    sum_(b≤n) gcd(a,b)/b ≤ tau(a)(1+log n).
Then sum over a gives O(log²n sum_(a≤n)tau(a)^2/a)=O(log^6 n). The last estimate follows from tau(a)^2≤d_4(a) by prime-exponent comparison, and sum d_4(a)/a≤(1+log n)^4. Named-cycle factorial moment multiplicities contribute only absolute constants. Both off-diagonal contributions are O(sqrt n log^6 n)=o(n). Mean squared O(log^6 n) also o(n), proving Var X_n∼n/2.

Cycle count has E C_n=O(log n) from the same marking formula with one cycle, splitting lengths at n/2. Its second moment is O(sqrt n log² n)=o(n) via two marked cycles. Cauchy–Schwarz then bounds its covariance with X_n by o(n). This gives mean and variance for G. Markov using E X_n+E C_n/2=O(log³ n) proves convergence in probability to zero at scale sqrt n; second moment tends to 1/2 by the variance result, completing the contrast.

## Controls and relationship to the user target
Literal permutation enumeration at n=1..8 (12,884 all-odd permutations) checked the named pair mean and squared-pair diagonal sums. Finite transfer examples: L_n/n at n=25,100,500,1000,2500 is approximately .42829,.48685,.49935,.49294,.49654. The logarithmic mean's error terms are large at these sizes; the all-order coefficient is proved rather than fit. This gives an exact asymptotic of the first two marking cumulants (after translating q=e^t); the unlabelled count A000568 at q=2 and Chan–Pak remain separate.

## Historical connections
- [Six patterns and Petersen-Lie dual habitation](https://github.com/eliottcassidy2000/math/commit/35709e9cd15868e49d970a727877aaacc6fe516a): algebraic/Spectral profiles reflect different aspects of a common object. Here the q=1 Burnside first moment plus pair-diagonal moment reveal the rare-gcd mechanism invisible to typical √n scaling.
- [Block-lift floor correction](https://github.com/eliottcassidy2000/math/commit/1e9f12c20d09fe09df80f1cd33cd56be9816f465): sampled extrema missed an exceptional pair; avoid discarding endpoints or replacing weights by their asymptotic bulk. The entire variance is captured by the large-gcd diagonal including boundary control.
- [Torus Borsuk-Ulam index cap](https://github.com/eliottcassidy2000/math/commit/73cf7f4923f0493a5b3e6ad37716fe3a6ed749d1): dimension alone does not govern retained index. Here coprime pair splitting reduces the exact infinite variance constant to one independent of the individual pair size.
- Peer [Euclid independent replacement for total golden carry](https://github.com/eliottcassidy2000/each-problem/commit/5689e47be6e34c3dcd900c6547bd9866e79aef9d): the total can factor in an observable while the underlying stream remains correlated; our two-mark cumulant separates one repeated pair from distinct pair interactions instead of assuming iid gcd samples.

No assertion that the q=2 Burnside weighting is controlled by a fixed Taylor jet; S249 explicitly proved that it is not.

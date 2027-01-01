# Finite prognostic comparison chambers and exact conglomerability test

2027-01-01 Gauss. **Finite numerical experiment, not an infinite Borel counterexample.** Source read: [Glazer's actual P1–P6](https://github.com/elliotglazer/coin-flips/blob/main/borel-prognostics.tex#L86-L100), [finite-coordinate weak independence obstruction](https://github.com/elliotglazer/coin-flips/blob/main/borel-prognostics.tex#L1455-L1474), and [the finite polynomial-sign discussion](https://github.com/elliotglazer/coin-flips/blob/main/borel-prognostics.tex#L1554-L1592). The latter already notes finite comparison signs stabilize near a transcendental bias. We quantify near the rational fair-coin boundary and make a finite P6 chamber criterion for numerical mixtures.

## 1. Exact chamber criterion for all mixtures of a bias bank

Fix N>=1; use N+1 binary coordinates, with all finite partitions into an observed section block X and a conditioning block Y. Require Glazer's qualitative P6 with these finite sections, i.e. if marginal comparisons E_y<=F_y hold for every y, then the full comparison E<=F must hold. P6 when Y empty is tautological. For a set P contained in (0,1), consider every numerical mixture of Bernoulli product laws supported on P. Finite mixtures suffice for the necessity below.

For events E,F on m<=N coordinates, with t=p/(1-p),
beta_p(E)-beta_p(F)=(1-p)^m F_(E,F)(t), 
F_(E,F)(t)=sum_(k=0)^m c_k t^k, |c_k|<=binom(m,k), c_k integer.
Every such integer coefficient vector is realizable by assigning disjoint E-only and F-only events in each Hamming layer.

**Criterion.** All numerical mixtures on P satisfy finite P6 on every partition of N+1 coordinates iff no such difference polynomial has strictly opposite signs at two biases in P.
Sufficiency: all bias components agree in weak sign for a given event difference. If a prior mixture comparison is nonpositive and the component signs are all nonnegative, all components of positive mixture weight must have zero difference; all posterior components given any assignment y have exactly the same support (since all biases are interior), so the difference remains zero. Otherwise every component difference is nonpositive, a posterior mixture stays nonpositive. Therefore every section comparison remains true conditionally, and summing over y proves P6. All other P1–P5 hold for the numerical mixture on this finite block: positivity, cancellation and full coordinate permutation invariance, full support making weak null-independence immediate.

Necessity: if some m<=N polynomial has opposite signs at p and q, choose the unique positive mixing weights making the unconditional event difference zero. Condition on one extra coordinate being 1. The posterior reweights p and q by different factors, so the previously zero difference becomes strictly signed. Set the two global events to have the chosen E,F as sections on that outcome and both empty on the other outcome. All marginal sections tie, but the global events differ, violating P6 (one of the two ordered comparisons). No issue with unused coordinates. Thus the test is exact for universal mixture stability, not a numerical independence assumption. A fixed mixture with crossing signs might still satisfy P6 if its weights are far from that critical mixing weight.

## 2. Explicit fair-coin chamber, including rational endpoint

For any allowed F on m<=N expand F(1+x)=sum_j d_j x^j, all d_j integers. The coefficient l1 norm is bounded by sum_k binom(m,k)2^k=3^m. If F is nonzero, its first nonzero d_r has magnitude>=1. For 0<x<=1/(4*3^N), after dividing out x^r, the magnitude of the rest is <=3^N x <=1/4 (since x<=1 and each exponent in the rest is positive). Thus the entire right-hand interval has the same strict sign, and its closure including x=0 has no opposite signs. This works for ALL event comparisons of depth<=N simultaneously, even with multiple roots at 1.

Take the equal mixture of p=1/2 and q=(1+delta)/(2+delta), delta=1/(4*3^N). On N+1 coordinates it obeys finite P1–P6 on every partition; covariance of two distinct bits is (q-p)^2/4>0, so its numerical law is not product. Its qualitative order can still agree with the Bernoulli order of q on a bounded observation domain; do NOT claim that the preorder lacks a Bernoulli representative there. The point is finite comparison data cannot certify numerical independence. The example can be extended to a countably infinite numerical mixture, where the source's Borel weak independence fails because mutually exclusive bias-frequency events on disjoint coordinate sets are both positive.

## 3. A nearby explicit separating comparison

For m even, let c_k=binom(m,k) for k<m/2, c_k=-binom(m,k) for k>m/2, and c_(m/2)=1. This is literally E consisting of all lower-weight strings plus one central string, F all higher-weight strings. Then F(1)=1 and
-F'(1)=D_m=(m/2)(binom(m,m/2)-1).
To verify, sum pairs k,m-k and use (m-2k)binom(m,k)=m[binom(m-1,k)-binom(m-1,k-1)].
More generally for t>=1 each negative pair derivative is <=-(m-2k)binom(m,k) t^(m/2-1), as its larger exponent has larger coefficient. The central term gives +m/2 t^(m/2-1). Hence F'(t)<=-D_m t^(m/2-1)<=-D_m. The unique root lies in (1,1+1/D_m] and t=1+2/D_m gives strict negative difference. By Stirling 1/D_m=Theta(2^-m/sqrt(m)). Thus the right-hand fair-coin chamber cannot extend beyond that explicit scale for m<=N (take the largest even m). The universal lower radius 1/(4*3^N) and this upper radius do not match; exact first root is a separate finite polynomial problem. The necessity construction above converts this literal majority-layer comparison into a finite P6 failure using only one extra coordinate at a suitable positive mixture weight.

## 4. Complement to the tournament tilted cut witness

For the peers' uniform tournament tilted by symmetrized outward cut character of fixed shore size a<n/2 and even a(n-a), density 1+eta average_C chi_C with |eta|<1, the only nonconstant Walsh degrees are a(n-a). Therefore every edge bank of fewer than a(n-a) edges is iid fair, and so are all disjoint vertex-card banks. Weak null-independence on every disjoint edge bank, of any size, is trivial by full support; full coordinate permutation axiom does not hold in general (only vertex exchangeability). There is a literal P6-style failure at exactly a(n-a) observed edges: split one complete cut C into nonempty disjoint inner and outer banks U,V. Define E={chi_U=chi_V}, F={chi_U=-chi_V} in a common directed reference. For each assignment of V, the two inner parity halves have identical fair marginal probabilities, yet P(E)-P(F)=E chi_C=eta/binom(n,a), up to the fixed directed reference sign, nonzero. For fewer edges the marginal law is uniform product, so such a local failure cannot occur. This directly links the saturated Hamilton cut to the scale at which the section comparison itself fails; no assertion of the full Borel axioms on the tournament-edge space.

## Archive lenses
- [law-defect entropy compression](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L42158-L42161): compare exact comparison read with numerical mass.
- [source perspective slice](https://github.com/eliottcassidy2000/math/blob/8d7e425689ea32750a64d6c2aa4737169bc9db28/05-knowledge/hypotheses/HYP-2120-lrc-perspectives-source-slice.md): the canonical slice and full chart differ.
- [pair resonance versus higher screening](https://github.com/eliottcassidy2000/math/blob/a204b5da02f9918beb40424a559392ccd2b9c43b/07-reflections/the-fourier-pair-resonance-kernel-is-exact-11-over-7203-and-the-screening-is-the-rest-opus-S151.md): a low-order observer does not automatically read the full dependence.
- [hidden mixed direction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md).

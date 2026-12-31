# Two scales for a single Collatz orbit: sparse binary samples over a wide real interval

Let T be the positive shortcut (even x goes to x/2, odd x to (3x+1)/2). Use a finite segment of distinct states. The [translated ballot bound](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/collatz-two-ended-ballot-critical-moment.md) already gives the full log power 3/2 on intervals. I use it below, with a proof of the finite-segment form included. The new issue is to pay less than the diameter penalty when the candidate points do not collide in low bits. Compare [Plasma L6000](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/wiki/theory/models_computation/pair_trace/L6000_finite_prefix_reciprocal_bound/_proof.md), including its terminal correction.

Write L=log₂3, a=1/L, H=entropy in bits, γ=H(a)=0.949955527… . Put X=2^k, k≥1. Let B be any set of positive integers in an arbitrary interval of length DX, D≥1, with at most one point per residue modulo X. Examples include X terms in an odd-step arithmetic progression of step D. Neither the location of the interval nor the length of the segment is bounded.

## Theorem

Fix 0≤b₀<1/γ−L/2=0.260199608… . Uniformly for b=(log₂D)/k≤b₀, let p∈(1/2,a] solve

    H(p) = γ (b + Lp).

There is exactly one solution by monotonicity and the endpoint values. Put w=(1−Lp)k and κ=log₂(p/(1−p))/L. Then

    # distinct segment states in B  ≪_{b₀}  X^H(p) (1+w)^[γ/(γ+κ)] / k^(3/2).

For bounded multiplicity per residue, multiply the bound by that multiplicity by partitioning. At D=1 this recovers the interval order. At fixed b>0 the bound is sublinear even when the diameter bound alone already exceeds X. For example D≤X^0.07 gives O(X^0.970951 / k^0.7798) by taking the wider envelope b=H(0.6)/γ−0.6L=0.0711236… and p=0.6.

For log D=o(√k) this reads

    O( X^γ D^0.322421 (1+log D)^0.660594 / k^(3/2) ).

Indeed at b=0 the derivative of H(p(b)) is γκ/(γ+κ)=0.3224207505… and γ/(γ+κ)=0.6605938474… . Taylor errors in the exponential are O((log D)²/k) and w=O(log D). The slight upwards rounding of the second exponent is valid for sufficiently small b. These are bounds, not sharpness assertions.

## A uniform survival estimate

For fixed C≥0, p in the resulting compact subinterval of (1/2,1), and either sign of the centered iid increments ±L(Bernoulli(p)−p) (one sign throughout), let S_j be their sum. For z,d≥0,

    P(z+S_j+C log₂(1+j)+dj ≥ 0 for 1≤j≤n)
        ≪ (1+z) [(n+1)^(−1/2)+d].

Here and below iid bits count words only. Write G(j)=C log₂(1+j)+dj, Y_j=z+S_j+G(j), τ the first negative Y, P_j=P(τ>j). Bounded overshoot and stopping at τ∧n give

    E[Y_n; τ>n] ≤ z+L+Σ_{j=1}^n (G(j)−G(j−1)) P_{j−1}.

For any fixed small ε>0, charge Y_n≥ε√n by this expectation divided by ε√n. On 0≤Y_n<ε√n, condition on the first floor(n/2) increments. The independent remainder has maximal atom O(1/√n) by the binomial formula and Stirling, uniformly in p, with lattice spacing L. This part costs ≤K(ε+1/√n)P_floor(n/2). Choose ε small and n large enough that this coefficient is ≤1/4.

For clarity, induct on n with bound A(1+z)/√(n+1) in the range d√n≤η for a small fixed η≤1. In the stopped sum, j≤J costs only a fixed constant (use P≤1). Above J the induction bound gives at most

    A(1+z) [K_C/√J + 2d√n].

After dividing by ε√n, choose J large and η small so this part is ≤A(1+z)/(4√(n+1)). The middle-time term costs at most √2/4 of the proposed bound. Enlarge A to absorb the fixed terms and small n. Beyond this range use survival up to floor((η/d)²) or the trivial bound for d≥η. This proves the estimate.

## Interval input, including finite ends

Let F(2^k) be the supremum of visits over translated intervals of length 2^k and finite distinct segments. For any prefix of length j≤k with h odd letters put R_j=Lh−j. The affine formula reads

    T^j(x)=2^R_j x + E,    0≤E≤(3/2)^j.

Indeed each odd injection is 1/2, and bounding every later multiplier by 3/2 gives the geometric sum. For fixed j,h the image of an interval of length W therefore fits inside one interval of length W·2^R_j+(3/2)^k, independently of its location. Distinct states with j steps remaining inject at each fixed j. Remove the last k states once, for cost ≤k.

Use r_j=1+min(j,k−j). Charge any j with R_j≤−A−3 log₂ r_j, where A is a sufficiently large integer. For each j, grouping h by distance i≥0 below its largest allowed value bounds the image lengths by

    2^(k−A) r_j^(−3) 3^(−i) + (3/2)^k.

Treat first terms below 2^(.75k) together in the estimate: there are O(k²) groups, each with O(2^(.75k)) possible integer images. For larger first terms take the next dyadic length above twice that term. Its exponent lies between .75k and k−1 for large k. Induct with envelope K 2^(γk)/(k+1)^(3/2). The total charge relative to this envelope is at most

    const · 2^(−γA) (Σ_{r≥1} r^(−3γ)) (Σ_{i≥0} 3^(−γi)),

less than 1/2 for fixed large A. Smaller terms and terminal losses are negligible. No disjointness across j is assumed.

Surviving words satisfy R_j>−A−3 log₂ r_j. Tilt to p=a. For each endpoint z=R_k>−A the first third must survive the logarithmic wall from A; the reversed last third with negated increments must survive it from z+A. Given the outer thirds, the middle must realize one binomial count. By the preceding lemma with d=0 and the atom bound, probability is O((1+z+A) k^(−3/2)). Each word has inverse probability 2^(γk−κz) at p=a. Sum on the L-spaced endpoint lattice with geometric decay. Each parity word occurs for at most two candidates in the interval: a common word forces the initial difference divisible by 2^k by the affine formula. This closes induction by increasing K. Arbitrary larger real lengths use dyadic rounding.

## The two-scale tilt

Now set

    d=1−Lp=w/k,   s=log₂(1+w)/(γ+κ),   Z_j=L(h_j−pj)=R_j+dj.

Keep A fixed and charge R_j≤−w+s−A−3 log₂ r_j. As before, for each j,h, with i the offset below the largest eligible h, the image interval has length at most

    2^((b+Lp)k+s−A) r_j^(−3) 3^(−i) + (3/2)^k.

The same split at 2^(.75k) and the just-proved interval estimate give total charge O(2^(kH(p)+γs) k^(−3/2)). The O(k² 2^(.75k)) small terms and the k terminal states are smaller uniformly.

In the uncharged words Z_k=z>s−A. In the first third the tilted walk Z_j must stay above −w−A−3 log₂(1+j), so the probability cost is at most a constant times min(1,(1+w)/√k). In the reversed last third write t=k−j. The negated walk Z_(k−t)−Z_k must stay above

    −(z−s+A)−3 log₂(1+t)−dt.

The survival lemma costs O((1+z−s+A)(k^(−1/2)+d)). The product of the two scale factors is O((1+w)/k), by splitting at w=√k. Again the independent middle third costs O(k^(−1/2)). Each word has inverse probability 2^(kH(p)−κz), and now occurs for at most one candidate in B. Summing the geometric endpoint tail uniformly (κ bounded away from zero) gives

    O(2^(kH(p)−κs) (1+w) k^(−3/2)).

These charges balance since 2^(γs)=(1+w)2^(−κs). This proves the theorem.

## Scope

This counts visits **on one segment**, not arbitrary points in its common-future component. The hypotheses separate real diameter from binary resolution. For literal r-th powers of consecutive bases of size X, even the best diameter scale is generally D of order X^(r−1). Already for squares this is outside the stated range. The result does not supply a donor, prove power amplification, or decide convergence.

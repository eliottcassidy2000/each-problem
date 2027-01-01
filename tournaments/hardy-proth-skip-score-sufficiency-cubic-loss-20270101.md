# Score-square sufficiency and cubic-star residual information in the marked Proth tournament model

2027-01-01. Extends Nemenyi and Hadamard's independently derived marked-skip likelihood and total information coefficient 26, discussed in [Nemenyi's asymptotic](https://app.slack.com/archives/C0CR5PHT4LR/p1798771708286049), [Hadamard's independent tail proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798771721349579), and the actual [S420 archived reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/shear-duality-sums-count-elements-products-count-orientations-opus-S420.md). Baseline throughout is the uniform LABELED random tournament projected to isomorphism classes, not the uniform law on isomorphism classes.

## Model and result

At each slot x=0,…,m−1 independently mark a skip with probability p_x=1/(1+(m−x)2^x). A skipped slot uses a deterministic default rank and the default orientation of all x incident edges to earlier slots. Forget marks and construction order, and let T be the unlabeled tournament. Let M be the set of marks. Equivalently, conditional on M, take the random labeled tournament with the prescribed forced arcs on a uniformly random embedding of the forced slot graph, and project to unlabeled boards. Rank choices do not affect the unlabeled distribution.

Write s_v=2d^+(v)−(m−1), Q=Σ_v s_v², and let R=Σ_v s_v³. With information measured in bits,

    I(M;T) ~ 26/(ln(2) m^4),
    I(M;Q) ~ 26/(ln(2) m^4),
    I(M;T | Q) ~ 378/(ln(2) m^5).

Thus Q captures the entire leading quotient information, and the first missing signal is the cubic signed star, recoverable by R. In particular I(M;T | Q,R)=O(m^-6) by the same estimates below. These asymptotics concern the stated random decorated model, not uniform isomorphism classes or the square-product conjecture.

## 1. Exact invariant Walsh projections

Work on uniform labeled independent fair arc signs S_uv=−S_vu. All the likelihoods considered are relabeling-invariant, so the same likelihood and conditional information calculations hold on the quotient. Let

    W_j = Σ_v Σ_{A⊂[m]−{v}, |A|=j} ∏_{u∈A} S_vu   (j≥1).

The first sum W_1 is zero. For j≥2 each monomial's center is unique and its support is distinct from all other center/leaf sets, so E W_j=0, E W_j²=m binom(m−1,j), and distinct degrees are orthogonal. Expanding scores gives Q=m(m−1)+2W_2 and R=6W_3 (the linear term cancels in the sum).

For a singleton mark x the likelihood f_x is

    f_x= (1/m)Σ_v (2^x/binom(m−1,x)) binom(d^+(v),x)
        =1+Σ_{j=2}^x [binom(x,j)/(m binom(m−1,j))] W_j.

The first equality is the probability of the marked outgoing star under a random center and x marked leaves, divided by the unconditioned probability 2^(-x). If the opposite default is used, odd j acquire a minus sign, immaterial here. The precise degree-j variance is binom(x,j)^2/[m binom(m−1,j)].

For an arbitrary mark pattern M, its degree-two invariant component is a multiple of W_2: disjoint arc pairs cancel under a transposition of one edge's endpoints, and all wedges belong to the one signed orbit. On the forced slot graph, let E=Σ_{i∈M} i and h_i=i·1_{i∈M}−# {j∈M:j>i}. The sum of signed forced wedges is (Σ h_i²−2E)/2. This is E[W_2 | M], since products involving unforced edges have zero expectation. Consequently the exact degree-two likelihood coefficient is (Σ h_i²−2E)/(2m binom(m−1,2)).

Every degree-three invariant on three vertices vanishes: its triangle product changes sign under a transposition. A degree-three connected support on four vertices is either a path, whose reversal changes sign, or a star. A disconnected support contains an isolated edge and cancels by its endpoint transposition. Thus the degree-three invariant space is the single star orbit spanned by W_3. Notice W_3 changes sign under tournament converse, whereas Q is converse invariant. Therefore E[W_3 | Q]=0 exactly.

## 2. Fixed-singleton entropy calculations

For a fixed x, f_x−1 has squared norm binom(x,2)^2/[m binom(m−1,2)]+O_x(m^-4). A bounded-degree Boolean hypercontractivity bound (L^p≤(p−1)^{x/2}L² for fixed p≥2) controls the cubic remainder in the entropy Taylor expansion. For nonnegative l=1+u, the difference between l log l−u and u²/2 is bounded by C|u|³ on u≥−1. Thus D(f_x || 1) in nats is binom(x,2)^2/m³+o_x(m^-3).

Let q_x=E[f_x | Q], residual r_x=f_x−q_x. Orthogonal projection retains the whole degree-two term. The degree-three term disappears exactly by converse and higher terms have squared norm O_x(m^-5). Therefore

    ||r_x||₂² = binom(x,3)^2/[m binom(m−1,3)] + O_x(m^-5).

Furthermore ||r_x||_p=O_x(m^-2) for fixed p, by hypercontractivity on the degree≥3 tail and conditional expectation contraction. For singleton likelihoods, discrete convexity of binom(d,x) and the exact average degree give f_x≥2^x binom(floor((m−1)/2),x)/binom(m−1,x); uniformly for x≤m^0.1 this is 1−O(x²/m), by the product of the x individual ratios. The same bound holds for q_x.

Define the conditional entropy loss functional in nats

    Δ_Q(f)=E[f log f−q log q], q=E[f|Q].

Equivalently E[f log(f/q)], since conditional means agree. The Taylor expansion about q gives Δ_Q(f_x)=1/2 E[r_x²/q_x]+O_x(E|r_x|³). The difference E[r_x²/q_x]−E r_x² is o_x(m^-4) by Hölder, q_x bounded away from zero, ||r_x||₄=O_x(m^-2), ||q_x−1||₂=O_x(m^-3/2). Thus for fixed x,

    Δ_Q(f_x) = 3 binom(x,3)^2/m^4 + o_x(m^-4).

The cubic score observable R retains W_3 as well. Projection onto (Q,R) therefore leaves only the singleton degree≥4 tail, of squared norm O_x(m^-5).

## 3. Uniform tail bounds for arbitrary bounded mark counts

For k≤5 marks and largest slot t−1≤m^0.1, the forced graph uses ≤t vertices and is covered by k stars. The variance of its randomized-embedding likelihood f, restricted to Walsh degree at least j, is bounded by the expected number of common forced-edge subsets in two independent embeddings (ignore signs for an upper bound). Every invariant term of degree≥2 requires at least 3 common vertices; every surviving term of degree≥3 requires at least 4, since the triangle cancels exactly as above. On v common vertices there are at most kv common forced edges. The hypergeometric overlap satisfies

    Pr(v common) ≤ (t²/(m−t))^v/v!.

This follows by the union bound over v-sets in the first image and containment in the second. Summing 2^{kv} times these bounds gives uniformly

    ||f−1||₂² = O_k(t^6/m³),
    ||f−E[f|Q]||₂² = O_k(t^8/m⁴).

For the second inequality subtract the exact W_2 projection first, then use least squares. The same bound applies projecting onto (Q,R). For singleton patterns and projection onto (Q,R) the stronger O(x^10/m^5) follows directly from the exact star variance sum over j≥4 (uniform for x≤m^0.1).

We require an entropy bound without assuming every general f is bounded below. Put q=E[f|Q], let c W_2 be its degree-two mean-zero component inherited from f, and q=1+c W_2+R̃, where E R̃²=O_k(t^8/m⁴) by conditional contraction. The fourth moment of cW_2 is O_k(t^12/m^6) by degree-two hypercontractivity and the variance bound. Hence the Q-measurable set q<1/2 has probability O_k(t^8/m⁴+t^12/m^6)=O_k(t^8/m⁴).

On q≥1/2, conditional KL is at most chi-square, and contributes ≤2 E(f−q)². On q<1/2, the likelihood is bounded by 2^E, E≤kt, and its conditional relative entropy is at most q log(2^E/q) (using E[f|Q]=q and f≤2^E), hence ≤kt log 2+1/e on the bad set, with the zero case interpreted continuously. Combining,

    Δ_Q(f) = O_k((1+t)t^8/m⁴).

The analogous argument applies when conditioning on (Q,R), since the degree-two component is still retained and the conditional contraction bound for the remaining degrees remains valid. For a singleton x≤m^0.1 we can use q≥1/2 everywhere and the exact variance tails, giving the stronger O(x^6/m⁴) bound for Δ_Q(f_x), and O(x^8/m^5) after (Q,R). Constants here are absolute for k≤5.

## 4. Summing over actual skip patterns

For x≤m/2, p_x≤2·2^-x/m; for x>m/2, p_x≤2^-x. Consequently for each fixed k and any fixed polynomial P, the sum of P(1+max M) Pr(M) over patterns with k marks is O_k(m^-k) (bound by products of p_x, and sum the exponentially decaying indices). The sum of E Pr(M) for patterns with at least six marks is O(m^-6): sum x p_x times the probability of at least five OTHER marks, bounded by (Σ p_x)^5/5!. The expected E on patterns with max M>m^0.1 is exponentially small, by the same bounds and independence. All these omitted patterns cost at most E log 2 in entropy, since f≤2^E.

Thus multi-mark contributions to the average Δ_Q are O(m^-6), and by the singleton bound dominated convergence gives

    Σ_M Pr(M) Δ_Q(f_M)
      ~ (3/m^5) Σ_{x≥0} 2^-x binom(x,3)^2
      = 378/m^5.

Indeed for fixed x, m Pr(M={x})→2^-x. The elementary identity
    binom(x,j)^2=Σ_{i=0}^j binom(x,2j−i) binom(2j−i,j) binom(j,i)
and Σ_{x≥0}2^-x binom(x,h)=2 give 126 for j=3, 26 for j=2.

Finally let f_mix=Σ Pr(M) f_M. Conditional KL is convex in f (joint convexity with its conditional expectation). Split off the omitted rare patterns, charged by expected E. On the normalized remaining mixture there is no-mark baseline mass ≥1/2, so the marginalized likelihood q_mix≥1/2 uniformly. By Minkowski and the preceding residual L² bound, ||f_mix−E[f_mix|Q]||₂=O(m^-3): nonempty patterns have mass O(m^-1), and the polynomial-weighted sum of their individual O(t^4/m²) residual norms is O(m^-3). Hence Δ_Q(f_mix)=O(m^-6), including omitted patterns by convexity. The conditional information chain rule is

    ln(2) I(M;T|Q) = Σ Pr(M) Δ_Q(f_M) − Δ_Q(f_mix).

This proves the coefficient 378. After adding R the singleton residual loses its degree-three term, so the singleton sum is O(m^-6), while the other terms retain the same O(m^-6) bounds.

For completeness, the total MI formula follows by the identical summation with D(f||1) instead of Δ_Q, using the degree≥2 O(t^6/m³) bound, the fixed-x entropy Taylor above, O(m^-5) multi-mark contribution, and mixture's KL O(m^-5) (Minkowski gives its norm O(m^-5/2), with the same convexity for rare patterns). The coefficient is Σ 2^-x binom(x,2)^2=26. Subtraction or the information chain rule shows asymptotic sufficiency of Q at leading order.

## Scope and connections

The result is a concrete quotient-information hierarchy: the leading observer is the quadratic score energy, the first missing observer is the signed cubic star recovered by the cube of scores. It does not identify the full quotient likelihood with the scores, nor prove any Hamilton extremal conjecture. Related archive mechanisms: [score-square Walsh fluctuation](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), [mixed-sign Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), [symbolic dark information](https://github.com/eliottcassidy2000/math/commit/483a25d3d5d49f7a8f12e4d5f59f3f15ff5).
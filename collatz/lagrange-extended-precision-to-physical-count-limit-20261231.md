# Alternating-zero histories: from extended precision to a physical limit law

**Scope.** This is a theorem conditional on a specified entropy input, not a verification of that input. It needs only (3) for the alternating source in [the pending-token proof, §§2–3](https://github.com/eliottcassidy2000/each-problem/commit/1fbdea71a8041501c2ffb88c1e788f2138087158), under review. In particular no worst-root theorem and no L² bound are assumed. The digit method is from [Plasma's prescribed histories](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L4160-L4265), where the unshifted geometric source has different gaps. Related: [stationary transition](https://github.com/eliottcassidy2000/each-problem/commit/f71e273f389eedab624bb1293a68dd4a34463bef), [thin conditional cylinders](https://github.com/eliottcassidy2000/each-problem/commit/110cbee6ee202e336e412c0e0c20d309aa4c9ded), [linear-window obstruction](https://github.com/eliottcassidy2000/each-problem/commit/2567fb570d9eb9e9ed253484962db11d81436b42).

On X=1+3ℤ₃ with probability Haar λ use A(z)=z/4 and B(z)=1+3z/2. Write S=(3/4)A_*+(1/4)B_* acting on densities. Let T=Σ_{h≥0}(1/4)(3/4)^h (A^h B)_* count completed renewals. With physical time measured in pairs, set

    g_t = S^t 1 = (3/4)^t M_t,
    M_0=1,    M_(t+1)(z)=M_t(4z)+1_{z=7 mod 9} M_t(2(z−1)/3).

This is the active count, not the count including all sterile exits.

**Conclusion under the input.** There is a strictly positive, finite a.e. stationary density f such that g_t→f faster than any inverse power in L¹ and λ-almost surely. In fact the convergence holds at that rate in some L^(1+δ), δ>0. Some negative moment of g_t is uniformly bounded. Thus M_t(z)=(4/3)^t(f(z)+O_{z,D}(t^(−D))) for every fixed D, simultaneously for almost every address. This does not evaluate f at z=4 or any given integer.

## 1. Input and shifted digit contraction

Use u=z/2, hence u=2 mod 3. Each renewal becomes u↦2^(−g)(1+3u) with g=1+2H, Pr(H=h)=(1/4)(3/4)^h. For j iid gaps put s_i=Σ_{k≤i}g_k, Y_j=Σ_{i≤j}3^(i−1)2^(−s_i). Assume for **some fixed R>1**, with θ=log₂3 and digits numbered starting at 1,

    Ent(Y_j mod 3^⌊Rj⌋ | s_j) ≥ θ⌊Rj⌋−o(j)                 (H)

in bits. This averaged hypothesis follows from (3) there by duration concentration. It is stronger than merely having dimension one.

Let I_l(j) be the expected squared modulus of the nontrivial digit character conditional on s_j and all l−1 lower trits of Y_j. By Pinsker and the chain rule Σ_{l≤Rj} I_l(j)=o(j). For 0<r<min(j,l) one has

    I_l(j) ≤ I_l(r) I_(l−r)(j−r).

Give both durations and both separate lower prefixes at the indicated precisions. In the split Y_j=Y_r+3^r 2^(−s_r)Y'_(j−r) this fixes the carry, and the two independent trit characters multiply up to a phase and possible conjugation. Forget by Jensen.

In particular F_n^a=I_n(n−a) is nonincreasing in n>a for each integer a≥0. For all D>0,

    F_n^a ≤ C_D ((1+a)/n)^D.                               (1)

Indeed for n≥C(1+a) take m=⌊n/R⌋. Choose C large depending on R. The interval [m+a+(n−m−a)/2, Rm] then has length ≫n and contains l with I_l(m)=o(1) uniformly, since only m matters in the budget. By monotonicity and splitting, F_n^a ≤ F_l^a ≤ o(1) F_(l−m)^a, with l−m≥bn for some b>0. Induct using the multiplier ≤b^D above a fixed threshold, and the trivial bound 1 elsewhere.

## 2. A uniform forgetting estimate in total variation

A depth-K density on X is constant modulo 3^(K+1). For any fixed 0<γ<1 and D>0,

    sup_{p,q depth K probabilities, K≤t^γ} ‖S^t p−S^t q‖₁ = O_(γ,D)(t^(−D)).   (2)

The same holds for T^t. There is no bound on the initial density required. The proof must account for the incomplete waiting time.

For a fixed j and total e=s_j, let ε(j,e,K) be the first norm distance of the law of Y_j through trit j+K+1, conditional on e, from the law retaining its first j+1 trits and filling the next K uniformly and independently. Replace the high trits from the highest down. By the character bound on one trit, Jensen and (1),

    Σ_e Pr(s_j=e) ε(j,e,K) ≤ 2Σ_{a=2}^{K+1} √I_(j+a)(j).

This is O_D(t^(−D)) for j≥t/8, j≤t, K≤t^γ, after increasing the power in (1).

Write a t-letter word in outer-to-inner order as

    A^h₁ B … A^hⱼ B A^l,    e=2(t−l)−j.

It sends u to Y_j+3^j 2^(−e−2l)u. Conditional on j,l the offset has precisely the above conditional law at total e. The transformed depth-K input has density constant at depth j+K. After replacing those K trits of Y_j by independent uniforms the output laws for any two inputs agree: the low j+1 trits see only the common u mod 3, and the higher trits under consideration are uniform even after the carry. Thus their first norm distance is ≤2ε(j,e,K). The weight of this (j,l) class is **exactly** (3/4)^l Pr(s_j=e). For fixed j the allowed l select distinct e, so the sum is bounded by the unconditional error sum, with no division by a small conditioning probability. Summing over j costs only t and the discarded binomial event j<t/8 is exponentially small. This gives (2). For T^t take j=t, l=0 and sum over durations directly.

Apply (2) at K=1 to S1 and 1. Summing the resulting bounds for consecutive differences g_(t+1)−g_t gives the superpolynomial L¹ convergence and, by summability with arbitrary polynomial weights, the a.s. rate. The limit is stationary, also for T by unrolling. Its positivity set E has E/4⊂E modulo null sets by the A term, hence equality by Haar invariance. As multiplication by 4 cycles through each finite quotient of X, E has full measure by differentiation. This also identifies the limit with the stationary density (coupling through j renewals gives uniqueness). At any fixed depth, T^j 1 is exactly the depth-j projection of f: each j-renewal image is a full cell with its stationary mass.

## 3. Both tails from conditional stopping

In a cylinder C, the relative density f/avg_C f against normalized Haar is a mixture of isometric copies of f by exposing the renewals up to that depth. Conditional next-digit density ratios therefore lie in [a,b]=[27/37,48/37], from the first-trit masses 9,12,16 divided by 37. Put W_n=E_λ(f | depth n).

Choose 0<d<1 so that ∫(2d−f)_+ dλ < d/2, possible by strict positivity. From any C stop on the first descendant where W drops to ≤d times its starting value. On each stopping cell the mean of (2d−f/avg_C f)_+ is at least d. The mixture bound by convexity shows the total relative Haar measure stopped is ≤1/2. A stop loses at most a factor 1/(ad), including overshoot. Restart there. Consequently λ{f<(ad)^k}≤2^(−k) and ∫f^(−β) dλ<∞ for some β>0.

For the other tail take K>1 with ∫(f−K)_+ dλ<1/4. Stop instead above 2K times the starting level. The mean excess beyond K on the stopping cells is at least half their relative-f mass. Thus at most half the conditional μ=fλ mass stops, and the overshoot factor is ≤2Kb. Iteration gives ∫f^(1+η) dλ<∞ for some η>0. This is the same stopping principle as [Plasma's positive moment argument](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L4398-L4443). Jensen transfers both moments to W_n.

For clarity, two useful comparisons to physical time have short direct proofs.

* For nonnegative test h, choose the random t-letter word w and a stationary input Z. Its Haar image is uniform on its image cylinder C_w, which contains wZ. Hence ∫g_t h dλ ≤ ∫ f M h dλ, with M the Haar cylinder maximal operator. Hölder and Doob give ‖g_t‖_(1+η) ≤ (1+η) ‖f‖_(1+η). Interpolate to get the claimed superpolynomial convergence for 0<δ<η.
* With that stationary input, g_t/f at wZ is the conditional expectation of 1/f(Z) given wZ, by change of input measure. Jensen gives ∫(g_t/f)^(−η)dμ≤∫f^(1+η)dλ. For 0<ε,d'<1 split at f=d' to get λ{g_t<ε}≤C[(d')^β+ε^η/(d')^(1+η)]. Taking d'=ε^(η/(1+η+β)) gives every uniform negative moment of order less than βη/(1+η+β).

These estimates give no numerical η,β, no bounded L² claim and no convergence claim for forward positive integers. The key extra input beyond finite precision is (H); no assertion depends on a general spectral gap for high details.

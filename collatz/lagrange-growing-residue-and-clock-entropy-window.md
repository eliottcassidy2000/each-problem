# Quantitative growing source congruences and a growing Syracuse first-hit clock

The [fixed-modulus proof](https://github.com/eliottcassidy2000/each-problem/commit/ab7b07bc2d5ca11e112a0dfad3637eafdfbeb739) does not by itself permit moving the modulus with X. Here the replacement is a finite entropy budget over **overlapping** ternary scales. This controls total variation, not maximum relative error in a rare cell.

Sample a positive odd n≤X with probability proportional to 1/n. Write T=log X and S(n)=(3n+1)/2^v₂(3n+1), with the entire valuation in the exponent. Let B(n) be a mark in at most K≥2 states with

    B(n)=π B(S(n))    for all odd n>R₀,

where π is a fixed permutation of the states. The map, state set and permutation can vary with X, with R₀ fixed. Let U be uniform on the odd residue classes mod 2^d 3^r (d≥1, r≥0), and p_X the actual law of B.

**Estimate.** For d+r≤N/2, 1≤b≤N and 200N≤T, the L¹ distance from the joint law of (source residue, B) to U × p_X is

    ≪_{A,R₀} N/T + b^(−A) + √(3^b (d+r) log K / N),       (1)

for any fixed A>0. In particular it tends to zero when (d+r) log K=o(T). Take N near √(T(d+r)log K), rounded up, and b near one quarter of log₃(T/((d+r)log K)), rounded up. This gives an inverse arbitrary power of log(T/((d+r)log K)) as that ratio diverges.

For a binary mark this includes any fixed no-low event and any union of complete components, with **d+r=o(log X)**. The sublogarithmic range is sharp as a universal TV guarantee against the uniform source law: if log(2^d 3^r)≥δ log X, a source ≤X^min(δ/2,1/2) has positive limiting logarithmic mass but its set of residues has vanishing uniform mass.

For first hit of 1 use K=L+1, one cemetery state for no hit and the step count mod L otherwise. The permutation adds one and fixes the cemetery. Moreover p_X is within O_A(N/T + N^(−A)) of uniform **on the hitting sector with its original total mass**, retaining the cemetery mass, whenever L≤N. Hence (1) holds also with that replacement under L≤N. In the convergence criterion it suffices to require additionally L=o(T) and enlarge N to at least L. This is for accelerated steps, not simultaneous growing moduli on both clocks.

## 1. An exact product model up to O(N/T)

Discard sources below Y=exp(50N) and renormalize, at cost O(N/T). Use this same truncated law for a terminal integer y. For j≤3N, define the vector

    h_j(a) = 3^j Pr(y≡a mod 3^j, B(y)=·).

On ternary Haar space it is a vector martingale. Its coordinate sum is ≤2, since each odd progression of step 2·3^j in [Y,X] has reciprocal sum log(X/Y)/(2·3^j)+O(1/Y), uniformly in the class. Write p for its integral.

For N≤s≤2N sample a word w of s independent positive exponents with probabilities 2^(−e), and independently uniform a mod 3^r. The first d letters fix an odd dyadic residue D_d(w) mod 2^d via inverse branches (2^e y−1)/3 on the odd 2-adics. Its law is uniform: a word of total E specifies one class modulo 2^(E+1) of relative mass 2^(−E). Write F_w for the forward composition x↦(3x+1)2^(−e) on the 3-adics. Then the truncated physical joint law differs in L¹ by O_{R₀}(N/T+exp(−cN)) from the measure

    average_{w,a}  pointmass_(D_d(w),a) × π^s h_{s+r}(F_w(a)).       (2)

Here π transports the probability vector and the argument only needs a mod 3^r since F_w gains s trits.

Verification: discard E>8N, exponentially unlikely by a geometric Chernoff bound. For actual starts the overflow is also exponentially unlikely: sum the uniform progression estimates for all words of total ≤8N (at most 2^(8N) words, one dyadic cylinder each), and subtract from one. For (2) use the bound 2 on vector mass. For each remaining w,a the forward endpoint has form

    y=(3^s x+C_w)/2^E,   0≤C_w<3^s 2^E.

Conversely every odd y in the marked class mod 3^(s+r) in the image interval gives exactly one odd source x in the class a with word w. Indeed each reverse step consumes one trit to divide by 3 and gives an odd integer with exactly the required forward valuation. The affine endpoints enforce the source range. Every intermediate value exceeds R₀ for large N by the bound Y/2^(8N), so the mark transfers. Finite smaller N can be absorbed in the constants.

Replacing 1/x by (3^s/2^E)/y incurs relative error ≤2^E/Y. Replacing the image interval by [Y,X] changes each logarithmic endpoint by O(N), with minimum endpoint ≥Y/2^(8N). Before multiplying by the slope, the reciprocal cost per class is O(N/3^(s+r)+2^(8N)/Y). After multiplication, summation and normalization the cost is O(N/T): the main term uses Σ_w 2^(−E)=1, and even 2^(8N)·3^r classes times 3^(2N)·2^(8N)/Y are exponentially small. These replacements give exactly (2).

## 2. The low digit replacement is paid only once

Adjoin a dummy coordinate of mass 1−Σh_j/2 to h_j/2, getting a probability martingale. By the entropy chain rule and Pinsker's inequality,

    Σ_{s=N}^{2N} ∫ ‖h_{s+r}−h_{s−d}‖₁² dHaar
       ≤ 8(d+r) log(K+1).

Indeed the expected relative entropy between the finer and coarser probability vectors is their drop in mean Shannon entropy (natural logs). Every single-scale drop occurs at most d+r times. Pick one s with integrand average O((d+r)log K/N).

For Haar input on the ternary line the endpoint distribution of the s letters has density g_s, the depth-s Syracuse cylinder density from [Tao, Prop. 1.14](https://arxiv.org/pdf/1909.03562#page=11). Averaging over a in (2) agrees with Haar for both vectors. By Tao, ‖g_s−g_b‖₁ ≪_A b^(−A), and ‖g_b‖∞≤3^b. Thus replacing h_{s+r} by h_{s−d} costs at most

    4‖g_s−g_b‖₁ + √(3^b ∫ ‖h_{s+r}−h_{s−d}‖₁² dHaar).

Now the retained terminal vector depends only on the **last s−d** letters, entirely independent of the two source registers. Hence we have a product. Its mark marginal is within the same errors of p. Restoring discarded mass proves (1). There is no rate assumption on a limiting harmonic function.

## 3. Removing a growing step phase

Ignore both source registers in (2), taking r=0. For **every** s in [N,2N],

    p = π^s ∫ g_s h_s dHaar + O_L¹(N/T + exp(−cN)).

Replace g_s by g_N at cost O_A(N^(−A)). Then ∫g_N h_s = ∫g_N h_N exactly by the martingale property. Compare with s=N; p is within O_A(N/T + N^(−A)) of π^j p simultaneously for 0≤j≤N. Average j=0,…,L−1. This proves the stated phase claim and, more generally, invariance up to that error under averaging any permutation of order ≤N. No assumption on the mass of orbits hitting 1 is used.

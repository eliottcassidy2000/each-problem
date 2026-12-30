# Two copied runs remove the bank tilt: a logarithmic contact window

Use the actual-source notation of [Plasma L3897](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/g1_tower/L3897_variable_degree_contact/_proof.md) and the [two-class quotient and metric comparison](https://github.com/eliottcassidy2000/each-problem/commit/7886af23563981e37b1d2a00076ae4973bd71784). This is an extension from a single contact or an initial zero string to **two matching strings anywhere in the run tape**. Only an integer-source estimate is used for the logarithmic range.

Let e_j≥0, J_j=Σ_{i≤j} e_i, J_{−1}=0 and f_j=η 2^{J_{j−1}}(2^{e_j}−1) with η=±1. Put N=2n, H=N−1−m, 1≤m<n, and V_j=(f_j,…,f_{j+m}). Let L be the Z₂-span of the rows V₁,…,V_H. As in the quotient note, write θ=−Σ f_j(2/a)^j in Z₂, Λ_m for the odd saturation of the contact image, and h_n for the leading n by n determinant on f₁,…,f_{2n−1}.

## A deterministic local certificate

Suppose for some p≥1 and t≤H,

    t−m−p ≥ 1,     e_i=e_{i−p} for t−m≤i<t,     e_t≠e_{t−p}.

Define A=J_{t−1}+min(e_t,e_{t−p}). Then

    2^A Z₂^(m+1) ⊆ span(V₁,…,V_t).

Indeed take S=J_{t−1}−J_{t−p−1}, and g_i=f_i−2^S f_{i−p}. The matching runs make J_{i−1}−J_{i−p−1}=S on t−m≤i≤t, even for overlapping copies. So g_i vanishes until t on this window, and

    g_t=η 2^{J_{t−1}}(2^{e_t}−2^{e_{t−p}})

has valuation A. For i>t both summands are divisible by 2^A: use J_t and S+J_{t−p} respectively. Thus rows V_j−2^S V_{j−p}, t−m≤j≤t, divided by 2^A are anti-triangular with odd antidiagonal. The bound controls the largest elementary divisor, not the product. In particular some (m+1)-minor on the first t original rows is nonzero.

Since A≤J_t, all later rows are already in this lattice. The terminal tail in the two-class quotient therefore vanishes. Explicitly for some 0≤R≤A,

    Λ_m = {(u,v)∈Z² : θu+v≡0 modulo 2^(N+R)}.

Indeed R is the exponent of the order of ((2/a)^m,…,2/a,1) in Z₂^(m+1)/L. This conclusion does not require the **determinant** valuation to fit below J_H. It makes the image index exactly the precision of the actual functional, not the precision of a different tilted line.

## Finite repeated-window criterion

If h_n≠0 it suffices that two of the length-m strings beginning at positions 1,…,n−m coincide. Write their starts as i<j, p=j−i. If they first disagree by position t≤H in the later copy, apply the certificate. Otherwise f_l=2^S f_{l−p} for j≤l≤H for a fixed S. The n by n Hankel matrix restricted to coefficients through H, with the later coefficients instead continued by that recurrence, has rank ≤j−1 (each column from j onward repeats an earlier one with this multiplier). The actual matrix differs only on the last m rows, since H=2n−1−m. Its rank is at most j−1+m≤n−1, contradiction. In particular an alphabet of size B gives the conclusion whenever n−m>B^m. This is sufficient, not necessary, and is not the conjectured n≥2m+1 threshold.

## Earlier pivot and cost bound on any nonrepeating positive-three trajectory

Take a fixed positive integer x with an infinite nonrepeating shortcut orbit. Set a=3, η=1. Write x_j for the odd sites, e₀ for initial halvings, e_{j+1} for extra halvings after the first shortcut from x_j. Thus

    x_{j+1}=(3x_j+1)/2^(1+e_{j+1}).

Put α=log₂3, c=α−1 and g(c)=(1+c)log₂(1+c)−c log₂ c. For every fixed 0<λ<1/g(c)=0.66416767… and all large n, the conclusion holds simultaneously for 1≤m≤λ log₂ n, with a witness t=O_x(n^b) for any fixed λg(c)<b<1. No normality condition is needed here.

Indeed J_l≤c l+O_x(log(l+2)) by taking logarithms in the recurrence, using x_l≥1 and Σ_{j<l}1/x_j=O(log(l+2)) by distinctness. Let M=⌊n^b⌋. If the M length-m windows starting at 1,…,M were distinct, uniform sampling of the start would have entropy log₂ M in the window. The sum of its coordinate means is ≤m J_{M+m}/M. The geometric distribution maximizes entropy of a nonnegative integer at prescribed mean (compare relative entropy), so subadditivity and concavity give

    log₂ M ≤ m g(J_{M+m}/M) ≤ (λg(c)+o(1))log₂ n,

a contradiction. The sequence of odd sites must separate the two resulting copies early: if l consecutive extra-halving counts beginning at i and j agree, then x_{i−1}−x_{j−1} is divisible by 2^l by the exact odd recurrence. It is nonzero and its absolute value is ≤(3/2)^M(x+1), since x_{u+1}+1≤(3/2)(x_u+1). Hence l=O_x(M), and the first mismatch in the later copy occurs by O_x(M), well before H.

Finally Σ_{i≤l}|f_i|(2/3)^i is polynomial in l by the same bound on J_i. The preceding metric comparison with s=t applies to either successive minimum or the shortest image off the actual root line. Thus at these growing buffers

    0 ≤ log₂(μ_m/μ₀) ≤ O_x(n^b log n),

uniformly (constants also depend on b,λ). Dividing by n leaves zero in the limit, even with the respective 2^{J_m} and 2^{J₀} normalizations. The actual integer bank therefore still has the endpoint nonroot rate 2−log₂3, not the sought upper rate 2/5. This is a structural barrier under the hypothetical nonrepeating-source assumption, not the missing upper bound or a convergence proof.

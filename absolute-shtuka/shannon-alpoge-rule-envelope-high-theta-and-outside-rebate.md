# M56484: exact coordinate exceedance formula and a sufficient high-theta rule regime

From the [simultaneous basis including c](https://github.com/eliottcassidy2000/each-problem/commit/1e1e9e9da22411d0b822f5f6f86bd2f54554a5af) and [Gauss's exact arbitrary-P envelope](https://github.com/eliottcassidy2000/each-problem/commit/bd963f595e3949c4d7d4696507b46269cb8255fd), write E_i=S∩T_i (z singleton), D_i=S∩T_i^0, c=S∩C. Assume B=Σβ_i≥γ≥0; B<γ is trivial in the actual rule. Index the coordinate basis e=(I,b) as in the previous proof, let d_i=1[e∈D_i]. Set ε_i=1 for inside-T marks and ε_i=1[j_i≤θN] for outside-T marks in the spectator block. Although E_i need not itself be coordinate in the final mixed basis, its dimension is exactly Σ_e ε_i: S's cutoff already enforces the singleton cap for inside marks, and for outside marks the count uses exponent j_i in the old z basis with exactly the same spectator block dimensions. Only this dimension is needed.

Let h_e=Σβ_i(1−d_i), e_loss=Σβ_i(1−ε_i). The exact worst-P unnormalized defect simplifies to

    Δ_max = Σ_{e∉c} max(h_e−γ,0) − Σ_e e_loss.

Indeed the first constant Σβ(dim E−dim D)−γ dimS contributes h_e−e_loss−γ per e, while the forced-V linear weight is γ−h_e with compulsory inclusion of every e∈c. Cancel terms. This uses the joint coordinate envelope; it is not independent leakage accounting.

## Outside-T marks cannot worsen the bound

For any outside mark, d_i=1[j_i<h_i], h_i=floor((θ+g_i)N)+1 ≥ floor(θN)+1; hence 1−d_i≤1−ε_i. Write h_e=h_in+h_out. Then e_loss≥h_out, and (h_in+h_out−γ)_+−e_loss≤(h_in−γ)_+. Therefore

    Δ_max ≤ Σ_{e∉c} (h_in(e)−γ)_+.

In particular if every literal marked direction lies outside T, the source rule is automatically valid for arbitrary P_i, with no tolerance (even when the z and o atoms differ and individual directional leaks are positive). This is sharper than bounding Σβ rel(T_i,T_i^0) or even the S-conditioned individual leaks.

## High theta sufficient branch from the actual Val constraints

Use the notation of M56484: β_i=g_i(log y_i/J), marked y_i>0 and 2 log y_i≤(τ_i−1/k)J. Hence β_i≤g_i τ_i/2. The Val clause ω_i=τ_i or (ω_i=0 and y_i=0) forces ω_i=τ_i on every marked direction. A basis element outside c has w_ω(I)+Σ ω_i b_i <γN. All weights are nonnegative.

For inside mark i with a genuinely differing center and h_i≤d, a failed membership d_i=0 occurs iff b_i≥max(0,m−d+h_i). In the branch m=d this implies b_i≥h_i>(θ+g_i)N. Otherwise m=floor(θN−w_T(I)), d<N−w(I) and h_i>(θ+g_i)N, giving

    b_i > (2θ+g_i−1)N + (w(I)−w_T(I)) −1.

Thus whenever 2θ+g_i/2≥1+1/N, failure implies b_i≥g_i N/2 (strictly), and β_i≤ω_i b_i/N. Marks with coincident centers or h_i>d never fail. If every inside mark meets that inequality, h_in<γ on each e∉c: Δ_max≤0, even before tolerance.

For the uniform regime θ≥1/2, the simpler inequality is b_i>g_i N−1. If b_i≥1 then g_i N<b_i+1≤2b_i and again β_i≤ω_i b_i/N. If b_i=0 on a failed mark, g_i N<1 gives β_i≤ω_i/(2N)≤1/N. There are at most k list entries because the source K-expression size includes every mark (or use actual number M_in). Marked coordinates are distinct once J>0, since repeated identical positive y_i>1 violates pairwise coprimality. Consequently h_in(e)<γ+M_in/N on any e∉c, and

    Δ_max / dim ambient ≤ M_in/N.

In particular θ≥1/2 is enough for the actual normalized tolerance 1/k if N≥k M_in (certainly N≥k²), where N³≤p still ensures admissible polarization. This still does not select a prime p avoiding M or prove the rule for all low θ. If the source chooses a smaller N, use the explicit M_in/N upper bound, not an unconditional tolerance claim.

The result separates a genuine source-valid regime from the remaining arithmetic case: low θ, inside-T marks not compensated by γ, and the actual P_i rebates. It uses the source Val inequalities exactly, not a uniform bound on arbitrary β. No Lean kernel replay.

Archive lenses: [common-input fold overlap](https://github.com/eliottcassidy2000/math/blob/6f501370eab7a0a7dd729ce054c219d4b0b33ec5/research/gilbreath_all_chamber_common_coincidence_integral_basis_20261214.md), [rooted block residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe), [joint prime divisibility pivots](https://github.com/eliottcassidy2000/math/commit/89125c95949668af60084c870aca7a1992f313dc). The offset penalty is paid by the same weighted coordinate for each failed mark, not by separate atom budgets.
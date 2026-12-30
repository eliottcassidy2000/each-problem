# Farey zoom compresses the literal Toeplitz clearance certificate by a factor n² in degree

Let S={1,…,n−1}∪{V₁,…,V_r}, n≥3, with all tail speeds at least n, V=max S. Write G(t)=min_{v∈S}||vt||, M=max G, h₀=1/(n+1). For a rational H=a/q≥h₀, the [finite Toeplitz decision](https://github.com/eliottcassidy2000/each-problem/commit/673d6ba72b2e4847a7e04ee6a9dc74e92b834d03) can be made using charts of degree at most

    2 max(2,ceil(3 V² q/[n(n+1)])+1)−2,

instead of the unzoomed degree 4 V² q. If all tails are multiples of n, **one chart suffices**, no matter how many tails there are. For arbitrary tails use one chart for each primitive j/n, pairing mirror charts if desired. This bounds the degree of each matrix, not global bit complexity or a generic improvement below h₀.

## Exact high chart and its wrap

By the [exact Farey tent formula](https://github.com/eliottcassidy2000/each-problem/commit/ba41eecb1337509ef3f29777194be0d683fb7a37), a core clearance greater than h₀ lies in a cell with mediant j/n and endpoint denominators b,d where b+d=n. In this physical cell the tent is min(1/n+b(t−j/n),1/n−d(t−j/n)). Put s=n(n+1)(t−j/n)/2, and on s∈[−1/2,1/2] use the symbol

    P_j(s)=max(h₀,min(1/n+2b s/[n(n+1)], 1/n−2d s/[n(n+1)],
                   min_i ||V_i(j/n+2s/[n(n+1)])||)).

At both endpoints at least one core branch is ≤h₀, so the chart wraps continuously on the unit circle. Conversely the tent branches force every point with P_j(s)>h₀ into the original Farey cell: their positive-height region is inside the two physical endpoints. The chart covers all physically relevant high parts since each side has original half-width at most 1/[n(n+1)]. Consequently for H≥h₀, M≤H iff max P_j≤H for every j. The local clips can replace the unknown below-floor clearance by h₀ without affecting that decision.

When V_i=n p_i for every i, all tails depend on s through ||2p_i s/(n+1)||, without j. Every tent is dominated by the envelope 1/n−2|s|/[n(n+1)]. On each side that envelope is physically attained in one of the two reflected Farey cells next to 0/1 or 1/1, where the appropriate slope is one. Taking the even symbol with this envelope therefore preserves the exact high decision and requires just one matrix. Mixed residues not divisible by n are retained in the separate P_j charts.

## Spectral budget and finite slope bank

Each symbol is L-Lipschitz on the circle with L=2V/[n(n+1)]. If max P_j exceeds H, it is the value of a physical tent/tail maximum, not the artificial constant h₀. At an interior maximum the opposing affine pieces in the original t-variable have integer intercepts and integer slope magnitudes ≤V, so the value has denominator ≤2V. In particular max P_j−H ≥1/(2Vq). At degree 2m−2 the translated squared Fejér inequality of the preceding certificate gives spectral error ≤3L/(4m), which is strictly below the denominator gap for the displayed m. Thus H I−T_d(P_j) is PSD iff the corresponding high chart is below threshold. The argument applies unchanged to the merged single chart.

The signed atom ledger shrinks in physical terms as well. Each tail now has at most O(1+V_i/[n(n+1)]) slope breaks in the entire zoomed chart. Between consecutive tail breaks we form the lower envelope of r+2 affine functions and clip once at the floor. A lower envelope is concave on such an interval and each affine branch can occur at most once; adding the clip adds at most two extra breakpoints. Therefore each chart has O((r+2)(1+r+Σ_i V_i/[n(n+1)])) rational atoms, including seam atoms. The same rational trapezoid mean and exact slope-jump Fourier identity apply. Comparison of PSD signs proceeds by the same algebraic-versus-π² argument as the unzoomed proof. No unrestricted Lonely Runner or PSD integrality claim is made.

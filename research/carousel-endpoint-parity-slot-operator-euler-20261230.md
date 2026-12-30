# Endpoint-marked carousel half-word transfer with the same six slot variables

The endpoint parity identity in https://github.com/eliottcassidy2000/each-problem/commit/0722ced46f6ac56d33627a97e68032cf271497e2 reduces H_{0,j} mod 2 to fixed-start antipodal half-word parity about midpoint j/2. We can retain that physical starting magnitude and sign in the existing polynomial slot transfer, with no new dimension in the ordinary slot count.

Let the desired starting half-word vertex be σ i0, where σ∈{−,+}, i0∈{1,...,m}. Insert magnitudes in the previously proved priority order. Until magnitude i0 is inserted, the unique starred slot (left outer requirement *, right requirement R) MUST remain open on the left when chosen. At the insertion of i0, the chosen slot MUST be starred and its left side MUST close with sign σ. After that, ordinary slots follow the original unconstrained transfer. These requirements exactly force the first physical vertex: every earlier insertion is to its right, and later insertion cannot open a slot before a closed left boundary.

In polynomial notation D_{u,v}=Σ_{L,R}P_{LR}∂/∂x_{LR}, P_{LR}=Σ_s(x_{Lu}+δ_s(L))(x_{vR}+δ_s(R)). At times before i0 replace only the starred coefficient by
P_{*R}^{pre}=x_{*u} Σ_s(x_{vR}+δ_s(R))=x_{*u}(2x_{vR}+1).
Ordinary coefficients are unchanged. At the marked insertion replace the whole operator by
D_mark=Σ_R(x_{vR}+δ_σ(R))∂/∂x_{*R}.
The left side is closed and the sign fixed; no factor 2. Subsequent insertions use D as before (there are no starred variables left). Ending by constant-term evaluation counts exactly the marked half-words. For every magnitude and sign this is the same polynomial-state bound, with just one distinguished insertion layer.

Proof: follow the original chronological slot bijection. At any stage the as-yet-unfilled initial segment exists iff the starred slot is open. The first physical vertex is exactly the insertion that closes this initial segment. Imposing the restrictions above is necessary and sufficient; all resulting valid paths have their unique chronological histories, hence no overcount. Sum over all starting marks recovers F_m, a useful check independent of endpoint parity.

This gives H_{0,j} mod2 explicitly for interval connection sets: translate the reflection midpoint j/2 to zero; the desired first half-word vertex is -j/2 mod n, written uniquely as σi0. No statement that the total endpoint count equals the fixed count; the involution gives only parity unless additional fixed-orbit data are retained.

Related differential slot formula: https://github.com/eliottcassidy2000/each-problem/commit/921ad9898be459eb3358cbe5a8ddd6675966aa00 . This is a marked transfer, not Hamilton maximization or Chan–Pak.

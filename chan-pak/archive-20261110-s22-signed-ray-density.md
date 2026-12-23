# Exact density reduction for signed dyadic seed rays

Source: [kind-pasteur S22, sign-flip towers](https://github.com/eliottcassidy2000/math/blob/b1be4d35486b100d6db494ab4eeb90bd546a9386/agents/broadcast/MSG-3351-from-kind-pasteur-2026-11-11-kind-pasteur-2026-11-10-s22-s.md). The archive has finite banks of positive and negative offset rays. This note makes the needed threshold condition precise for using such a bank to prove positive density.

Fix a sign ε∈{−1,1}. For each odd c in a set C let a(c)≥1 be the first *certified* scale of a full ray 2^s c+ε, s≥a(c). Write C_s={c:a(c)≤s}. The sets at different s are disjoint, because v₂(n−ε)=s. Thus with N_ε(X) counting these certified values at most X,

    N_ε(X)=Σ_(s≥1) #{c∈C_s:c≤(X−ε)/2^s}.

If every C_s has natural density δ_s (measured among all positive integers), then the ray union has natural density Σ_(s≥1)2^(−s)δ_s. Indeed the tail over s>S is bounded using all odd c, by O(X·2^(−S)+log X), and the finite initial sum tends to the proposed sum after division by X. Without existence of densities, the same proof gives a lower bound using δ_s=liminf and an upper bound using limsup instead. In particular a positive lower density at one fixed scale suffices, whereas if each C_s has upper density zero then the entire ray union has density zero, even if C itself contains every odd c. For example a(c)=c makes each C_s finite. This explains why unbounded scale thresholds cannot be dropped from the conjectural density implication.

There is also a direct consequence of the sign flip. If the same c is certified on both signs with thresholds at most S for a positive lower-density set of c, then every such c yields the consecutive odd pair (2^S c−1,2^S c+1), whose starting values have positive lower density. But neither the finite c≤4097 certification nor a single sign's positive density gives this paired conclusion unconditionally. These are exact occupancy implications for unions of certified rays, not general bounds on the full tournament spectrum.

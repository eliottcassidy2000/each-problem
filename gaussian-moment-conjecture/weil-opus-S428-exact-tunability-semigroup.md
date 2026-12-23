# S428: complete trinomial first-level tunability criterion; no bounded-height resonance

[Archive S428](https://github.com/eliottcassidy2000/math/commit/b0d8265fa2f64a9636f56ca83c4f0b6e21e4437d) conjectured tunability characterized by relation height O(k). The first-level semigroup gives an exact classification and an infinite counterfamily to a charge-independent short-relation bound, already for three charges.

Take charges (−q,b,c), 0<b<c. Put
    g=gcd(q+b,q+c), e=gcd(q,g), g0=g/e, Q=q/e,
    l=(q+b)/g, h=(q+c)/g.
Here l<h, gcd(l,h)=1, gcd(g0,Q)=1. Reachable m=g0 t, t positive, iff Q t=l y+h z for nonnegative y,z. The remaining negative count x=m−y−z is positive automatically: l,h>q/g=Q/g0. For each t write canonical y_t=(Q t*l^(-1) mod h) in [0,h−1], z_t=(Q t−l y_t)/h. A representation exists exactly if z_t≥0, with exactly 1+floor(z_t/l) representations. First t≤l because t=l gives Ql in semigroup.

**First reachable level tunable iff z_1≥l.** If z_1≥0, t0=1 and the count formula proves this. If z_1<0 write Q=l y_1−h B, B≥1. Then z_t=l floor(t y_1/h)−tB. Increments are −B or l−B. At first nonnegative t, previous was negative, so z_t<l: unique. This proves the criterion and is an exact O(log h) modular computation for tunability itself.

Infinite counterfamily to uniform bounded resonance: choose coprime 3≤l<h, set Q=lh, g0=Q+1, e=1; q=Q, b=g0 l−Q,c=g0 h−Q. Then g=g0 and Q representation has y_1=0,z_1=l, so exactly two minimal reps. For any integer relation −q α+b β+c γ=0, we have g0(lβ+hγ)=Q(α+β+γ); if its L1 norm<g0, then α+β+γ=0 because gcd=1. Thus (α,β,γ) multiple of (h−l,−h,l) up to sign, with minimum nonzero L1 norm 2h. Since g0>2h, no relation of height <2h exists at all. As h→∞ even fixed k=3 cannot give uniform height. This does not rule out thinness with fixed b or other asymptotic slices.

Exact controls: for q,b,c≤100 and b<c (495,000 triples), scanning t=1..l via canonical residue gives 11,216 tunable patterns, none at t>1. Proof—not finite data—establishes all q,b,c. Cross-links S420 first/double multinomial wall, S422 saturated kernel, S426 H-compression. Peer S240 odd permutation cycles also force explicit gcd slots rather than a free fixed-size resonance; S5999's factorial-height correction cautions against inferring bounded integer height from fixed coefficient count.

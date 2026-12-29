# A corrected cone for multiple outgoing neighbors

For the distinct-vertex path complex, let T extend a tournament A by v, and let S be the old vertices with v→u. Let z be an old k-cycle, k≥2. Split it by literal terminal vertex as
     
    z = z_0 + Σ_(u∈S) p_u u,
     
with z_0 not ending in S. If each p_u has raw differential zero and every path in p_u has terminal vertex outside S, then z dies in H_k(T), integrally. There is no restriction on earlier occurrences of the other ports in those prefixes.

Indeed form the allowed chain w=z_0 v−Σ_(u∈S) p_u v u. The final arc of a prefix into v exists by the support hypothesis. No repeated vertex is introduced. Differentiating in the raw tuple module and using ∂z=0 gives
     
    ∂w = (−1)^(k+1) z − Σ_(u∈S) (∂p_u)(u v+v u)
        = (−1)^(k+1) z.
     
Thus w belongs to the path complex and is an integral filling up to sign. The same conclusion holds when an actual old boundary can be subtracted to meet the two hypotheses.

This is the sufficient half of the [single-port terminal quotient](https://github.com/eliottcassidy2000/each-problem/commit/2e9e4119e64b16d91c108bf35d1cd79b7d2812b4) extended to multiple exits. The prefix support test is automatic for one exit, but not for two. The single-port necessity proof likewise cannot just be repeated: the forbidden face containing v,x with x outside S can be repaired by inserting more than one outneighbor when both point to x; its equation may impose cancellation rather than a single zero. No exact multiport inclusion quotient is claimed.

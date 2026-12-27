# Transfer 162 — Hamilton mod-four deletion register: even recovery, odd top obstruction

Frozen index 4807, mac-mini July21 S159, math commit e557b617e3a0238489e0ca0164acb174ee5ab140. The old involution search refuted H≡1+2c3 mod4 and did not know the correct higher-cycle read. Later positive odd-cycle packing identity gives that read directly.

Write f(T)=(H(T)−1)/2 mod2 and c_l for named directed simple cycle counts (cyclic orders counted separately). Then
f(T)=Σ_{l odd≥3} c_l(T) mod2.
This is not the number of odd strongly connected subsets: a subset can have several directed Hamiltonian cycles. The exact insertion recurrence is H(T)−H(T−v)=2Σ_{odd cycles C containing v} H(T−V(C)), which reduces to 2 times the parity of the number of these cycles modulo4, not just the triangles. Signed Rédei R(T) is odd trivially because sgn(π)≡1 mod2 for every Hamilton word; this was an unnecessary open hypothesis in the old log.

Define the unmarked deletion-level register
M_t(T)=Σ_{|D|=t} f(T−D) in F2, 0≤t≤n−3.
Every odd l-cycle survives exactly binom(n−l,t) deletions. Thus
M_t=Σ_{l odd≥3} binom(n−l,t)c_l mod2.
This exact binomial transform is invertible on the complete coordinate bank: c_l mod2 =Σ_{t≥n−l} binom(t,n−l) M_t mod2, by binomial inversion (minus signs disappear in F2). The same result follows by the triangular form.

**Even order:** M_1=M_0, since n−l is odd for every odd l. Equivalently H mod4 is determined by the sum of the mod4 Hamilton counts on all single-vertex deletions:
Σ_v H(T−v) ≡ (n−1)H(T)+1 (mod4).
For even n the multiplier n−1 is invertible mod4, so this is an exact single-level scalar reconstruction, valid at every order.

**Odd order:** M_t=0 for every odd t, by Lucas since n−l is even. More fundamentally, all proper deletion-level aggregates t≥1 determine exactly the parities of the proper odd cycle counts but cannot see the spanning c_n term. This obstruction is actually realized at EVERY odd n≥5: take P_n with arcs ascending only between consecutive indices and all longer chords backward; compare P_(n−2) ordinal-summed with two dominating singleton vertices. In P_s a simple cycle must ascend consecutively from its least vertex then close directly back, hence c_l(P_s)=s−l+1 for 3≤l≤s. All proper odd cycle parities in the two n-site boards tie (difference 2), but c_n differs by one. Thus every M_t with t≥1 agrees while M_0, and therefore H mod4, differs. At n3 the cycle versus transitive board gives the same obstruction. Named individual deletion decks are not claimed equal; their aggregates are exactly equal. The P_n member is strong; the padded member is not.

This shows precisely why codimension-one reconstruction works on the even rung and fails at the odd rung, and why merely collecting aggregate lower-card echoes cannot repair it. It parallels the archive's literal fixed-cycle filters and discrete parity/score decomposition, without any #P-completeness inference.

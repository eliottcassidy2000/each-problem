# Strong tournaments at one quadratic order cover all odd residues mod 2^e

For every integer e≥4 there is a common order
`N_e=(e−4)(2e+(e mod 2)+7)+(e−4)(e−5)/2+3e+17`
such that every odd residue modulo 2^e is the Hamilton path count of a strong tournament of order N_e. The same holds at every larger order. This replaces the exponential size in the [single variable gadget cover](https://github.com/eliottcassidy2000/each-problem/commit/11ed882273006ccd053bec7d5491cbd89977ce54) by several independently switchable short gadgets. It is modular, not unrestricted exact attainment.

## The building block and an independent run-word check

Use [Lagrange's three-apex gap gadget](https://app.slack.com/archives/C0CR5PHT4LR/p1798215540655489): a chain A,u,G,v,B of lengths a,1,g,1,b, with outside z→y→x and z→x. The outside z,x beat the chain except for u→x and v→z, and the chain beats y. The count for a,b≥e is
`G_g(a)≡1+2^(g+1)(3^a−1) mod 2^e`.
To verify independently, compress maximal runs in each of the uniform modules A,G,B, using five fixed singleton sites. In a run word each fixed site occurs exactly once, distinct consecutive symbols must follow a directed arc, and no module symbol repeats consecutively. It is finite because between fixed sites module symbols move strictly along A,G,B, and every fixed site is consumed at most once. Depth-first enumeration, appending each eligible next symbol, gives exactly 1,696 run words. Weight a word with r_A,r_G,r_B slots by F_(r_A)(a)F_(r_G)(g)F_(r_B)(b), F_r(t)=Σ_j(−1)^(r−j) binom(r,j) j^t and F_0(t)=1[t=0]. Drop even bases only on A and B (including the zero terms, since a,b≥e). The surviving coefficients of F_0(g), F_1(g), F_2(g) are −1+2X, −3+4X, −2+2X for X=3^a; all higher ones vanish. This gives the displayed congruence including g=0.

## Binary triangular coverage at fixed order

For low bits use one gap-zero gadget with (a,b)=(e,e+1) or (e+1,e). It costs 2e+6 vertices and gives the two classes {1,5} mod 16. Join three 3-site factors, each a cyclic triangle (three Hamilton paths) or a transitive triple (one). The four choices of the number j=0,1,2,3 of cyclic factors give 3^j{1,5}; these partition the odd residues mod 16.

For each bit s=4,…,e−1, include a new gadget with gap g=s−4. Let a_0=e+(e mod 2), the least even integer ≥e. Either choose (a,b)=(a_0,e+2) or (a_0+2,e). For either choice 3^a−1 vanishes mod 8, so the gadget is 1 mod 2^s. The difference between the two choices is
`2^(s−3)3^a_0(9−1)=2^s·3^a_0`,
which flips exactly bit s modulo 2^(s+1), and cannot touch earlier bits. Since the running product is odd, each next bit is selectable. All branch choices cost the same number of vertices; the s-th stage costs a_0+e+g+7.

Take the ordered join of these factors and a transitive tail of length at least e. H multiplies across the join. The two-slot ordered cover count also multiplies, because each path concatenates its segments in order and any ordered slot may be empty in a factor. The tail makes that cover count divisible by 2^e. Apply one uniform two-apex strongification, which reads H plus the two-slot cover count, preserving the desired product residue. The order at tail length e is the displayed N_e. Larger tail lengths give every larger common order. Exact residue replay across 4≤e≤13 found all 8,184 required residues across the ten precisions.

Three archive links: [doubling singleton condition](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L16441-L16448) motivates separating the individual bits; [covering minimum versus construction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L34620-L34629) distinguishes a proved upper bound on order from a minimum; [multitier endpoint denominator](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57623-L57631) is a separate instance of an actual small boundary gadget choosing a precision tier.

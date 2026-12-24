# Root-normalized Paley p-adic chart species, explicitly at p=7

Pass 327, S312 (2026-11-13). Source [cluster and arithmetic symmetry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session312_cluster_pythagorean_symmetry_20261113/README.md), which extends determinant orientation to leading-unit Legendre symbol at p≡3 mod4 and identifies the switching closure of Paley-substitution grammar. KPS S27's p=3 chart count has already been developed. Here derive the general labelled species in terms of the prime Paley quotient inventory and evaluate the genuinely new p=7 geometry.

Let G_p be the substitution grammar whose templates are induced subtournaments of Paley(p). A determinant chart is a tournament oriented by quadratic character of the leading p-adic unit of each nonzero determinant. Fix any named root r and switch uniquely to make it a source. Then T is chartable iff the normalized remainder is in ordinary G_p. The p=3 source-normalization argument works unchanged: use SL2(Q_p) to send root to (0,−1). Other columns a_i(1,x_i) have leading quadratic character chi(a_i)=+1 because root is a source, so internal determinant orientation becomes chi(x_j−x_i). The first distinct residue gives an induced Paley quotient; recurse inside each residue. Conversely assemble the ordinary address grammar, add (0,−1), and undo the named cut. Thus for p any such prime, with g_m^p labelled G_p count (g_0=1), the exact labelled chart count is C_n^p=2^(n−1)g_(n−1)^p.

## Prime-template species

Let c_k(p) be the number of labelled indecomposable (prime modular-decomposition) tournaments on k≥3 vertices which occur as induced subtournaments in Paley(p), ignoring duplicate embeddings. Every prime template in G_p is one of these: the prime quotient of a nonprime induced Paley template can be obtained by selecting one vertex in each child, and hereditary closure of the templates retains it. Canonical modular decomposition gives unique ordered SCC sequences and, for nontrivial strong grammar trees, a unique prime quotient with arbitrary nonempty grammar children. This recovers a faithful recursive catalogue, with correct labelled coefficient c_k/k! rather than the number of embeddings into the field.
Let T_p be EGF of nonempty G_p and B_p(X)=sum_{k=3}^p c_k(p) X^k/k!. The strong inventory S_p=z+B_p(T_p), and ordinal sequence gives T_p=S_p/(1−S_p). Thus
                   z=T_p/(1+T_p)−B_p(T_p).
For p=3, B=X³/3, recovering the previous golden inverse. For general p the unique positive critical value t_p solves 1/(1+t_p)^2=B_p'(t_p) (left strictly decreases, right strictly increases from zero; Paley contains C3). Its inverse branch is increasing until rho_p=t_p/(1+t_p)−B_p(t_p)>0, with negative nonzero second derivative there. Nonnegative EGF coefficients imply radius rho_p by the positive-real singularity theorem. Hence
   limsup (C_n^p/(n−1)!)^(1/(n−1))=2/rho_p.
This holds for each FIXED p, so the chartable fraction among labelled tournaments tends to zero superexponentially; does not constrain all p varying with n.

## Exact Paley(7) catalogue

Take residue vertices 0..6, arc i→j iff j−i≡1,2,4 mod7. Enumerate every subset, reject any with a nontrivial proper module by direct uniform exterior test, and canonicalize all remaining induced orientations by permutations. Distinct prime quotient types (mask bits forward in lex pairs, minimum mask, group order, number of labelled copies, number of induced subsets):
- k=3: mask2, Aut3, labelled2, induced14.
- k=5: mask41, Aut1, labelled120, induced21.
- k=6: mask1332, Aut3, labelled240, induced7.
- k=7: mask85298, Aut21, labelled240, induced1.
No others; order4 has no prime quotient. Counts are deduplicated by canonical ordinary iso mask, not just vertex subset count. Therefore
 B_7(X)=X³/3+X⁵+X⁶/3+X⁷/21.
Solve via recursive labelled multiplication of S=z+B(T), T=S/(1−S):
g_0..g_10 =
1,1,2,8,64,880,16640,373760,9537280,275351680,8988992000.
C^7_1..C^7_10 =
1,2,8,64,1024,28160,1064960,47841280,2441543680,140980060160.
At order6 chartable fraction 28160/32768=55/64, versus 24320/32768=95/128 at p3. Both include every tournament through order5. Independent direct normalized-root recognition of all 33,867 boards through6 gives the displayed first six chart counts (ordinary remainder through five can be accepted by ordinal/C3 partition or direct induced prime-five mask). No isomorphism transfer from p3 forbidden classes assumed.

t_7≈0.4573098221, rho_7≈0.2586755846, 2/rho_7≈7.7316922005, versus p3≈6.5946381511. More allowed prime templates increase the grammar's exponential-series scale; both fixed primes still have superexponentially sparse labelled density. One cannot assume a nesting across arbitrary primes: p3 grammar embeds because every Paley has a C3, while larger prime-template inclusion requires actual finite-field induced embeddings.

Historical roots S312 first-differing-digit cluster chart, KPS S27 normalization and golden inverse, S311 ternary recursive color stabilizers, S307 support orbit fold (different prime observer), S294 signed parity. This is a mathematically specified 3→7 chart extension and exact enumeration, not an assertion about which Hamilton counts are attained or a Chan–Pak proof.
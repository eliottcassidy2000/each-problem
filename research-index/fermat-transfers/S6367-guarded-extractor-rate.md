# S6367: Uniform exponential rejection bound for guarded fair extraction

Source: [chronological archive record](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/amm_fresh_hamilton_closure_cube_20261130/README.md), pinned 2026-11-30.

Status: exact theorem in the stated model.

Fix bias 0<p<1 and prefix odd weight a. Write alpha=a/L. Pair lexicographically in each (m,carry mod 3^(a+m)) cell; if a fixed odd initial residue is retained, multiply the number of cells by q. Rejection probability is at most
sum_m min(binom(L,m),q*3^(a+m)) p^m(1-p)^(L-m).
For q fixed this is at most q(L+1) exp(-L R_p(alpha)), where
R_p(alpha)=min_{0<=u<=1} [D(u||p)+max(0,h(u)-(alpha+u)log3)]
and h is natural-log binary entropy, D binary relative entropy (continuous endpoints). Proof: binom(L,m)<=exp(L h(m/L)) and the capped count is at most q times the smaller exponential; multiplication by the weight gives exactly the displayed exponent. Summing L+1 types proves the result. R is positive iff h(p)>(alpha+p)log3: D>=0 with sole zero p and the compact continuous objective must be positive unless both vanish there. In particular if alpha stays uniformly below h(p)/log3-p, rejection decays exponentially uniformly over the actual prefix and its carry. This is a rigorous rate for the upper bound, not necessarily the true rejection exponent. It is a spatial iid law or literal independent closure cube, not an assertion of randomness on a fixed orbit. Like the OU observer in the recent mixed-cubic discussion, retaining the type and the guard before averaging is essential.

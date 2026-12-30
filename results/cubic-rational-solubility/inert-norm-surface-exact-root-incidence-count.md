# Exact inert norm-surface counts via plane cubic and a pairwise root ledger

Continuation of [the minimal-polynomial count](https://github.com/eliottcassidy2000/each-problem/commit/240633b4619a60d4b90e69b1e771db0b6a0906bf), a=N(u)!=0. For t∈k a root of P_{r,s}(T)=T³−rT²+sT+a(r+c), the equation on (r,s) is

    (a−t²)r+t s = −t³−ac.

For each t this is a genuine affine line (t=0 uses a!=0). Any pair of distinct roots t,v yields a unique intersection unless their two normals are proportional. Their determinant is (v−t)(a+tv). Thus exceptional unordered pairs are exactly tv=−a. In the exceptional case, a direct substitution determines whether their lines coincide: for t,v≠0 the proportionality factor v/t gives consistency iff t+v=−c. Therefore let B be the number of distinct unordered pairs {t,v} with tv=−a and B0 those also satisfying t+v=−c. The sum of pair intersections is binom(q,2)−B+qB0.

A triple of distinct roots corresponds exactly to the scalar relation t v w+a(t+v+w+c)=0 (Vieta with constant +a(r+c)), with one unique monic polynomial. Denote by T the number of such unordered triples. No polynomial has four distinct roots, so exact inclusion-exclusion gives

    # irreducible P = q²−q²+binom(q,2)−B+qB0−T.

The scalar contribution is the number Z of t satisfying t³+3at+ac=0. Thus

    #F=0 = Z+3[binom(q,2)−B+qB0−T].

Subtract the singular indicator from the prior gate to obtain the smooth count. This is a finite exact formula for all q, including q=2, and keeps repeated roots excluded from T. It may be counted by the rational equation w=−a(t+v+c)/(tv+a) except on the exceptional pair lines. No empirical minimum is used.

Independent exact prime-field checks over every a!=0,c for q=2,3,5,7,11,13 give smooth-count ranges (3,4),(7,13),(21,31),(43,57),(111,133),(157,183); the minima agree with q²−q+1 previously obtained by field enumeration. The maximum over all (u,c) may also include u=0,c!=0, count q²+q+1, which was handled separately.
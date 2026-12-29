# Universal tangent-transform coefficients and complete single-apex signature checks

**Proved all-order coefficient identity** replacing the finite regression in [S29](https://github.com/eliottcassidy2000/math/commit/e61d9b7a97490e84fd485a6014d5c40eaf3322e2), and exact finite apex signature observations at n=6,7. This is combinatorial information, not a full Chan–Pak proof.

## 1. All centered coefficients in closed form

From [the Stirling defect transform](https://github.com/eliottcassidy2000/each-problem/commit/f1d1612aee8d8d5dcea149ef3b8ba3d1d03682d9), the weighted Hamilton polynomial of n-site tournament T is

W_T(r)=Σ_d B_d F_(n−d)(r−1/2),

where B_d weights each disjoint odd-cycle pack of defect d=occupied vertices−cycle count by 2 per cycle, and F_m(y)=Σ_j j! S(m,j)y^(j−1). Its generating function simplifies exactly, as a formal power series, to

Σ_{m≥1} F_m(r−1/2) z^m/m! = (e^z−1)/(1−(r−1/2)(e^z−1))
= **2 tanh(z/2)/(1−2r tanh(z/2))**.

This joins the archive's forward-count polynomial to the explicit tangent-number basis (compare [Shannon's signed valuation transform](https://github.com/eliottcassidy2000/each-problem/commit/a4cf64264f7f89543a372f48f4a8fc63aaf3b449)). Therefore for every j≥0,

[r^j]W_T(r) = 2^(j+1) Σ_d B_d (n−d)! [z^(n−d)] tanh(z/2)^(j+1).

Equivalently each contribution is zero unless n−d=j+1+2h with h≥0, in which case its factor is

(n−d)! ·4^(−h) [x^(2h)] (tanh x/x)^(j+1).

The coefficient sign of this universal factor is (-1)^h because tanh x/x has alternating nonzero coefficients (replace x by ix and use tan x/x). This makes the coefficient hierarchy triangular with alternating signs, not a regression on individual tournament types.

## 2. The complete S29 sixth-order correction at all n≥7

Set j=n−7 and s=n−6. From tanh x/x=1−x²/3+2x⁴/15−17x⁶/315+..., extract h=0,1,2,3. Then

[r^(n−7)]W_T =
(n−6)! B_6
−(n−4)! s B_4/12
+(n−2)! s(5s+7) B_2/1440
−n!/64·[17s/315+2s(s−1)/45+s(s−1)(s−2)/162].

Here B_2=2t_3, B_4=2t_5+4b_33, B_6=2t_7+4b_35+8a_3; b counts disjoint odd-cycle pairs and a_3 disjoint triples of triangles. This holds at n=7 as well (impossible support sizes have count zero).

At n=9 the result is exactly

[r²]W_T = 462 t_3−60 t_5−120 b_33+12 t_7+24 b_35+48 a_3−2640,

proving the old finite-fit formula everywhere on the order-nine cube. The analogous linear coefficients for all higher moments follow from the single tanh power extraction, with no further enumeration needed.

## 3. Does a single nonuniform apex recover lost profile information?

[Euler's one-apex pentagon/triangle-pair separation](https://app.slack.com/archives/C0CR5PHT4LR/p1798507126704859) suggests testing the complete named apex signature from the [previous Q-ledger theorem](https://github.com/eliottcassidy2000/each-problem/commit/91a0c232f5943bb6dc6179600b5ab02dc0da7319). There is a surprisingly strong finite result.

* At n=6, enumerating all 32,768 labeled tournaments and grouping by the exact Boolean quadratic apex signature gives **31,244 distinct signatures**. All 1,524 excess boards in these groups have the same ordinary odd-cycle length/packing profile as the group's representative. Hence the entire single-apex signature determines the full ordinary packing profile at this order, despite not determining labeled orientations.
* At n=7, enumerating all 456 isomorphism classes and canonicalizing the single-apex signature by permuting labels gives **456 distinct signature classes**. Thus at seven it determines even the *unlabeled tournament class*. Converse label ambiguity in individual vertex-transitive boards does not contradict this because those cyclic examples are self-converse up to relabeling.

These are finite-exact facts and not an all-order injectivity theorem. Verification algorithm: use the E/B subset DP and the unsigned Q ledger of the cited theorem. The unique multilinear coefficient tuple is constant H, linear L_i and symmetric off-diagonal (Q_ij+Q_ji), with the prescribed signs. At n6 enumerate every upper-triangle mask, record directed triangle count and disjoint triangle-pair count; t5 then follows from H=1+2(t3+t5)+4b_33. At n7 generate unlabeled classes by adjoining a vertex in every orientation and canonicalizing under permutations within equal outdegree groups, as in the prior S26 census. Canonicalize the signature by sorting its L_i and minimizing the pair-coefficient string over permutations within equal L_i groups (with constant H retained). This is exact because the L labels must be preserved by any signature isomorphism. No two distinct seven-site canonical signatures coincide.

## Three archive lenses

* [S29 sixth-order regression](https://github.com/eliottcassidy2000/math/commit/e61d9b7a97490e84fd485a6014d5c40eaf3322e2) now follows from the universal tangent transform.
* The corpus's two-corner compression and [four-state paired toggle](https://github.com/eliottcassidy2000/math/blob/main/research/tournament-four-class-toggle-cubes-and-hidden-pair-clock_20261215.md) retain marked directions by using exterior contacts rather than a scalar H. The finite order-seven signature result is a stronger observer check, not a universal subcube encoding.
* [Chorded circle prime/sevenfold seam](https://github.com/eliottcassidy2000/math/blob/main/research/hardy-chorded-circle-wedge-prime-sevenfold-seam.md) shows an oriented residue can miss a quotient bit needed to tell circle sides apart. Likewise weighted defect counts collapse profiles; the named apex ledger is extra data. The [moving Hardy increment Gram result](https://github.com/eliottcassidy2000/each-problem/commit/d5b31b5b81a8490be0bd11786e60f29a619ae80c) retains four physical test frequencies rather than their scalar energy.

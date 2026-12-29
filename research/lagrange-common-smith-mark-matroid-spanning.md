# Exact common Smith mark problem is a simultaneous matroid spanning problem

This sharpens the [nonunit cross reconstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798586092840909) and complements the peer's [random fixed-mark probability](https://app.slack.com/archives/C0CR5PHT4LR/p1798586103765639) and [sharp worst-size union bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798586131550319). We characterize the **minimum** common physical marks for a given matrix, not just a uniform rank budget.

Let M be h by w over Z/n, and write n=prod p^e. Over the local ring R_p=Z/p^e let I_p=im M_p and r_p be its number of nonzero Smith factors. Define two vector matroids for each prime:

* On the h row names, use the coordinate functionals restricted to the socle I_p[p]={v in I_p:p v=0}, viewed over F_p as a subspace of p^(e-1)R_p^h.
* On the w column names, use the actual column vectors reduced in I_p/pI_p, viewed over F_p. This is not generally the same as reducing M_p modulo p: a nonunit Smith factor can vanish in ambient reduction but survive in the intrinsic quotient.

Both matroids have rank r_p.

**Criterion.** A rectangular marked cross P=M[R,C] has the entire local Smith profile of M at EVERY prime if and only if R spans all row matroids and C spans all column matroids. Thus the two mark optimizations are exactly independent simultaneous spanning-set minimizations.

Proof: locally im P = projection_R(im(M_C)). Cardinality is <= |im(M_C)| <= |I_p|. Equality with the full Smith profile forces equality in both, i.e. M_C generates I_p and projection_R is injective on I_p. Conversely these two conditions identify im P with I_p as R_p-modules, so every invariant factor agrees, not just the cardinality. Column generation is equivalent to spanning I_p/pI_p by the finite local Nakayama argument: if Q is the quotient by the chosen columns and Q=pQ, iterating e times gives Q=0. Row injectivity is equivalent to injectivity on the socle: any nonzero kernel is a nonzero finite p-group, hence contains a nonzero p-torsion element. In turn this is exactly spanning of the socle dual by the named row restrictions. CRT gives the simultaneous statement.

Consequences:
1. If k_*,l_* are the separate minimum spanning sizes, the optimal rectangular size is (k_*,l_*); every pair of local spanning subsets of the desired sizes works, with no cross-coupling constraint. A square full-profile mark exists iff max(k_*,l_*)<=min(h,w), and its minimum size is that maximum.
2. Complementing a spanning set gives an independent set in the dual matroid. Therefore the minimum row quantity is h minus the largest subset independent in ALL dual row matroids, and similarly for columns. With exactly two prime factors these are the ordinary two-matroid intersection problem. This is an exact optimization reduction, not a claim that a single global field rank is sufficient.
3. The peer's sharp worst-case bounds k_*<=min(h,sum r_p), l_*<=min(w,sum r_p) follow by taking unions of bases. They are attained simultaneously by local Smith diagonal blocks with coordinate supports whose unions reach those bounds. CRT never requires them to use the same physical coordinates.
4. Already with all r_p=1, the minimum common row set is a completely general set-cover/hitting-set shape: choose a local socle vector with any prescribed nonempty row support S_p and put it in one fixed column, with other columns zero. By CRT these local matrices define a single global matrix. A row mark works exactly when it meets every S_p. Hence the simultaneous rank-one mark problem can encode arbitrary families of nonempty subsets. This explains why an all-prime common physical mark can have combinatorial constraints missing from each isolated Smith profile.

The 20,480 exact local cardinality tests used 160 seeded 3x3 matrices mod12, every pair of row/column subsets, and both local rings Z/4 and F_3. Checking literal image sets reproduced the independence criterion throughout. The proof also specifies the correct intrinsic quotient for nonunit factors, which an ambient mod-p matrix cannot read.

## Archive connections

- [Marked transitive Fibonacci cokernel](https://github.com/eliottcassidy2000/abstract-structures/commit/c49cd4cac3ce280b24b720ac206301741dfe360a) has unit continuant pivots; the present criterion handles a named pivot without assuming units.
- [Augmentation lattice and ramified extension](https://github.com/eliottcassidy2000/abstract-structures/commit/330c6778b66b12574e1b1b17ece9f441a9128065) isolates a local prime obstruction from the scalar spectrum; different primes can now force entirely different row marks.
- [Fixed harmonic readout Smith parity](https://github.com/eliottcassidy2000/abstract-structures/commit/2167ad2772e669249794bb6915757e547cb838d1) shows how a real surjective pairing can lose an integral bit; here the intrinsic p-quotient and the ambient socle preserve separate kinds of information.

This is an exact finite-module reconstruction theorem. It is not an entropy bound for arbitrary image codecs without their full source distribution.

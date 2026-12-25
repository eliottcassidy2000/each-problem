# Transfer 522 — joint binary rank and odd multiplier stabilizer spectrum

Source [Opus S65](https://github.com/eliottcassidy2000/math/commit/09b4031f367f1691e2a7ef321fed903351ec61f1), which seeks exact relations among different circulant observers. The promised joint problem from [Littlewood's binary rank theorem](https://github.com/eliottcassidy2000/each-problem/commit/95835fdb980a467bf313f8d16c7f8cd56d882886) and [our odd stabilizer law](https://github.com/eliottcassidy2000/each-problem/commit/91167ba04d733b07970dd23bd996c9cc0c2f1a38) has an exact factorization. Not a Hamilton extremum.

For odd cyclic n=2m+1, let K≤U(n) be odd, h_d=|image K in U(d)| at divisor d>1 of n, r'_d=ord of 2 in U(d)/K_d, and b_d=h_d r'_d. Call d self if −1∈<2> modulo d, paired otherwise. Then the rank generating polynomial among K-invariant skew step sets (adjacency rank over F2) is

G_K(t)=t^(m mod2) · ∏_(d self) [2^(r'_d/2)t^b_d]^(φ(d)/b_d) · ∏_(d paired) [2t^b_d+(2^r'_d−2)t^(2b_d)]^(φ(d)/(2b_d)).

For even K there are no skew words. The minimum rank of G_K is the same as the unrestricted minimum, namely m+(m mod2)+1/2 Σ_self φ(d). In particular **minimum rank and maximum possible multiplier stabilizer always coexist**, at every odd n. If K=U(n)_odd, the unique largest odd Hall subgroup, every K-invariant word has exactly this maximal stabilizer. The number attaining both is 2^E with

E=Σ_self φ(d)/(2h_d)+Σ_paired φ(d)/(2b_d).

Exact rank strata for any precise stabilizer K are obtained coefficientwise by subgroup Möbius inversion: Σ_{L≥K, |L| odd} μ(K,L)G_L(t). For odd n the largest subgroup projects to the odd part of each U(d) by CRT reduction; r'_d is therefore the 2-part of ord_d(2). At squarefree Fermat products K is trivial, so the two extreme strata meet just as in the original unrestricted binary rank formula; no sixth-prime exclusion follows.

## Proof

In characteristic two, inverse Fourier gives a bijection between skew words and conjugate-compatible coordinates F(χ), with F(1)=m mod2 and F(χ)+F(χ^-1)=1 for χ≠1, as in Littlewood's earlier proof. K-invariance adds exactly constancy on K-orbits of characters. The characters of order d are identified with U(d); quotient by K_d to keep the distinct values. Frobenius 2 acts on that quotient with orbit size r'_d, so each local field is F_(2^r'_d), and each nonzero value contributes h_d r'_d to binary rank (all those physical character modes). Inversion is either inside a Frobenius orbit or exchanges two orbits. It is inside iff −1∈<2>K_d, equivalently −1∈<2>, since raising an identity −1=2^j h to the odd order of h∈K_d kills h while preserving −1. Thus the self/paired type does not change. A self orbit has even r'_d and a trace-one equation (shift r'_d/2), giving exactly 2^(r'_d/2) nonzero choices. A pair permits arbitrary a∈F_(2^r'_d) with its mate 1+a; precisely 2 choices give one nonzero orbit, the other 2^r'_d−2 choices give two. Independence across quotient-orbit pairs and inverse Fourier establish every factor, with no unphysical assignments. The minimal rank contributions are φ(d) for self and φ(d)/2 for paired, independent of h_d,r'_d. Multiplying their lowest coefficient proves the common-extrema count. Evaluating at t=1 gives 2^(Σ_{d>1}φ(d)/(2h_d)), agreeing with the earlier fixed stabilizer count independently.

## Replay

26 subgroup-conditioned rank profiles over all odd n≤29 matched literal rank and fixed-sign checks. For these n all odd subgroups are cyclic and were enumerated by all odd-order generators. The theorem does not require K cyclic. Largest-odd-subgroup profiles:

|n|largest odd subgroup size|rank: number of words|
|---|---:|---|
|3|1|{"3":2}|
|5|1|{"4":4}|
|7|3|{"4":2}|
|9|3|{"8":4}|
|11|5|{"11":2}|
|13|3|{"12":4}|
|15|1|{"11":16,"15":112}|
|17|1|{"16":256}|
|19|9|{"19":2}|
|21|3|{"11":8,"17":8}|
|23|11|{"12":2}|
|25|5|{"24":16}|
|27|9|{"27":8}|
|29|7|{"28":4}|

For n21 in the maximum stabilizer class there are eight min-rank 11 words and eight rank17 words. At n23 the maximal stabilizer has exactly two words, both minimum rank12. At n15 the largest odd subgroup is trivial, and exactly sixteen rank11 words occur with free unit action. The conditional result explicitly keeps the two registers; neither rank nor stabilizer alone determines Hamilton paths.

Archive lenses: [essential quotient cycles](https://github.com/eliottcassidy2000/math/commit/a307e869e3b269ec9aed366120d5fda2a4e37b1b) reminds us that quotienting changes which modes are physical; [bounded covering modulus](https://github.com/eliottcassidy2000/math/commit/716e9760dd54f04a6400066df16d1d49347354d2) suggests retaining the actual conductor before bounding; [cascade allocation](https://github.com/eliottcassidy2000/math/commit/899f283d2c6ea8288279cd979d7cd6c244fa28e7) keeps independent local banks separate. The new product answers the joint question from 95835f; it says nothing about general tournament isomorphism or automorphism towers. For determining H on the shared extreme stratum, the actual quotient palette remains an additional degree of freedom.

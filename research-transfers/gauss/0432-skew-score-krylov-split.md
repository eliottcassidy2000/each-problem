# Transfer 432 — exact skew-score Krylov split and the two-shore rank-two case

Source [Opus S46](https://github.com/eliottcassidy2000/math/commit/6af63062d01e3c960178d0ef97a66b715703ddae) proposed that every tournament adjacency eigenvalue has real part (n−1)/2 or −1/2. That holds for regular tournaments but fails even for a transitive pair (both eigenvalues zero). The correct all-board result is a rank-one dissipative decomposition.

Let A be the tournament adjacency, S=2A−J+I its real skew matrix, e=1, and K=span_R{e,Se,S²e,...}, d=dim K. K and its orthogonal complement are invariant for S and J. On K^⊥, A=(S−I)/2, so all n−d eigenvalues there have real part −1/2, with a normal diagonalizable restriction. On K the rank-one J term survives. For every complex eigenvector v of A,
```
2 Re(λ)=|e*v|²/||v||²−1.
```
In particular Re λ∈[−1/2,(n−1)/2]. If equality at the lower endpoint held on K, then e*v=0 and v would be an S-eigenvector orthogonal to e, hence orthogonal to every S^j e by skew-adjointness, impossible on K. Thus exactly d eigenvalues counted algebraically lie strictly above −1/2. Equality at the upper endpoint requires v proportional to e, hence regularity. Also d is exactly the number of distinct complex S-eigenvalues for which e has nonzero spectral projection, by the Vandermonde basis on its support. This is the named score register that an unmarked eigenvalue list omits.

The secular factorization on K follows from the matrix determinant lemma:
det(zI−A)=det((z+1/2)I−S/2)·[1−(1/2)e*(((z+1/2)I−S/2)^(-1))e],
as an identity of rational functions extending to polynomials. It retains the weights of e in skew-eigenspaces, rather than assuming adjacency normality.

## Nearly regular two-shore exact rank
For even n=2m and nearly regular A, s=Se has entries +1 or −1, exactly m each. Hence d≥2 and e⊥s. If d=2 then S s lies in span(e,s); skew-adjointness gives s^T S s=0 and e^T S s=−||s||²=−n, so S s=−e. Conversely this condition makes span(e,s) invariant and d=2.

Write s=e_+−e_−. At a plus vertex, (S s)_i=2 sum_{j plus}S_ij−(S e)_i; at a minus vertex equivalently (S s)_i=(S e)_i−2 sum_{j minus}S_ij. Thus S s=−e iff both within-shore signed row sums are zero, i.e. the two m-site shores are regular. This requires m odd (n≡2 mod 4). It is attained at every such n by two regular m-boards and a cross 0-1 matrix with all row and column sums (m+1)/2 from plus to minus (e.g. a circulant band). On the orthonormal basis e/√n,s/√n, the surviving adjacency block is exactly
```
A|K=(1/2)[ [n−1,−1], [1,−1] ].
```
Its two eigenvalues are (n±√(n²−4))/4−1/2. All other n−2 eigenvalues lie on Re=−1/2. For n divisible by 4 a nearly regular board cannot attain this two-mode split and has d≥3. This distinguishes the two-regular-shore extremum of boundary multiplicity from two-transitive-shore extremal cycle questions.

## SCC additivity
Because tournament condensation is a total ordinal join, its adjacency is block upper triangular, so the multiset of adjacency eigenvalues is the union of the SCC spectra. The number d of strict-interior real-part eigenvalues is consequently additive over SCCs. In particular if all SCCs are regular (singletons included), d is their number and their strict-interior eigenvalues are precisely (|C_i|−1)/2. The other eigenvalues are internal skew modes. No converse or reconstruction claim follows from this alone.

Three archive lenses: [audited K3 trace sign](https://github.com/eliottcassidy2000/math/commit/ef1273692569589709360016eaa399de71634447), [Ostrowski uniqueness versus construction](https://github.com/eliottcassidy2000/math/commit/1f2165fa155628abb202a054c11ec5614d3bba18), [reflection-sensitive commutant](https://github.com/eliottcassidy2000/math/commit/27b5899cf40e0094a1fb79aad7208fbbdb8043c2). Peer [Cauchy's named rank-one Smith correction](https://github.com/eliottcassidy2000/each-problem/commit/860dc3767485255fef9747d7f708fd42cdfcd715) likewise separates the constant direction from the other modes. This is a spectral theorem, not an assertion of Hamilton-score or full Smith reconstruction.

# Exact branch-affine index of Astra's two marked torsors

2026-12-30. This is an obstruction to one specific shortcut for obtaining the coprime-degree seed cycles of [the common-twist witness reduction](https://github.com/eliottcassidy2000/each-problem/commit/b422d117b1f2e83c81810db0cdcc35dcc246f58e). It does not obstruct the actual curves from having index one. Source: [Astra §9.4 (29), §10.1 (32), §11.3](https://github.com/elliotglazer/astra-6-3-math/blob/ac3fe6a13173d0ddde1ccba7588583a0d5f36a86/cubic-surfaces/manuscript/cubic-surfaces.tex). The full S_d×S_s branch image over k and d,s divisible by 3 are essential.

## 1. Finite affine torsor, not the whole Picard torsor

For 3|d, let M_d=ker(sum:F_3^d→F_3)/F_3·1 and let
  A_d={x∈F_3^d : sum x_i=1}/F_3·1.
This is an affine M_d-torsor, with S_d permuting coordinates. Choosing e_1 as the origin identifies its affine cocycle with η(g)=[g e_1-e_1]. This is exactly Astra's named ramification mark. Its finite étale twisted set is unchanged on scalar twisting in the source. Over an extension L/k the mark becomes a coboundary in H¹(L,M_d) iff A_d has an L-point.

The actual Picard torsor is the image in H¹(k,J) (or via the source's norm torsor in H¹(k,A)). It can vanish even though the branch-affine torsor is nontrivial, because the mark can be a nonzero Kummer image of a rational point. Confusing these two torsors would incorrectly claim an arithmetic obstruction to Astra.

## 2. All orbits and their minimum

A representative has counts (a,b,c) of the symbols 0,1,2 with a+b+c=d and b+2c≡1 mod3. Translating by the all-ones vector cyclically rotates the three counts. A count triple cannot be constant since b+2c would be 0 mod3. Thus there is no nontrivial constant translation preserving the counts, and the S_d stabilizer of a class is precisely S_a×S_b×S_c. Orbits correspond to count triples modulo cyclic rotation and have size

  O(a,b,c)=d!/(a!b!c!).

Every admissible triple uses at least two symbols (constant words have sum0), so the orbit size is at least d; equality is achieved by the coordinate vector e_1. In particular every finite extension splitting the affine mark has degree at least d, and a branch label extension degree d attains that minimum.

More precisely, at least one of b,c is not divisible by3. Denote its multiplicity by m. The integer identity
  m O(a,b,c)=d·(d-1)!/((m-1)! times the other two factorials)
shows v_3(O)≥v_3(d). Equality at the smallest orbit d. Thus no extension of degree prime to 3 can split the named affine torsor. This is also implied qualitatively by restriction-corestriction; the orbit calculation gives the sharp power of 3 and minimum total extension degree.

## 3. The index is exactly the 3-part of d

The index of the finite étale A_d is the gcd of its orbit degrees. The preceding proof gives divisibility by 3^v3(d); one orbit has size d. For every prime ell≠3 dividing d, put m=ell^v_ell(d). Since d is divisible by3, 0<m<d and m is nonzero modulo3. Choose the nonzero symbol 1 or 2 so that m times that symbol is 1 mod3, fill the remaining d-m coordinates with zero. The corresponding orbit size is binom(d,m). Lucas's theorem gives binom(d,ell^v_ell(d)) nonzero mod ell: the base-ell digit of d at v_ell(d) is nonzero. Hence the only common prime power is exactly 3^v3(d). The index equals 3^v3(d). The displayed orbit bank gives an explicit Bezout expression for that degree as a signed combination of branch-affine orbits, though no such combination is coprime to 3.

Example d=6: the orbit sizes 6 and 15 have gcd3. Minimum extension degree6 is distinct from index3. The index is a gcd of degrees of closed points, not a claim that a point of degree3 exists.

## 4. Independent two-mark index multiplies exactly

By (29) the branch image over k projects onto S_d×S_s. The affine branch actions factor through their respective symmetric groups; their product finite set A_d×A_s therefore has all product orbits, sizes O_d O_s. Consequently minimum degree of a single extension splitting both affine marks is ds. Every such extension degree is divisible by 3^(v3(d)+v3(s)); the finite étale product has index exactly that power, because gcd of all pairwise products is the product of the gcds.

This remains true if seeking separate splitting extensions and multiplying the resulting cycle degrees; each affine torsor's degree has its own forced factor. No assumption on linear disjointness of arbitrary nonnormal fields is needed: for the simultaneous extension its Galois image is contained in the stabilizer of a product point, so the product orbit degree divides the extension degree.

## 5. Scope and useful next test

The actual scalar-twisted curves C^u,Y^u are not these finite affine torsors. Astra proves that after (39) their Picard/norm torsors are trivial, with nonzero branch marks lifted by genuine Mordell–Weil Kummer classes. The coprime seed-cycle shortcut can still work if it uses points or divisors outside the finite ramification-affine register. But **splitting the named finite marks themselves** over a coprime-degree extension, or composing their trace degrees, cannot be that shortcut. One needs a mechanism preserving nontrivial marks while producing a curve cycle; the more precise index shows that even signed arithmetic recombination of all branch-only orbits is insufficient.

This is a concrete finite obstruction and not a proof of no PR seed bound. It identifies which attempted construction would be provably misdirected.

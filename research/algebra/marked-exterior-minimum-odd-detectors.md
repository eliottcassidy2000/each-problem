# Minimal odd-characteristic detectors for the marked exterior extension

Let p be an odd prime dividing n=ph. Work over a field of characteristic p. Write W=ker(sum on the n-point permutation module), u the all-ones vector and J=W/⟨u⟩. For 1≤d≤n−2 consider

    0 → Λ^(d−1)J → Λ^d W → Λ^d J → 0,

where the first arrow wedges lifts with u. This is the [marked exterior sequence of the star-support complexes](https://github.com/eliottcassidy2000/each-problem/commit/22acc1941fc986709c2f170ebfc6ca4f4984decf). A detector is a subgroup of S_n on which the sequence does not split. Its smallest possible order is

* **p²** if p does not divide h and d is 0 or −1 modulo p;
* **p** in every other case.

An elementary abelian subgroup suffices in every case. The exceptional degrees require h≥2. This is about restriction of a particular sequence, not detection of all extension classes. Compare the [cyclic versus Sylow seam obstruction](https://github.com/eliottcassidy2000/math/commit/056f2b53a7fb235e194862f272078ccf222f8efe), where the required collection of orbits is different.

## Tools

If a restriction to a Sylow p-subgroup splits, average a section over the left cosets, dividing by their count. This gives a section over the whole finite group. If a marked pair decomposes as (V,u) plus a summand E not containing any component of u, then the sequence decomposes by E-degree, with terms the marked sequences for V tensored by Λ^j E. A nonsplit direct block rules out a splitting (include its quotient and project onto its middle). A fixed label splits the marked line by evaluation there, hence splits all degrees.

## Two independent p-orbits: the missing degrees

Let A,B be disjoint p-sets. Put V=ker(sum on A and B together), and mark **any** u'=a·1_A+b·1_B with a,b nonzero. For the group S_A×S_B the degree p−1 sequence is nonsplit.

Indeed, let U_A be the augmentation kernel on A and take a nonzero z in Λ^(p−1)U_A. It spans the unique sign-on-A line in Λ^(p−1)V: already in the ambient permutation exterior power, every coefficient missing two A-labels must vanish by their transposition, and the remaining subsets form a single orbit. If P were an equivariant projection onto the subspace of wedges with u', it would send z to a scalar multiple of z. But u'∧z≠0 by the B component, so Pz=0.

Write z=1_A∧v with v in Λ^(p−2)U_A. Let g be a p-cycle on B. Since 1_B lies in (g−1) of the B permutation module, it also lies in (g−1)V: adjust a preimage by a vector on A to make its sum zero. Therefore 1_B∧v is in (g−1)Λ^(p−1)V. Applying P to

    u'∧v = a z + b 1_B∧v

would force z into this same difference image. This is impossible: projection onto the pure A coordinates kills that image and preserves z. Thus no such P exists. By the coset argument the two independent p-cycles already detect nonsplitting. The complementary degree p also follows: the perfect wedge pairing of degrees p−1 and p into det V identifies the annihilator of the subspace of wedges with u' with that same type of subspace in the other degree. This follows at once in a basis starting with u'. A splitting in either degree dualizes to one in the other, up to a determinant twist.

For h≥2 choose positive multiplicities a+b=h with both nonzero modulo p (try a=1 or 2). Take a identical copies of the A orbit and b of B. Summing each family and splitting by its normalized diagonal identifies W with V plus h−2 extra p-point permutation modules, and u maps to (u',0). Indeed the sum kernels are free choices of all but one copy, with zero total augmentation. Their degree jp exteriors contain trivial direct summands for every 0≤j≤h−2 by taking j whole copies: a p-cycle has positive sign. Choosing d−jp=p−1 or p proves the claimed p² upper bound in both exceptional residue classes.

## What order p sees

Suppose first p does not divide h. Every fixed-point-free order-p element acts by h copies of its regular module R. Summing copies and splitting by the normalized diagonal identifies (W,u) with the marked p-site augmentation module (rescaling the line) plus h−1 copies of R. On the p-site core every degree 1,…,p−2 is nonsplit already under C_p, by the [all-degree proof](https://github.com/eliottcassidy2000/each-problem/commit/22acc1941fc986709c2f170ebfc6ca4f4984decf) on S_p and coset averaging. Taking whole copies as above detects precisely these residues in larger n. In fact, in the other two residues, a nontrivial core degree requires extra degree not divisible by p. Then all basis subset orbits in that extra exterior power have length p, making it free (rescale cyclically to remove signs). Tensoring any representation with a free module for the diagonal action is free, by changing the vector over group label g by g⁻¹. Thus the quotient is free and this block splits. The core endpoint degrees are automatically split. Fixed points were handled earlier. Consequently no subgroup of order <p² detects those two residues.

Finally if p divides h, use h regular copies again. The vector of copy coefficients (1,…,1) now has coordinate sum zero. Changing basis in copy space places the sum functional on the first coordinate and that vector on the second. Thus W is one p-site augmentation module plus h−1 regular modules, and u lies in a **regular** module. For every d choose degrees r in [1,p−1] on the marked regular copy, l in [0,p−1] on the augmentation module, and j whole further modules with d=r+l+jp, 0≤j≤h−2. The attainable intervals [1+jp,2p−2+jp] cover the claim. This block's middle is free by the subset-orbit argument; its quotient has dimension binom(p−1,r)binom(p−1,l), nonzero modulo p. Such a quotient cannot be a direct summand of a free C_p-module: a p-cycle acts on a free module by Jordan blocks of size p only, and a direct summand inherits this restriction. This proves detection by order p. All subgroups of smaller order split by averaging.

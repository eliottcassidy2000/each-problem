# Transfer 878 — S130: skew-Seidel noncompleteness at every order

Source [mac-mini S130, THM-1440 and HYP-8290/8295](https://github.com/eliottcassidy2000/math/commit/046b05e905d27f987f064fa82b547bca5e643c43). This closes the all-order completeness question, the order-eight census and the linear even-order splitting question. The sine/cosine analogy is not itself an arithmetic equivalence.

## All orders n>=7 have distinct switching classes with equal skew-Seidel spectrum

For a mask c of order seven, use entries S_ij= -1 if bit c_{ij}=1 and +1 otherwise, i<j, lexicographic pair order; S_ji=-S_ij. The archived founders A,B are masks 137,145. Both have

    p(x)=x^7+21x^5+115x^3+119x.

Take sign ports v=(1,1,1,-1,1,-1,-1) on A and w=(1,-1,1,1,1,1,1) on B. Exact moments v^T A^k v, w^T B^k w agree for k=0,2,4,6:

    7, -64, 704, -8256.

Odd powers vanish by skew symmetry. Cayley-Hamilton gives equality of all moments and hence equality of the scalar resolvent functions v^T(xI-A)^(-1)v and w^T(xI-B)^(-1)w. Equivalently

    v^T adj(xI-A)v = w^T adj(xI-B)w = 7x^6+83x^4+165x^2+1.

These values can be replayed with ordinary integer matrix multiplication. Let C be any t-site skew tournament, and append it with constant port columns v, respectively w:

    S_A = [[A, v 1^T],[-1 v^T,C]],
    S_B = [[B, w 1^T],[-1 w^T,C]].

The block determinant/Schur complement is p(x)*det(xI-C + R(x) J), where R is the common resolvent scalar. This proves exact cospectrality for every C (as polynomial identity from generic x).

Take C transitive. Call a named pair i,j a switching-twin edge when S_ik S_jk is constant for all k outside the pair. This relation is intrinsic under sign switches and relabeling. Direct checking of the two 7-site masks: A has exactly one such edge (5,6), B has none; A's edge survives the appended port because v_5 v_6=A_50 A_60. For each of the seven rows i of A, the six values A_ik v_k (k != i) contain both signs; similarly for B,w. Thus no old site can be a switching twin of any appended site, regardless of C. Since the port columns within C are identical, its ordinary adjacent transitive pairs are exactly its switching-twin edges after adjoining the seven old sites. Nonadjacent transitive pairs disagree at an intermediate site but agree on old sites. There are therefore t and t-1 switching-twin edges in the two full boards for every t>=1; for t=0 their original counts are 1 and 0. They are not switching-isomorphic. This extends the actual first counterexample to **every order >=7**, not only common odd inflations. No assertion that their adjacency spectra coincide, or that they maximize Hamilton paths.

Check t=1: both p8(x)=x^8+28x^6+198x^4+284x^2+1, part of the largest order-eight collision family. At t=2: x^9+36x^7+302x^5+564x^3+121x. At t=3: x^10+45x^8+434x^6+1042x^4+525x^2+1.

## Exact order-eight spectral census

Gauge vertex 0 to beat everyone by a uniquely determined switch up to global sign. The resulting root-fixed normal forms have 2^binom(n-1,2) masks. Adjacent transpositions of all n sites, each followed by this renormalization, generate exactly equivalence under relabeling and switching. Breadth-first orbit enumeration of the normalized masks gives representatives. Characteristic polynomials of the integer skew matrices obtained at those representatives are computed exactly. In particular, 2,097,152 normal forms at n=8 give 79 switching classes and **50 distinct spectra**, with size histogram:

| n | classes | distinct spectra | spectral fiber sizes (size:number) |
|---|---:|---:|---|
|3|1|1|1:1|
|4|2|2|1:2|
|5|2|2|1:2|
|6|6|6|1:6|
|7|12|11|1:10, 2:1|
|8|79|50|1:33, 2:8, 3:7, 4:1, 5:1|

For the size-five fiber the root-normalized *inner* masks, on lexicographic pairs 1<=i<j<=7, are 153,177,179,273,291. All share the p8 above. The size-four fiber uses masks 280,284,297,305 and x^8+28x^6+206x^4+268x^2+9. Full replay algorithm (the affine generator can be tabulated in byte chunks for speed):

```python
def action(mask,k,n):
    E=list(combinations(range(1,n),2))
    S=skew_matrix_with_root_zero_beating_all(mask,E,n)
    p=list(range(n));p[k],p[k+1]=p[k+1],p[k]
    return sum(1<<h for h,(i,j) in enumerate(E)
               if S[p[0],p[i]]*S[p[i],p[j]]*S[p[0],p[j]]<0)
# BFS all masks under k=0,...,n-2, then compute charpoly at one per orbit.
```

The archived Q(sqrt2) description is only the squared-magnitude field. The splitting field of p is degree 16: over K=Q(sqrt2) the radicands a=-7+4sqrt2,b=-7-4sqrt2 have independent square classes (both negative at either real embedding, product 17 nonsquare in K). Adding -7 is independent too: -7 and -7/17 are negative, while (-7)/a and (-7)/b have rational norm 49/17, not a rational square, so cannot be squares in K. Thus adjoining the three independent square roots has degree 8 over K. The same degree holds for the real spectrum of iS: 7±4sqrt2 have norm17; 17,7,7/17 are nonsquares in K; ratios 7/(7±4sqrt2) have norm49/17. Distinguish the field of eigenvalue squares from the full splitting field.

## Even order: exact obstruction to any equivariant linear gauge section

Over F2 let X be edge-space of K_n, delta vertex cut map, partial degree map, J_X all-ones matrix on the edge space. The cycle space is ker(partial), cut=im(delta). For even n, partial delta=J_n so bicycle space B consists exactly of even vertex cuts, dim n-2. The canonical substitute for direct splitting is the exact sequence

    0 -> Cycle/B -> X/Cut -> (even vertex vectors)/<1> -> 0.

The map on the right is induced by degree; it is surjective because any even degree vector is obtainable from edges, and its kernel is precisely the image of Cycle after adding a cut of odd site parity if necessary. This has dimensions (n-2)(n-3)/2, (n-1)(n-2)/2, n-2.

**Strong non-splitting:** no S_n-equivariant linear section of X->X/Cut exists at even n>=4, even if representatives need not be even graphs. Any S_n-equivariant edge endomorphism P is constant in entries according to equality, meeting, or disjointness of edge pairs. Thus it has form alpha I + beta delta partial + gamma J_X (the three coefficient patterns span the commutant). If P kills cut, test on a nonzero even cut: delta partial kills every cut at even n, J_X kills even cuts since their edge weight is |S|(n-|S|) mod2, so alpha=0. Test an odd cut to force gamma=0. Only zero and delta partial remain, and (delta partial)^2=delta J_n partial=0. They are not projections onto any nonzero complement. A section would produce just such a projection by composing with the quotient. This proves the even-order obstruction independently of the particular odd-order projector I+delta partial.

This assertion concerns the linear action on edge *differences*, not the affine action on tournament masks (whose extra cocycle was handled in transfer 877). A root-fixed gauge always exists and counts the correct number of switching classes; its marked choice is essential.

## Archive roots and peer

- [S5's adjacency-spectrum/packing boundary](https://github.com/eliottcassidy2000/math/commit/cc7f78e3aaf5ec64c050f5240d712df295f54af5) explains why equality for S is not enough for equality for A or Hamilton paths.
- [S24's cut/cycle Alexander seam](https://github.com/eliottcassidy2000/math/commit/6dc6240447053be1d0c73c1e1ddecade202eac37) needs exactly the even-order quotient rather than an orthogonal direct sum.
- [S339's odd Pfaffian spectrum](https://github.com/eliottcassidy2000/math/commit/b3501ba5b7fb8d2af22848aeec677299947de655) is the single determinant coordinate of this full even-order census: odd Pfaffian ensures no zero eigenvalue at even order, and every odd-order S has exact corank one by mod2 rank.
- [Nemenyi's flat commutant classification](https://github.com/eliottcassidy2000/each-problem/commit/fb8c8fa49cbe111dec5581da5012eade1fe3e376) provides the complementary flat-spectrum rigidity. Our two equal nonflat spectra conceal a twin-contact count at every order.

Next test: is the full *vertex-deletion spectral deck* of the skew matrix sufficient to distinguish the first collisions, or does a port lift preserve this stronger data too? No global Hamilton, Chan-Pak or automorphism tower claim.

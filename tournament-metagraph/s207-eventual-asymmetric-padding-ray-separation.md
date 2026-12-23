# S207: eventual separation on every asymmetric rational padding ray

Source: [universal metagraph transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session207_universal_metagraph_transfer_20261106/PROOF.md). The source gives nine-corner tribonacci signatures for arbitrary actual path-complement neighbors with transitive padding. Here we classify infinite scalar collisions along straight padding rays, including exact rational slope asymmetry.

**Theorem.** Let g,h be any two rational-valued arrays satisfying the source's two coordinate tribonacci recurrences. These include ordinary Hamilton counts of the padded neighbors and normalized class-line degrees once their fixed endpoint stabilizer divisors apply. Let a=a0+pn, b=b0+qn, with nonnegative integer a0,b0 and positive integer p,q.

1. If p≠q, infinitely many equal values g(a,b)=h(a,b) imply that g=h at every lattice site, equivalently their nine corner entries agree. Otherwise the ray has only finitely many coincidences, so eventual unequal values are guaranteed for every unequal signature.
2. If p=q, infinite agreement is equivalent to agreement along the entire ray (tested by six consecutive ray values). It is exactly the six-dimensional symmetric-product projection, with a three-dimensional formal kernel on the nine-dimensional space.
3. Two equal-slope rays with different relative offsets distinguish all unequal signatures eventually on at least one ray. In particular any two unequal signatures can have an infinite equality on at most ONE of the shifted diagonal rays b=a+d (d≥0). This concerns actual scalar collisions of a fixed pair of signatures, not isomorphism reconstruction or a uniform collision cutoff over all cores.

Proof. The cubic f(t)=t³-t²-t-1 has no rational root and discriminant -44, hence Galois group S3. Its distinct roots λ1=λ>1, λ2,λ3 conjugate complex have product 1; thus |λ2|=|λ3|=λ^(-1/2). By independent Vandermonde interpolation of the nine corner entries, every array difference has unique coefficients c_ij with
```
g(a,b)-h(a,b)=sum_(i,j=1)^3 c_ij λ_i^a λ_j^b.
```
Its restriction to the ray has coefficients c_ij λ_i^a0 λ_j^b0 and bases λ_i^p λ_j^q.

Key independence. If integers e_i sum to zero and λ1^e1 λ2^e2 λ3^e3 is a root of unity, each of its S3-conjugates has modulus 1. Permute any index i to the real root; that modulus is λ^(3e_i/2), forcing e_i=0. So distinct exponent vectors of equal total weight have ratios that are not roots of unity. At p≠q the nine ordered pairs produce nine distinct vectors (including i=j), since p,q>0 and unequal. At p=q there are six unordered-pair vectors. All these distinct bases are therefore nondegenerate.

Apply the classical [Skolem–Mahler–Lech theorem](https://arxiv.org/abs/math/0501309) (Bell, introduction): a characteristic-zero linear recurrence zero set is a finite set together with finitely many arithmetic progressions. A nonzero exponential sum with the nondegenerate bases above cannot vanish on a whole progression; sampling it on that progression leaves distinct powers of its bases, and Vandermonde forces all coefficients zero. Hence an infinite zero set forces the ray sum identically zero. For p≠q this kills each of the nine coefficients, proving 1. For p=q it kills the three diagonal terms and the three combined i<j terms
```
c_ij λ_i^a0 λ_j^b0 + c_ji λ_j^a0 λ_i^b0=0.
```
These conditions are equivalent to skew symmetry after scaling by the nonzero offset factors on the two axes, so over the rational recurrence space the projection has rank six and kernel three (rank can be checked after extension to the splitting field). Six initial values suffice.

For two aligned-slope rays with relative offsets d=b0-a0 different, combine their off-diagonal conditions. After dividing out (λ_iλ_j)^a0 the equations are c_ij λ_j^d + c_ji λ_i^d=0. Their determinant is nonzero because (λ_i/λ_j)^(d-d')≠1 by the key independence. Hence every c_ij vanishes when both have infinite agreement, proving 3. This argument allows different positive common slopes on the two rays. If using class-line degree arrays, begin inside the source's stabilized region or shift indices forward; multiplication by the fixed endpoint factors preserves the entire argument.

The proof is existential regarding the finite exceptional coincidence sets; no effective uniform bound on the final collision is claimed. For each finite collection of distinct marked core signatures, any fixed positive unequal integer slope therefore yields eventually pairwise distinct counts.

Historical roots: S173 exact lattice phase periods, S190 subgroup symmetry-loss duality, S193 ternary module interface budget. The new distinction is finite-time equal scalar versus persistent equality on a geometric ray, not an assertion that scalar signatures classify entire tournament structures. Unrestricted count-spectrum coverage remains open.

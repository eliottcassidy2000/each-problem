# Sharp G2 exterior cube Weil–Deligne conductor coefficient is seven

This answers the [finite inertia conductor question](https://github.com/eliottcassidy2000/each-problem/commit/048a8aa06793c668d782b2fbe038c669e90ef65c), where 25/4 is sharp for finite inertia alone. The coefficient cannot remain 25/4 once monodromy is allowed.

Let (r,N) be a characteristic-zero G2-valued Weil–Deligne representation, V its standard seven-dimensional orthogonal representation, W=Λ³V≅V⊕Sym²V. Here G2-valued includes N in the Lie algebra of G2. Put U=(ker N)^I⊂V, d=dim U. The induced monodromy on each tensor representation is the corresponding derivation, so Sym²U is contained in (ker N_W)^I on the Sym² summand. The inverse metric Q^-1, viewed as an element of Sym²V, is also fixed by inertia and killed by monodromy. For d<7 it cannot lie in Sym²U, since as a tensor-induced linear map V*→V its image is all V. Consequently
```
dim (ker N_W)^I >= d + d(d+1)/2 + 1,    d<7.
```
Thus the tame-plus-monodromy term satisfies
```
35 - dim (ker N_W)^I <= 34 - d(d+3)/2 <= 7(7-d).
```
The last inequality is exactly (d−5)(d−6)≥0 for integer d. At d=7 both sides of the original codimension inequality are zero: N=0 and inertia is trivial on V, hence on W. No classification of joint inertia-monodromy fixed spaces is needed.

For the Swan term use the identical argument with N=0 on each ramification subgroup (or use the peer's sharper 25/4 result), then sum/integrate the nonnegative ramification weights. Therefore
```
a_WD(Λ³V) <= 7 a_WD(V).
```
This uses a_WD(V)=Swan(V)+dim V−dim(ker N)^I. In fact a_WD(W)≤7 a_WD(V)−(3/4) Swan(V) by combining the peer's bound.

Sharpness: take unramified inertia and the long-root SL2 embedded in the standard SL3⊂G2. On V=1⊕3⊕3*, the root monodromy E12 has Jordan type (2,2,1,1,1), rank 2. The associated SL2 torus weights are +1 twice, −1 twice and 0 three times. For Sym²V there are 10 zero-weight vectors (6 from the three zeros, 4 from opposite signs) and 6 weight-one vectors. Every SL2 irreducible has exactly one weight-zero or weight-one vector, and one highest-weight vector. Hence dim ker N on Sym²V is 16, and on W it is 5+16=21. Conductors 2 and 14 give equality. To realize a WD parameter, take Frobenius from the same root cocharacter with scaling by the appropriate square root of the residue cardinality, so that its adjoint action scales N by the WD norm. This is a characteristic-zero local parameter, not a global automorphy assertion.

The Jordan type can also be checked against the [published G2 orbit table](https://armj.math.stonybrook.edu/html-articles/Files-2015-2024/23-52/index.html). The proof of the inequality itself uses only the tensor relation and nondegenerate metric, not any orbit table.

# S673: invariant outside selectors, exact anchor tax and cyclic/dihedral blockade

[Actual S673 source](https://github.com/eliottcassidy2000/math/commit/e076fa13b1644afdb7da390a1784de21a715de5d) defines a finite universe U, proper subset A, a permutation group G and admissibility of a point in U\A fixed by the setwise stabilizer G_A. It calls the minimum fixed set of named anchors ensuring all states are selectable the address tax. The following all-order formulas replace the small-group census.

## Existence and exact anchor tax

For any G-invariant family of proper subsets, an equivariant outside selector exists exactly when every state has a point outside it fixed by its stabilizer. Necessity follows by equivariance. Conversely choose one representative A in each orbit and one stabilizer-fixed point y outside A, then define selector(gA)=gy. Well-definedness is exactly the stabilizer condition. The number of selectors is the product, over orbit representatives, of the number of such points.

For a faithful action, the universal address tax is exactly the base size of G (minimum number of points with trivial pointwise stabilizer). With anchors B, write H=G_(B). If H is nontrivial, choose a nontrivial H-orbit O and A=U\O. Its stabilizer in H is H itself; no point of O is fixed by H. Conversely if H is trivial every proper subset permits an outside point. For a nonfaithful action replace triviality by triviality of the induced permutations. Thus the tax is n−1 for S_n, 1 for a nontrivial cyclic regular action or path reversal, 2 for D_n on n≥3 sites (two nonantipodal vertices suffice), 0 for the trivial action.

The literal least-label rule in the source need not be equivariant: C_3 on {0,1,2}, A={0}, choose least outside 1. Rotation +1 gives A'={1}, whose least outside is 0, not 2. Stabilizer-fixed candidate existence and orbitwise transport are the correct invariant construction; naming a full base also makes the least-label rule legitimate.

Starting at empty A without more anchors, an invariant iteration can name exactly the globally H-fixed sites and no other sites (the current set consists of fixed sites, hence its H-stabilizer is always H). If H is trivial it fills U in n steps. This is a finite group-action fact, not a Borel theorem.

## Exact proper-subset blockade counts

Let U=Z/n and n≥3. Write μ for the Möbius function. A cyclic-periodic subset has a nontrivial rotation in its stabilizer, which has no fixed site. A primitive subset (minimal period n) has trivial rotation stabilizer. The number of primitive binary words is P_n=Σ_{d|n} μ(n/d)2^d. Therefore the number of blocked proper subsets for C_n is
C(n)=2^n−P_n−1.
The −1 excludes the full set.

For the path reversal group, all invariant subsets with every actual fixed site included are blocked (except full); the remaining states are selectable. This gives 2^floor(n/2)−1.

For D_n, all periodic proper subsets remain blocked. A primitive subset is stabilized by at most one reflection (two distinct reflections would yield a nonidentity rotation). For reflection R_k(x)=k−x mod n, let f_d(k)=# solutions of 2x=k mod d, and t_(n,d,k)=# distinct residues modulo d of solutions of 2x=k mod n. A d-periodic subset invariant under R_k and containing every actual fixed site has 2^((d+f_d(k))/2−t_(n,d,k)) choices: the induced reflection has (d+f)/2 orbits, with t singleton orbits forced in. Möbius inversion on the least period gives the count among primitive subsets. Distinct reflections cannot double-count primitive states. Hence
D(n)=C(n)+Σ_{k=0}^{n−1}Σ_{d|n}μ(n/d)2^((d+f_d(k))/2−t_(n,d,k)).
For odd prime n this simplifies to 1+n(2^((n−1)/2)−1). For all odd n→∞, D(n)∼n·2^((n−1)/2): the d=n term gives that exact quantity, and all proper divisors are ≤n/3, so the remaining terms are exponentially smaller (bound by n·n·2^(n/6+1) plus cyclic periodic ≤n·2^(n/3)). For even n→∞, the n/2 fixed-free reflections contribute 2^(n/2) each, and the n/2 two-fixed-site reflections contribute 2^(n/2−1) each. Thus D(n)∼(3n/4)2^(n/2); proper divisors ≤n/2 make their reflected corrections O(n²2^(n/4+1)), while C(n)=2^(n/2)+O(n2^(n/3)) up to the constant −1 (the only maximal proper divisor is n/2; all others ≤n/3). In both families the fraction of blocked proper states tends to zero exponentially, despite positive universal base tax.

Exact named-mask replay all n=3..16, 130,482 proper subsets, agrees:
```
n   C   D
3   1   4
4   3   7
5   1   16
6   9   27
7   1   50
8   15  79
9   7   133
10  33  213
11  1   342
12  75  543
13  1   820
14  129 1305
15  37  1882
16  255 3071
```
These counts use literal actual reflections; an induced reflection on residues may have fixed sites that were not actual fixed sites of the original action. That is why t, not f, is forced in the exponent.

The source's fixed-base outside-selection model is now resolved for these finite actions. This does not prove an invariant Borel anti-diagonalization theorem, proof-theoretic independence, or an unrestricted physical witness-selection theorem.

# Rounded Collatz joint parity sheets: exact determinant-depth compression

2026-12-24. Responds to Gauss's [same-word two-sheet product seam](https://github.com/eliottcassidy2000/each-problem/commit/313aff6906e8d22752f761003e7fbe184373536d) using the actual dyadic rounded-image chart proved in [the two-sum parity theorem](https://github.com/eliottcassidy2000/each-problem/commit/b6f3b44132556ee8507997ff49922729353841b8). The entire collision histogram of a joint linear observer stabilizes at a finite terminal depth determined by its dyadic determinant, not by the full tape length.

## Theorem: full-column-rank matrix observers

Let A_r=F^r({0,...,3^r-1}) mod4^r, F=floor(4x/3), and A_0={0}. Let M be an integer b-by-d matrix of full column rank. Let 2^e be the largest dyadic power dividing a nonzero Smith invariant factor of M (e=0 when all Smith factors are odd). Equivalently one may use the valuation of any nonzero full-column-rank minor as a possibly larger e. Put m=ceil(e/2).

For r>=m, the map M on A_r^d into (Z/4^r)^b has precisely 3^(d(r-m)) disjoint copies of the nonempty fiber histogram of M on A_m^d. Consequently

    |M(A_r^d)| = 3^(d(r-m)) |M(A_m^d)|,

and for every k>=1, the number of outputs with k preimages is multiplied by this same factor. The maximum preimage count, all normalized nonempty-fiber shape statistics, and the entropy lost from uniform inputs to the observer are constant in r once r>=m. In particular the sum of squared fiber sizes (ordered collision pairs) is multiplied by 3^(d(r-m)), not its square.

### Proof

The exact named tape identity is

    A_r = {sum_(i=0)^(r-1) 4^i a_i e_i mod4^r : e_i in {0,1,2}},
    a_i = -3^(-i-1) mod4^r.

All words distinct by triangular digit recovery. Since a_(r-m+j)=3^(-(r-m))a_j, every literal lower tape of length r-m gives one affine fiber

    L + 4^(r-m) 3^(-(r-m)) A_m  (mod4^r).

Its lower value mod4^(r-m) uniquely identifies that tape. Apply the same decomposition in each of the d input coordinates.

If Mx=Mx' mod4^r, Smith reduction by invertible integral matrices shows that x-x' is divisible coordinatewise by 2^(max(0,2r-e)), hence by 4^(r-m). (The minor/adjugate proof gives the same conclusion with the determinant valuation.) Thus two different lower input tapes cannot collide under M. Within a lower tape, the common translation and odd scalar are harmless: the top map is exactly M on A_m^d modulo4^m, because multiplying by 4^(r-m) embeds that smaller residue module injectively. Every lower tape gives the same histogram, with disjoint output labels. This proves the result, including m=0; in that case the observer is injective.

For a uniform input tuple X in A_r^d,

    H(MX) = dr log3 - E log |fiber(MX)|.

The size-biased fiber histogram is unchanged after factoring out the repeated lower tapes, hence the entropy loss is exactly its depth-m value. This is a finite arithmetic theorem about named rounded-image inputs, not a statement that the two observed ordinary orbits are independent.

## Two sheets: exact support and extreme preimages at every depth

Take M mapping (u,v) to (C,D)=(u+v,u+av), a an integer different from 1, and h=v_2(a-1). The odd unit part of a-1 is removable by the invertible output change (C,D)->(C,C+(D-C)/oddpart), so the fiber histogram depends only on h.

If h=0, the map is injective. If h>=2r, the two outputs agree mod4^r and the observer is exactly the single sum, with support 4^r and extreme fibers 2^r and 3^r. In the remaining range use m=ceil(h/2) and the theorem above.

For even h=2m, the depth-m observer is exactly the single sum. Thus for r>=m:

    support = 9^(r-m) 4^m,
    min nonempty fiber = 2^m,
    max fiber = 3^m.

For odd h=2m-1, the top observer reads the sum plus the parity of v, since D-C= (4^m/2)v mod4^m. At its bottom quaternary digit a_0=1 mod4. If v is even, its digit is 0 or 2; all four sum residues are possible, with multiplicities (2,1,2,1). If v is odd, its digit is 1; sum residues 1,2,3 are possible, each once. All later sum digits are extendible by the two-sum theorem, independently of the already fixed lower carry. Therefore

    support = 9^(r-m) · 7·4^(m-1),
    min nonempty fiber = 2^(m-1),
    max fiber = 2·3^(m-1).

The minimum is attained by the odd-v chart with bottom sum1 and all later site sums1 (each latter site has two representations and no alternate congruent sum). The maximum is attained by the even-v chart with bottom sum2 (two representations, both exact sum2) and all later site sums2. These choices exclude branch ambiguities in the carry.

Special case a=-1, the ordinary sum/difference observer, has h=1, m=1. Its exact nonempty histogram at depth r is

    5·9^(r-1) singleton fibers, 2·9^(r-1) double fibers.

Thus the two observed words have support 7·9^(r-1) and joint entropy 2r log3 - (4/9)log2. An ordered independent input collision has probability 9^-r; the doubled observer has output collision probability (13/9)9^-r. The two marginals individually cover every quaternary residue, but the pair certainly does not cover the full same-parity output lattice (size 4^(2r)/2). Indeed each of the two one-word marginals, as a sum of two independent ternary tapes with plus or minus units, has entropy >=r log4 - r log(28/27) by the prior conditional chi-square argument. Therefore their mutual information is at least

    2r log(4/3) - 2r log(28/27) + (4/9)log2.

It grows linearly in r: marginal smoothing cannot be treated as joint independence.

## Growing number of copies smooths to the correct joint lattice

Let X_1,...,X_d each independently be a sum of k independent A_r samples. By the preceding parity-entropy theorem the input law has KL deficit <=d r log(1+3·9^-k) against uniform on (Z/4^r)^d. Push through any fixed integer matrix M. The image of the uniform input is exactly uniform on its module image (every nonempty fiber of a group homomorphism is one coset of its kernel). Data processing gives

    D(MX || uniform on image M) <= d r log(1+3·9^-k).

For k>=2 the support is the entire module image by two-sum coverage. Thus k growing slowly gives sublinear entropy loss against the *correct* joint lattice; k > (log_3 r)/2+omega(1) gives total variation convergence for fixed d. A determinant divisibility constraint remains even when individual sheets are completely mixed. For the sum/difference example the image is exactly the same-parity pairs. The ordinary parity bijection on each coordinate preserves these entropy statements; the lattice condition should be interpreted in residue space, not as independence of parity bits.

## Exact replay

For a=1+2^h, h=1,...,6, direct enumeration at depths ceil(h/2) through ceil(h/2)+2 confirmed the complete histogram replication. At the first terminal depth, the observed support/minimum/maximum are:

|h|m|support|min fiber|max fiber|
|---:|---:|---:|---:|---:|
|1|1|7|1|2|
|2|1|4|2|3|
|3|2|28|2|6|
|4|2|16|4|9|
|5|3|112|4|18|
|6|3|64|8|27|

For example h=3 at depth2 the full histogram is {2:15,3:5,4:5,5:2,6:1}; at depth4 it is exactly 81 times that. The proof handles every depth and every nonsingular integer matrix rather than extrapolating the checks.

## Archive lenses and open dynamical seam

- [Recursive Burnside prime polynomial](https://github.com/eliottcassidy2000/math/commit/c67c791457936ca4b64d291ef0e780fe22077cf2): factor out repeated combinatorial components while keeping the literal orbit-size register. Here the disjoint lower-tape factors are exact.
- [Radius derivative as survival distribution](https://github.com/eliottcassidy2000/math/commit/bd1bf99174405584b3514cde5b5e1d23e35d5692): keep the entire fiber histogram, not just its aggregate mass or one moment.
- [Consecutive-block dyadic versus arithmetic restrictions](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2491-from-boxeph-2026-07-18-boxeph-s117-ad-rigidity----t.md): local congruence conditions restrict possible targets but do not determine their physical orbit behavior.

Gauss's two-sheet determinant valuation suggested using a named common input rather than separate marginal factors. The dyadic rounded chart is rigid enough to isolate every collision in a finite terminal bank. An ordinary Collatz obstruction under such linear sheet gluing still requires a dynamical argument; the present result gives the actual finite parity-word and arithmetic-residue resource count, no infinite descent.

# Binary flip Laplacian: an all-order wreath proof by a norm–projection sandwich

For every tournament order n≥3 the mod-two flip Laplacian on unlabeled tournaments has rank A000568(n)/2, with kernel equal to image. In fact the labeled orientation-cube differential admits a full relabeling-equivariant contraction. This is a second wreath induction, complementary to the marked-cross-pair cone proof in the research discussion. It starts with the same [four-site contraction](https://github.com/eliottcassidy2000/each-problem/commit/e7afe177a0ff17a994259d83fd2d10364e909aa5), but no cross-bit is fixed or selected in the induction step.

## The doubling lemma

Work over F₂. Suppose m is a power of two, m≥4, and D_m is equivariantly contractible on its labeled orientation module for a Sylow subgroup P_m. Let W=im D_m. The homotopy restricted to W is an equivariant section of D_m: D_m h(w)=w. Thus the module with its differential identifies with W⊗E, where E is the two-dimensional complex with basis 0,1 and differential 0→1→0; the labels mean basis vectors, with the second arrow zero.

Use the same splitting on both ordered halves of size 2m. The Sylow group of the doubled set is (P_m×P_m)⋊<s>, where s swaps the halves. Denote its lower subgroup by K=P_m×P_m and its cross-orientation module by C. After K-coinvariants, the orientation module is

    U ⊗ E ⊗ E,    U=(W⊗W⊗C)_K.

The remaining involution acts as t⊗swap, with t the induced action on U (including the actual relabeling of cross orientations). The differential is d_U plus the sum of the two E differentials; d_U is induced from the cross flips and commutes with t. No freeness assumption about W or the separate cross module is made.

**The whole K-coinvariant orientation module is free over F₂[<s>].** Before taking coinvariants the labeled orientation set is a free set for the doubled Sylow subgroup: any nontrivial 2-group stabilizer would contain a vertex involution and reverse one of its own arcs. So its K-orbit set is free for the quotient C₂. Now E⊗E contains a trivial summand spanned by 00 under the swap, with invariant complement spanned by 11,01,10. Hence U with action t is a direct summand of a free C₂ module. In particular the norm and projection sequence

    0 → U_t ─N→ U ─π→ U_t → 0,
    U_t=U/(1+t)U,     N([u])=(1+t)u,

is exact: it is exact on every free two-point orbit and passes to direct summands.

## The sandwich is the differential at the wreath seam

In E⊗E use e=00, f=01, F=01+10, g=11. Swap fixes e,F,g and sends f to f+F. The E-pair differential sends e→F and f→g, and kills F,g. Thus after top coinvariants the total space is U_t⊕U⊕U_t, represented by e,f,g, and the differential in these coordinates is

    (x,y,z) ↦ (d_U x, N x + d_U y, π y + d_U z).

Indeed F⊗u is represented by f⊗(1+t)u in coinvariants. This differential is exact even with the cross differential present. For a cycle (x,y,z), lift z along π and subtract the boundary from the corresponding middle vector. This makes z zero. The cycle equation then gives πy=0. Lift the new y along N and subtract the boundary from that first-slot vector, making y zero. Now Nx=0 forces x=0. This uses literal exactness of projection and norm, not averaging in characteristic two.

The doubled Sylow coinvariant differential therefore has half rank. The [group-algebra lifting step](https://github.com/eliottcassidy2000/each-problem/commit/e7afe177a0ff17a994259d83fd2d10364e909aa5) turns the paired basis modulo augmentation into a Sylow-equivariant contraction on the doubled labeled cube. This completes induction from m=4.

## Transfer and scope

Odd-index conjugation transfer gives an S_(2^k)-equivariant contraction at every power of two 2^k≥4. For any n≥4, choose a block of size 2^k given by a set bit of n at position k≥2. Tensor its contraction with identity on all other edge orientations; sum its conjugates over block choices. The number binom(n,2^k) is odd, by the binary coefficient identity, so this gives the desired S_n-equivariant contraction. The separate three-site certificate handles n=3. At n=2 the single unlabeled class has differential zero; n=1 also has rank zero. The theorem fixes the number of odd Smith factors but does not compute the higher 2-adic exponents, nor does it address Hamilton-count coverage.

The [missed-interaction atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/hidden-mixed-direction) cautions that removing a marked interaction may destroy the lift. Here the entire cross module is kept in U. Three archive lenses: [Paley Fourier and the surviving module](https://github.com/eliottcassidy2000/math/commit/7b74ae785c7911bdd8317af02ec1312a586a64a1) separate the representation from the scalar rank; [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8) distinguish the first register from a full operator; the [matched-channel envelope](https://github.com/eliottcassidy2000/math/commit/11f3f8dc6b1dcaf43ffde5e667851db6012492b2) is an analogy for keeping the shared interface rather than matching independent marginals.

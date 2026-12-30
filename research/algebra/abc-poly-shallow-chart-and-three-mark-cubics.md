# Going below the published abcBound wrapper: the e=1 chart

**Status.** A mathematical deduction from named constantterm/gln interfaces at [9924a35](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451). It assumes the stated inputs with their classical meanings. This is not a Lean replay or an independent proof of the underlying height estimate.

The [Serre wrapper](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/SerreUniformity/Proof/SerreUniformityQuestion.lean#L10-L32) provides the numerical constant 2^(2^133). For [AbcPoly](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbelianVarieties/IsogenyEstimate/Statement.lean#L12-L26) the needed tradeoff is different: the slope may also be paid for by A. One can take

    E = 2^40 · 6108 · 18 = 120884706404204544,
    A = 2^(7E + 32·2^32) = 2^846193082268385280 < 2^(2^60),    B = 1.

This is NOT the assertion that the same smaller constant works for Serre's slope-three square-root-degree inequality.

## Parameter certificate

Write d=[F:Q], L=1+log d, h=h(x), δ=log|disc F|/d and R=logRadical(x)+δ for x≠0,1. In [FormBounds](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/AbcAndZeta/Vojta/Abc/WittVanishingOnLine.lean#L90-L105) choose

    m=1, D=2, M=3, r=61, e=1, X=123.

Here r≥32, e≤r, (2r+m)e=123, D+(2r+1)M=371≤123². The auxiliary clause is satisfied by [SlopeTwo.exists_isAuxiliary](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/AbcAndZeta/Vojta/Abc/SlopeTwo.lean#L79-L104): p>X implies p>r and the left disjunct e=1 suffices. Importantly we do *not* instantiate the later wrapper requiring r≥512 or e=r.

The [exponent hypothesis](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/AbcAndZeta/Vojta/Abc/WittVanishingOnLine.lean#L204-L215) is exactly E≥2^40(100re+8)(m+1)(2m+7). The [log-degree exponent](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/AbcAndZeta/WittVanishing/VanishingRange.lean#L42) is 2^30·2²=2^32. Take the same critical-values order, small interpolants, different and Minkowski bound as in [the source substitution](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/AbcAndZeta/Vojta/Abc/SlopeTwo.lean#L136-L150). If h≥123^E L^(2^32), [FormBounds.mul_sub_lt](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/AbcAndZeta/Vojta/Abc/WittVanishingOnLine.lean#L448-L455) yields

    h < 2R + 60(h/61 + φ + 2),     φ ≤ 8L + 5δ.
    h < 61(302R + 480L + 120) ≤ 36600 d (1+R).

The last step uses L≤d, d≥1, and R≥δ≥0. In the other branch put s=2^32. From 1+log d≤s·d^(1/s) (use exp(u)≥1+u) we get h < 123^E s^s d ≤ A d. In both cases the desired estimate follows.

The radical normalizations agree: [the indicator identity](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/AbcAndZeta/Vojta/Abc/Centre.lean#L59-L66) uses precisely the same finite places as radNorm (changing x−1 to 1−x changes no valuation). At a finite place the [weight times step](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/ForMathlib/NumberField/Place/Basic.lean#L16-L30) is (ef/d)(log p/e)=log Norm(v)/d; archimedean steps are zero. Root discriminants have the same logarithmic definition.

## Where it applies

The conclusion supplies the numerical premise of [OPTn_holds](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/ZilberPink/ModularEffective/Assembly/Main.lean#L10-L13), whose [result](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/ZilberPink/ModularEffective/Statement.lean#L38-L51) bounds the number, degrees and indicated CM discriminants and modular levels of optimal subvarieties. It does **not** bound all rational point heights. The [Siegel endpoint](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/ZilberPink/SiegelEffective/EffectiveBound.lean#L19-L28) is a separate assertion.

For a concrete application let F(X,Y) be a geometrically irreducible rational cubic of total degree three. Embed its affine curve by (X,Y,X+Y+1). Each pair of coordinates differs from (X,Y) by an invertible affine transformation. No coordinate is constant and no modular relation holds identically on any pair. To see the latter, level one would give a line. For N>1 a nonzero polynomial of degree at most three cannot vanish identically on (j(τ),j(Nτ)): the largest pole kills the coefficient of Y³ and applying τ↦−1/(Nτ) kills X³. The largest remaining pole then kills XY² and by interchange X²Y, then both pure squares, then the mixed term and the linear terms. An infinite curve contained in that relation would give uncountably many zeros in the upper half-plane and hence an identity. Here one uses the classical modular j normalization, or the corresponding nonzero rescaling.

The [special dimension definition](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/ZilberPink/Modular/Statement.lean#L14-L23) therefore gives the curve defect 3−1=2. Every point with at most one isogeny class of non-CM coordinates has defect ≤1, so is optimal: the only strictly larger irreducible subvariety of this curve containing that point is the curve itself. Close the ideal with the cubic and the affine mark equation. The stated bound uses n=3, cutting degree 3, field degree 1 and no transcendental generators, i.e. a tower of 312 twos over A+65544 (3+3+A+1+1+65536). This applies to *complex* points under the imported theorem. Over Q, [the elementary 97,187-point bound](https://github.com/eliottcassidy2000/each-problem/commit/35cc4c7ac492b66e72a99a0cf249f831cabc0079) already works before imposing F. Neither route forces a general cubic to have a point in this special locus.

## A second comparison: triangular factorials

For Q the same parameters give h < max(123^E,122·logRadical(x)+36600) with the convention that the strict inequality comes from the corresponding branch. For n!=m(m+1)/2 and x=m+1, n≥2, the radical is at most 8^n. Indeed primes above ceil(n/2) through n divide the middle binomial coefficient ≤2^n. Induction uses 3 ceil(n/2)+n≤3n for n≥3, with 1,2 direct. Thus

    n(log n−1)/2 < log(m+1) < max(123^E,122n log 8 + 36600).

If n≥123^E/2^57, then log n>3E−58>2^58+1, a contradiction. This only improves the coarse wrapper cutoff, not the much smaller [separate cyclic-height route](https://github.com/eliottcassidy2000/each-problem/commit/9e22f83d87bbcbd21cb28f70ca35d249de07a91d). No astronomical search is claimed.

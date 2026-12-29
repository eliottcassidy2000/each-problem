# Fixed ReLU feature rank and nonlinear approximation obstruction (S16)

Source: [pinned March 25 S16](https://github.com/eliottcassidy2000/math/commit/0e83e6de3eb5009fcc379afb6681a2147f9a81b8), `04-computation/tic_nonlinear.py`. Transfer 1407. This is exact real feature algebra, not a claim about floating-point operation order or image compression rates.

## Shallow and deep spans

Write the six raw causal values as a,b,c,d,e,f. The five gradient forms are L=(a-c,b-c,a+b-2c,d-c,a-e). ReLU(x)-ReLU(-x)=x and ReLU(x)+ReLU(-x)=|x|. Thus the 17 coefficients (six raw, ten nonlinear, one bias) span precisely the following 12 functions:
```
1,a,b,c,d,e,f,abs(a-c),abs(b-c),abs(a+b-2c),abs(d-c),abs(a-e)
```
In the deep model, min(a,b)=(a+b-|a-b|)/2 and max(a,b)=(a+b+|a-b|)/2. Its additional five features contribute at most three new directions:
```
ab, max(0,a-c)*max(0,b-c), abs(a-b)
```
(The source's division by 255 is an invertible real rescaling.) These 15 functions are independent even restricted to byte-valued contexts {0,1,2}^6. In the displayed column order the following square evaluations have exact nonzero determinants:

Shallow: determinant 32; rows `[[0,0,0,0,0,0],[1,0,0,0,0,0],[0,1,0,0,0,0],[0,0,1,0,0,0],[1,0,1,0,0,0],[2,0,1,0,0,0],[0,1,1,0,0,0],[0,0,0,1,0,0],[0,0,1,1,0,0],[0,0,0,0,1,0],[1,0,0,0,1,0],[0,0,0,0,0,1]]`.

Deep: determinant -64; rows `[[0,0,0,0,0,0],[1,0,0,0,0,0],[0,1,0,0,0,0],[1,1,0,0,0,0],[2,1,0,0,0,0],[0,0,1,0,0,0],[1,0,1,0,0,0],[2,0,1,0,0,0],[0,1,1,0,0,0],[1,1,1,0,0,0],[0,0,0,1,0,0],[0,0,1,1,0,0],[0,0,0,0,1,0],[1,0,0,0,1,0],[0,0,0,0,0,1]]`.

An exact Bareiss elimination gives the listed integers. Independent review reproduced ranks 12 and 15 by modular elimination at all 729 integer contexts (mod 101), and gave an alternative proof by isolating each distinct kink hyperplane and then using Hessians in the open regions where the positive-part product is zero or nonzero. These minors and the algebraic upper bounds prove ranks 12 and 15 over Q and R; they also imply identical ranks over finite fields of odd characteristic when working with these unscaled integer evaluation columns. No assertion is made for rescaled division by 255 in characteristics 3,5,17.

## Uniform approximation obstruction

A composition of linear maps remains linear; it needs the intervening nonlinear activations to be nonlinear. The general universal approximation theorem for expandable ReLU networks does not imply universal approximation by either fixed span here.

On the diagonal a=b=c=d=e=f=t, the shallow model restricts to an affine function of t. For t in [0,1], the second difference at 0,1/2,1 of t² is 1/2, and the sum of absolute coefficients is 4, so the sup error of any affine approximation is at least 1/8. The affine function t-1/8 attains it.

On that same diagonal the deep model restricts to a quadratic (the product ab contributes t²; positive part interaction vanishes). For t³ the third difference at 0,1/3,2/3,1 is 2/9; absolute coefficient sum 8 gives sup error at least 1/36. A sharper exact bound follows from the reviewer: the leading-coefficient functional at 0,1/4,3/4,1 has weights (-16/3,32/3,-32/3,16/3), annihilates quadratics, and reads 1 on t³. Its norm is 32. Hence error ≥1/32, attained by the residual T₃(2t−1)/32, where T₃(x)=4x³−3x. These are continuum statements, not assertions about clipped or rounded predictors. Rescaling a byte-domain diagonal provides the same normalized obstructions.

## Codec accounting

The raw real feature span reduces the number of independent fitted coefficients, but equivalent real formulas are not automatically equivalent ordered floating-point instructions. In the source, global least-squares prediction computes residues using the fitted floating-point weights before writing float32 weights. The adaptive encoder likewise trains on target values of its current block and writes float16 after prediction. A reconstructible codec must freeze precisely the stored coefficients before computing residues and specify arithmetic, clamping, and rounding. The omitted target values cannot be used to fit without metadata. These are source audit observations, not a reported collision in a deployed decoder. Spectral flatness measurements do not establish an irreducible noise fraction or near-optimality.

## Connections

The exact dimension, like a Ferrers threshold chart or signed board rank, is not the raw number of named coefficients. The diagonal is a low-dimensional test that rules out universality, analogously to marked orbit tests distinguishing projections from actual structure. The prior S9 rounding audit separates algebraic equivalence from the byte inverse, and S12's rank-one threshold matrix shows how nonlinear rounding can instead increase rank. These are logically distinct directions.

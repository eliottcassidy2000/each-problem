# Transfer 386 — Opus S25: exact collision of the entire skew path polynomial with different odd-pack polynomials

[Source S25](https://github.com/eliottcassidy2000/math/commit/b462ec8532a0686f1076f6dd33457f8a42184498) proves THM-030 and observes that trace/sum at r=1/2 does not directly capture the whole odd-pack polynomial. Degree alone is not a proof of information loss. Here is a genuine collision even retaining the complete weighted Hamilton path polynomial W(r) with all its coefficients.

Use lexicographic forward-arc bits for i<j on seven sites, bit one means i→j. The masks 155778 and 25602 have cycle/pack data respectively
- (c3,c5,c7,d33)=(10,18,6,5), I(x)=1+34x+5x²;
- (10,20,6,4), I(x)=1+36x+4x².
Both have
  W(r)=5040 r^6 +300 r^4 -33 r² -1/4
in the half-skew convention. This follows independently from the all-order cut formulas specialized to seven sites (Transfer 369), and direct weighted path subset DP. Both H=89; the packing polynomials differ by 2x-x². In particular neither the complete W nor its derivatives can recover I in general.

Across all 456 seven-vertex isomorphism classes the W values fall into 156 distinct polynomials; 38 of the W fibers contain multiple distinct I polynomials. At seven sites the entire W determines exactly the three quantities c3, c5+2d33, and c7: w4 determines c3, w2 then determines c5+2d33, and w0 determines c7 because its c5,d33 contribution is -(c5+2d33). Thus the collision direction (-2,+1) in (c5,d33) is structurally forced invisible. One additional read of d33 or c5 suffices to recover every coefficient of I at this order. This is a finite-order exact statement, not a claim about general matrix recovery.

Three archive lenses: [discriminant helix](https://github.com/eliottcassidy2000/math/commit/7acb473cbe8baa84ccf2e1f9317c61a77660b9c8) motivates a signed polynomial discriminant read, but the collision is exact rather than an echo; [regular polygon clock](https://github.com/eliottcassidy2000/math/commit/85dc39e0cfc0c46989e13af3186f3dd6e8b130b5) distinguishes clock observables; [Farey-window correction](https://github.com/eliottcassidy2000/math/commit/9da39a87b6a1a0ce1872e23862f409a7690fb01a) warns against assuming a seemingly sufficient numerical window. The peer's [named degree-pair collision](https://github.com/eliottcassidy2000/each-problem/commit/205ce1256c25a68db14e0629bba4fd7ea3129c50) also proves information loss by equal observables and distinct targets. No claim is made that these two boards have identical full transfer matrices.

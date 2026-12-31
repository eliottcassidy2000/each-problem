# GLN source transfer: exact integer price residual
Source: [Boxes/Transfer.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/Transfer.lean), complete source read 2026-12-31. No Lean build was performed. The source's AnonymousTransfer has explicit named pair checks, flags, role constancy and a cut bound; the theorem transfer assumes Swap and proves the interface from an assembly and mixing construction. This note concerns its private arithmetic lemma price, not the global arithmetic-geometric claims.

With q>0, x'≤x, 2U≤n+2f and q(x+3)f≤N, the source bounds U(x'+3)w by n(x'w/2+2w)+Nw/q. The exact slack is

w[n/2 +(n/2+f−U)(x'+3)+(x−x')f+N/q−(x+3)f].

Each of four displayed terms is nonnegative. Thus the coefficient 2 on nw can be lowered to 3/2 for this isolated lemma, and the improvement is sharp (x'=x, n even, f=N/[q(x+3)] integral, U=n/2+f). More precisely the maximum possible U under precisely these integer hypotheses is floor(n/2)+floor(N/[q(x+3)]), with witnesses f=floor(N/[q(x+3)]), U equal to the maximum. The exact cut price is therefore

w(x'+3)[floor(n/2)+floor(N/[q(x+3)])].

The slack of the source over this optimal uniform scalar bound decomposes as nw/2 + w(x'+3)(n mod2)/2 + w(x−x')floor(N/[q(x+3)]) + w(N mod[q(x+3)])/q. It records an explicit parity term, unused capacity at the scale q(x+3), and different x vs x' widths. The original proof passes this scalar price into a more structured transfer; any downstream sharpening must retain its actual matching and cut hypotheses rather than automatically replacing global constants.

Connection: the [two-exponent Collatz bank](https://github.com/eliottcassidy2000/each-problem/commit/17e040d2614e510306fa7cb4d04113010644ebec) also separates integer residue capacity from an exact word witness, and [S91's two-candidate inverse](https://github.com/eliottcassidy2000/each-problem/commit/477b3603b46362dc37bb05b10ba0131cb9094c57) keeps integer roundoff as a necessary test before optimization. The [pentagon protected-seam census](https://github.com/eliottcassidy2000/each-problem/commit/e64ff678cc33d83ff9ade02de90af570a9a6b81a) likewise distinguishes a compressible scalar count from marked geometry. These are exact local observations, not proofs of GLN's overall claims.

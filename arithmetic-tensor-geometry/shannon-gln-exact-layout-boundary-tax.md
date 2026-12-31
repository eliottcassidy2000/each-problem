# Exact layout boundary tax from the flattened GLn parameter chart
Pinned source: constantterm/gln at 9924a353b78b2920c20fdf585ae0e302d6206451, complete files AbcConjecture/Foundations/DiagonalArgument/Diagonalization/Parameters/{BinaryLogarithms,Boxes,Choice,ComplexityBoundsCost,Conclusion}.lean read individually. This note uses the literal equalities in Choice.Lin/PowerOfTwoParameters and Conclusion, not the enormous upper-bound inequalities alone.

Write zeta=g.ζ, p=g.p, R=g.R, l=P.l, H=P.H, pi=P.π. Comparing the defining equations for p and R gives p=R+zeta exactly; all terms except the 464/463*zeta coefficient match. Thus P.Rm=P.Rt=P.qa=2^R=pi/2^zeta. Also H+1=2^(10*zeta), and Omega=p+l+1. Let W denote the exact cardinality of StrandWordIndex, B the Bus, F the CellFaceIndex, C the CopyInputBit. The sizes in Conclusion give
```
W=(H+1)*pi
B=3*pi/2^zeta
F=H*pi*2^l
C=2^(l+1)*((H+1)*pi+pi/2^zeta)
C-2F=2^(l+1)*pi*(1+2^(-zeta))
C/(2F)=1+(1+2^(-zeta))/H
B/W=3*2^(-11*zeta)
F=2^(Omega+10*zeta-1)*(1-2^(-10*zeta))
C=2^(Omega+10*zeta)*(1+2^(-11*zeta)).
```
The correction is not merely negligible in logarithmic scale: it is a literal two-part boundary register (one extra full row plus auxiliary read bus), with exact relative excess. In particular the floor base-two log of C is Omega+10*zeta and the ceiling is exactly one more, while F has floor Omega+10*zeta-2 and ceiling Omega+10*zeta-1 (zeta>=1). The source's weaker exponent Omega+11*zeta for C is safe; the exact formula sharpens it. At zeta=1,p=4,l=3, H=1023, W=16384, B=24, F=130944, C=262272; C-2F=384. These small parameters are only an arithmetic illustration and do not satisfy the entire Choice package.

This is a layout cardinality calculation, not evidence for the global diagonalization assumptions or a Lean replay. The marked excess is the same distinction as [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) and [degree-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033): counting complete faces alone forgets the actual auxiliary port.

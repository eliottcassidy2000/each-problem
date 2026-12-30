# GLn Sizes: explicit logarithmic witness and sharp book budget

Entire source [Sizes.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/InductiveStep/Sizes.lean) read at pinned revision. This is an independent elementary arithmetic optimization of source lemmas, not a Lean build or validation of the global arithmetic geometry argument.

## 1. The existential guard has a finite explicit witness

Source lemma exists_x(e,l) asks for x,j in N with
    100(x+2)^2 <=64*2^j,
    [64 l² (j+1)^5]^e<=x.
The source takes x=2^t and j=2t+5 once an eventual exponential-over-polynomial bound is available. We can replace that by an explicit one. For e>=1,l>=1, set B=64l² and
    L=ceil(log2(B+1))+5 ceil(log2(e+1))+32, t=2 e L,
    x=2^t, j=2t+1.
For t>=4 this j is the **minimal integer j for the first guard**: 100(1+2/2^t)^2 is >64 and <=128. Check the upper at t=4, where 100*(9/8)^2=126.5625. For the second guard,
    log2[B(2t+2)^5] <= log2 B+5log2 e+5log2(4L+2).
The first two terms sum to <=L-32. Since L>=44, 5log2(4L+2)<=L+32 (in fact <=L at L=44, and the derivative of the logarithmic term is <1 for L>=44); hence <=2L. Raising to e gives <=2^t. Degenerate l=0 or e=0 permits x=16,j=9 directly (including the source's natural convention 0^0=1). All witness calculations are bounded integer arithmetic via bit lengths. The exponent t=O(e(1+log(e+1)+log(l+1))) makes the existence quantitative; avoid an unbounded search for an eventual threshold.

For large b=log2 B+5log2 e, the optimal t/e in this particular dyadic x model satisfies b+5log2 b+O(1). Indeed the inequality becomes t/e >= b+5log2(2t/e+2/e); t/e >=b, yielding a matching lower bound, and substituting b+5log2(b+1)+C for a sufficiently large universal C yields the upper. This is distinct from the full source guard after other parameters are tied together.

## 2. Sharp book budget, instead of summing incompatible maxima

Under books' hypotheses w>=1, s>=w, t<=2 W N w, the two resource expressions divided by W N s (assuming WN>0) have respective maxima
    C1=E(2R+6)+2B,
    C2=400000(E+2)+E(2R+2)+5B.
For the first expression explicitly collect terms:
    E[R+1+(R+2)/s+3w/s]+2B w/s.
For the second use the bound on t and collect:
    400000[E/s+2w/s]+E[R+R/s+2w/s]+5B w/s.
Both are jointly attained at w=s=1,t=2 W N. Since C2-C1=400000(E+2)-4E+3B>=0, the **optimal scalar common guard** is C>=C2. This improves the source's 400000(E+2)+E(2R+6)+5B by exactly 4E. No improvement is asserted on the actual feasible net parameters beyond their displayed numerical guards. If WN=0 both budgets vanish by t=0.

## 3. Two smaller checks

In le_two_mul_div, exact sharp factor for fixed positive b and a>=b is (2b-1)/b rather than 2: write a=bq+r, q>=1,0<=r<b, so a/(bq)=1+r/(bq)<=2-1/b with equality a=2b-1. The universal constant 2 is still optimal as b grows. In sq_le, 2 is sharp already at T=u=1,W=2,C=1, so no uniform improvement is possible.

Complementary prior module [AllInstances/Bins](https://github.com/eliottcassidy2000/each-problem/commit/ba551172827518662586fb8fb857cf908ae8902f) gives sharp 56 activity guard and width-volume inflation. The arithmetic resource savings are separate from a proof of every needed Box existence or global abc claim.

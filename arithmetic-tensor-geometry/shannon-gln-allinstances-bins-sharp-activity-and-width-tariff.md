# GLn AllInstances / Bins: exact scalar resource tariffs

Pinned source 9924a353b78b2920c20fdf585ae0e302d6206451:
- [AllInstances.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/InductiveStep/AllInstances.lean)
- [Bins.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/InductiveStep/Bins.lean)

Both complete files read (source, not kernel replay). Public directory listing gives byte order AllInstances, Bins, Sizes, TwoExpansions, VanishingTerms. The source applies the saving lemma only at the non-Good branch and uses an exact fiber product and renaming. The following is an improvement of the scalar inequality, not a replacement of the global guards or source proof without rebuilding.

## AllInstances saving lemma: 64 can be 56 on the stated scalar data

Set M=card It, A=sum act, F=sum fl. For w>0 the assumed pointwise majorant implies
    sum b <= 2MS + w(9MN - A/4 + 2(x+2) F).
Consequently the **exact necessary and sufficient condition for the majorant alone** to guarantee the desired inequality sum b <= 2(MS-Delta-nu) is
    A >= 36MN + 8(x+2) F + 8(Delta+nu)/w.
Necessity follows by choosing each b equal to the real-valued pointwise upper bound. For w=0 all charges vanish and no activity condition is needed.

Under the remaining independent hypotheses in Lean, MN<=Nt, F<=4sigma, 8(x+2)sigma<=Nt, Delta,nu<=Nt*w, the right side is <=56Nt. Hence the lemma remains valid if 64Nt<=A is replaced by 56Nt<=A. The original criterion has explicit extra slack 2Nt*w. Threshold 56 is sharp for the standalone displayed hypotheses: choose x=0, Nt=16, sigma=1, M=1, N=16, w=1, F=4, Delta=nu=16, b equal to the upper bound. With A=895 (56Nt-1) the desired inequality misses by 1/4. Scale Nt as a multiple of 16 for sharpness in any large compatible integer range. No claim the independently extremal data are jointly realized by the actual nets.

## Bins: exact width/volume tradeoff

The source inequality is equivalent (positive l) to
    2^j W' >= l(j+1)^4 W.
The paired size is N'=64 l(j+1)2^j N. For integer W', the minimum permitted by this scalar inequality is W'=ceil(l(j+1)^4 W/2^j), and the volume ratio satisfies
    64 l²(j+1)^5 <= W'N'/(WN) < 64 l²(j+1)^5 + 64 l(j+1)2^j/W.
Using source W>=2^(T/2+1+j), 2j<=T, the ceiling term is <=32l(j+1)/2^j. Thus this transformation is a compression of width with a compulsory *volume inflation*, not a volume shrink. For an ideal desired width shrink factor b>1 before ceiling, let L=log2(bl) and require 2^j>=bl(j+1)^4. For large bl, the smallest j is
    L+4log2(L+1)+O(1).
Indeed j>=L and the inequality implies j>=L+4log2(L+1). Conversely j=ceil(L+4log2(L+1)+32) suffices because j+1<=35(L+1) and 4log2(35)<32. For l=1 the first strict ideal compression is j=17: check j=0..16 and monotonicity of 2^j/(j+1)^4 for j>=5. The minimal compulsory volume increases as Theta(l²(log(bl))^5) for large bl. If exact post-ceiling factor b is required, independently reserve a rounding margin. All remaining guards, including T, w, available pair boxes, and source Good construction must hold.

## Scope
These two scalar price laws are compatible because the first charges actual activity and the second prices a worst-case bin width; they are not interchangeable. They complement the existing [geometric admissible-shrink resource law](https://github.com/eliottcassidy2000/each-problem/commit/5e4ab73f141f4149b7176608e9cfab8f69168be5). No global abc proof, no Lean build, and no claim that the imported existence lemmas are independently verified.

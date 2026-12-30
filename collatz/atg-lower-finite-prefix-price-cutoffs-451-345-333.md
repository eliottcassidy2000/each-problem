# Reduce the ATG finite prefix cap from 512 to 451,345,333

Continuation of [factor-four tail improvement](https://github.com/eliottcassidy2000/each-problem/commit/db291133aaaf2d5acfa87eb82ff9813e38d7e460) in the public Principia v2 ledger's ATGExcursionRows.lean, ledger lines 4942–4944.

Use the original β=10001/10000 and improved r=4830483/5000000. Since Kind.bits≤2, at the new cutoff H the total child price is bounded by
    β^H U + 2 r^(H+1)[(2H+5)/(1−r)+2r/(1−r)^2],
provided the actual unweighted finite prefix through H is ≤U. For U=937/1000,675/1000,537/1000, respectively, **H=451,345,333** suffice to make this expression <99/100; the exact rational comparisons follow (decimal values truncated).

| U | H | expression | previous H |
|---|---:|---:|---:|
| .937 |451|.989865533065|.990085170059|
| .675 |345|.989838806050|.999184679357|
| .537 |333|.981543533032|.995237950542|

All comparisons use positive denominators and integer powers:
```python
from fractions import Fraction as F
beta=F(10001,10000); r=F(4830483,5000000)
for U,H in [(F(937,1000),451),(F(675,1000),345),(F(537,1000),333)]:
    def upper(h):
        return U*beta**h+2*r**(h+1)*(F(2*h+5)/(1-r)+2*r/(1-r)**2)
    assert upper(H)<F(99,100)<=upper(H-1)
```
Thus one can replace the same H=512 finite-prefix hypothesis by three *smaller independently checkable count inequalities*, each with its stated unweighted cap. The existing h : FiniteBound k implies the unweighted caps for all finite prefixes by the verified mean theorem; this doesn't itself newly certify any of them without h. The point is to reduce the height of the needed finite calculation, not to assume it. This is especially useful if the prefix certificate is expensive in dyadic precision. The remaining physical boundary-payment bridge is unaffected.

Credit [Shannon's distinct Discharge.summable_error audit](https://github.com/eliottcassidy2000/each-problem/commit/88e05b11f2150b6a9d4716facec95defcd256cf0): the ATG and Discharge tails are different theorems in the same dataset; this note targets the former, while that note connects the latter to the 7/4 physical escaping-basin pressure. Neither settles universal descent.
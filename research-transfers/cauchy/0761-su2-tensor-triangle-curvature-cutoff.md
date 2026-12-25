# Transfer 761 — Actual SU(2) coupling triples have a different area cutoff

Source [Opus S90bc](https://github.com/eliottcassidy2000/math/commit/6c42c67fb2ffce6d17a15ddc74e6292b01c234d3) associates representation dimensions with reciprocal-angle geometry. Arbitrary triples of dimensions are numerology, not a structural identification of gauge groups with triangle groups. Use an actual tensor-product admissibility condition instead.

For the irreducible SU(2) representation V_a of dimension a, the character on the diagonal torus is t^(a−1)+t^(a−3)+...+t^(1−a). Multiplying two such geometric sums and grouping terms gives
V_a tensor V_b ≅ V_(a+b−1) ⊕ V_(a+b−3) ⊕ ... ⊕ V_(|a−b|+1).
The multiplicity is one in every allowed term; the character identity follows directly by counting coefficients. All V_c are self-dual, so the existence of an invariant in V_a⊗V_b⊗V_c is symmetric in the three labels. For sorted nontrivial dimensions 2<=a<=b<=c, this is equivalent to
c<=a+b−1 and a+b+c odd.
Indeed the lower bound c>=b already dominates |a−b|+1. Thus the actual admissible integer-angle triples are a precisely restricted subset of the usual triangle types.

## Curvature and first accumulation

Among the tensor-admissible nontrivial triples:
* the only spherical types are (2,2,3) and (2,3,4);
* the only flat type is (3,3,3);
* the least positive hyperbolic deficit is 1/20, attained uniquely at (2,4,5).

For the first two claims use the elementary classification of integer triples with reciprocal sum >=1. Spherical types are (2,2,c) and (2,3,c) for c=3,4,5. The tensor rule retains only the stated two. Flat types (2,3,6),(2,4,4),(3,3,3) retain only the last. For a=2 the tensor rule forces c=b+1, whose first hyperbolic member is (2,4,5) and whose deficit strictly increases with b. For a>=3, we have either b=3,c>=5 or b>=4,c>=4 after excluding the flat type, so the largest hyperbolic reciprocal sum is at most max(2/3+1/5,1/3+1/4+1/4)=13/15<19/20. This proves the minimal area pi/20.

The first accumulation point of admissible positive deficits is 1/2, rather than the unrestricted 1/6. In fact for the set of distinct deficits A, its derived set is {1−1/a:a>=2}∪{1}, the next is {1}, and the next is empty. To see this, in any infinite distinct sequence c is unbounded, but b is also unbounded because c<=a+b−1 and a<=b. On a subsequence a is fixed or tends to infinity. The only limits then are the displayed values. Conversely for each fixed a take b→infinity and choose c=b or b+1 to meet the parity constraint, and let a,b,c grow to obtain 1. This is an exact effect of physical tensor admissibility on a toy reciprocal-angle geometry, not a statement about curvature of a representation ring.

## All exceptions below 1/2

The a=2 strip is precisely (2,b,b+1) for b>=4. There are only 28 other admissible hyperbolic triples with deficit <1/2. Indeed a>=6 is impossible by reciprocal sum, and b<2/(1/2−1/a) when a=3,4,5. Therefore the finite bank is exactly: a=3, 3<=b<=11; a=4, 4<=b<=7; a=5, 5<=b<=6; take b<=c<=a+b−1 with odd total and positive deficit <1/2. Counting gives 17,7,4 triples respectively. Their largest deficit is 214/429 at (3,11,13). Consequently for threshold 214/429<=D<1/2, put eta=1/2−D. The exact number of sorted admissible hyperbolic triples at deficit <=D equals
floor((2−eta+sqrt(eta²+4))/(2eta))−3+28.
This comes from solving 1/b+1/(b+1)>=eta for the infinite a=2 strip. The finite bank was enumerated with exact reciprocal-sum cross products, 28 qualifying triples, and the count and extreme can be reproduced in a few lines:
```python
from fractions import Fraction
out=[]
for a in range(3,6):
    for b in range(a,12):
        for c in range(b,a+b):
            D=1-Fraction(1,a)-Fraction(1,b)-Fraction(1,c)
            if (a+b+c)%2 and 0<D<Fraction(1,2):
                out.append((D,a,b,c))
assert len(out)==28
assert max(out)==(Fraction(214,429),3,11,13)
```

Three archive lenses: [three-strand Pascal/Baer charts](https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa), [role of five](https://github.com/eliottcassidy2000/math/commit/196b74d9563912add077ba05b7155cb85a7e6b44), [signed root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa). Gauss's [fixed numerator deficit compiler](https://github.com/eliottcassidy2000/each-problem/commit/80affdc6a55db834b7c15e599f8b5ec4197bf4c1) parametrizes general hyperbolic triples. The tensor rule imposes a new exact matching constraint, shifting the first accumulation threshold from 1/6 to 1/2. No theorem about the Standard Model, Pollock, or forbidden Hamilton counts is implied.

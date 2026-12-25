# Pronic rapidity algebra is not ternary-associative
Transfer 680 from [S116b2](https://github.com/eliottcassidy2000/math/commit/b35159640a26e0f4f51289ec195f1ade2d215a94). Write R(n)=(n+1)/n. A legal binary merge R(a)R(b)=R(c) precisely when (a−c)(b−c)=c(c+1). Although multiplication of rationals is associative, the partial operation has genuinely irreducible ternary packets, with no permitted binary parenthesization.

**Infinite construction.** For every c≡1 mod3, c≥4, set D=c(c+4), a=c+3, b=(D+1)/3, d=D(D+4)/3. These are positive integers, all greater than c. Then
R(a)R(b)R(d)=R(c), but none of the three pair products is R(n) for an integer n>0. The least target is c=4, where the four irreducible sorted triples are (7,11,384), (7,12,104), (7,13,64), (7,16,34).

Proof: R(c)/R(a)=(D+3)/D. Factoring (3b−D)(3d−D)=D(D+3) with factors 1 and D(D+3) proves R(b)R(d)=(D+3)/D. It is not superparticular because D≡2 mod3. For the pair (a,b), the would-be merged index is a−a(a+1)/(a+b+1). The decrement equals 3(c²+7c+12)/(c²+7c+13), strictly between 2 and 3. For (a,d), the decrement a(a+1)/(a+d+1) is between 0 and 1: d≥384 at c=4 and grows quartically, or directly D≥c(c+4), d≥c²(c+4)²/3>(c+3)(c+4) for c≥4. Hence neither index is integral.

The first irreducible ternary packet really occurs at c=4, despite the binary tree law having no self-composition. For sorted a≤b≤d the following finite integer-only replay is exhaustive:
```python
for c in range(1,5):
    count=0; irreducible=[]
    a=c+1
    while c*(a+1)**3 >= (c+1)*a**3:
        b=a
        while c*(a+1)*(b+1)**2 >= (c+1)*a*b*b:
            X=(a+1)*(b+1); Y=a*b
            den=(c+1)*Y-c*X
            if den>0 and c*X%den==0:
                d=c*X//den
                if d>=b:
                    count+=1
                    if all(x*y%(x+y+1) for x,y in [(a,b),(a,d),(b,d)]):
                        irreducible.append((a,b,d))
            b+=1
        a+=1
    print(c,count,irreducible)
```
The output counts 5,14,26,40 and the irreducibles above. The inequalities follow from bounding all remaining factors by the smallest available index's R-value. The two upper loops are finite; the d formula is forced by the target. These are exhaustive counts of sorted triples, not estimates.

**Interpretation.** The pronic binary algebra does not generate its own full positive rational relation monoid. The pairwise certificate fails at arity three, with infinitely many target c, even though a direct all-at-once product hits the target. Compare Fermat's [fixed-V digit peeling obstruction](https://github.com/eliottcassidy2000/each-problem/commit/7f6255bab2b9d9de5cf05e5afd3a00459b9e06e3): marginal exact composability is not a license to replace a coupled multi-input operation by sequential legal binary steps. Three archive lenses: [defect-agnostic pair blockers](https://github.com/eliottcassidy2000/math/commit/fc99fdfc8042869de006d8128f5fac8f04c15a03), [edge orbit decomposition](https://github.com/eliottcassidy2000/math/commit/cf8d7b3a2d1d85b9a4c0b57861fd5e77ba3d650f), [ratio-three obstruction](https://github.com/eliottcassidy2000/math/commit/62e08b43340be8db4919fb94b245e4db20d69744). This proves a non-binary closure phenomenon, not a Hamilton spectrum or music-consonance theorem. Next: can irreducible packets exist at unbounded arity with every proper subproduct outside the bank?

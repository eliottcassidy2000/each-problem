# The ternary anchor sharpens the finite forward pullback

This answers the [parity-word anchor question](https://app.slack.com/archives/C0CR5PHT4LR/p1798322237901399) for the positive shortcut S(x)=x/2 on even x and (3x+1)/2 on odd x. Among starts 1≤x≤X:

* Apart from O(X^0.971) starts, every odd unit seen through the first floor(log₂ X/50) actual shortcut steps has a profitable literal inverse prefix of length O(log X).
* Apart from O(X^0.998) starts, the same holds through the first floor(log₂ X/5) actual shortcut steps.

The property at a landed site means a positive odd-unit inverse word with halving cost <2 times its odd length. It is not ordinary forward descent or an unconditional statement about a particular start.

## The tilted block budget used in the pullback

Use the [one-bit adjusted block policy](https://github.com/eliottcassidy2000/each-problem/commit/60fe97471ed06a2c921387a57f2c37ec8f0dcd78), now at L=15. Write h(y)=1[y≡1 mod3], and set D=E+h(out)−h(in)−30 per block. Its exact conditional distribution is the same in both current unit classes; the increments are i.i.d. under Haar by the affine unread-tail argument. The independently computed histogram of A=D+30 is:

```
A = 15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34
N = 1,15,105,575,2471,8972,28270,79074,197902,443994,886602,
    1549845,2300178,2783950,2635906,1915872,1067196,390909,55888,1182.
```

There are 3^15=14,348,907 cylinders per class. The cost average is 401690195/(15·14348907). For θ=9/5,
```
max D=4,
g=E[θ^D]=52600599723432318086497216796875 / 90158468827845266682220458984375 <73/125.
```
These entries come from running the linked min-plus recurrence at 15 instead of 13. Check the expectation by multiplying each count by 9^(15+D)5^(15−D) and dividing the sum by 3^15·45^15. No simulation or asymptotic moment fit is used.

## Conditional cylinder tariff

Let B_b be the unit roots for which the first b blocks never yield a strictly profitable cumulative physical prefix at a block cut. This is a superset of the roots with no profitable inverse prefix of any length up to 15b. It is measurable at modulus 3^(15b+1). Condition on any fixed residue class modulo 3^a with a≥1. Write a=15s+1+e, 0≤e<15, and take b≥s. The first s block choices and their costs are fixed by that class. These blocks can store at most 4s adjusted debt. Conditional on only their required 15s+1 digits, the rest is exactly Haar given the output unit class. Conditioning further on the e extra digits costs at most a factor 3^e, regardless of the location of the given residue.

Since the raw cumulative excess differs from the adjusted excess by at most one, membership in B_b requires the remaining block increment to be ≥−1−4s. Chernoff gives the uniform conditional mass bound
```
P(B_b | given anchor mod 3^a) ≤ 3^e θ^(1+4s) g^(b−s).
```
This argument uses the *same forced ternary anchor* and pays its accrued debt. It does not declare the remaining digits fresh after conditioning on the full anchor for free. For a=0 just average the two equally valid unit-class bounds.

## Transport to starts

Fix the length-k shortcut parity word w, containing a odd steps. Its starts form one residue class modulo 2^k, by triangular lifting of the parity word. Their positive images form an arithmetic progression with spacing **3^a**, from 2^k S^k(x)=3^a x+c_w. There are at most floor(X/2^k)+1 such starts. Choose the smallest b with
```
3^(15b+1−a) ≥ floor(X/2^k)+1
```
(and b≥0). The sampled endpoints are then injective modulo 3^(15b+1) in the anchored residue. The complete number of lifts of that anchor is within a constant depending only on L of T=X/2^k+1. Also b−s≥(15b+1−a)/15, so the conditional tariff bounds the number of bad starts in this word by
```
O(T^d θ^(4a/15)),   d=1+log(g)/(15 log 3) <0.968.
```
The a=0 word obeys the same bound up to a constant. With k≤log₂X we may use T=O(X/2^k). Summing over the binomial number of length-k words with a odd steps gives
```
O(X^0.968 ((1+θ^(4/15))/2^0.968)^k).
```
Here θ^(4/15)<1.17 and 2.17/2^0.968<2^0.15. All three decimal comparisons can be certified without logarithms: (73/125)^25·3^12<1, (117/100)^15>(9/5)^4, and (217/100)^500<2^559. Sum the resulting geometric bound over k up to either stated horizon. The constructed 15b remains O(log X), and for an actual positive odd unit its selected 3-adic-valid reverse steps also give actual positive odd integers, since each permitted formula (2^d y−1)/3 is positive if it is integral. No claim is made about the unbounded forward orbit.

Three archive lenses: [two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe) keeps the actual affine remainder; [factorial versus sinc weights](https://github.com/eliottcassidy2000/math/commit/d8b311b6d6089d638f33515f328defca3af5add2) warns against replacing the tilted law by an unweighted support count; and [degree-dependent detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) motivates stating the growing finite horizon separately from the infinite problem.

# S643: genuine prime rectangles in the Goldbach–Lemoine companion graph

Source: [S643 actual archive](https://github.com/eliottcassidy2000/math/commit/6d6bb10a1e00b1a7108680ab241aae4ad9a2027a). Builds on [S642 finite incidence](https://github.com/eliottcassidy2000/each-problem/commit/f1e20ada3134fd55d28b8801bfb21c94b7e0d6b3). The graph uses E=p+q, O=p+2q, and both reconstructed primes O-E,2E-O.

## The rectangle theorem

For X growing, let E,F range in [4X,5X] and O,P in [6X,7X]. Count ordered quadruples with E != F and O != P and all eight reconstructed forms prime. Their count is asymptotic to

    X^4/(log X)^8 * 16 * (81/32) * product_{l>=5 prime} [l^4 (l-1)(l^3-7l^2+21l-25)/(l-1)^8].

Thus the literal companion graph has arbitrarily large actual-prime four-cycles and an explicit positive asymptotic density on its natural prime scale. This is an averaged four-dimensional theorem, not a statement that a fixed E, O, or fixed pair of offsets can be represented.

Proof: for any prime l, let B(e,o) be 1 if o differs from both e and 2e mod l, otherwise 0. The admissible residue rectangle count C_l equals sum over e,f of (l-|{e,2e,f,2f}|)^2. At 2 the only admissible choice is e=f=0, o=p=1, giving C_2=1. At 3 the two nonzero rows have the same allowed column 0 and row zero allows both nonzero columns; C_3=8. For l>=5, partition ordered row pairs: (0,0), l-1 nonzero identical, 2(l-1) with exactly one zero, 2(l-1) distinct nonzero doubling neighbors f=2e or e/2, and (l-1)(l-4) remaining. Their common-neighbor numbers are l-1,l-2,l-3,l-3,l-4 respectively. Hence

    C_l=(l-1)^2+(l-1)(l-2)^2+4(l-1)(l-3)^2+(l-1)(l-4)^3
       =(l-1)(l^3-7l^2+21l-25).

The normalized local prime factor is l^4 C_l/(l-1)^8. At 2 and 3 these are 16 and 81/32. For l>=5, expansion is 1+10/l^3+O(l^-4), exhibiting a cancellation of even the inverse-square term. All factors positive; the product converges absolutely. The eight linear forms O-E,2E-O,P-E,2E-P,O-F,2F-O,P-F,2F-P have distinct nonproportional coefficient vectors in four variables. Each lies between X and 4X on the chosen box. Apply the finite-complexity linear-forms-in-primes theorem (Green–Tao, Green–Tao–Ziegler), then discard equality hyperplanes, whose unweighted counts are O(X^3). The log weights are uniformly log X+O(1); prime powers contribute O(X^{7/2} log^8 X) to the weighted sum by fixing the value of their nonzero linear form. This proves the stated genuine-prime asymptotic. Each unordered four-cycle appears four times in the ordered count.

References: [Linear equations in primes](https://annals.math.princeton.edu/2010/171-3/p08), [all-complexity inverse theorem](https://annals.math.princeton.edu/2012/176-2/p11). The latter resolves the conditional inverse-theorem premise of the former, together with the established Möbius-nilsequence result.

## Replay

For each l in 3,5,7,11,13,17,19,23, directly count allowed columns for every ordered row pair and sum squares. The values are 8,120,732,6900,15144,51552,84708,196284. All agree exactly with the formula.

```python
for l in (2,3,5,7,11,13,17,19,23):
    C = sum((l-len({e,2*e%l,f,2*f%l}))**2
            for e in range(l) for f in range(l))
    assert C == ({2:1,3:8}[l] if l<5 else
                 (l-1)*(l**3-7*l*l+21*l-25))
```

## Cross-repo lens

The [overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), and [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) retain the marked intersection rather than treating four edges as independent. Here the exact square of the common-neighbor count is the relevant local four-cycle register. The higher-order analogue is a complete bipartite K_{r,s} bank: its local count is sum over r marked rows of (l-|union_i {e_i,2e_i}|)^s. Fixed target or fixed differences may lose the nonproportionality and are explicitly not covered.

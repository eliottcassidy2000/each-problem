# Linear-size carry-save count compiler for actual GLn plain nets

Fully read pinned source modules:
- https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Nets/Arithmetic.lean
- https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Nets/Calculus.lean

Nets/Arithmetic.add_aux currently charges 257n+1 (its five-literal local truth table), and plainNet_count_le charges 20(|J|+1)(w+1) via running binary counts. Nets/Calculus supplies IsPlainNet.one for any predicate of three binary literals, product/and concatenation, and elimination of uniquely forced auxiliary vectors. The following is a direct smaller finite gadget using exactly these operations; no Lean replay is claimed.

**Four-factor full adder.** For inputs a,b,c∈F2 introduce u and output sum s and carry v. Use the four predicates
```
u=a+b (mod2);
s=u+c (mod2);
u=0 -> v=a;
u=1 -> v=c.
```
Each involves at most three bits, so is a single allowed plain-net factor. For every input the unique assignment is u=a xor b, s=u xor c and v=majority(a,b,c). Indeed equal a,b force carry a, unequal ones force carry c. Thus a+b+c=s+2v as ordinary integer values. If s is an external supplied output, uniqueness of u and v remains on every satisfying input; if both outputs are auxiliary all three are uniquely forced. Concatenating on n bit positions needs 4n+1 predicate factors (the final carry zero condition for exact non-overflowing equality), and at most 2n auxiliary bits (u and carry per stage). This improves add_aux to the bound 4n+1 in the same scalar model (with literal inputs, as in the source). No truth table of five bits is necessary.

**Linear population-count network.** For J input active literals place one named token at weight 1 each. In each weight column, whenever three tokens remain, replace them using the full adder by a sum token of the same weight and carry token of twice the weight. This keeps the weighted arithmetic sum exactly, and reduces the number of live tokens by one. Treat even zero-valued tokens as present; the schedule is deterministic in J alone. At most J such compressions are possible. Their maximal possible weight is <=J because the sum of the weights of all live tokens is invariant and initially J. When no column has three tokens, there are two binary words of width w=ceil(log2(J+1)), with zeros padding empty slots. Add them by the preceding ripple adder with uniquely forced w-bit output and no overflow (the total is <=J). Compare the total with threshold n<J using the source cmp_aux at cost 5w+1; n>=J is constant true. The original active bits are literals, every new internal bit is a named auxiliary, and all assignments are uniquely forced in the topological order of the circuit. There are <=4J+9w+3 ternary factors; auxiliary count <=3J+3w. Using plainNet_iff_exists_sum_prod directly, one takes the max of the actual number of factors and auxiliary bits, rather than double-counting nested elimination costs. The count predicate therefore admits IsPlainNet bound 4J+9w+3, for nonempty input ambient (degenerate all-constant inputs can be checked separately). It is O(J), versus the source's O(J log J) running-count bound. All internal vectors are literal forced data, not existential advice.

The arithmetic change does not alter the rank/weight/crossing assumptions elsewhere. It also does not assert the source's geometric transport cost can automatically replace its routing certificate with the smaller Boolean circuit; the exact local plain net is the transfer.

Archive lenses: [literal boundary](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [adaptive dyadic prefix budget](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943).
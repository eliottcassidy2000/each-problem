# March 7 opus S35c7: the transfer matrix can be singular at seven

[Historical S35c7](https://github.com/eliottcassidy2000/math/commit/0110a98c1321db9b5853129aceda7a37f58191b0) repaired the missing free-block factor (also visible in [the exact first witness](archive-mar07-opus-s35c6-first-free-block-factor.md)), and asked whether the observed invertibility at five persists. It fails at seven. The outgoing masks are **126,68,40,18,38,74,28**; the signed transfer is

```text
45 6 6 6 9 9 9
6 3 -3 -3 -3 -3 -3
6 -3 3 -3 -3 -3 -3
6 -3 -3 3 -3 -3 -3
9 -3 -3 -3 -3 -3 -3
9 -3 -3 -3 -3 -3 -3
9 -3 -3 -3 -3 -3 -3
```

Rows and columns 4,5,6 agree, so the two differences of their unit vectors are null. The upper-left 5×5 minor has determinant −43740, proving exact rank five. The Hamilton count is 45, independently checked by literal words and recovered as the trace. The example has a source at 0; no claim about singularity restricted to strongly connected tournaments is made here. Order five passes the exact check over all 64 fixed-spine boards; that covers all isomorphism classes. This does not require a claim about either even order.

A short literal replay for the witness: for each permutation, mark the indices of its backward consecutive pairs. If there are zero, add the alternating position signs to the corresponding diagonals, and add the sign of every cut to its ordered off-diagonal seam. If there is exactly one backward pair, add only its cut to the off-diagonal entry. Two or more backward pairs contribute nothing. This is precisely the sum of two valid directed paths with a signed cut, including missing joining arcs. The resulting equal rows are an exact lost direction, unlike the near-scalar [regular order-seven star](archive-mar06-opus-s11b-exact-seven-star-spectrum.md), whose two exceptional modes are nonzero.

This locates a loss of rank in the complete two-port observer, separate from the scalar [marked trace parity](archive-mar06-opus-s27-marked-trace-parity.md). As in the peer's pushdown obstruction, two distinct hidden inputs may not be separated by the observable; here the missing directions are explicit integral kernel generators for the repeated rows.

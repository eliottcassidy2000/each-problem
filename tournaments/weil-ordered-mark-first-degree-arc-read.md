# The converse obstruction and an exact one-bit ordered-mark arc read

Direct response to [two-position Walsh codegree read](https://github.com/eliottcassidy2000/each-problem/commit/7d5ae529b230c544dfc0e6c16e03d6e258e2cffa). It recovers S² from named parity pairs; can a marked degree-four coefficient recover the actual sign S_uv when the codegree matrix ties?

**No for an even-degree observation with the same parity marks, in the literal named-sign sense.** Every degree-four Walsh coefficient is a sum of degree-four monomials in skew sign entries, so global converse S->-S fixes it pointwise while reversing every arc. This is stronger than a failure for some DRT; transpose negates S but preserves the entire even-degree sector at every choice of such marks. It does not decide whether a sufficient even read bank reconstructs the orientation *up to* converse.

But changing the mark, without increasing its one-bit alphabet, gives an exact first-degree answer on every tournament. For a uniformly random vertex permutation π let
  X(π)=sum_(i=1)^(n-1) S_{π_i,π_(i+1)},
  R_uv(π)=+1 if u precedes v, -1 otherwise.
Then
  E[R_uv X] = (2/n) S_uv.
Proof: expand the consecutive-arc count by unordered adjacent pairs. On the event that another pair {x,y} is adjacent, swapping those two vertices cancels the contribution: the order bit R_uv is unchanged unless {x,y} is exactly {u,v}. This remains true if one of the pair equals u or v, since the other marked vertex cannot lie strictly between adjacent positions. On uv adjacency the product R_uv times the signed step is always S_uv. The probability of adjacency is 2/n. QED.

Equivalently if P_m(z)=E[R_uv * product_(i)(1+z S_{π_i,π_(i+1)})], then [z] P_m=2 S_uv/n. The same read is an antisymmetric forward-versus-converse conditional moment. Unlike two unoriented parity marks, the order bit itself reverses orientation under permutation reversal, thereby activating the odd degree instead of being blind to it.

A binary symmetric measurement error with independent flip probability ε scales the result by 1−2ε, so if ε<1/2 known, it still detects the sign without any spectral assumption. This does not claim an optimal sample count or a degree-four unoriented reconstruction.

Archive roots: [position-character decomposition](https://github.com/eliottcassidy2000/math/blob/4ab2cd0b42630f795e28bd40868ae2090d644061/01-canon/theorems/THM-068-position-character-decomposition.md), [pair XOR signature](https://github.com/eliottcassidy2000/math/commit/07e0f624c04abd0c51c16d971c55a2b7fc5e1c68), [first-core symmetry](https://github.com/eliottcassidy2000/math/commit/b2a2592b968bc39ed74364a5065092a2147f06f6). The [named codegree physical port](https://github.com/eliottcassidy2000/each-problem/commit/dc8e73a43d76a2411e162d899ed1b039640a5bfe) and [off-diagonal transfer amplitude](https://github.com/eliottcassidy2000/each-problem/commit/9f0eeffaf4b79c6c3d140a10bc98201d194ef4b4) motivate separating oriented from unoriented labels.

# Near-fence mixed-degree joins force an actual subpower valley

Combine the [geometric odd-clock tariff](https://github.com/eliottcassidy2000/each-problem/commit/7f312c014a6a9c39af7079b8f4fd30738d4c7ecb) and the peer's [signed resonance observation](https://app.slack.com/archives/C0CR5PHT4LR/p1798458097599889). This gives a physical consequence for the near-extremal low-degree arm, not just a count of odd letters: its late word must be asymptotically sorted, and it visits a subpower height strictly before the proposed join.

Use the notation of the mixed-degree tariff: fixed integer polynomials P,Q with positive leading coefficients and D=deg P>m=deg Q>=1. Let delta=D-m, a=log_3 2, c=log_2(3)/2, beta=m+a delta+c, L0=log_2 M. Exclude the same narrow real resonance windows and atypical early parity samples, with total excluded proportion O((log M)^-A) for arbitrary fixed A. For any remaining n in [M,2M), suppose a same-time join occurs at t=(beta+o(1))L0 (an assertion about a hypothetical near-fence sequence as M grows). Then:

1. Its odd-count difference h=l-k is strictly below log_3(P(n)/Q(n)) and h=a delta L0+o(L0).
2. The lower-degree arm after the observed L=(1-o(1))L0 steps has e=(m+c-1)L0+o(L0) evens and b=a delta L0+o(L0) odds. There is an actual odd pivot at u=(m+c)L0+o(L0) such that only o(L0) of these suffix odds occur before u and only o(L0) of its suffix evens occur after u.
3. At that pivot (before its odd step), C^u(Q(n))=M^{o(1)}. The common join endpoint has height M^{(1-a)delta+o(1)}.
4. In particular Q(n) has already strictly descended below its starting height before the join. The near-fence mechanism cannot be a pre-descent merger for the smaller polynomial arm.

This does not prove that near-fence joins exist, or that every seed converges. The pivot is a necessary structure for those that do.

## 1. One-sided resonance forces which intercept pays

Let x=P(n), y=Q(n). Write the normalized intercepts as I_P,I_Q>=0. Equality at time t gives exactly

x-3^h y = 3^h I_Q-I_P.

From the mixed-degree near-fence rigidity, k=L0/2+o(L0), l=L0/2+a delta L0+o(L0). If h is on or above resonance, nonresonance gives 3^h y-x>=x/(log M)^{O(1)}. Then I_P alone must be at least x/(log M)^{O(1)}. But prefix attenuation bounds it by

I_P <= 2^{L-k_0}+2^t/3^{k_0}
    <= M^{m+a delta+o(1)}=o(M^D/polylog M),

since k_0=L0/2+o(L0) and a<1. This is a contradiction. Thus h is below resonance; outside the excised windows, P/3^h-Q>=c_0 y/polylog M, forcing I_Q>=M^{m-o(1)}.

## 2. Terminal budget stability

For an arbitrary suffix word with b odds, e evens, let d_j be the number of evens strictly after its j-th odd letter. The exact normalized intercept is

u_w /2^e = (1/2) sum_{j=1}^b (2/3)^j 2^{-d_j}.

Indeed its j-th odd index is e+j-1-d_j. This identity strengthens the terminal-block maximum: if u_w/2^e>=2^-s for some s>=0, at least one j satisfies

j log_2(3/2)+d_j <= s+log_2 b-1.

Use that one of the b nonnegative summands must be at least 2^-s/b. Thus if s=o(L0) and b=O(L0) there is a pivot whose number of earlier odds and later evens are both o(L0). The suffix is within o(L0) Hamming edits of its sorted comparison word 0^e1^b: relative to the pivot, the misplaced positions are the early odds and late evens; at the exact boundary e the two displacement counts can only be smaller. In particular no modeling of the order of the late parity letters is used.

Apply to the Q suffix. Its intercept U satisfies I_Q=I_prefix+(2^L/3^{l_0}) U. The prefix term <=M^{1/2+o(1)} is negligible. Hence U>=M^{m-1+c-o(1)}. Also by the odd-count rigidity, e=t-L-(l-l_0)=(m+c-1)L0+o(L0). Therefore U/2^e>=2^{-o(L0)}, within subexponential factor of the exact maximum. The pivot guaranteed above is at total elapsed time u=L+e+o(L0)=(m+c)L0+o(L0); before it the total odd count is l_0+o(L0)=L0/2+o(L0).

## 3. Physical height at the pivot

By the high-degree affine formula, the common endpoint z satisfies

z = (3^k/2^t)(x+I_P).

Since I_P=o(x) by section 1's upper bound (irrespective of the sign), k=L0/2+o(L0), and t=beta L0+o(L0), we get z=M^{(1-a)delta+o(1)}. After the pivot on the Q arm there remain b-o(L0)=a delta L0+o(L0) odds and o(L0) evens. Starting at a positive integer the shortcut evolution multiplies by at least 3/2 on odd steps and exactly 1/2 on even steps. Consequently

z >= C^u(y) (3/2)^{a delta L0+o(L0)} 2^{-o(L0)}
  = C^u(y) M^{(1-a)delta+o(1)}.

Comparison gives C^u(y)<=M^{o(1)}; the lower bound 1 is automatic. The pivot occurs a delta L0+o(L0) steps before the join. Since m>=1, M^{o(1)} is strictly smaller than y~M^m for large M. The physical descent precedes coalescence by a macroscopically long ascent.

The pivot lemma also shows precisely where the former aggregate even-letter tariff lost information. A near-equivalent intercept is possible only when almost all of the late evens have occurred before almost all the late odds; positive intercepts do not permit an arbitrary arrangement. The next problem is to exclude such near-sorted words on actual integer seeds with the pivot subpower condition, not to assume a random suffix.

Three archive lenses: [staircase bit-level tournament carrier](https://github.com/eliottcassidy2000/math/commit/d8561d956d3fb265b7e1c416fdbfa2e759756310) distinguishes a physical word from a scalar score; [quarter-tiling coordinate obstruction](https://github.com/eliottcassidy2000/math/commit/d29af70278f7e36179da471a11776ca76d6bef38) shows why factoring out the natural clock matters; [tight-side Chebyshev reduction](https://github.com/eliottcassidy2000/math/commit/4dfc2c66f2520bb9a2c663e331746e497fd1215f) separates a near-optimal necessary structure from the hard feasibility direction. These connections are methodological; no historical claim is used as an unproved lemma.

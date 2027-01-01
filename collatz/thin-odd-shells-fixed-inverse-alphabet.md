# Arbitrarily thin odd first-crossing shells without increasing the exponent cap

Keep the [49/100 physical certificate](expanding-lower-049-and-disjoint-first-landing-shells.md), with inverse steps x↦(2^k x−1)/3, integral odd units only, 2≤k≤45. For every 0<ε<1 and **every** odd unit y≥5, whenever X/y≥C(ε) there are

    ≥ c(ε) (X/y)^0.49

distinct first crossings in [X,(1+ε)X), all 1 modulo 3. The same statement holds separately with last residue 2 modulo 3. No terminal operation uses even-chain starts or an exponent above 45.

## Interval filling with a fixed mark

From any unit x reach a unit u≡1 modulo 9 in one step k∈[2,19]. Indeed 2^k x≡4 modulo 27 has one solution there since 2 has order 18 (2^9≡−1, 2^6≢1). Next use steps k=2+6i, 0≤i≤7. For input 1 mod 9, all give children 1 mod 3. Exactly one class of i mod 3 keeps the child 1 mod 9, since 64≡1+9 mod 27. Its minimum is ≤2, its maximum ≥5 and its gaps are 3.

For h such steps, keeping 1 mod 9 until the last, every total I=Σi in

    [2(h−1), 5(h−1)+7]

is possible. The last step is free. Induct backwards: the remaining uniform interval has ≥8 integers, so its translates by the allowed first indices overlap, even though the next lift depends on the actual input. For terminal residue 2 mod 3 instead take k=6+6i, 0≤i≤6 on the last step (64≡1 mod 9); the same argument has 6 instead of 7 at the right.

## Logarithmic phase and affine error

Put α=log₆₄(4/3), γ=0 or log₆₄(16) for the two choices. The uncorrected product endpoint is

    u · 64^(I + hα + γ).

The true endpoint is between (1−1/u) times this and the product: divide the additive losses 1/3 by the preceding cumulative products including the current multiplier and sum the series (1/3)Σ_{j≥1}(3/4)^j=1. The same bound holds for every prefix.

Write b=log₆₄(X/u). For all sufficiently large b, every integer h in [b/4,b/3] puts b−hα−γ strictly inside the total-index interval with margin >2. The irrational rotation hα mod 1 hits any prescribed arc of length

    log₆₄((1+2ε/3)/(1+ε/3))

in a bounded number of consecutive steps depending only on ε. This follows from density plus compactness, or take a small nonzero return and its consecutive multiples. Thus choose h and I placing the product strictly between (1+ε/3)X and (1+2ε/3)X. For u≥10/ε the actual endpoint is in the requested shell. To ensure its predecessor is below X, carry out the construction with ε replaced by min(ε,1/5); each step grows by at least 19/15.

## Attach to a disjoint stopping cut

Set B=2^45/3. Take a sufficiently large fixed D=D(ε). First cross X/D from y using the certificate. There are at least 0.084067 (X/(Dy))^.49 distinct incomparable vertices x in [X/D,BX/D). Choose D large enough that even after the first adjustment u≤2^19 x/3 the residual b above is uniformly sufficient. Taking X/y sufficiently large guarantees X/D>y and u≥10/ε (using the reduced ε). Attach one continuation per x. Endpoints cannot collide since each has a unique forward odd path and hence a unique first crossing of the earlier cut going backwards. The same argument sums across the disjoint off-ray subtrees of the certificate, restricting the ray marks to y≤3X/(128C(ε)).

One may take log D ≤ exp(O(1/ε)): by pigeonhole get 1≤q≪1/ε with 0<||qα|| less than half the arc length, and ||qα||≥exp(−O(q)) by separating the integers 4^q and 3^q 64^round(qα). Thus exp(O(1/ε)) consecutive phases suffice. Take C(ε) a large constant times D/ε. For example ε=1/√log log(X/y) eventually gives (X/y)^(.49−o(1)) crossings.

This is lower occupancy, not Benford discrepancy, positive density or a forward convergence theorem.

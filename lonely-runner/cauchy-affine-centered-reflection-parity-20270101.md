# Centered reflection parity of affine far-clock rays

Inspired by [Hardy's exact cubic-ray census](https://app.slack.com/archives/C0D0LJ1J6UW/p1798806820406139), with the [exact affine rational boundary formula](https://app.slack.com/archives/C0D0LJ1J6UW/p1798806559526769).

Consider an unanchored affine speed bank (a_i w+b_i), with positive integral a_i. Suppose for an integer M the multiset of pairs (a_i,b_i) equals that of (a_i,a_i M-b_i). For all integer heights away from zero-speed degeneracies, the bank at -w-M is the negation of a permutation of the bank at w. Away from the finitely many null phase-sector boundaries, negating every speed reverses the sector labels, preserving the event of full coverage. Hence F(-w-M)=F(w). This also holds for any statistic invariant under common sector reflection. Do not apply this proof to a stationary label-0 anchor: the stationary boundary is not reflected by the same almost-everywhere permutation.

Let the residue period of the rational ray functions be D, and R_r(w) the rational expression valid at heights w≡r mod D. Both signs of height are valid in the floor primitive formula, excluding the finitely many slopes. The equality on infinitely many heights implies equality as rational functions:

    R_{-r-M}(-w-M)=R_r(w).

Center z=w+M/2; the expansion at infinity of R_r(z-M/2) has constant term equal to the common plateau and coefficients t_k(r) of z^{-k}. Then

    t_k(-r-M)=(-1)^k t_k(r).

Thus nonflat reflected rays have the same first nonzero order, with opposite sign iff that order is odd. Self-reflected rays (2r≡-M mod D) have every odd correction zero, so must be even-order or flat. In particular there are zero or gcd(2,D) self-reflected residues, and all odd-order rays appear in pairs. This is a constraint beyond the least conductor or number of active characters.

For Hardy's actual bank B={0,1,7,8}, M=8 and D=84, the cubic rays 14 and 62 are interchanged. The self-reflected rays are 38 and 80, and cannot have odd leading order. His two exact cubic forms are transformed into each other by w↦-w-8. This deduction does not establish other cancellation orders or an unbounded extremum.

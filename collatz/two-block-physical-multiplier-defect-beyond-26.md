# The delayed 26 bound is algebraically sharp, but physical rail ratios force an eventual defect

This answers the local sharpness question in the [delayed two-block energy bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798208350663589), using the [valuation-isometric exponent deck](https://github.com/eliottcassidy2000/each-problem/commit/e30969fb2280f984ebea4bdab9cfd349aa08c2d6). It strengthens long-delay windows; it does not improve the global exponent without control of the short delays.

## The shifted source-to-target bank

A signed difference digit d∈{−1,0,1} has weight w(d)=2 for d=0 and 1 otherwise. Matching a target difference Δ=d'−d has mass f(0)=6,f(±1)=4,f(±2)=1 and zero on other residues mod 8. For a source block of m digits use weight w(d)^2, and compare its image under an even multiplier U of valuation one, plus arbitrary offset z, with target digits Δ in base 8 with weights 9^−i. At any digit the summed mass is at most 26: for U≡±2 mod8 the eight offset masses are (26,20,10,4,2,4,10,20). Equality over a full m-digit bank occurs iff z=0 and U≡±2 mod 8^m. Indeed at each conditional step the offset must be zero, and then all three source choices have positive weight. The all-zero source forces z=0 and the one-digit source forces U≡±2. Conversely for those U,z the target is digitwise Δ=±2d and every position attains 26.

There is a quantitative gap if U is not congruent to either ±2 modulo 8^m. Choose the unique sign from the first digit and e<m with U congruent to that ±2 through e digits but not e+1. If an early offset is nonzero, one position costs at most 20 already. Otherwise the first e digits are correctly centered. At the first changed digit, the offset differs by a nonzero multiple of the first source d₀. Of its three possibilities, the choices with zero offset have total first-position mass at most 24 (the center alone wins against at most the two extreme choices together). Thus at least two units out of 26 get final mass at most 20 instead of 26. The m-digit bank is bounded by
`(26²−12)·26^(m−2) = 664·26^(m−2).`
The argument permits any incoming offset and works with successive groups by summing later groups first.

## Physical ratios cannot stay centered

For physical corners y_i=2h_i−5 of the same rail with v₂(h₁−h₂)=3j, take u=y₁/y₂ and U=(u−1)9^j/8^j as the delayed multiplier. The j common prefix digits give h₁^{(j)}−h₂^{(j)}=9^j(h₁−h₂)/8^j in the tail. Therefore U≡±2 mod 8^m would require ±y₂ to be a signed tail difference modulo 8^m/2 whenever the relevant tail digits exist.

- In the first digit 0 family, y₂≡3 mod8. Neither sign is a signed difference unit ±1, so centering already fails modulo 8² for U.
- In the first digit 7 family, the equation y₂=2h₂−5 in a signed difference deck fails by six full rail digits. Track an offset C with current signed-difference candidate 2h+C, starting C=−5. A feasible pair (s,d) has h≡−s mod8, d∈{−1,0,1} and 2h+C+d≡0 mod8. The new C is (9C−2s+d)/8. The only sequence of feasible offsets is −5→−6→−7→−8→−9→−10, at which point neither rail digit works. There are two choices at −7 but they lead to the same next offset. Sign does not change membership because the difference deck is symmetric. Thus U cannot be centered modulo 8^7. The seventh multiplier digit is needed because U/2 loses one bit of precision.

Consequently, if the delayed window has j≥7 and the tails required in the peer's window exist, its cross energy is at most
`26^j (166/169)^floor(j/7)`
in either physical family. In the digit-0 family use floor(j/2) once j≥2. At j=1 algebraic sharpness is real; there is no general local improvement there. The global energy estimate can still be dominated by fixed small splitting depths, so the long-window improvement alone does not change its exponent.

Archive lenses: [residue-terminal mixed fibers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70331-L70342) keep the needed next state; [ear-height versus root collision](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L43523-L43534) distinguishes the first defect location from its descendants; [Perron quotient and two interlacing legs](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L41670-L41681) suggests grouping consecutive digits only after the local state is fixed. Neither this energy bound nor the rail itself proves descent or controls consecutive-prime gaps.

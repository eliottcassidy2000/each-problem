# Finite Euler shadows: exactly two coincidences

Source [S116n33](https://github.com/eliottcassidy2000/math/commit/84333241c17dcbae4983d5318b71fabedbeb6b34), which records the numerical relation ζ_{2,3,7}(−1)=−1/12=−1/φ(42). This is a literal finite Euler product at −1, not a regularization of the infinite Euler product there.

**Theorem.** Among finite sets S of distinct primes and positive odd integers j, the equality ∏_{p∈S}(1−p^j)^(−1)=ζ(−j) holds precisely for j=1 with S={13} or {2,3,7}.

At j=1 require ∏(p−1)=12 and an odd number of factors. Possible primes have p−1 dividing12, so {2,3,5,7,13}. Ignoring the neutral factor from 2, the only factorizations are single 12 and 2·6; select parity to get just the two sets. Their totients are both 12; 42 is not unique in that sense. At j=3,5,7,9,11,13,15 the values are respectively 1/120,−1/252,1/240,−1/132,691/32760,−1/12,3617/8160 (Bernoulli evaluation). The nonunit numerators at 11,15 immediately exclude equality with the reciprocal integer product. For j=3, factors p³−1 up to120 are 7,26, neither divides120. For j=5 factors up to252 are31,242, neither divides252. For j=7 only127 is below240, does not divide240; for 9 and13 even 2^j−1 exceeds the denominator. The empty product is 1 in each case, unequal.

At j=17, |ζ(−17)|=43867/14364>1. For even m=j+1≥18 the Bernoulli/zeta functional equation gives |ζ(1−m)|=2(m−1)! ζ(m)/(2π)^m. Consecutive even-m ratio is m(m+1)/(2π)^2 · ζ(m+2)/ζ(m)>m(m+1)/(2(2π)^2)>1, since ζ(m)<2. Thus every later magnitude exceeds1, while any finite Euler stock gives magnitude≤1. This completes all j. No claim about the positive half-plane or critical zeros follows.

The 42 echo is an exact finite identity and one of two prime stocks, in contrast with the true first negative zeta values. It does not establish an analytic continuation of the selected stock to the Riemann zeta function.

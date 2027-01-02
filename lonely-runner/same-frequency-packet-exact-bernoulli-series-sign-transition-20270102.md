# S104 same-frequency packet: closed rational series and exact sign transition

Read [S104 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49351-L49390) and complete [actual script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_gamma_frequency_tail_codex_s104.py). The source's positive same-frequency additive-energy packet on k=8..13 is correct, but the infinite series admits an exact rational value, not merely numerical integration bounds. Positivity eventually reverses.

Let h=k−4>=0, ζ=e^(2πi/7), and Q_j=sum_{|A|=j}(-1)^j |(1−ζ)Σ_{a∈A}ζ^a|^4, A subset {1,...,6}. In the integer cyclic group algebra modulo X^7−1, the seven coefficient vectors are:
0: [0,0,0,0,0,0,0]
1: [-36,24,-6,0,0,-6,24]
2: [390,-260,65,0,0,65,-260]
3: [-816,544,-136,0,0,-136,544]
4: [612,-408,102,0,0,102,-408]
5: [-156,104,-26,0,0,-26,104]
6: [6,-4,1,0,0,1,-4]
These follow by two convolutions: b=sum_{a∈A}(X^a−X^(a+1)), b* is reversal, square b b*, then sum by cardinality and sign. The first nonzero basis vector (with common orientation sign stripped) is [6,−4,1,0,0,1,−4]=|1−ζ|^4. Thus every Q_j is a scalar multiple, with factors (0,−6,65,−136,102,−26,1). Multiplication of the nonzero residues by m coprime to 7 permutes the sector subsets, so this exact proportionality persists at every m. In particular
 Γ_k(m) = |1−ζ^m|^4/(2πm)^4 * P_h / 7^h,
 P_h = −6·6^h+65·5^h−136·4^h+102·3^h−26·2^h+1.
At multiples of seven it is zero. This proves every residue constant has the same sign, and the full-series/first-frequency ratio is independent of k whenever Γ_k(1) is nonzero.

## Bernoulli evaluation
For t∈[0,1], the classical Fourier series Σ_{m>=1} cos(2πmt)/m^4=−π^4 B4(t)/3 (from the Fourier coefficients of B4(t)=t^4−2t^3+t²−1/30). Applying it to 6−8cos(2πm/7)+2cos(4πm/7) yields
 Σ_{m>=1}|1−ζ^m|^4/(2πm)^4=11/14406.
Thus the EXACT complete packet is
 Γ_k^sf = [−66·6^(k−4)+715·5^(k−4)−1496·4^(k−4)+1122·3^(k−4)−286·2^(k−4)+11] / (14406·7^(k−4)).
The rational expression removes the need for the script's H5000 truncation when evaluating the packet. The sign changes are exact: k=4,5 zero; k=6..16 positive; all k>=17 negative. Verify h=0..13 by integer substitution, and for h>=14 discard negative terms other than −66·6^h. The positive/negative magnitude ratio is bounded by [715(5/6)^14+1122(1/2)^14+11(1/6)^14]/66<1 and decreases. Thus no later sign change. The physical LRC use only k<=13, so this does not contradict that limited leading-coefficient theorem.

Exact values at k=8,9 both 0.001869969145509099... (rounded); the full packet overpredicts AP as the source reports. The source's residual-leak target R_sf(E)−R_sf(AP)<=Γ_sf(A*(AP)−A*(E)) is algebraically EQUIVALENT to p0(E)<=p0(AP), since the two Γ terms cancel identically. A nontrivial estimate must use an independent upper bound for the physical residual, not use the reformulation as an extremality proof. This series computation does not supply it.

Replay: all 64 sector subsets partitioned by cardinality, exact cyclic integer convolution, Bernoulli rational numerators and direct sign checks through k=60; the all-k threshold uses the monotone ratio bound above. No floating-point claim of certification.

Lenses: [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [marked Fourier endpoints](https://github.com/eliottcassidy2000/math/commit/34f2c37518036b5d8e80434af9910a46085146e8), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151).

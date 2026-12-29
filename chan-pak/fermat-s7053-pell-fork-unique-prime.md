# S7053: the Pell double-axis prime fork has exactly one prime cofactor
Source pinned at [math@7aa86d85](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_chanpak_primitive_pell_20261207). Read the complete README and replay.js; original literal tournament/Pell witness replay passed. Keep the primitive-height D(q)=q²+q+1 register distinct from an odd leg and a Hamilton count.

## 1. Exact factorization on the existing 3p/7p Pell intersection
The source shows that simultaneous D(q)=3p, D(r)=7p with q,r nonnegative requires
X²−21Y²=36, X=3(2r+1), Y=2q+1, p=(Y²+3)/12.
Indeed both variables are divisible by 3 by reduction first mod3 and then mod9. The inverse unit (5−√21)/2 strictly decreases positive Y>3 and preserves integrality and the norm; only (6,0),(15,3) remain among nonnegative Y≤3. Thus write X+Y√21=6ε^j, ε=(5+√21)/2, with j≥1. If U_j=(ε^j−ε^(−j))/√21, then Y=3U_j; the odd parity phases are exactly j≡1,2 mod3 since U_0=0,U_1=1 and U_{j+1}=5U_j−U_{j−1}. All such j give integral p=(3U_j²+1)/4.

Put α=√ε=(√7+√3)/2, so α+α^(−1)=√7. For positive odd m define W_m=(α^m+α^(−m))/√7. These are integers: W_1=1,W_3=4, W_{m+2}=5W_m−W_{m−2}. The elementary product identity is
W_{2j−1} W_{2j+1} = (ε^(2j)+ε^(−2j)+5)/7 = 3U_j²+1.
Therefore p_j=W_{2j−1}W_{2j+1}/4. The two W factors are consecutive in their recurrence and hence coprime by the Euclidean algorithm and gcd(1,4)=1. Their residue cycle modulo 8 for m=1,3,5,… is 1,4,3,3,4,1, repeating (the ordered pair returns after six steps). Consequently v₂(W_m)=2 exactly when 3|m, and otherwise 0. On the permitted j not divisible by 3, exactly one of 2j±1 is a multiple of 3. Thus p_j factors into two coprime positive odd integers by removing 4 from that factor only. They are both >1 for j≥4 since the W sequence is strictly increasing for positive odd m and both indices then ≥7 with W_7=91>4. The only remaining allowed indices are j=1,2, giving p=1,19.

**The sole prime (indeed sole nontrivial prime power) p with both 3p and 7p on the primitive-triangle height ray is 19.** In particular 57 and133 are the only such prime-cofactor pair, even without demanding the Moore spectral test. Examples: 9919=91·109; 227701=109·2089; 119997901=10009·11989; 2754724519=11989·229771. This strengthens the source's 'first fork' statement to a complete classification on the specified prime-cofactor sector. It does not preclude other 7p path counts away from the D(q) axis, and does not prove 57-Moore existence/nonexistence.

## 2. Exact gcd clock for the named odd factors
Extend W to negative odd indices by W_{−m}=W_m. For odd m,n,
W_{m+2n}+W_m = W_n(α^(m+n)+α^(−m−n)).
The second factor is an integer because m+n is even and ε+ε⁻¹=5. Hence W_{m+2n}≡−W_m mod W_n. Reducing m by multiples of 2n and replacing by its absolute value produces a positive odd r≤n, preserves gcd(m,n) as well as gcd(W_m,W_n), and gives strict descent when r<n. By induction gcd(W_m,W_n)=W_gcd(m,n) on positive odd indices.

Define F_m=W_m/4 if 3|m, and F_m=W_m otherwise. This removes the entire 2-adic part from every W_m, so gcd(F_m,F_n)=F_gcd(m,n). For permitted j, p_j=F_{2j−1}F_{2j+1}. Each pair of adjacent factors is coprime, so for two permitted j,l,
gcd(p_j,p_l)=∏_{e,f∈{−1,+1}} F_gcd(2j+e,2l+f).
This is the literal four-intersection arithmetic dictionary requested by the signed rail program. A prime dividing p_j has a unique one of its two odd labels, and carries through the gcd rule; not a statement that any of those primes has a tournament witness for all possible counts. This is complementary to [Hardy's golden-shadow conductor clock](https://github.com/eliottcassidy2000/each-problem/commit/256fbeee0db22b0e1b3de4c4f260477c78e93b2f) and [the exact conductor closure](https://github.com/eliottcassidy2000/each-problem/commit/b75196f72f164cf60a051005438756bd1a0716a0), which separate generated order from field identity.

## 3. Prime powers on the tripling Pell rail
On D(Q)=3D(q), the source gives X+Y√3=(3+√3)u^j, u=2+√3, j≥0. Put β=√u=(√6+√2)/2, so 3+√3=√6 β and its conjugate in √3 is √6 β⁻¹. Then Y=(β^(2j+1)−β^(−2j−1))/√2. Let V_j=(u^j+u^(−j))/2, integers V_0=1,V_1=2,V_{j+2}=4V_{j+1}−V_j. Multiplying the two consecutive traces gives
D(q_j)=(Y²+3)/4=V_j V_{j+1}/2.
Adjacent V's are coprime, and exactly one is even (parity alternates). At j=0,1 the heights are 1,7. For j≥2 both coprime factors are >1 even after dividing the even factor by 2. Hence 7, the forbidden Chan–Pak value, is the only prime or nontrivial prime-power **lower height on the entire tripling rail**. The upper height is 3 times this value, so its only prime possibility is3 from j=0. Example lower sequence 1,7,91,1261,17557,244531,3405871,47437657 factors respectively via V pairs; at 1261 the pair 26,97 gives13·97. No proof of Fermat-prime finiteness or general Chan–Pak; this classifies exactly the arithmetic rail.

## Checks, source lenses, scope
Original source replay passed. Independent BigInt checks: all 250 tripling indices j=0…249 and 249 double-axis product identities j=1…249 (including parity-gate verification), 10,201 W gcd pairs at odd m,n≤201, and 4,489 p-fork gcd pairs for j,l≤100 avoiding multiples of3. In total 15,189 exact arithmetic checks. The proofs are all-index.

Three archive lenses:
- [equioscillation versus regularity](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L25914-L25922): exact symmetric addresses are weaker than a uniform extremal estimate.
- [strong-ear cut polynomials](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49613-L49621): a literal insertion still needs its named exposed slots, as in the preceding C081 no-embedding check.
- [flip-rank phase transition](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L32541-L32549): a numerical size floor need not supply a physical carrier. The exact prime factorization here is only a restriction of the Pell family.

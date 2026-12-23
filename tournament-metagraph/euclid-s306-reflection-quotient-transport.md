# S306: exact reflection-quotient transport and marked shell-defect law

Archive pass 68 (record 3779), opus July 14 S306, [THM-793](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-793-mode-b-line-tower.md). Its odd black-self-line=SC/2 conjecture was already refuted by THM-4731 (1704 vs 1376 at n=9); self-converse sequence is A002785, not A000570. Today's result concerns the *presentation* quotient, not unlabeled tournament census.

Let L_n be complementary tiling pairs (lines), with reflection sigma acting on them, B_n fixed lines, b_n=B_n/|L_n|. The apex tile is fixed by reflection, so sigma cannot send a tiling to its complement. Hence blue means precisely fixed line, and all black lines occur in reflection pairs. Write Q_n=L_n/sigma, u_n uniform on Q_n and h_n the pushforward of uniform lines. The forget-two-legs map descends equivariantly. For N>m>=3 same parity, let D be the number of removed reflection-pairs of tiles, namely sum_{j=m+2,m+4,...,N}(j-3). At each stage the child line has 2^{2j-5} lifts, and a blue child has 2^{j-2} blue lifts, so b_N=b_m 2^{-D}.

## 1. Uniform quotient measures do not form the tower

For any Q_m observer, the projected law from u_N is exactly
  (h_m + b_N v_m)/(1+b_N),
where v_m is uniform on blue lines at m. Indeed orbit counting gives u_N=(h_N+b_N v_N)/(1+b_N), and both h and v are consistent under restriction. Thus the probability of blue after descent is (b_m+b_N)/(1+b_N). The exact total variation distance to u_m is

  (1-b_m)(b_m-b_N)/((1+b_m)(1+b_N)).

It is attained by the blue subset itself. For N->infinity the limiting marginal is h_m, *not* u_m, at every m with 0<b_m<1. This gives a projective law on the inverse tower and a precise finite-size bias. The reverse direction with uniform quotient children has a different base measure; at one step q=n−3, a black child quotient has 2^{2q+1} lifts while a blue child has (2^{2q+1}+2^{q+1})/2. This makes the failure of naive uniform transport explicit.

## 2. Marked reflection breaks conditioned on current

Choose the outer apex sign +1 to orient each line, and write the q=n−3 reflected leg pairs as independent bits a_i,b_i by THM-790. Normalize the signed current as S=1+s, s=sum(a_i+b_i−1); call d=sum(a_i xor b_i) the number of broken reflection pairs. For each fixed child line there are two possible relative orientations of the interior, independent of this outer shell. The shell polynomial is

  (z+z^{-1}+2y)^q,

where z marks s and y marks d. Its exact count A_q(s,d) is
  binom(q,d) 2^d binom(q−d,(q+s−d)/2)
with invalid indices zero. Proof: choose broken pairs, their two orders, then the equal positive pairs. Summing d gives binom(2q,q+s). For a blue child line, the blue fraction within a fixed outer current is
  binom(q,(q+s)/2)/binom(2q,q+s).
At odd n, q is even and S=0 forces s=−1, hence d odd: any level line has an actual broken outer pair, not merely a break buried inside. The sharp number with only one outer break is 2q binom(q−1,(q−2)/2), out of binom(2q,q−1) shell assignments, independent of interior. At even n level permits d=0. This refines the parity obstruction without claiming that level lines are self-lines.

For a blue child quotient, the coefficient at (s,d) of its fibre orbit census is A_q(s,d)(1+1[d=0]); for a black child quotient it is 2 A_q(s,d). Indeed black bases come as two child lines; blue bases have one, and a fixed outer shell gives two fixed lifts distinguished by the relative polarity. This is an exact disintegration over all named shell flux and asymmetry reads, accounting for stabilizers rather than treating all quotient fibres alike.

Over several shells the marked polynomial tensors. For a blue bottom, the full lift orbit census is the sum of the product of total shell polynomials and the product of their zero-break parts, times 2^{k-1} for k stripped shells (relative apex polarities). For a black bottom only the total product contributes, with factor 2^k. On the blue bottom, the first shell with d>0 is the first loss of reflection, and after that no later shell restores it. Its conditional distribution under Haar at fixed shell currents is the product of previous zero-break fractions times one minus the current fraction. All these identities preserve exact local names before forgetting them.

## Tests and research links

Literal enumeration for q=1..9: 349,524 named shell assignments, 714 (s,d) coefficient comparisons, no differences. Independent checks reproduce the known blue GF by setting y=0, the full GF by y=1, and the odd level exclusion by extracting s=−1. The previous S305 nested leg tape described conditional score energies; here the new register is pair asymmetry and the quotient measure, so the two classifications are different.

Connections: THM-4732's p²qr Klein complement/converse divisor model (stabilizer weights are indispensable), THM-849's free Klein-four orbits (level cannot certify self-line), and S305's nested blue-leg tape. Peer S195's product law for strong-core two-vertex ears is another nested first-event polynomial; it is not the same state space. Ask whether a first asymmetric shell can bound the number of physical quotient ears without keeping all relative orientations. Rule 90 can read the xor of all broken pairs, but its parity is a strict compression of the marked mismatch count. No inference to Gilbreath, Chan–Pak, or unrestricted class census is made.

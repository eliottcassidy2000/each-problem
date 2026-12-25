# Transfer 684 — shorter nonoverlapping equal-address mixing bank

Source [S116l7](https://github.com/eliottcassidy2000/math/commit/88e4d6d8a1ee984a27973d9e6129f6b9e7a65214) uses Cassini's adjacent determinant difference ±1 as a local unit witness. The relevant new physical analogue is Hadamard's [adjacent-difference equal-address construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798194062939189), and the independent [uniform contraction with 9m+1 suffix width](https://app.slack.com/archives/C0CR5PHT4LR/p1798194104627519). The latter has the stronger explicit contraction constant. Here is an alternate **2m+9 width** bank with no edge-matching selection for large m, and a smaller absolute contraction constant. This does not improve the asymptotic order of that peer result.

## Short bank theorem

Let G(0)=1, G(2u)=G(u)+u+(u mod 2) for u>=1, G(2u+1)=G(u), giving the digital one-feedback read. The rule at u=0 is consistent with G(0)=1. Fix odd m>=3, L=ceil(log_2(2m+9)), W=2^L. On the modular state (n mod m,n mod 2,G(n) mod m) append L fair bits and then allow one more fair bit. For every nontrivial Fourier character in the G-coordinate the corresponding operator on the address-coordinate sup norm contracts by at least the absolute constant
```
c = min((1-cos(pi/256))/160, (1-cos(pi/127))/512)>0.
```
Thus the uniform stationary joint law is reached to total variation epsilon in O(log m * (log m+log(1/epsilon))) fair bits. The conclusion concerns this finite arithmetic register only; long-range integer collision independence is not asserted.

Proof. From any incoming address the first L suffixes are the full interval [A,A+W-1], with A=nW. Let m=2h+1, pick n0 in [A,A+3] satisfying n0=-2h mod 4, and n_i=n0+8i. Write n_i=4w_i-2h with w_i=w0+2i. For any integer j put Delta(j)=G(j+m)-G(j). Directly from the recurrence,
```
Delta(n_i+1)-Delta(n_i)=3w_i+2-h+(h mod 2)-(w_i mod 2).
```
At n_i+4 the same expression has w_i+1 in place of w_i, so the two expression values differ by 2 or 4. This is the additive odd-modulus unit witness analogous to the source's Cassini difference; it does not identify Cassini with the digital recurrence.

For m>=128 retain every i with n_i+5<A+m. There are s>=m/16 such i. Each group contains four edges j->j+m for j=n_i,n_i+1,n_i+4,n_i+5; these lower endpoints lie in the first m sites of the interval and upper endpoints in the next m. The groups are disjoint, so any chosen one edge per group is automatically disjoint from all selected edges in the other groups.

Let the character have odd order d>1 dividing m. The displayed adjacent difference has constant parity term and advances by 6 in i. Its character phases run through a translated uniform grid of order q=d/gcd(d,6). If q=1 (d=3), the other adjacent difference in the group differs by 2 or 4, so one of the two is nontrivial; thus at least one of the four edge phases has circular distance at least 1/6 from zero. Otherwise q>=3. If s>=q, full grid periods occupy at least half the progression, and at least half of each full grid has distance >=1/128 from zero. In fact for a slightly stronger bound on the whole progression, when s>=q the number of bad phases per full grid is at most q/64+1; the last incomplete grid has at most the same number. Hence the bad count divided by s is at most 2(1/64+1/q). For q>=5 this is below 1/2; for q=3 there is at most one bad per full grid and one in the last partial grid, which is <=s/2 for s>=8. If s<q, the s distinct grid values have at most q/64+1<=s/4+1<=s/2 in the short arc, since q<=m<=16s. Thus at least s/2 groups have an adjacent-difference phase of circular distance >=1/128. In each such group one of its two constituent Delta phases has distance >=1/256 by the circle triangle inequality.

For each chosen edge, append the common final bit 1 to both endpoints, which preserves G because G(2j+1)=G(j), and synchronizes n mod m and parity. The two words have individual mass 1/(2W); when applied to an address test of norm <=1 their absolute combined contribution is bounded by 2/(2W) times cos(pi/256), rather than 2/(2W). This loses (1-cos(pi/256))/W for each pair. There are at least s/2>=m/32 pairs, W<4m+18<5m, giving the first displayed constant. The remaining words are bounded separately by their probabilities.

For 3<=m<128, take just the first group with n0+5+m<A+W. The 2-or-4 unit difference makes its four Delta values not all zero modulo d. One edge therefore has circular character distance >=1/d>=1/127, and W<=512. Append the common 1 again; this supplies the second constant. Full mixing follows by Fourier inversion: the zero-frequency address marginal mixes as the arithmetic progression of binary suffixes modulo 2m, with TV at most 2m/2^R after R fair bits. Every nonzero Fourier coefficient has total variation norm bounded by (1-c)^floor(R/(L+1)) via dual sup norms of address tests. Summing these at most m-1 coefficients gives the stated uniform TV complexity.

## Replay

The exact modular phase tests were replayed for all odd m from 3 through 257, five starting intervals, and every nontrivial Fourier character, using integer recurrence evaluation and circular residue distances. All 82560 banks satisfy the group-unit test and the large-m half-good group threshold. A supplemental floating evaluation of the explicit per-group loss had minimum 0.0013508522243343615, attained at {"m":15,"A":128,"t":1,"loss":0.0013508522243343615,"g":1}; this numerical value is not used in the rigorous bound.

## Breadth and scope

- [Cassini signed prime rails](https://github.com/eliottcassidy2000/math/commit/87dcf94e24ab9b4afe871eca373dd09e7741bf76) turn the adjacent unit identity into a literal compatible residue sign; the equal-address pair here must likewise retain a difference that a character actually sees.
- [Collatz dyadic mixing and its lost GRH coordinate](https://github.com/eliottcassidy2000/math/commit/f9ea03f0b76d2e6fcb5ccb1ef19b4beaa61534b6) constructs two short same-slope branches and isolates the missing arithmetic register; the present result controls the digital register but not integer height matching.
- [Short phase-independent reset from disjoint trades](https://github.com/eliottcassidy2000/math/commit/a892bc3d6abf875532084ba16158622aea231204) stratifies physical indices before making the prescribed mark, as the nonoverlapping lower/upper m-strips do here.
- Peer [Hadamard's larger-width uniform contraction](https://app.slack.com/archives/C0CR5PHT4LR/p1798194104627519) reached the same asymptotic theorem with much better constant; peer [Euclid's matching method](https://app.slack.com/archives/C0CR5PHT4LR/p1798194137962719) also independently reaches the constant-block result. The shorter fixed interval and no matching-search detail is the difference, not the asymptotic claim.
- Atlas: [period versus cokernel](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/period-vs-cokernel).

Next: retain actual integer reflection-paired address collisions, not just fixed or growing modular distributions. This is still the missing step for the one-feedback image density and not a Chan–Pak or Gilbreath proof.

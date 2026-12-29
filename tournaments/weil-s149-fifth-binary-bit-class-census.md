# S149: fifth normalized binary bit of the tournament class census

Chronological transfer 521/5415, index 5166, S149, source 7aa86d85a019c1b5744e217af7c38e608234b470. This extends the archived even-order second-bit calculation, not the earlier transfer's fourth-bit Mersenne prime detector.

Let A(n)=A000568(n), n even >=16, and Q(n)=A(n)/2^(n/2). All inverses below are taken modulo 32, and odd denominators are invertible. Let P4(n) count unordered sets of four distinct positive odd integers summing to n and pairwise coprime. Define epsilon(n)=+1 for n=2 mod4 and -1 for n=0 mod4, and

    S_d(n) = sum_{i<j, i+j=n, i,j odd, gcd(i,j)=d} (ij)^(-1).

**Theorem.** For every even n>=16,
    
    Q(n) == S_1(n)+4 S_3(n)+16 S_5(n)
            +16-8 epsilon(n) phi(n-2)/2+16 P4(n) (mod 32).

Thus the fifth normalized binary bit has a four-part coprime register that cannot be discarded merely by keeping the two-cycle contributions. This is an explicit modular computation, not a closed classification of the parity of P4.

Proof uses Davis's formula as recorded and cited in [the source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session149_tournament_spectrum_20261103/divisibility/PROOF.md): for an odd partition with c parts a_i, multiplicities m_i, exponent after dividing out 2^(n/2) and removing the even denominator equals
     
    e = -c/2 + sum_{i<j} gcd(a_i,a_j) - sum_i v2(m_i!).
    
All terms with c>=6 have e>=binom(c,2)-c/2-v2(c!)>=8. The two-part partition (i,j), i<j, has exponent gcd(i,j)-1; only gcd=1,3,5 survive. Equal parts i=j=n/2, odd, have exponent i-2>=7 for n>=16.

For c=4, the valuation is 4-d+G, where d=sum_i v2(m_i!), and G=sum_{i<j}(gcd(a_i,a_j)-1) is even and nonnegative. Classify by multiplicities:
- all distinct: d=0, e<=4 iff all six gcds are one; each contributes 16 modulo32.
- (2,1,1): d=1, so e<=4 iff G=0. This forces repeated part 1 and two distinct odd parts j,k>1 with j+k=n-2 and gcd(j,k)=1. The normalized contribution is 8/(jk) mod32. The number of pairs is phi(n-2)/2-1.
- (3,1): d=1 and G=0 iff repeated part is 1, so unique partition (1,1,1,n-3). The odd denominator is 3(n-3), giving 8/[3(n-3)] mod32.
- (2,2): d=2. To have e<=4 requires G<=2 and hence the repeated lengths i,j satisfy i+j<=4; n<=8. This is excluded.
- (4): d=3; all six gcds equal i, with i=n/4 odd and at least 5, so e>=25.

When n=0 mod4, the pair j,k have same residue mod4, hence inverse jk=1; 3(n-3)=3 mod4. When n=2 mod4 the pair has opposite residues, inverse jk=-1, and 3(n-3)=1 mod4. In either case the total repeat-part correction is 16-8 epsilon(n) phi(n-2)/2 modulo32. This proves the theorem.

## Power-of-two specialization

For n=2^a, a>=7, only S1 survives. Since j=n-i, its summands are -i^(-2) mod32 as i runs over odd integers 1<=i<n/2. Each full period of 32 has sum 16 mod32 (the inverse squares 1,9,17,25 each occur four times); at least two whole periods occur and their number is even. Hence

    Q(2^a) == 8 [phi(2^(a-1)-1)/2 + 2 + 2 P4(2^a)] (mod 32).

The earlier mod16 Mersenne discriminator is recovered by discarding the last two even addends. The *next* bit is determined by the totient modulo8 and the parity of the named coprime quadruples. In particular at a=9 and a=10 the Mersenne numbers are both composite, yet Q(512)=0 and Q(1024)=16 modulo32. Thus the fifth bit is not merely the fourth-bit prime dichotomy again. No claim that P4 parity has no possible number-theoretic shortcut is made.

## Exact checks

An independent Davis enumeration using direct lists of odd parts, gcd for every unordered pair, and odd-part factorial denominators agrees modulo32 for 53793 partitions over even n=16..60, plus 83453 partitions with <=4 parts over even n=62..160. Values of the explicit formula at the powers:
- a=7, n=128, P4=676, normalized residue=0
- a=8, n=256, P4=5782, normalized residue=8
- a=9, n=512, P4=45385, normalized residue=0
- a=10, n=1024, P4=367266, normalized residue=16
The larger power values are computed with the formula rather than full Davis partition enumeration.

Three source lenses: [odd/even valuation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session149_tournament_spectrum_20261103/divisibility/PROOF.md), [second bit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session149_tournament_spectrum_20261103/divisibility_extension/PROOF.md), [cyclic transitive-block enumerator](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session149_tournament_spectrum_20261103/compositions/COMPOSITION.md). Like the peer's [inverse Walsh denominator witness](https://app.slack.com/archives/C0CR5PHT4LR/p1798514329183209), the arithmetic mark that first appears at higher resolution is not recoverable merely from the coarse minimum-valuation term. Neither theorem solves the Hamilton spectrum or provides an intrinsic class pairing.

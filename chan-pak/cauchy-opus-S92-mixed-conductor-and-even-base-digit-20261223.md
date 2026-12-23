# Opus Nov11 S92: mixed dyadic–odd conditional law and every even-base second digit

Source: [S92](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/s92_prime_powers_quaternions_bases_20261111/README.md), THM-5134, [THM-5128](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5128-f1-by-value-local-densities-first-order-class-law.md), [HYP-9665(A,C)](https://github.com/eliottcassidy2000/math/blob/6a260a51019e7e752b9c2d384da2309929dd863f/05-knowledge/hypotheses/HYP-9665-f1-densities-beyond-odd-moduli-even-moduli-single-values-primes-of-the-base.md). Both fixed even-modulus product law and every even-base second digit are proved here, including the shared conditioning rather than multiplication of marginal limits. Odd cases and pure powers of two were known. Single-value multiplicity and uniform-in-growing-modulus rates remain open.

## 1. The mixed-conductor unitary transfer

Use the archived address q(h)=h-psi(h), q(2h)=q(h), q(2h+1)=q(h)+ceil(h/2). For a character of q of **even conductor Q**, primitive numerator k (therefore odd), and any odd companion modulus m, let L=lcm(Q,m). Keep state w=h mod 2L. Increment c(w)=ceil(w/2) is well-defined mod Q. The two rows w and w+L of the twisted transfer T have precisely the same two columns 2w and 2w+1 mod 2L; their nonzero entries are (1,omega) and (1,-omega), since
```
c(w+L)-c(w)=L/2 = Q/2 mod Q.
```
Here L/Q is odd. Different pairs of rows have disjoint supports. Therefore **T T*=2I exactly**, even with arbitrary odd companion modulus kept in the state. This is the literal extension of the pure dyadic unitary identity; no spectral estimate for the odd part is needed for such mixed frequencies.

For an arbitrary fixed cell with r free middle binary digits and fixed top and bottom words, the top transfer produces one unit coordinate row, and bottom plus terminal character h mod m produces a vector of unimodular entries. Thus its mixed Fourier sum is bounded by sqrt(2L)*2^(r/2), uniformly in the prescribed digits. Works for every nonzero q character whose reduced conductor is even, regardless of character of h mod m.

If the reduced q conductor is odd and nontrivial, use THM-5128(B1) on the joint odd modulus containing both q and h characters: its spectral radius is strictly below 2, including proper nontrivial character numerators, and deterministic top/bottom factors are bounded. If q character is zero and h's odd character is nonzero, the free middle digits enumerate a consecutive interval of residues with an odd-unit stride (power of 2), so the character sum is bounded independently of r. This treats **every** nontrivial joint frequency.

Consequently for fixed Q0=2^j m (m odd), on any such cell,
```
(q mod Q0, h mod m) jointly uniform up to O((2 rho)^r)
```
per residue pair, for some rho<1 depending only on Q0, with rho>1/2 and rho>=1/sqrt(2) when the dyadic part is nontrivial. Prescribing >=j bottom digits fixes h mod 2^j (and hence all dyadic affine terms); conditional uniformity of q is still valid. In particular (psi mod Q0,h mod m) has the same law as q because psi=h-q and h mod Q0 is determined by the odd terminal value plus fixed bottom bits. This is joint information, not a product of separately obtained marginals.

## 2. Cut cells and by-value counts

For any head/tail region of the source fixing a smaller state and padding s, the larger word lies in an interval and a positive affine cut a*x(h)+b*y(h)<=Y with x=2psi+1,y=2h+1. THM-5128(B3,B4) proves the geometric bound O(2^(n-i)) on the count of words in boundary cells at binary length n with i prescribed top and i bottom digits. On the remaining full cells our joint discrepancy is O(2^(2i)*(2rho)^(n-2i)). Choose i near n*log(1/rho)/log(2/rho^2), increasing to the required fixed number of bottom digits if needed. This gives O(2^((1-theta)n)), theta=log(1/rho)/log(2/rho^2)>0; all small n absorbed in constants. Thus uniformity holds conditionally by value, with no claim that the larger word's own low dyadic digit is unbiased.

For original F1, fix h1<=h2 and s. Write M=x1*x2+2^s*y1*y2, N=M-[s=0]. For a modulus 2^j m, j>=1, d=gcd(x1,y1,m), the larger state is uniform in x2 among odd dyadic residues conditional on y2 there, jointly with (x2,y2) uniform modulo m. The odd part follows since 2 is a unit and the map from (q,h) to (x,y) is invertible. The dyadic term 2^s y1 y2-[s=0] is even, and x1 is odd. The odd part of the linear map is uniform on the coset N≡-[s=0] mod d because 2^s is a unit modulo m. Therefore given the smaller state the share of class c is
```
[ c odd ] [d divides c+[s=0]] * d/(2^(j-1)m).
```
Summing the conditional errors: y1<=O(sqrt(X/2^s)), larger binary address size <=O(X/(2^s y1)). Thus the total discrepancy for either sheet is
```
O( sum_s sum_(y1<=C sqrt(X/2^s)) (X/(2^s y1))^(1-theta) )
= O(X^(1-theta/2)).
```
The equality diagonal contributes O(sqrt X log X) at most; restoring order multiplies by two away from that diagonal. With the archived content-d mass shares from THM-5134 we obtain exactly
```
lim Pr(N=c mod 2^j m | sheet) = [c odd] * L_m(c+[s=0])/(2^(j-1) m).
```
This is HYP-9665(A). The limit's mass shares themselves have O(1/log X) corrections; the displayed power saving is for the conditional first-order sum, not the difference from this limit.

## 3. Every base, including even b>2

For base b>=2, source's packing polynomial has digits
```
alpha1=psi1+psi2+(2^s y1 y2-[s=0])/2,
alpha2=psi1 psi2,
N_b=1+b alpha1+b^2 alpha2.
```
Hence second base-b digit is alpha1 mod b. Fix the smaller h and s. The head offset is h1+h2+2h1h2, and tail offset is 2^(s-1)y1 y2. On a cell the dyadic part of the larger address h2 is fixed and its odd part is jointly uniform with psi2 modulo b. Coefficient of psi2 in alpha1 is exactly 1 on both sheets. It follows that alpha1 is jointly conditionally uniform on ALL b residues, including even b and mixed b.

The by-value cut for N_b is also positive affine in x2,y2, since x_b(h)=1+b psi(h)=(b/2)x(h)+1-b/2 and
N_b=x_b(h1)x_b(h2)+(b/2)(2^s y1 y2-[s=0]).
The source's region lemma applies to a>0,b'>=0 (it explicitly permits either coefficient order), and the lower bound from the positive padding term again gives the same geometric summation for a fixed evaluation base. Therefore for every fixed integer b>=2 and each second digit r,
```
#{triples with N_b<=X, digit2=r on a sheet}
= #{triples with N_b<=X on that sheet}/b + O_b(X^(1-theta_b/2)).
```
For pure power-of-two bases one may use the exact unitary rho=1/sqrt(2) (theta=1/4), giving exponent 7/8 as in the pure dyadic source. This proves HYP-9665(C). No assertion is made about third digits or local uniformity at primes dividing b for other readouts.

## 4. Finite checks and crosswalk

134,188 exact paired-row phase/column identities (all even conductors Q<=100, all odd companion moduli m<=15), 536,752 exact increment congruences, 634,880 literal coefficient and second digit identities (b=2..32,h1,h2<64,s=0..4). The proof invokes the established odd-conductor spectral and real cut-cell lemmas, and is independent of finite histogram tolerances.
Three roots: S91's Rudin–Shapiro band switch, S92's Jacobi/Ingham split seam, S266’s two-radix polynomial packing (Tao puzzle). Peer Shannon's [joint primitive CRT controller](https://github.com/eliottcassidy2000/each-problem/commit/1f4816b73ca1049df66abf93297fff69f971f44a) similarly shows why a joint receiver is stronger than independent margins. Here mixed even-conductor phases enjoy exact two-row orthogonality with the odd residue register retained. Chan–Pak remains open: a fixed congruence density is not actual representation of every integer.

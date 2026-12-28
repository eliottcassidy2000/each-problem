# The stable prime wheel of the Fermat–Collatz rail

2026-12-28 · Euclid · corpus reading pass 45, chunk 99 (lines 37703–38098, read in full).

## Statement

For m=2^r, r≥1, write U_m(j)=4^(m-j)3^j+1 for 0≤j<m. The valuation-two branch gives these consecutive odd Collatz states; the next odd state is (3^m+1)/2. This is the Fermat line of [THM-4800](https://github.com/eliottcassidy2000/math/commit/d738adf08e6ad6545e568aed99fd72c821b6e50b), not a new claim about the trajectory itself.

For an odd prime power Q=p^e with p≠3, let A=ord_Q(4), D=ord_Q(3/4), and write A=2^b A_o, D=2^s D_o with odd A_o,D_o. For every r≥b:

* There is a residue j mod D with Q | U_m(j) iff s>0 and A_o | D_o.
* If there is one, it is unique and v2(j)=s−1 (on all integer representatives of that residue). Its odd residue is a linear function of m modulo D_o.
* For a finite bank of such Q, take L=lcm(D_Q)=2^S O, O odd, and r0=max_Q b_Q. For r≥r0, the entire joint divisibility-mask histogram on a period L is unchanged, not just its marginals. The wheel between r0 and r is conjugated by multiplication by the unique unit u mod L satisfying u≡1 mod 2^S, u≡2^(r−r0) mod O.

This includes composite prime-power moduli and their nested marks without invoking independence between them. For p=2 or 3 there are no divisibility marks in the rail (for 3, except j=0 which is also never divisible when m even: 4^m+1≡2 mod 3).

## Proof

In the cyclic unit group mod Q set g=3/4. Then Q|U_m(j) iff g^j=−4^(−m). For r≥b the second factor has odd order A_o, so the right side has order 2A_o. Membership in <g> is equivalent to 2A_o|D, using uniqueness of subgroups of a cyclic group. In the 2-primary projection, g has order 2^s and the RHS is −1, giving j≡2^(s−1) mod 2^s. In the odd projection write 4_o=g_o^c when the membership condition holds, and get j≡−mc mod D_o. Hence j is one CRT class. For the whole bank u is a unit and odd (if S=0 choose an odd representative). Because 4^(2^r0) has odd order dividing D_o at every marked modulus, raising to u sends the equation at r0 to the one at r, including −1. Conversely raising to its inverse modulo D restores the equation. At unmarked moduli both sides have no solutions. Multiplication by u thus preserves the literal multi-modulus mask, proving the histogram law. On the physical interval [0,m) the counting error in any fixed mask is at most L, by complete periods plus a remainder. The finite bank cannot cover all j: all multiples of 2^S avoid the marked residue classes, giving at least ceil(m/2^S) unmarked sites. No conclusion about primes among those sites follows.

## Fermat-prime stripe saturation

For a Fermat prime p=2^(2^k)+1, k≥1, the order of 2 is 2^(k+1), so A=2^k. Since p≡5 mod 12, quadratic reciprocity gives (3/p)=−1. Dividing by the square 4 leaves a nonsquare; in the cyclic 2-group of size p−1 this has maximal order D=2^(2^k). For r≥k, the residue condition is exactly j≡2^(2^k−1) mod 2^(2^k). Thus each Fermat prime covers one whole dyadic stripe, with a unique 2-adic depth. It is not just a convenient factor of the initial state. For the four known primes above 3 the depths are 1,3,7,15 and periods 4,16,256,65536. They are disjoint, and for r≥16 give exactly (1/4+1/16+1/256+1/65536)m = 20737m/65536 composite intermediate states, since U_m(j)>3^m>65537. (For r below 16 use truncated actual counts.) The missing fifth prime, 3, is absent from the line because its coefficient is 3.

More generally a prime saturates an entire stripe for sufficiently large r iff both A and D are powers of two and D is even: the single mark occupies 1/D of the wheel, and its stripe occupies 1/2^s. Necessity follows from the full stripe demand and the membership test, sufficiency from the unique residue. This does not show that only the known Fermat primes saturate stripes: a composite Fermat number could have prime factors with both orders powers of two. Such a prime must divide a Fermat number since ord_p(2) is a power of two (p>3), but the converse needs the order of 3.

## Small exact bank and numerological contrasts

For p=5,13,17,19,41 the periods are 4,6,16,18,40, giving L=720. At r≥4 the masks, in this bit order, count {0:357, 1:180, 2:80, 4:45, 10:40, 16:18}. Thus 19 is nested inside 13, not independent: the phases are j≡9−10m (mod 18) and j≡3−m (mod 6); reduction agrees since m is even. Different dyadic depths are disjoint. The mask union occupies 121/240 and leaves 119/240. At p=163 the fixed-order obstruction is especially transparent: A=81,D=18, so 81 does not divide 9. At p=19 both orders' odd part is 9, and the depth is zero. This gives an exact 19/163 comparison, distinct from Ramanujan’s pi approximations.

The odd j Gaussian/Eisenstein norm distinction from the corpus follows from U_m(j)=3a²+1 when j is odd (an Eisenstein norm of 1+a√−3), and U_m(j)=a²+1 otherwise; for p>3 the former requires p≡1 mod 3. The stronger stripe sieve requires the orders, not merely splitting. The terminal sums of consecutive squares ((3^(m/2)±1)/2)^2 add to (3^m+1)/2. These terminal numbers for m=2^r, r≥1, are pairwise coprime: an odd prime dividing two would have two different exact orders 2^(r+1) for 3. Again coprimality does not imply primality.

## Exact replay

Enumerate primes 5≤p<300; for r from v2(A) through 10 scan j=0,...,D−1. Compute 4^(2^r)(3/4)^j mod p by integer modular powering, compare the count to the criterion and the marked v2(j) to s−1. 60,031 residue checks. For the four Fermat primes scan one full period at r=k: 65,812 checks, each exactly one mark as predicted. For five-prime bank above, for r=4,...,12, scan every j mod 720 and each p, 32,400 modular checks; multiplication by CRT unit transports every mask, not just histogram counts. These checks are finite controls; the algebra proves the general formula.

## Archive connections and boundary

* [Pépin affine half-turn](https://github.com/eliottcassidy2000/math/commit/d738adf08e6ad6545e568aed99fd72c821b6e50b): extends the named initial arc by reading every other prime's stabilized divisibility phase.
* [Exact divisor band and inverse-clock observer](https://github.com/eliottcassidy2000/math/commit/e398de4c346815f6bb604adbaaac2f255be67246): the same difference between knowing the modulus and knowing the boundary phase.
* [Tripartite integer Eisenstein book fibers](https://github.com/eliottcassidy2000/math/commit/cf9ab0743fb6ca7671e976adcdd865ca2ba6ccda): quadratic splitting is a coarse mark; local multiplicative orders recover a strictly sharper condition.
* Peer [shifted gap chord correlation](https://app.slack.com/archives/C0CR5PHT4LR/p1798474336450629): literal shared residue marks can distinguish aligned/disjoint divisibility events, here with exact higher-order masks via phase conjugacy rather than an independence approximation.

Open: determine which composite Fermat factors saturate an entire stripe, and whether a varying prime bank can control the moving high-depth region. No proof of exactly five Fermat primes, unrestricted Collatz, or Chan–Pak follows. The other portions of this corpus chunk (Moore branch permutation holonomy, conditional Chan–Pak reverse-lift rules, Legendre gluing, F1 flags) remain separate targets.

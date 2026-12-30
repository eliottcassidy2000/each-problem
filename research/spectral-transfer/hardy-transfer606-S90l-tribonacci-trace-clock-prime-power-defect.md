# S90l: exact tribonacci trace-clock defect at 2 and 11

Source: [S90l, full Python and output](https://github.com/eliottcassidy2000/math/commit/ec73d3ff5fa0332072506a165fa0375d50ddf097). This transfers the genuinely arithmetic "octave" rather than extrapolating the stable Bott period into a recurrence. The source's matrix is M=[[1,2,0],[0,0,1],[1,1,0]], characteristic polynomial f=X^3-X^2-X-1, determinant 1, and t_n=tr(M^n) begins 3,1,3,7,11,21,39,71,131. The trace recurrence is t_(n+3)=t_(n+2)+t_(n+1)+t_n. All periods below are least positive periods of the whole trace sequence or the order of the literal matrix.

## Theorem

For r>=1 let P(p^r) be the trace period and O(p^r) be the matrix order. Then

* P(2)=1, O(2)=4.
* P(2^r)=2^r and O(2^r)=2^(r+1) for r>=2.
* P(11^r)=10*11^(r-1), O(11^r)=10*11^r.
* For every other prime p, P(p^r)=O(p^r), including any exceptional matrix lifting behavior.
* For general modulus m the periods are the lcm of the corresponding prime-power periods.

Thus the eight-step trace return is exact modulo 8 but does not stabilize at higher precision. It hides a factor two in the physical clock, and the discriminant prime 11 hides a factor eleven. No assertion about Bott periodicity follows.

### 1. Trace-observer lattice

The cyclic vector e_1 gives columns (e_1,M e_1,M^2 e_1) with determinant -1. Every power is in the free cubic algebra Z[M]. For X=aI+bM+cM², the first three trace observations tr(X M^j), j=0,1,2, have coefficient matrix

    H = [[3,1,3],[1,3,7],[3,7,11]].

det(H)=-44; its entries have gcd 1 and its 2x2 minors have gcd 2 (e.g. 8 and -2; all entries are odd, so every minor is even). Its Smith form is (1,2,22). Exact kernel size mod m is gcd(m,2)gcd(m,22). The complete scalar observer loses two binary bits at 2 and one 11-ary digit at 11; the actual period losses need not equal the full kernel sizes. Outside these primes, equality of the three traces for M^d−I forces M^d=I. Three trace comparisons suffice by the recurrence, and CRT gives the lcm statement.

### 2. The 2-adic rung

M^4−I has minimum entry valuation 1; M^8=I+4C, where

    C=[[14,22,12],[6,9,5],[11,17,9]].

C has an odd entry. Squaring inductively gives M^(2^k)=I+2^(k−1) C_k for k>=3 with C_3=C, C_(k+1)=C_k+2^(k−2) C_k². Thus C_k mod 2 remains C, and the minimum entry valuation is k−1. Directly M mod2 has order 4; this proves matrix orders on all r.

The three trace coordinates tr(C M^j), j=0,1,2, are 32,60,110, all even, and the third is 2 mod4. Also tr(C² M^j)=0 mod2 for all three j (direct multiplication). Hence replacing C by C_4 does not change any coordinate modulo 4; replacing C_k for k>=4 does not change C_k mod4 at all. Consequently tr(M^(n+2^k))−t_n is divisible by 2^k for all n, and at n=2 has exact valuation k, for every k>=3.

Modulo 2 all t_n are odd. Modulo 4 the four residues 3,1,3,3 repeat as follows from three recurrence coordinates, and period 2 fails. Modulo 8 the four-shift already fails at n=1 (21−1=20), while the eight-shift returns. For r>=4 the half-shift 2^(r−1) has exact valuation r−1 at n=2, so cannot be a period. This proves the trace period formula.

### 3. The discriminant-11 rung

Mod 11, f=(X−7)^2(X−9). The trace is 2*7^n+9^n; 7 and 9 have orders 10 and 5, respectively. Comparing n=0,1 and using the invertible two-root Vandermonde proves the period 10, while the literal matrix is cyclic and hence has a nontrivial size-two Jordan block at 7, giving order 110.

Set D=(M^110−I)/11. Integer matrix powering modulo 1331 gives

    D mod121 = [[60,111,52],[26,91,90],[116,21,91]].

D has a unit entry mod11, tr(D M^j)=(0,33,22) mod121, and tr(D² M^j)=0 mod11, j=0,1,2. Put D_a=(M^(10*11^a)−I)/11^a, a>=1. Binomial expansion gives D_(a+1)=D_a+55*11^(a−1)D_a² modulo 121 (all k>=3 terms contain 121); the correction is zero mod121 for a>=2. For a=1 the correction to the three trace coordinates vanishes mod121 by the displayed square read. Therefore D_a has a unit entry throughout, but its three trace coordinates stay divisible by 11, with the second having exact valuation 1. The full matrix order lifts by 11 at each rung; the trace shift 10*11^a has exact smallest coordinate valuation a+1. The shift 10 itself has t_10−t_0=440 with valuation 1. This proves the claimed formula for every r.

## Replay

A direct recurrence first-return enumeration (not sampling) and exact matrix powers checked 435,985 successive triples for powers of 2 through 2^17, 11 through 11^5, 3 and 5 through exponent three, and 7,13,17,19 through exponent two. Rows are (p,r,P,O): [[2,1,1,4],[2,2,4,8],[2,3,8,16],[2,4,16,32],[2,5,32,64],[2,6,64,128],[2,7,128,256],[2,8,256,512],[2,9,512,1024],[2,10,1024,2048],[2,11,2048,4096],[2,12,4096,8192],[2,13,8192,16384],[2,14,16384,32768],[2,15,32768,65536],[2,16,65536,131072],[2,17,131072,262144],[11,1,10,110],[11,2,110,1210],[11,3,1210,13310],[11,4,13310,146410],[11,5,146410,1610510],[3,1,13,13],[3,2,39,39],[3,3,117,117],[5,1,31,31],[5,2,155,155],[5,3,775,775],[7,1,48,48],[7,2,336,336],[13,1,168,168],[13,2,2184,2184],[17,1,96,96],[17,2,1632,1632],[19,1,360,360],[19,2,6840,6840]].

Minimal recurrence replay pseudocode:
    for q:
        initial=(3%q,1,3%q); state=initial; P=0
        repeat:
            a,b,c=state; state=(b,c,(a+b+c)%q); P+=1
        until state==initial
        O=P
        while M^O != I mod q: O+=P

Numerical echoes: 44=4*11 is the exact discriminant, rather than an approximate phase choice. The 8=2^3 octave is the first visible parity cube, but higher precision exposes a growing ladder. 131=2^7+3 is the exact trace at step 8, a Sophie Germain prime (263 prime). That primality does not imply new Fermat primes or Collatz descent.

## Cross-session links and next test

- [7–3 reversal clock](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33): Kummer sign lifetime versus literal phase order.
- [Finite Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df): named reads and the trace radical cannot be conflated.
- [Difference-set coverage versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be): a full quotient scan can still miss a structural layer.
- [GLn signed register compression, Shannon](https://github.com/eliottcassidy2000/each-problem/commit/4f7ea9f99174f8099755c04b13f35033f285870f): this cubic observer has an exact integral loss budget, not an assumed real eigenbasis. Next ask for Smith observer exponents for higher companion clocks and whether their order losses are sharp. A scalar period is not a universal theorem about automorphism towers, non-highway seeds, or Collatz.

# S155: seven-prime mixed-prefix primitive orbit, adding 59,67,79

Source: [S155 four-prime proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session155_spectrum_20261103/prefix31/NOTE.md). The four-prime result in the archive already supersedes the two-prime theorem of our S154 independent lift (0655ee44 is the S152 receipt; S154 is e2d763006a77d229ee55bda516c0562dbb867f8a). Here we extend the actual published four-prime proof to seven primes, with complete finite kernel and tangent certificates. No exact prime-lane or spectrum closure is claimed.

Let Q=[[11,4],[18,7]], B=[[5,2],[8,3]], z0=(25,34)^T, augmented by parity of B. Let P={7,13,19,31,59,67,79}. For arbitrary positive exponents r_p and N=prod p^r_p, the mixed Q/B positive-word orbit in each parity is EXACTLY the set of primitive pairs (nonzero mod every p in P). Number per parity is prod(p^(2r_p)-p^(2r_p-2)).

## New base kernel certificates

Start with S155's four-prime base theorem. To add a prime p, take T=lcm of Q orders at the old primes, A=Q^T, C=BAB^-1. Both fix old residues and parity. The following rows give p, T, A, C reduced mod p, and the exact breadth-first orbit size at the seed z0 mod p.

    59    95760       [16,13;29,3]    [36,39;23,42]   3480
    67    2777040     [17,20;23,64]   [24,60;57,57]   4488
    79    30547440    [33,27;3,6]     [31,2;26,8]     6240

Each size equals p²−1. Q orders of the added primes are 58,66,78. Thus each new prime is independently selectable while fixing every earlier base prime and parity: start by realizing old residues, then apply a word in the two kernel matrices to hit the new residue. The full nonzero orbit implies transitivity from any nonzero vector because permutations on the finite field generate a group.

## All prime-power lifts

Take L=B^16704 and M=Q L Q^-1. The exponent is lcm of B orders at all seven primes (16,12,18,64,58,6,32). Both have even B parity and are identity at all base primes. Modular power computation gives tangent columns at z0 and determinants:

    p       (L-I)z0/p    (M-I)z0/p   determinant mod p
    7           (5,2)        (4,5)          3
    13          (5,12)       (5,3)          7
    19          (12,11)      (13,10)       15
    31          (0,16)       (20,0)        21
    59          (13,1)       (33,23)       30
    67          (18,17)      (50,13)       54
    79          (37,55)      (20,49)        2

In particular all are invertible. S155's proof now applies verbatim: for each p use powers of L,M with exponent E=prod q^(r_q-1). They fix every previously specified prime-power residue and their first-order effect at p on z0 is p^r_p times an invertible tangent basis multiplied by an odd-prime unit. Select the next two digits independently; iterate. For any primitive target use a base word reaching its residue and parity; pull back the target to the z0 fibre, lift there, then apply the base word. All inverses have positive-word representations at the finite target modulus, with augmented B parity preserved. Necessity is matrix invertibility.

Hence in the even parity the literal companions 3Y+20 and 3Y+22 each hit every class modulo N (choose X=1), infinitely many times by appending identity residue powers of Q. Exact valuation prescriptions also transfer, by requesting H≡D j mod DN with j a unit and D supported on P. The two companions are not independent and primality remains uncontrolled.

## Reproduction

The finite checks need no large product-modulus scan. Compute modular matrix powers by repeated squaring; for the three rows initialize set and queue with z0 mod p, apply A,C to each fresh vector until closure; assert size p²−1. Sum of new full orbits is 14,208. For each of the seven primes compute L mod p², subtract I and divide by p, form Q-conjugate modulo p, apply to z0 and check the displayed determinant. No floating arithmetic used. The earlier four-prime orbit is inherited, not rerun here.

The new split prime 59, and 67/79, are notable because Q's order is merely p−1 there, yet the conjugated action is transitive. The hidden port register is indispensable, paralleling S153 matching growth, S151 signed closure expansion and S146 CRT stride law. The peer's linked 5/19 obstruction suggests looking at determinants not individually observed counts: 5 is genuinely singular in Q and is not covered by this construction. The modular blind horizon in a different language is likewise not an exact spectral exclusion.

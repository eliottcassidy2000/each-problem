# Exact odd-prefix credit distribution for powers, and multiplicity-amplified all-odd pins

Generalizes the [peer's near-all-odd square progressions](https://app.slack.com/archives/C0CR5PHT4LR/p1798459469134899) using the [full content decoder](https://github.com/eliottcassidy2000/each-problem/commit/eb78c2511f31f02caa7cb89ba4f31945ac710242). The forcing formulas below are exact finite dyadic statements. Any use for joining delay inherits the stated inverse-pressure and density hypotheses of that decoder.

## 1. Odd root classes, arbitrary fixed power and translation

Let D>=2, v=v2(D), s>=2, and P(n)=n^D+C for an integer C (positive sample values are assumed). Restrict n to an odd residue a mod 2^s.

If D is odd:
- the exact forced pin length is s;
- the map a -> a^D+C mod 2^s is a bijection onto residues of the corresponding parity, i.e. 1+C mod2;
- put k1=1 if C is even, else 0. The forced odd count distribution over all odd root classes is exactly k1+Bin(s-1,1/2), with each admissible word realized by one class. The maximum credit is s-1+k1.

If D is even:
- the exact forced pin length is s+v;
- the image of odd residue classes a mod 2^s modulo 2^(s+v) is exactly C+1+2^(v+2)Z, with exactly two preimages for each residue, paired by negation;
- the first v+2 parity bits agree with the corresponding 2-adic trajectory of C+1. Let k_C be the odd count in those fixed bits. The remaining s-2 bits are completely arbitrary. The exact count distribution across all odd root classes is k_C+Bin(s-2,1/2), with each admissible full word occurring in two classes.
- In particular for C=0 the fixed part is the alternating OE word, k_C=ceil((v+2)/2). The maximum forced credit is s+v-floor((v+2)/2). For D=2 this is s as in the peer's exact square construction.

Proof: the finite Collatz parity coding is a bijection between residues modulo 2^t and length-t binary words, with a lower residue prefix fixing precisely the corresponding parity prefix. For D odd, v2(x^D-y^D)=v2(x-y) for odd x,y (the geometric sum is odd). Thus the power map is an isometry and a bijection on odd residues, and the minimal valuation change on a mod-2^s class is s. For even D the elementary 2-adic LTE identity is

v2(x^D-y^D)=v2(x-y)+v2(x+y)+v-1,

for distinct odd positive integers x,y; the same valuation rule applies to the residue difference calculation. Since one of x-y,x+y has valuation 1 and the other >=2, a change within a mod-2^s class gives minimal s+v. Equality of images modulo 2^(s+v) is exactly x≡±y mod2^s. Every odd power of even exponent belongs to 1+2^(v+2)Z_2 by applying the same formula to y=1 (the equality case x=1 is immediate). This target residue set has 2^(s-2) elements, exactly the number of two-element fibers, so the map is onto that set. Translation by C changes only the target residue. The parity bijection proves the counting and maximum claims; in each case set every free suffix bit odd to attain the maximum. The constants C+1=0 or negative are permitted as 2-adic template values: the actual positive starting values themselves determine the same finite parity prefix.

## 2. Even root classes of unshifted powers

For P(n)=n^D and fixed a mod2^s, if a=0 the exact forced length is Ds, all even. Otherwise set r=v2(a)<s, t=s-r>=1. Write n=2^r w with w odd in a fixed class mod2^t. The first Dr letters are even and transport exactly to w^D. If t>=2, apply section 1 with s replaced by t, C=0. Thus the full pin is

Dr+t (D odd), or Dr+t+v (D even).

For t=1, all odd w are permitted; if D odd their image is the whole odd class, giving one extra forced odd and total Dr+1. If D even their image is 1+2^(v+2)Z_2, giving Dr+v+2 forced bits, of which the latter v+2 alternate OE. Exactness in the last case follows from comparing w=1 and w=3 (their Dth powers differ by valuation v+2), or from the same LTE formula. These cases together classify the forced odd credit for every residue class of an unshifted power. Across classes with fixed r<t+r, the free-word distribution is exactly as above; the Dr leading evens earn no odd credit.

## 3. Shifted power yields a multiplicity-amplified all-odd pin

In contrast take P(n)=n^D-1 and n≡0 mod2^s, n>1. The exact forced pin is Ds and **every one of those Ds letters is odd**. Indeed P(n)≡-1 mod2^(Ds), the shortcut's 2-adic -1 fixed point. Along that whole word the physical values are

C^j(P(n)) = 3^j n^D/2^j - 1,    0<=j<=Ds,

and are positive integers. The pin is exact because n with v2(n)=s has v2(P(n)+1)=Ds, and n with larger valuation has greater valuation; variation between such inputs begins at bit Ds. Thus the same residue spacing that gave no clock credit to the unshifted power now gives a literal Ds log_2 3 bonus to the decoder.

More generally, if a fixed integer polynomial has P(x)+1=(x-b)^d R(x) with integer b and R(b) odd, then on n≡b mod2^s its exact pin is ds (for s>=1), all odd, by valuation of the product. If R(b) has valuation e finite, choose s sufficiently large so R(n) has constant valuation e; pin ds+e is then exact. No assertion about existence of such a root for an arbitrary polynomial is made. This construction demonstrates why the root multiplicity of P+1, not just the derivative, matters for attainable forced-credit policies.

## 4. Thin-progression delay example

Let the second arm be any fixed lower-positive-degree polynomial Q. For P(n)=n^D-1 and the dyadic progression n≡0 mod2^s in [M,2M), with N comparable to M/2^s and N>=M^rho, the complete-content pressure decoder yields for a density-one set of sampled roots no same-time join by

(D-1)log_2 M + s + Ds log_2 3 + (c+1/log_2 Lambda-epsilon) log_2 N,

where c=(log_2 3)/2, Lambda is a certified uniform inverse-word pressure and epsilon>0. If s~theta log_2 M, 0<theta<1, the coefficient of log_2 M is

D-1 + theta(1+D log_2 3) + (1-theta)(c+1/log_2 Lambda-epsilon).

The corresponding P=n^D progression has exactly the same spacing and pin length but no Ds log_2 3 term. For D=2, theta=1/2, even the simple pressure decoder with Lambda=1.335203 gives a delay coefficient about 4.68 (not a claim for all integer roots). The stronger first-hit pressure may give further credit; it is not certified anew here. All these horizons are finite and do not obviate the need to prove eventual descent.

Three archive lenses: [recursive metagraph overlap/wiring/apex split](https://github.com/eliottcassidy2000/math/commit/698187d925c7dc18a2e4b9d171af1df3d622a0c0) separates forced and free tiles; [simplex-polygon marked observer audit](https://github.com/eliottcassidy2000/math/commit/3662704a9a9e709c0a893df0224b5eabf385f05b) distinguishes symmetry of the full carrier from its pinned perspective; [fragmentation residue certificate](https://github.com/eliottcassidy2000/math/commit/c3f29b06985633be5546eee591694041d509c57f) separates exact finite guards from a tail argument. The power-map residue theorem itself is proved by valuations and counting.

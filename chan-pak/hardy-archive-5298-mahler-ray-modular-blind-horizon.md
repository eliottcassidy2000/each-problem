# S249: exact modular blind horizon of the certified dyadic ray language

Source [S249 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/sequence_gf_20261110/SYNTHESIS.md), rays/PROOF.md; THM-5126 certifies the actual 65 lines with odd part <=129, exceptions 7 and21. The arithmetic Mahler language is historical. This note computes its exact modular invisibility of the omitted base points.

Let C be odd, T_C={1+c 2^s: 1<=c<=C odd, s>=1}, remove a finite set of omitted pairs. For N=1+c0 2^s0 with c0 in [1,C] odd and its pair removed, assume no other omission at exponent s0 among the C-lane odds. A modulus M=2^a m, m odd, separates N from T_C minus omissions iff
- a>s0;
- there is no odd c in [1,C] other than c0 congruent to c0 mod D=M/2^s0.

Proof: when a<=s0, choose c=c0 and s=s0+j ord_m(2) for sufficiently large j (ord_1=1); both the 2-adic and odd congruences hold, and only finitely many s are removed. When a>s0, the valuation of N-1 forces any congruent ray point to have exactly exponent s0. Divide the congruence by 2^s0. Now D is positive even, so the only candidates are c0+jD within the allowed interval; omission removes precisely j=0. That proves the criterion.

Thus the smallest arbitrary positive modular separator is exactly
```
M_min = 2^s0 (max(c0-1,C-c0)+2).
```
Indeed max is even, and every smaller positive even D has another candidate in the farther direction. The least dyadic precision is s0 + ceil(log2(max(c0-1,C-c0)+2)) bits.
For C=129:
- missing 7=1+3*2: least separator 256 (8 binary bits);
- missing 21=1+5*4: least separator 504=8*63; least pure dyadic separator 512 (9 binary bits).
The same modulus504 separates BOTH; none smaller can separate21. All smaller moduli admit explicit positive witnesses in the actual certified 65-ray family. At large odd modulus alone there is still no separator: the original line eventually returns to the required residue. This is a concrete obstruction to treating finite-modulus rejection as a proxy for absolute placement. These are least separators for the DECLARED ray language, not the whole Hamilton spectrum.

## General finite source and mixed clocks
For an arbitrary missing integer N>1, set s=v2(N-1), c odd. If a>s the exact test is membership of c mod (M/2^s) among the source lanes that actually contain exponent s. If a<=s, allowed exponents satisfy x>=a; for each lane choose its finite onset and test the orbit of 2 on the odd factor m (including any common gcd with lane label). This gives a terminating membership criterion with no arbitrary truncation of the infinite tail. The closure of the ray family in the relative 2-adic topology on positive integers adds at most1: any positive N>1 outside the set is separated by eventually forcing its finite exponent s and its actual lane label. This contrasts the odd-modulus closure, which can retain omitted roots of present rays forever.

## Controls
Direct finite-cycle iteration per lane and M=2..1024 for the two distinguished missing targets confirms first separators 256,504 respectively. Cycle state includes exponent up to 3 to ensure both early omissions are handled; subsequent repeats suffice. The proof above is unbounded and also handles arbitrary C and finite per-exponent catalogs. No prime search or new physical witnesses were needed beyond source THM-5126.

## Dictionary
S239's normalized precision cutoff separates which symmetry strata survive in finite bits; this is a different exact horizon for actual value support. S241's half-period covariance retains the common exponent, while the present odd-prime orbit can fake a forbidden root indefinitely. S227's physical dyadic read twins and S247's charge-slice Smith loss similarly distinguish a finite observer from full reconstruction. Euler's S328 64 formal state alternatives are not a 65-lane bijection. Klein S306's quotient descent has a comparable difference between finite marginal and absolute object, and Kaczynski S77's height-based ternary decision keeps the absolute coordinate missing in a modular test. No unrestricted Chan-Pak claim.

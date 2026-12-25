# Chan–Pak palindrome dial: binary place values for both odd registers

25 Dec 2026. Strengthens the [amortized middle bank](https://github.com/eliottcassidy2000/each-problem/commit/e367725f128ebe3a1decaaa7706b3c7d0b02ad07) using Hadamard's [palindrome macro identities](https://app.slack.com/archives/C0CR5PHT4LR/p1798230383115739). The result replaces BOTH linear-length odd steering and linear packet selection by O(log m) macro packets. It does not remove the phase period ord_m(2).

For M=2^k m, odd m, k≥2, let d=gcd(m,3), L=ceil(log2(m/d)). At a common even palindrome length with phase 2^ℓ=1 mod m, use A_j=Z^j O Z^(D0−j−1) as in Hadamard, with D0 a multiple of ord_m2 and ≥j+k+1. All preserve the two dyadic registers. In odd-register coordinates their displacement and shear are
v_j=2^j+2^(-j−1),    p→p+v_j,    f→f−2^(j+1)p+c_j.
Let N=Z^D0. For any odd-register p, N has zero p displacement (since 2^D0=1 mod m); at p=0 it is neutral on f. When 3|m, even palindromes imply p=0 mod3 and N is neutral mod3 on f at all states used below.

## 1. Binary p steering

Compare equal-width packets A_(j+1) N and A_j A_j. Their p displacement difference is
v_(j+1)−2v_j = −3·2^(-j−2).
Using j=0,...,L−1, choose either member of each pair. The sum of these differences is a fixed unit times 3 times all binary numbers 0,...,2^L−1, so it covers the subgroup d Z/m. For d=3 the incoming palindrome p is already in that subgroup; for d=1 it is the whole register. The common baseline displacement also belongs to the subgroup. Thus any desired p in this subgroup can be reached at common width with 2L macros. The f value is allowed to change.

## 2. Binary f steering with identical p

Let U_j=A0 A_j and V_j=A_j A0. They have identical p displacement, while f(V_j)−f(U_j)=2^j−2^(-j)=d_j (sign convention can be reversed without affecting the method). Form equal-width blocks
V_(j+1) U_j U_j    versus    U_(j+1) V_j V_j.
All pair boundaries are equal in p on both alternatives, so f differences add exactly: d_(j+1)−2d_j=3·2^(-j−1). Taking j=0,...,L−1 again covers all of d Z/m through binary choice, with 6L macros. The overall p displacement of this bank is fixed in advance, so §1 steers to its negative before running the bank, rather than paying a reset afterward.

## 3. The missing mod-three digit without long phase excursions

If 3|m, all A_j preserve p=0 mod3 and add 2 mod3 to f, independently of j. Directly from the source's symmetric wrapper formulas: Z before O has p even and divisible by 3, hence no change mod3; O adds 1 to f since the even-length power 2^ℓ equals 1 mod3, and the first trailing Z adds 1 because p is odd, then later Z's are neutral. The zero macro N does not change f mod3. 
There is a displacement identity
2v_(j+2)−5v_(j+1)+2v_j=0
since the sequence 2^j+2^(-j−1) obeys that second-order recurrence. In particular compare five A1 macros with A2 A2 A0 A0 N. Both have the same p displacement, and the latter has one fewer O, giving f difference ±2 mod3. Two selectable such blocks cover all three f residues mod3 at equal width, while the p displacement remains fixed. Place these after §1 and before §2. The p target in §1 absorbs the two blocks' known displacement as well. Once their two choices set the required residue mod3, §2 fills its entire coset while preserving it. No special j of order 3^(v3(m)−1) is needed. Every alternative has the same physical width, and the affine f updates have coefficient 1 in f, so subsequent choices never erase earlier differences.

## Width and scope

Take D0 the least positive multiple of ord_m2 ≥ k+L+3 (max j≤L or 2), hence D0=O(ord_m2+k+log m). There are 8L+10 macros at most (if d=1 omit the ten mod-three macros). The initial dyadic bank and phase adjustment take O(k2^k+ord_m2) wraps. Doubling the wrap count to get bit length changes only a constant. The common palindrome width improves to
O(k2^k + (ord_m2+k+log m)(1+log m)).
For m=1 the odd stages are unnecessary. Even for m with large 3-adic valuation no extra O(m) loop is needed. This preserves p≡0 mod M and every compatible odd F(p) residue at common width, using only the source's exact wrapper transitions. The remaining obstacles to O(log M) are phase-period padding and the dyadic bank. This is a structural improvement to the fixed-modulus absolute-height compiler; no exact unrestricted Chan–Pak theorem follows.

## Independent replay and contemporaneous improvement
For m in {3,5,7,9,11,15,21,27,35,81,105,127,243}, replayed exact source Z,O wrapper updates modulo m, with parity of p kept independently, all starting p in dZ/m and all output f residues: 43,589 input/output cases. Every bank ends at p=0 and covers the entire f register. Hadamard independently reached the same binary packet identities and [proved a linear dyadic bank with literal F replays](https://app.slack.com/archives/C0CR5PHT4LR/p1798230751502359), bringing total width to O(k+(k+ord_m(2)+log m)(1+log m)). Our fixed ten-macro missing-trit switch avoids his optional return loops. No claim of priority over the simultaneous discovery.

# Sixth-skew coefficient, signed penalty and all-precision cycle-support filtration

Transfer 853, manifest index 85. Read the actual [opus S29 commit and regression code](https://github.com/eliottcassidy2000/math/commit/e61d9b7a97490e84fd485a6014d5c40eaf3322e2). The source finds the w_2 formula at n=9 by 25-sample regression; its proposed penalty fit omits c_3. The exact transform in [852](https://github.com/eliottcassidy2000/proven-conjectures/commit/6dcab7e6a6121f500df7a23bdcd5e3dc1de909f3) gives an all-order theorem and a corrected penalty.

## General sixth-skew coefficient

Use the source normalization S=A-(J-I)/2, W(r) weighted Hamilton path polynomial. Write J_2=2c_3, J_4=2c_5+4b_33, J_6=2c_7+4b_35+8a_3 (pairs or triples must be physically vertex-disjoint, each directed cycle occurrence counted). For n>=7 put q=n-6. Then
```
[r^(n-7)] W(r) =
 - n! [17q/20160 + q(q-1)/1440 + binom(q,3)/1728]
 + J_2 (n-2)! [q/120 + binom(q,2)/144]
 - J_4 (n-4)! q/12
 + J_6 (n-6)!.
```
At odd n this is the trace coefficient as in S27. Proof: by the exact deficit transform each J_d multiplies (n-d)! [z^(n-d)] G(z)^q, with G=2 tanh(z/2)=z-z³/12+z⁵/120-17z⁷/20160+.... Extract the terms of excess degrees 6,4,2,0 respectively. The linear/cross and triple terms give the displayed factors. No regression or assumption of independence between motifs is needed. In particular at n=9 this is exactly
```
w_2=462c_3-60c_5-120b_33+12c_7+24b_35+48a_3-2640.
```

## Corrected exact penalty

Let H=W(1/2). For each odd n, put tau_m=m![z^m]2 tanh(z/2), i.e. the signed, half-normalized Hamilton permanent of the transitive m-board. The exact all-order penalty is
```
H-W(0)=sum_d (1-tau_(n-d)) J_d.
```
Indeed at r=1/2 every transitive coefficient evaluation is 1, and at r=0 only the indicated G coefficient remains. In order nine the transitive values tau_1,tau_3,tau_5,tau_7,tau_9 are 1,-1/2,1,-17/4,31. Thus
```
H-W(0) = -30 + (21/2)c_3 + 3c_7 + 6b_35 + 12a_3.
```
The c_5 and disjoint-three-pair terms vanish exactly (tau_5=1), and so does the spanning nine-cycle contribution (tau_1=1). S29's omitted c_3 cannot in general be dropped, even though it is fixed within the regular score class. Also the penalty need not be positive: transitive n=9 gives -30. More generally it need not have constant sign because tangent coefficients alternate; no use of the word "penalty" as an inequality is justified. Both displayed n=9 formulas were independently checked by exact sign-skew polynomial subset DP against a DFS enumeration of named simple cycles and disjoint packs on 100 deterministic boards. In that normalization coefficient w_2 is multiplied by 64 and the penalty by 256; all integer comparisons agree. The chosen masks are floor((492876203j+39587) mod 2^36), j=0..99, lex upper-pair bit1 forward.

## All precisions, not just mod16, mod32 or mod64

In the SIGN normalization L=2A-(J-I) and W_s(r)=2^(n-1)W(r/2), the exact all-order identity from 852 simplifies to
```
W_s,T,n(r)=sum_(pack C) 2^|support C| W_s,trans,n-d(C)(r).
```
Because the source cycle weight is 2^p and the conversion of the transitive n-d polynomial supplies 2^d, the exponent is exactly d+p=total occupied sites. Thus for EVERY k>=1 the complete integer coefficient profile modulo 2^k is obtained from only the packs on fewer than k physical vertices. This gives all-precision scalar laws with no Pfaffian support-bound fitting. In particular, omitting nonexistent small-order terms,
```
mod 16 or 32: W_s = W_s,trans,n + 8 c_3 W_s,trans,n-2
mod 64: add 32 c_5 W_s,trans,n-4
mod 128: add 64 b_33 W_s,trans,n-4
mod 256: add 128 c_7 W_s,trans,n-6
mod 512: add 256 b_35 W_s,trans,n-6
mod 1024: add 512(c_9 W_s,trans,n-8 + a_3 W_s,trans,n-6).
```
These are exact truncations, not claims that every additionally retained term is nonzero modulo that modulus at every n. They confirm Ramanujan and Heraclitus's independent Pfaffian-ratio congruences through mod64 while replacing the entire sequence of scalar congruences by a single support rule. The corresponding individual Pfaffian-bank laws retain other marks (strong four-cards), which can cancel in the ratio; we do not derive all-precision Pfaffian-bank congruences here.

Three archive lenses: [support-complement overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114). Littlewood's [negative-OCF involutive deletion read](https://github.com/eliottcassidy2000/proven-conjectures/commit/6abff6cff0906341a5e76220bf11dee32ada2b21) and Shannon's [joint endpoint coefficient](https://github.com/eliottcassidy2000/each-problem/commit/8ac2d2f1b17fdca0233ad9f2668d311ae114e75f) preserve separate information beyond the scalar deficit register. Here the correction hierarchy at all 2-adic precisions is solved; no deterministic negative-OCF sign law, global Chan-Pak or Collatz result follows.

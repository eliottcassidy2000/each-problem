# Transfer 627 — exact dyadic binades of all positive quadratic units of norm ±1

Historical [S116h6](https://github.com/eliottcassidy2000/math/commit/aa45aa11b0e5714313816dd48625fc6582bf803c) contrasts base-independent rapidity with numerical commas, including phi^3/4. The derivative normalization is Q'(0)=2, not a binary artifact; the pole coefficient of arctanh is 1/2, not 1. The printed continued-fraction recursion in the archive also initializes its numerators and denominators incorrectly. Here is an all-exponent algebraic correction, not a bounded decimal comparison.

Let e=±1, a a positive integer (a>=3 for e=+1), beta=(a+sqrt(a^2-4e))/2>1 and beta'=e/beta. Let L_n=beta^n+(beta')^n, so L_0=2, L_1=a, L_{n+1}=aL_n-eL_{n-1}. These are positive integers. For n>=1:

**Valuation theorem.**
- If a is even, v2(L_n)=v2(a) for odd n and 1 for even n.
- If a is odd, v2(L_n)=0 when 3 does not divide n. Otherwise v2(L_n)=2 when e=-1 and n odd, and 1 in all other cases.

Proof. For even a, induction modulo 2a gives L_odd congruent to a and L_{2j} congruent to 2(-e)^j. The former fixes the exact 2-adic valuation and the latter is 2 mod 4. For odd a, the recurrence modulo 2 cycles 0,1,1, so an even trace occurs exactly when 3|n. Write n=3^s k with 3 not dividing k. Use L_{3h}=L_h(L_h^2-3e^h). At the first tripling L_h is odd, and its square is 1 mod 8, so the second factor is 4 mod 8 if e^h=-1 and -2 mod 8 otherwise. Later triplings have even L_h and an odd second factor. Parity is unchanged by tripling, completing the proof.

**Power-of-two classification.** Among n>=1, L_n is a power of two exactly for n=1 and a a power of two, together with (e,a,n)=(-1,1,3), where L_3=4. (Here 1=2^0.) For even a and odd n>=3, L_n>a>=2^v2(a), so the trace cannot be a power of two. For even n>=2, L_n>2 and v2=1. For odd a, all odd traces at n>=2 exceed 1 and all even traces are divisible by at most 4. The traces strictly increase from n=1 onward: for e=-1 this follows from the positive recurrence, and for e=+1 from beta^n+beta^-n increasing. At a=1,e=-1, L_2=3,L_3=4,L_4=7; for every other permitted odd a, L_2=a^2-2e>=7. These facts exhaust the cases.

**Exact leading binary exponent.** Put b=bitlength(L_n)-1. Then
 floor(log_2 beta^n)=b-1[e^n=+1 and L_n=2^b].
Indeed beta^n=L_n-e^n beta^-n, and 0<beta^-n<1. Two distinct integer boundaries are at least one apart, so only a literal equality with the lower dyadic boundary can change the binade. In particular, for every n>=2 the integer recurrence reads the correct binade without an algebraic approximation, because the only higher dyadic trace is the golden n=3 with negative conjugate. For golden beta=phi, the formula works without exception for n>=1. More generally, the *whole integer part* of beta^n is L_n-1[e^n=+1]. This does not conflate the integer part with the full real mantissa.

**Absolute comma fence.** If m>v2(L_n), the signed integer offset L_n-2^m has magnitude at least 2^v2(L_n). Hence
 |beta^n-2^m| >= 2^v2(L_n)-beta^-n.
For the golden unit and n divisible by 3, this gives the two different lower fences 4-phi^-n for odd n and 2-phi^-n for even n, once m clears the corresponding low-bit depth. For n>=4 and every m>=0 the weaker lower bound 1-phi^-n follows immediately from the power-of-two classification. This is an absolute gap fence, not a constant relative comma: division by 2^m still decays with scale. Incommensurability follows also by taking norms if beta^n=2^m for positive m,n: the left norm is ±1, the right is 2^(2m).

## Exact replay
35,640 pairs of trace and exponent across e=-1,a=1..100 and e=+1,a=3..100, n=1..180; all valuation and dyadic classifications pass. 71,280 exact algebraic comparisons verify the predicted binade. No floating point logarithm is required. At a boundary T, compare beta^n=(L+sqrt(L^2-4e^n))/2 to T by a signed integer-square comparison, first checking whether 2T<=L.

```js
for(let e of [-1,1])for(let a=e===-1?1:3;a<=100;a++){
 let A=BigInt(a),u=2n,v=A;
 for(let n=1;n<=180;n++){
  let L=v,l=L,h=0;while(l%2n===0n){l/=2n;h++}
  let ah=0,z=A;while(z%2n===0n){z/=2n;ah++}
  let expected=a%2===0?(n%2===0?1:ah):
    n%3!==0?0:e===-1&&n%2===1?2:1;
  if(h!==expected)throw Error("valuation");
  let power=(n===1&&(A&(A-1n))===0n)||e===-1&&a===1&&n===3;
  if((l===1n)!==power)throw Error("classification");
  let eps=e===1||n%2===0?1n:-1n;
  let k=L.toString(2).length-1-(eps===1n&&l===1n?1:0);
  let d=L*L-4n*eps;
  const ge=t=>2n*t<=L||d>=(2n*t-L)**2n;
  if(!ge(1n<<BigInt(k))||ge(1n<<BigInt(k+1)))throw Error("binade");
  [u,v]=[v,A*v-BigInt(e)*u];
 }
}
```

## Archive and peer lenses
- [Sliding Lucas valuation runs](https://github.com/eliottcassidy2000/math/commit/02f18a3ae2cafc2d4c1cc8d00b938e89d25d2cd2) keeps each interval's own exact valuation screen. Here the trace of every power carries its own parity depth; they must not be merged into one valuation.
- [Musical resonance of class-density modes](https://github.com/eliottcassidy2000/math/commit/efc2cd56fd754d150c45cf6d68bd8fc711615644) suggests comparing integer clock boundaries rather than idealized beat ratios. A quadratic unit admits a trace certificate, whereas the ordinary Collatz affine accumulation does not reduce to this recurrence.
- [Unrestricted quadratic norm shells](https://github.com/eliottcassidy2000/math/commit/7a0c06e8101d8c8a96f105cac205f938a0ee929d) uses a norm as a true lattice register, not merely a scalar closeness: here the norm contributes the exact conjugate correction.
- [Peer directional 8000-step synchronization](https://github.com/eliottcassidy2000/each-problem/commit/f0138c684f6b31ca782488886ccd4a370801604a) uses an explicit finite valley to exclude unequal clocks under the stated directional hypothesis; the absolute comma fence here is an algebraic counterpart and must not be mistaken for arbitrary integer Collatz descent.

Atlas search for "Lucas golden comma" across each-problem, abstract-structures, translations, numerology returned no direct matches. Scope: exact dyadic register for the specified quadratic units, not a general transcendental-base approximation theorem, not a proof of Gilbreath or Collatz.

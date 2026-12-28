# Compensated prime sum-product switches: parity dichotomy and a uniform conditional family

Corpus pass 56, chunk 62. The source's first-four-primes switch (3,5)↔(2,7), with sums 8,9 and products 15,14, is the h=1 case of a larger exact classification. The single scalar a+b+ab is multiplication after translating both inputs by one; here we keep the two coordinates as well.

For h≥1 call two disjoint unordered pairs of distinct primes a compensated h-switch if their sums differ by h and products by −h. Every such quartet, in increasing order, has the form

(a, a+r, a+s, a+r+s+h), 0<r<s,

with the two pairs the outer and inner entries. The outer sum is higher, and compensating the product difference gives

**rs=h(a+1).**

Proof: the other two pairings of the four ordered integers increase both sum and product, so only the outer/inner pairing works. If the outer sum were smaller, the outer product would necessarily be smaller as well (a·d < a(b+c−a)<bc), contradicting the switch. Write the inner entries a+r,a+s, then the required sum difference fixes d=a+r+s+h, and product difference is rs−ah. Conversely these equations plus primality are sufficient.

## Odd h: exact finite divisor bank, including prime step uniqueness

Opposite sum parities require the quartet to contain 2, so a=2. Hence r,s are odd and rs=3h. All compensated switches for fixed odd h are given exactly by the divisors r<s of 3h, with the four literal primality tests. In particular there are none beyond the finite bank size floor(τ(3h)/2), and h=1 yields the unique quartet 2,3,5,7.

For odd prime h>3 the only possible pairs (r,s) are (1,3h) and (3,h). The latter cannot work: if h≡1 mod3 then h+2 is divisible by 3, while if h≡2 mod3 then 2h+5 is divisible by 3; these numbers exceed 3. At h=3 the only distinct candidate is r=1,s=9, giving d=15, also impossible. Thus an odd prime step h produces at most one quartet, namely

**(2,3,3h+2,4h+3), iff both latter numbers are prime.**

For example h=5 yields {2,3,17,23} and h=7 yields {2,3,23,31}. The prime step parameter together with its last two endpoints is a three-linear-form prime tuple. The forms h,3h+2,4h+3 are admissible: at 2 select odd h, at 3 select either nonzero residue, at p≥5 at most three residues are forbidden. Dickson's conjecture therefore predicts infinitely many odd prime shifts having exactly one compensated quartet.

## Even h: an admissible four-linear-form construction for every fixed h

No quartet of even step contains 2, by the same parity check. Take r=3h and s=2t, t>3h/2. Then a=rs/h−1=6t−1, and the entire quartet is

**6t−1, 6t+3h−1, 8t−1, 8t+4h−1.**

Their order is as required, and the two pairs compensate exactly by h. The four linear forms are admissible for every even h: mod2 all are odd; mod3 the first two are −1 and the last two forbid at most two residues; for p≥5 each nonconstant form forbids at most one residue and none can be identically zero (a prime dividing 6 or8 cannot divide the associated constant which is −1 modulo that prime, since 6,8 have only prime factors 2,3 and p≥5). Their leading coefficients are positive and the forms are distinct for every fixed h>0. Thus under Dickson's conjecture there are infinitely many t for every even h with all four entries prime. Contrast this with the unconditional finiteness for each odd h.

For h=2 another simple subfamily takes r=4, s=2t, giving 4t−1,4t+3,6t−1,6t+5. The four forms are admissible by choosing t≡0 or2 mod3, and all primes ≥5 exclude at most four residues. This is a separate linear prime tuple; it is not a proof of simultaneous primality. The fixed-even-step infinitude remains a genuine unresolved number-theoretic question.

**Consequences for the combined arithmetic operation.** In both cases the two pairs have equal (sum+product), equivalently equal shifted product (a+1)(d+1)=(a+r+1)(a+s+1). For even h the constructive family corresponds to a marked rectangular factorization with shifted corner coordinates 3·2t,3·(2t+h),4·2t,4·(2t+h). It gives an explicit conditional infinite source of those arithmetic collisions, not a theorem that their scalar outputs are tournament Hamilton counts. For h odd, exact finiteness derives from the forced factor 2, not from Catalan.

Three archive lenses: [original prime-quartet switch](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/hyperelliptic_kernel_catalan_20261129/ADDITIVE.md), [arithmetic graph growth](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session259_arithmetic_graph_growth_20261111/SYNTHESIS.md), and [Chan–Pak wedge double](https://github.com/eliottcassidy2000/math/blob/main/research/chan-pak-wedge-double.md). The peer's four-term prime tetrahedral chart invokes Bunyakovsky for one cubic; here the conditional hypothesis is simultaneous prime values of distinct linear forms. The mechanisms differ. No proof of Dickson, unrestricted Chan–Pak, or the source's broader Schanuel-based extrapolation is asserted.

## Replay: 291 odd divisor candidates and 1,300 local admissibility checks

```js
let checks=0,odd=[];
function prime(x){if(x<2)return false;for(let d=2;d*d<=x;d++)if(x%d===0)return false;return true}
for(let h=1;h<=199;h+=2){
 let n=3*h;for(let r=1;r*r<n;r++)if(n%r===0){
  let s=n/r;if([2,2+r,2+s,2+r+s+h].every(prime))odd.push([h,r,s]);checks++;
 }
}
let adm=0;
for(let h=2;h<=100;h+=2)for(let p=2;p<=101;p++)if(prime(p)){
 let good=0;
 for(let t=0;t<p;t++)if([6*t-1,6*t+3*h-1,8*t-1,8*t+4*h-1].every(v=>v%p!==0))good++;
 if(!good)throw Error("inadmissible");adm++;
}
console.log(checks,adm,odd.length); //291 1300 55
```

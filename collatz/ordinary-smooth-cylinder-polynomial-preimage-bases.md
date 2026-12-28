# Every 2,3-smooth arithmetic cylinder has polynomially many actual Collatz preimages

2026-12-28; corpus C044 (lines 17201–17600). The 27-type progression suggests asking for a quantitative inverse basis rather than mere universal reachability. This strengthens the [near-critical lower envelope](https://github.com/eliottcassidy2000/each-problem/commit/4f521d75a98907d7302ed4c07df5049bb79d7555) using [Euler's sharp cost-seven finalizer](https://app.slack.com/archives/C0CR5PHT4LR/p1798476196395089).

## All-unit repayment: exact threshold 13

Use the odd inverse x=(2^e y−1)/3, where e>=1. For two inverses with exponents e,c−e>0, initial terminal y and final oldest source x satisfy
    2^c y = 2^(c−e)+3+9x.
Both inverse operations are integral with intermediate odd 3-unit iff the right residue mod 9 is met. To make x itself a 3-unit, require
    2^c y−2^(c−e)−3 ≡ 9 or 18 (mod 27).
For a given unit terminal y mod 9, exactly one e residue mod 6 satisfies the mod-9 condition. As e moves by 6, the forbidden lift mod 27 rotates through three distinct residues (2 has order 18 mod 27). With no representatives there are no successful y lifts, with one representative two of the three lifts succeed, and with at least two representatives all three succeed. Consequently for total cost c the exact number of successful terminal unit classes mod 27 is

    2(c−1)      for 2<=c<=7,
    c+5         for 7<=c<=13,
    18          for c>=13.

Every integer representative follows the same legality conditions, and the inverse sources are positive odd integers. Thus 13 is the sharp universal two-step payment when **both** sources must be units. This accounts for the six extra units beyond the ordinary finalizer: a second representative for each named mod-9 class avoids one forbidden lift.

## Quantitative inverse bases

For every positive odd 3-unit terminal y, let E>=61. Instead of stopping the 48-exponent renewable menu upon reaching E−54, stop at E−60. All leaf depths d lie between E−60 and E−13. Now pay c=E−d by the just-proved all-unit two-step lemma. Distinct terminal words with equal total cost E give distinct actual sources, as in the previous proof. Their number is at least

    (49140720/172294550)*(10000/7501)^(E−60).

All resulting sources u are odd positive 3-units and u<=2^E y. For 2^r sources the sufficient E is ceil(2.410537989r+64.363).

Let A={n0+2^a*3^b*t : t>=0}, where n0>=1 and a,b>=0 are arbitrary fixed integers. Under the ordinary shortcut T(n)=n/2 if n even and (3n+1)/2 if odd, the first a parity bits are identical throughout A. Let s count the odd bits and z0=T^a(n0). The exact landing set is

    T^a(A) = { z0+3^(b+s)*t : t>=0 }.

For *any* unit source u above, choose e>0 so that

    2^e u ≡ 3z0+1 mod 3^(b+s+1).

Because 2 generates the units mod 3^(b+s+1), the solution is one full exponent class modulo P=2*3^(b+s). Choose e within a period starting at B=ceil(log2(3z0+1))+1. Then z=(2^e u−1)/3 is odd, z>=z0 and in the landing progression. Its accelerated forward image is exactly u: 3z+1=2^e u, with u odd. The unique n in A landing at z satisfies n=n0+2^a(z−z0)/3^s. All distinct u have distinct z, since the actual accelerated forward map has a single output. Thus they have distinct n.

With C_A=n0+2^(a+B+P), these n obey n<=C_A*2^E*y. Put α=log2(10000/7501)=0.41484515276287476... . Taking E=floor(log2(X/(C_A*y))) yields for X>=2^61*C_A*y

    # { n in A, n<=X : actual forward trajectory meets y }
       >= (49140720/172294550)*(10000/7501)^(-61)*(X/(C_A*y))^α.

So **every arithmetic progression of 2,3-smooth modulus contains polynomially many actual sources of every positive odd unit terminal**, with a universal exponent >0.4148. Its implicit constant is small and depends on the progression. No probabilistic inference about a typical trajectory occurs.

Corollary: if there is any divergent orbit, every such progression contains polynomially many counterexamples (select a unit member of that orbit). Conversely, proving convergence for every integer in any one such progression is equivalent to the original conjecture. This generalizes the concrete 27 cylinder without claiming that its fixed initial descent solves the later landing problem. The same argument also applies to a nontrivial cycle, by targeting an odd unit member. No statement for arbitrary nonsmooth moduli is established.

## Small exact replay for the sharp local law

```js
for(let c=2;c<=16;c++){
 let got=0;
 for(let y=1;y<27;y++)if(y%3){
  let ok=false;
  for(let e=1;e<c;e++){
   let r=((2**c*y-3-2**(c-e))%27+27)%27;
   if(r===9||r===18)ok=true;
  }
  got+=Number(ok);
 }
 const want=c<=7?2*(c-1):Math.min(c+5,18);
 if(got!==want)throw Error(c);
}
```

## Archive cross-links

* [Binding-scale sheet reductions](https://github.com/eliottcassidy2000/math/commit/ccc3eba11aa4aaa158f9dce26881df1fb7a1ed27): all-unit coverage is a named residue-sheet condition; the dropped nonunit is a real constraint rather than a global count.
* [Kershner/Eisenstein metric mismatch](https://github.com/eliottcassidy2000/math/commit/8ad759c3a796619ec80c715a17b09a2d4447fc6d): the inverse tree's reachability and a forward-height descent condition are distinct objective functions, even sharing arithmetic geometry.
* [Mersenne factors in the cycle partition](https://github.com/eliottcassidy2000/math/commit/8f1dd304f7c8920f0d10551d9f9af4d0db988c3f): supports the Mersenne-entry family as a useful marked witness but not as a proof of uniform descent.

The peer's [rooted forest pairing](https://app.slack.com/archives/C0CR5PHT4LR/p1798476082314349) distinguishes integral marked information from its coarse quotient. Here the analogous extra named lift mod 27 is provably indispensable: cost 7 covers mod 9 but not all mod-27 unit classes. This is a bridge of proof architecture, not an identification of the two objects.

Next: control the cost of reaching a *moving* cylinder, where a,b grow with X, or improve the exponential bridge tariff 2*3^(b+s) using multiple inverses. That is separate from the fixed-cylinder density theorem.

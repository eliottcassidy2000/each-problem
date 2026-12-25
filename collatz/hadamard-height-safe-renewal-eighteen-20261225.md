# Height-safe same-tail renewal: entire eighteen-step bank

2026-12-25 UTC. Extends [the same-tail rail](https://github.com/eliottcassidy2000/each-problem/commit/ae0e637d53a054dffd7e16a324a08c8c04f5a706) and the peer's eight-step tagged bank (Slack 1798156980.500909, corrected multiplier 1798156991.509269). This is an ordinary positive-integer smaller-seed certificate, not a proof of Collatz.

Write E(x)=x/2 on even x and O(x)=(3x+1)/2 on odd x. For n=2^a u−1 with a≥3 and u odd, impose 3^(a−1)u=8y+1. Then O^a EOE on n ends at 9y+1; O^(a−2) EOE on the smaller positive seed (n−3)/4 ends at y. The identity holds literally with the prescribed parities (3^a u=24y+3, 3^(a−2)u≡3 mod8).

For the next h steps the central slope relative to n is 3^(a+1+k)/2^(a+3+h), where k is central odd count. A guarded first join has strictly larger than one slope at every prefix, so no prior direct descent is possible (all forward affine intercepts nonnegative). The preceding O^a EOE also has slopes >1 for a≥3. If the two actual values agree and rival odd count l=k+2, their y-affine slopes agree. Thus equality at a representative is equality on its entire dyadic residue class. Each next pair of parities is fixed by y mod2^h; this proves the first-hit cylinder criterion.

For every address y modulo 2^18, retain the earliest equal-slope join and the smallest a≥3 passing all central slope tests. Exact histogram by required a:
```json
{"8":4112,"9":6438,"10":11245,"11":1835,"12":2461,"13":2290,"14":1933,"15":1247,"16":1011,"17":698,"18":500,"19":183,"20":74,"21":43,"22":6,"24":3}
```
First-hit depth histogram (before guard):
```json
{"5":8192,"6":4096,"7":4096,"8":3072,"9":2048,"10":1792,"11":1664,"12":1536,"13":1472,"14":1376,"15":1288,"16":1200,"17":1148,"18":1099}
```
Total 34079/262144. At a=10 exactly 21795 qualify, vs 18/256 in the eight-step bank. For each y residue and fixed a≥A, the relation 3^(a−1)u=8y+1 selects precisely one odd u residue mod 2^(h+3) with h=18. The density amongst all positive integers is 2^(-a-h-3). Summing geometrically for a≥A gives 2^(-A-h-2). Distinct a's have disjoint valuations v2(n+1); distinct y addresses at a fixed a are disjoint. The union therefore has exact density **697490419/17592186044416 = 0.000039647740038617485**, more than five times the original density 2^-17. No assumption that these cylinders are disjoint from other published certificates is made.

Reproduce using exact integer slopes (all x,z operations in this bounded replay are below 2^53):
```js
const H=18,N=2**H,hist={};
for(let y=0;y<N;y++){
 let x=9*y+1,z=y,k=0,l=0,A=3;
 for(let h=1;h<=H;h++){
  let b=x%2,c=z%2;x=(b?3*x+1:x)/2;z=(c?3*z+1:z)/2;k+=b;l+=c;
  while(3n**BigInt(A+1+k)<=2n**BigInt(A+3+h))A++;
  if(x===z&&l===k+2){hist[A]=(hist[A]||0)+1;break}
 }
}
console.log(hist);
```
The least hit and least ascent threshold are different statistics; this bank reads both. A later accidental intersection with unequal slopes is not taken as a residue-wide hit. The guard is sufficient rather than necessary for actual height. A limiting guarded-hit probability and a universal first join remain open.

Archive lenses: [structured low-return crossings](https://github.com/eliottcassidy2000/math/commit/50dbb0f30d4da82dfd9509ae1e7fc220b97915eb), [first-descent renewal](https://github.com/eliottcassidy2000/math/commit/267b0a6733e6667c87683d678969346e3429093f), [odd-site versus block costs](https://github.com/eliottcassidy2000/math/commit/5a1af430e062ab19c0c552b82d657339de012798).

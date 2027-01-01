# S116c2: precise superparticular ratios in the ideal hydrogen spectrum

Source: [actual S116c2 archive](https://github.com/eliottcassidy2000/math/commit/e42af4005fbb58add8b2bc4e0f9649350f5c87c4), including hook-K.tex. The claim that the Lyman and Balmer transitions literally have frequency ratios 2:1 and 3:2 does not follow: the physical Bohr/Rydberg frequency is proportional to m^(-2)-n^(-2), not n/m. See [NIST's ideal Bohr levels](https://physics.nist.gov/Pubs/AtSpec/node13.html) and [NIST wavenumber formula](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nbsspecialpublication343.pdf#page=92). This note concerns that ideal nonrelativistic formula only; actual fine structure, Lamb shifts, etc. need separate physics.

## 1. Exact fixed-series superparticular classification

Fix lower principal level m>=1. Let f_m(n)=1/m²-1/n² for n>m. For adjacent upper levels n,n+1, the ratio f_m(n+1)/f_m(n)>1 is superparticular, i.e. (c+1)/c for an integer c>=1, exactly when

    m divides n(n+1), and 2n+1 divides 4m²-1.

Proof: the ratio is A/B with A=n²((n+1)²-m²), B=(n+1)²(n²-m²), and A-B=m²(2n+1). Superparticular iff A-B divides B. Mod 2n+1, n+1 is a unit, and 4(n²-m²) is equivalent to 1-4m². Thus the second divisibility is necessary and sufficient for that factor. It also forces gcd(m,2n+1)=1. Divisibility by m² then reduces to m² dividing n²(n+1)², precisely the first condition. The exact output is c=B/[m²(2n+1)].

Equivalently enumerate odd positive divisors e of 4m²-1 with e<2m-1 and e²=1 mod 4m. Set n=((4m²-1)/e-1)/2. Indeed d=2n+1 divides 4m²-1, and d²=1 mod4m is exactly m|n(n+1). Since de=4m²-1=-1 mod4m, both have the same square-root-of-unity condition. The bound e<2m-1 is precisely n>m.

Hence:
- Lyman m=1: no superparticular ratio of adjacent lines.
- Every m>=2: e=1 always gives n=2m²-1 and c=4m²(m²-1). For Balmer m=2 the ratio is 49/48, not 3/2. For Paschen m=3 it is 289/288; these refer to upper levels n,n+1 in that series.
- Number of ratios at fixed m is <=2^omega(m)-1, because the square roots of 1 mod4m descend in pairs to exactly 2^omega(m) residue classes mod2m, and e=2m-1 is excluded. This is a small named CRT/divisor bank.
- For every prime-power m>=2, the e=1 solution is the only one. In fact m|n(n+1) forces n=0 or -1 mod m, hence d=+/-1 mod2m and likewise e. Only e=1 can lie in the allowed interval.

Nonuniqueness nevertheless occurs for infinitely many composite m. Let t>=4 be even and m=t(t²-2)/2, e=t²-1. Then e>1, e<2m-1, 4m²=t²(t²-2)²=1 mod e, and e²-1=t²(t²-2)=2tm is divisible by 4m. Thus e is a second valid divisor. For example m=28, e=15 gives n=104 and c=675, alongside the universal e=1 solution n=1567. Among m<=250 the only lower levels with extra solutions are 28,102,248; the first extra case by lower-level index is 676/675 at m=28. All 252 pairs in the bank replay exactly.

## 2. Consecutive neighboring-level transitions

For the four successive levels n,n+1,n+2, compare the two transition frequencies g_n=(2n+1)/[n²(n+1)²], g_(n+1). Their ratio is (2n+1)(n+2)²/[(2n+3)n²]. The difference of numerator and denominator is 2(3n²+6n+2). This NEVER divides (2n+3)n². If n is odd the numerator difference is even and denominator odd. If n is even, Q=3(n+1)²-1 has v2=1, gcd(Q,n) divides 2, and gcd(Q,2n+3)=1 (since 4Q=3(2n+2)²-4=-1 mod 2n+3). Divisibility would force Q to be a power of two, hence 2, impossible for n>=2. The exact reduced ratio has numerator-minus-denominator equal to 2Q for odd n and Q/2 for even n (gcd is 1 or 4 respectively). Thus the consecutive cross-series frequency ratio is never superparticular.

## Exact replay (BigInt)
```js
let count=0, multi=[];
for(let mi=1;mi<=250;mi++){
 let m=BigInt(mi), D=4n*m*m-1n, sols=[];
 for(let e=1n;e<2n*m-1n;e+=2n)if(D%e===0n&&(e*e-1n)%(4n*m)===0n){
  let n=(D/e-1n)/2n;
  if(n<=m||n*(n+1n)%m)throw Error("bad");
  let B=(n+1n)**2n*(n*n-m*m), diff=m*m*(2n*n+1n);
  if(B%diff)throw Error("nonintegral");
  sols.push([e,n,B/diff].map(String));
 }
 count+=sols.length;if(sols.length>1)multi.push([mi,sols]);
}
console.log(count,multi); // 252, extra levels 28, 102, 248
```

Archive lenses: [crossed CRT masks](https://github.com/eliottcassidy2000/math/commit/2304e93ba5c855c90909514783450a1ae24f28d0), [marked Bezout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). This corrects the numerological resonance through literal arithmetic and separates the actual ideal line ratios from the level labels. It neither proves a new spectroscopy law for corrected energies nor a tournament Hamilton count restriction.

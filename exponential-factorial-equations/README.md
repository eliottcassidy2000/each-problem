# Exponential-factorial crossings: exact valuation reduction and the unique 1024 identity

**Target and status.** The positive-integer equation x^y=y^(x+1)+(x+2)! is solved here unconditionally: (2,10) is its unique solution. The wider family x^y=y^(x+b−1)+(x+b)! is reduced to at most one base x per b, and completely checked for 1≤b≤1024. The binary equation 2^y=y^k+b! has an effective finite y-bound for every fixed k; k=1..30 are fully classified. The unrestricted two-parameter family remains open here.

Transfer910/5413, index646, [Kind-Pasteur 2026-03-20 S11](https://github.com/eliottcassidy2000/math/commit/40b68c2cef59a9a801794486a029324b4af9d072). Its commit announced uniqueness as proved, but the supplied search has only x<20,y<200. This note closes the exact all-order equation with elementary p-adic valuations. It also checks the wider factorial-gap claim using a provable finite bound, not the original b and y caps.

## 1. A general power-of-two rigidity theorem

Let b≥1 and let n=x+b. Consider
```
x^y = y^(n−1) + n!,  x,y positive integers.
```
If a solution exists then
```
x=2^a, n=2^j, 1≤a<j,
b=2^j−2^a, y≡10 (mod12).
```
**Proof.** The case x=1 is impossible. Pair factors i and n+1−i of n!: each pair has product at least n>x. If n is odd, the middle factor (n+1)/2 exceeds √x. Hence n!>x^(n/2), and x^y>n! forces y>n/2.

Suppose an odd prime p divides x. Then p≤n and reduction of the equation modp forces p|y. But v_p(n!)≤(n−1)/(p−1)≤(n−1)/2<y. Also v_p(y^(n−1))≥n−1. Since the two RHS valuations are unequal, their sum has valuation v_p(n!), strictly less than y≤v_p(x^y), contradiction. Thus x is a power of two.

For x=2^a, x^y>n! forces a y>v₂(n!). Reduction mod2 forces y even. Therefore the two RHS valuations must be equal, since otherwise their sum has valuation at most v₂(n!). Legendre's formula yields
```
(n−1)v₂(y)=v₂(n!)=n−s₂(n)≤n−1.
```
Equality implies v₂(y)=1 and s₂(n)=1, namely n=2^j. As n>x, j>a. In particular n≥4; reducing mod3 now gives y≡1 mod3 since y is even, x^y≡1, n−1 is odd, and n!≡0. Together these congruences give y≡10 mod12. QED.

For b=2, the only power difference is 4−2. We are reduced to x=2,y≡10 mod12 and 2^y=y³+24. The value y=10 works. For every integer y≥10, (y+1)^3+24<2(y³+24) (e.g. 2y³−(y+1)^3+24>0). Thus exponential doubling outruns the entire RHS strictly from the next step onward. No second y exists. This is a complete elementary proof of the source's uniqueness assertion, not a finite search.

## 2. Effective broader family and a local prime sieve

For each fixed b, the power-of-two difference has at most one candidate: a=v₂(b) must be ≥1, and b/2^a+1 must be a power of two. This is not by itself a sufficient condition. For that one base choose Y≥2(n−1)+1 with x^Y>Y^(n−1)+n!, e.g. repeatedly double Y until the strict integer inequality holds. At all y≥Y the RHS increases by a factor <2, since (1+1/y)^(n−1)≤1/(1−(n−1)/y)<2 (using the binomial/geometric comparison). The LHS increases by x≥2. Thus the remaining candidates are exactly the finite bank y=10 mod12 below Y.

Exact BigInt replay for all 1≤b≤1024: 46 power-difference branches, 7,170 y candidates, maximum Y=16,376. The sole solution is b=2,x=2,y=10. The proof gives an effective finite algorithm for any supplied b; the report does not assert uniqueness for unbounded b.

An independent sieve retains the actual prime-register mechanism. Any odd p≤n is coprime to y, because x is a power of two and p|y would contradict the equation modp. Write t=ord_p(2), g=gcd(p−1,n−1). Mod p a necessary condition is t | a y (p−1)/g, since a nonzero (n−1)-st power raised to (p−1)/g is one. Equivalently
```
t/gcd(t,(p−1)/g) divides a,
```
using that any prime factor of this divisor is <p≤n and cannot divide y. In particular if j even and n≥8, p=7 forces 3|a. If j is a multiple of four and n≥31, p=31 forces 5|a as well. If 3|j and n≥127, p=127 forces 7|a. These are genuine exponent guards, not a universal forbidden cascade. They motivate a sharper growing sieve for the unbounded-j family.

## 3. All binary factorial gaps for exponents 1 through 30

For any fixed positive integer k, consider 2^y=y^k+b!. An effective finite bound can be proved without deep exponential Diophantine estimates. For y∈[2^m,2^(m+1)), choose m≥3 large enough that
```
k(m+1) < 2^m−1,
(2km+1)^(2km+1) < 2^(2^m−1).
```
Such m exists, and both inequalities persist for all larger m: the first left side grows by factor ≤4/3, the logarithm of the second left side grows by factor <16/9, while 2^m−1 more than doubles. We then have 2^y−y^k>2^(y−1), and y>k m≥k v₂(y). The two terms have distinct 2-adic valuations, yielding v₂(b!)=k v₂(y)≤km. Since v₂(b!)≥floor(b/2), we get b≤2km+1. Then b!≤(2km+1)^(2km+1)<2^(2^m−1)≤2^(y−1), contradiction. Thus y<2^m.

This covers all b as well: for the remaining y below Y=2^m, build factorials until b!≥2^(Y−1), beyond which they cannot equal the positive gap. Enumerate y=1..Y−1 with exact arithmetic, looking up the exact difference in this factorial bank. The certified cutoff for k=3 is Y=512; for k=1..30 a combined 135,458 exact tests suffice, with max Y=8192. Results:
```
k=1: (y,b)=(1,1),(2,2)
k=3: (y,b)=(1,1),(10,4)
every other k from 2 through 30: only (y,b)=(1,1).
```
This validates the claimed cubic factorial-gap uniqueness beyond the old finite b-range. It does not settle every k at once, but the bound is effective for any fixed k.

Concise exact replay for the two finite classifications:
```js
function bound(k) {
  for (let m=3;;m++) {
    let a=BigInt(2*k*m+1), exp=(1n<<BigInt(m))-1n;
    if(BigInt(k*(m+1))<exp && a**a<(1n<<exp)) return 2**m;
  }
}
let count=0,hits=[];
for(let k=1;k<=30;k++){
  let Y=bound(k),f=1n,F=new Map([[1n,1]]),cap=1n<<BigInt(Y-1);
  for(let b=2;;b++){f*=BigInt(b);if(f>=cap)break;F.set(f,b);}
  for(let y=1;y<Y;y++){let d=(1n<<BigInt(y))-BigInt(y)**BigInt(k);
    if(F.has(d))hits.push([k,y,F.get(d)]);count++;}
}
let fac=[1n];for(let i=1;i<=2048;i++)fac[i]=fac[i-1]*BigInt(i);
let branches=0,checks=0,sol=[];
for(let a=1;a<=10;a++)for(let j=a+1;j<=11;j++){
  let x=2**a,n=2**j,b=n-x;if(b>1024)continue; branches++;
  let X=BigInt(x),k=n-1,Y=2*k+1;
  while(X**BigInt(Y)<=BigInt(Y)**BigInt(k)+fac[n])Y*=2;
  for(let y=10;y<Y;y+=12){checks++;if(X**BigInt(y)===BigInt(y)**BigInt(k)+fac[n])sol.push([x,b,y]);}
}
```

## 4. What the 24 really counts

There is a genuine small-order tournament fact independent of the equation. A fixed 5-cycle has four invariant labeled tournaments, since the two nonzero difference pairs {±1},{±2} choose orientations independently. Every such tournament is regular (degree 2). Any automorphism fixing a vertex acts on its two outneighbors and two inneighbors. A nontrivial element of S₂×S₂ would have order two, impossible in a tournament automorphism group because any involution swaps an arc's endpoints. Thus the stabilizer is trivial and, since the 5-cycle is transitive, the full automorphism group has order5. The six distinct cyclic order-five subgroups of S5 consequently yield disjoint sets of four invariant orientations, totaling 24. They form one isomorphism class (the multipliers mod5 act transitively on the four difference choices). The remaining 1000 labeled tournaments certainly equal 10³, but no canonical bijection to three edge addresses has been supplied. At order4 there cannot be a cyclic order-four tournament symmetry; subtracting 3!=6 there, as the archive did, is not the noncyclic count.

Three archived lenses: [Fox landscape](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/04-computation/fox_landscape.py) tracks factorial contour crossings; [tower-crossings honest assessment](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/07-reflections/tower-crossings-honest-assessment.md) rejects unsupported all-scale identities; [prime-power divisor-Dynkin cycle perspective law](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/shannon-a000568-cycle-perspectives-exact-periodic-outer-diagonals.md) fixes the actual marked cycle before counting. Heraclitus's [all-base mixed repunit normal form](https://github.com/eliottcassidy2000/each-problem/commit/71f2497efb28ddba15cc821187e9eb5be8168eb4) similarly isolates true valuation/cyclotomic relations from numerical echoes. The remaining wider tower equation asks whether the exact local sieve for a,j can eliminate all j≥3 or reveal a higher solution. The separate all-order tournament perspective and Chan–Pak questions are not consequences of 1024=1000+24.

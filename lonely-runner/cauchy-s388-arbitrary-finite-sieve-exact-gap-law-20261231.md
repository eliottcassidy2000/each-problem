# S388: every bounded rational sieve can close while a positive lonely mass remains

Source: [S388 reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-small-denominator-sieve-and-slack-s388.md), [THM-366](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-366-lrc-small-denominator-divisibility-sieve.md). The source proved the small-denominator necessary sieve and observed debt export at LCM replacements. We extend it to *arbitrarily many rational gates at once*, with an exact mass, component count and common interval width.

## General fragmentation lemma

Fix n>=3. Suppose n-2 distinct positive integer speeds form a base B. Let G_B be its closed good set at threshold 1/n, with positive component lengths ell_i and possible isolated points. Every boundary is a rational with denominator dividing n times one of the speeds (unless the whole circle is good, which is impossible for nonempty B). Let L be any integer multiple of n*lcm(B), larger than every base speed. Add just the speed L.

Then each positive component of length ell_i is fragmented into exactly L*ell_i equal closed good intervals, each length (n-2)/(n L), all with disjoint interiors and separated by positive gaps. Isolated original good points vanish. The total surviving measure is exactly (1-2/n)|G_B|; the number of positive components is L|G_B|. Proof: each old endpoint is on the L-grid and is strictly forbidden by L. On every elementary grid interval [j/L,(j+1)/L], the new gate keeps precisely [(j+1/n)/L,(j+1-1/n)/L]. Therefore the claim follows without a discrepancy error or an appeal to asymptotic equidistribution.

## Literal primitive example with arbitrary sieve cutoff

Take B={1,...,n-2}, r=n-1. For every finite K choose L to be a multiple of n*lcm(1,...,max(K,n-2)). The speed set B union {L} is primitive, has n-1 distinct speeds, and every rational point with reduced denominator <=K is strictly forbidden by speed L itself, since Lt is an integer.

Yet the good set has exactly
[
 C=L\sum_{1\le b<r,\ (b,r)=1}\frac1{n b(r-b)}
]
positive components, each width (n-2)/(nL), so its measure is exactly
[
 \frac{n-2}{n^2}\sum_{1\le b<r,(b,r)=1}\frac1{b(r-b)}
 =\frac{2(n-2)}{n^2(n-1)}\sum_{1\le b<n-1,(b,n-1)=1}\frac1b>0.
]
For n>=4 this is at least 2/n^2 (use b=1,r-1). For n=3 it is 1/9. In particular bounding all small rational denominators cannot certify an open cover, even if the cutoff is arbitrarily enlarged independently of the actual speed set. This does not rule out speed-dependent denominator tests or prove the unrestricted lonely runner conjecture.

To calculate the base, keep the ordered Farey fractions of order n-2, including 0/1 and 1/1. Each forbidden interval around reduced a/b is widest for speed b, of radius 1/(nb). A non-neighbor center outside a consecutive Farey pair cannot reach inside the pair: distinct rational roots differ by at least 1/(bb'), and b<n. Consecutive a/b,c/d have bc-ad=1 and b+d>n-2. The good width between them is (n-b-d)/(nbd) when positive. It is positive exactly when b+d=n-1, whose ordered coprime denominator pairs are in bijection with b units modulo r. The width is 1/(nbd). The case b+d=n gives isolated points, killed by L as above. This proves the formula.

## Exact checks

497 adjacent Farey seams for n=3..18 verified by integer arithmetic, including grid integrality and the exact count phi(n-1). Examples n,L,old positive gaps,new positive gaps (taking L=n*lcm(1,...,n-2)):
3 3 1 1
4 8 2 2
5 30 2 4
6 72 4 10
7 420 2 24
8 480 6 42
9 3780 4 176
10 8400 6 414
11 27720 4 800
12 30240 10 1342
13 360360 4 6624
14 388080 12 13234
15 5405400 6 93296
16 5765760 8 108450
17 6126120 8 91072
18 12972960 16 286654

Reproduction:

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
for(let n=3;n<=18;n++){
 let F=[];for(let b=1;b<=n-2;b++)for(let a=0;a<=b;a++)if(gcd(a,b)===1)F.push([a,b]);
 F.sort((x,y)=>x[0]*y[1]-y[0]*x[1]);
 let L=n*Array.from({length:n-2},(_,i)=>i+1).reduce(lcm,1),old=0,fine=0;
 for(let i=1;i<F.length;i++){
  let [a,b]=F[i-1],[c,d]=F[i];
  if(c*b-a*d!==1)throw Error("seam");
  if(n-b-d>0){
   if(n-b-d!==1)throw Error("width");
   let x=L*(n*a+1)/(n*b),y=L*(n*c-1)/(n*d);
   if(!Number.isInteger(x)||!Number.isInteger(y)||y-x!==L/(n*b*d))throw Error("grid");
   old++;fine+=y-x;
  }
 }
 if(old!==Array.from({length:n-2},(_,i)=>i+1).filter(b=>gcd(b,n-1)===1).length)throw Error("phi");
 console.log(n,L,old,fine);
}
```

Related archive lenses: [S376's exact Farey endpoint transfer](https://github.com/eliottcassidy2000/each-problem/commit/b5bb5366afe693f2e987236337b7ef50db08b159) keeps named endpoints; [S382's one-swap gate leakage](https://github.com/eliottcassidy2000/each-problem/commit/c6ba98f18ec0454526fc5f1709b2285ffe3b111c) gives positivity; [S387's coset gate partition](https://github.com/eliottcassidy2000/each-problem/commit/8173fcb999656c45bf6d30d36f5d3572cd4e6946) separates one protected layer from others. The [Long stratum panel](https://github.com/eliottcassidy2000/each-problem/commit/d48f9489731c7eecfced11a4d876364b8e565e6d) is the contrast: detecting every named algebraic stratum works with proper descent, but an arbitrary fixed rational panel in this physical arithmetic setting is not such a detector.

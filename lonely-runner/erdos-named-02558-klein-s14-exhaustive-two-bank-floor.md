# Klein S14: the 942-covering floor, fully enumerated in two finite banks

Source: [Klein S14](https://github.com/eliottcassidy2000/math/commit/fc26a1788392aaa9aba97266186cd457b1794d6d). The archived 942-covering scan used Q=[1,14−|R|], with R⊆[1,13], 2≤|R|≤12. Its floor 114382/332563 was exact at the selected pair, but the scan was incomplete. The [previous S8 audit](https://github.com/eliottcassidy2000/each-problem/commit/87c5107bd78e24ac57406e442e357291f6a11c04) disproved the universal 3/π² bound with R dense and Q={1,13}. Here the complete two-bank finite comparison establishes that the S8 counterexample is actually the unique minimum among all R,Q⊆[1,13] of total cardinality 14, and confirms the consecutive-Q floor without random sampling.

Define L(V)={t mod 1: ||vt||≥1/14 for all v∈V}, m(V)=length L(V), and R'=m(R∪14Q)/(m(R)m(Q)). The two banks are disjoint in physical speeds because R uses 1,...,13 and 14Q uses multiples of 14. The 14-speed convention is that of S14; this is not the unrestricted Lonely Runner statement.

## One exact chamber register

D=lcm(196a:1≤a≤13)=70,630,560. Every safe-interval endpoint for speed a or 14a lies on this integer grid. Split [0,D] at all endpoints: exactly 2641 positive open cells. On each cell keep two 13-bit masks A,B of speeds safe in the low and multiplied bank. If integer cell length is w, add w to H[A],K[B], and to the joint register. For a subset R (bitmask r), sum H over all supermasks of r to get D m(R); for Q do the same with K. The multiplied-bank measure equals m(Q), because t→14t preserves Haar measure.

For each Q mask q, sum cell lengths in a temporary R histogram only when its high mask contains q. The superset zeta transform of this histogram recovers every numerator D m(R∪14Q) simultaneously. This is an actual physical mask register, not a pair covariance or a Fourier floor inference.

## Exact results

All 9,657,674 comparisons have positive numerator and denominators. The consecutive-Q subbank has 8,177 boards. The following minima and equality multiplicities were independently verified using integer cross-products, not floating point.

|size R|complete Q min|#ties|consecutive Q min|#ties|
|---:|---:|---:|---:|---:|
|2|7/12|12|19117/19851|12|
|3|1145095/1921096|1|3150035/3585368|1|
|4|2851044/4520857|2|18795/19472|1|
|5|41453055/64307471|2|13694380/14917577|1|
|6|712588149/1140443270|1|148918/163073|1|
|7|43767130/74788587|1|32870/38089|1|
|8|2161985/4566318|1|938975/1201936|1|
|9|4262599/12183582|1|1901505/2908693|1|
|10|6732583/21705754|1|299931/599963|1|
|11|5046613/20102838|1|79086/179017|1|
|12|460343/1995378|1|114382/332563|1|

Unique overall minimizer R=[1,13] without 7, Q={1,13}: 460343/1995378. Unique consecutive-Q minimizer is the archived R and Q={1,2}: 114382/332563. Thus 3/π² holds on the full bounded two-bank family when |R|≤10 (minimum across those rows is 6732583/21705754), but fails when |R|=11 or 12. That sharp *cardinality onset* is distinct from the source's cyclotomic positivity. The minimum for |R|=11 uses Q={1,11,13}, R=[1,13] without 6,7. A positive cyclotomic number cannot prove the false 3/π² claim. A smaller unrestricted positive lower bound remains unproved by this finite comparison.

## Witness register (bit masks and raw numerators)

```
size  Rmask Qmask num mR*D mQ*D ; prefix Rmask Qmask num mR*D mQ*D
2 65 8190 2162160 51891840 5045040 ; 65 4095 1704144 51891840 2408588
3 592 6142 2355624 47279232 5903856 ; 592 2047 2340026 47279232 3978884
4 71 6014 3258336 40120080 9095856 ; 2640 1023 5324176 39975936 9745736
5 87 5502 3158328 32048016 10798256 ; 3280 511 5086484 30601116 12788776
6 4453 5500 3480284 26919200 14614376 ; 2417 255 6084364 25065040 18774756
7 4001 5703 3183064 21184072 18134928 ; 7939 127 5469568 18936736 23639616
8 5589 1268 1606046 9925916 24137568 ; 8067 63 5258260 14723716 32288256
9 8071 5189 1550036 10756676 29090880 ; 8071 31 3549476 10756676 35651616
10 8087 5125 1318268 8212988 36550080 ; 8079 15 2799356 9045596 43723680
11 8095 5121 988148 6501908 42759360 ; 8111 7 2583476 8469356 48768720
12 8127 4097 991508 5925668 51226560 ; 8127 3 1601348 5925668 55495440
```

## Standalone exact replay (JavaScript)

```js
const D=70630560, B=8192;
const P=new Set([0,D]);
for(let a=1;a<=13;a++)for(let v of [a,14*a])
  for(let i=0;i<v;i++)for(let q of [1,13])P.add((14*i+q)*(D/(14*v)));
const p=[...P].sort((a,b)=>a-b);
const cells=[],H=new Uint32Array(B),K=new Uint32Array(B);
for(let i=1;i<p.length;i++){
  const x=p[i-1]+p[i],len=p[i]-p[i-1];let r=0,q=0;
  for(let a=1;a<=13;a++){
    let z=(a*x)%(2*D);
    if(z*7>=D&&(2*D-z)*7>=D)r|=1<<(a-1);
    z=(14*a*x)%(2*D);
    if(z*7>=D&&(2*D-z)*7>=D)q|=1<<(a-1);
  }
  H[r]+=len;K[q]+=len;cells.push([r,q,len]);
}
function zeta(A){
  for(let h=1;h<B;h*=2)for(let i=0;i<B;i+=2*h)
    for(let j=i;j<i+h;j++)A[j]+=A[j+h];
}
zeta(H);zeta(K);
const pop=new Uint8Array(B), by=Array.from({length:14},()=>[]);
for(let m=1;m<B;m++){pop[m]=pop[m>>1]+(m&1);by[pop[m]].push(m)}
const Hb=Array.from(H,BigInt),Kb=Array.from(K,BigInt);
const T=[null,null,[2162160,51891840,5045040],[2355624,47279232,5903856],[3258336,40120080,9095856],[3158328,32048016,10798256],[3480284,26919200,14614376],[3183064,21184072,18134928],[1606046,9925916,24137568],[1550036,10756676,29090880],[1318268,8212988,36550080],[988148,6501908,42759360],[991508,5925668,51226560],null];
const U=[null,null,[1704144,51891840,2408588],[2340026,47279232,3978884],[5324176,39975936,9745736],[5086484,30601116,12788776],[6084364,25065040,18774756],[5469568,18936736,23639616],[5258260,14723716,32288256],[3549476,10756676,35651616],[2799356,9045596,43723680],[2583476,8469356,48768720],[1601348,5925668,55495440],null];
const eq=Array(14).fill(0),peq=Array(14).fill(0),tmp=new Uint32Array(B);
let cnt=0,pcnt=0;
for(let q=1;q<B;q++){
  const k=14-pop[q];if(k<2||k>12)continue;
  tmp.fill(0);
  for(const [a,b,w] of cells)if((b&q)===q)tmp[a]+=w;
  zeta(tmp);
  const [m,h,j]=T[k].map(BigInt),a=h*j,b=m*Kb[q];
  const pre=q===(1<<pop[q])-1;
  for(const r of by[k]){
    if(!H[r]||!K[q]||!tmp[r])throw Error("zero measure");
    const d=BigInt(tmp[r])*a-b*Hb[r];
    if(d<0n)throw Error("minimum");
    if(d===0n)eq[k]++;
    cnt++;
    if(pre){
      const [mm,hh,jj]=U[k].map(BigInt);
      const d=BigInt(tmp[r])*hh*jj-mm*Kb[q]*Hb[r];
      if(d<0n)throw Error("prefix minimum");
      if(d===0n)peq[k]++;pcnt++;
    }
  }
}
console.log({cnt,pcnt,eq,peq});
```

All grid endpoints and midpoint residues fit exactly in IEEE-754 integer range; masses are integer cell lengths, and the final comparisons use BigInt. The endpoint inequalities do not count singleton safe times, which have measure zero.

## Distinct archive mechanisms
- [Fixed-core signature gap](https://github.com/eliottcassidy2000/math/blob/963883784945a24595973244a5eb1e9d7c528909/05-knowledge/hypotheses/HYP-2198-single-core-signature-gap-complete.md): the physical two-mask signature makes a finite bank exhaustive rather than an approximate moment fit.
- [Chain-coarsened danger counts](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4): the zeta transform here retains every named subset instead of the cardinality alone.
- [Gap-race wall ledger](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md): endpoints delimit exact cells, not a value-only approximation.
- [Peer seven-core perfect matching criterion](https://github.com/eliottcassidy2000/each-problem/commit/9e1093ecae233bf247a4a7273d5952ad2f02a413) tests named physical forbidden sectors. Our mask law retains their analogues before reporting a mass; it does not infer a perfect matching merely from aggregate counts.

The remaining burden: arbitrary-height Q and arbitrary-height nonmultiples of 14. The bounded family is now closed exactly, not the unrestricted problem.

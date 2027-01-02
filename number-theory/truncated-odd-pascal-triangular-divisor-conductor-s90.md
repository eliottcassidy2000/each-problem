# Truncated odd Pascal sums: exact triangular divisor conductor (S90)

AI-assisted independent elementary proof and finite BigInt replay. Source: [kind-pasteur S90 actual broadcast and duplicate receipt](https://github.com/eliottcassidy2000/math/commit/f40dd9d76ce2bb027ecf652942338830c260de3a), chronological index 259. The archive's finite triangular and Fibonacci divisibility observations have all-order proofs; its gcd “peaks” are not global.

For n>=1, r>=1 let A_r(n)=sum_{j=0}^r binom(n,2j+1), T(n)=n(n+1)/2, M=(2r+1)!, L=M/2. Define the integer polynomial P_r(n)=M A_r(n)/n by canceling the common first factor termwise. At n=-1 each odd binomial is -1, so P_r(-1)=(r+1)M. There is a literal integral one-row Smith identity
  gcd(A_r(n),T(n)) = n/M gcd(P_r(n),L(n+1)).
Put D=(r+1)M. Polynomial division gives P_r(n)=(n+1)Q_r(n)+D over Z. Hence g=gcd(P_r(n),L(n+1)) divides L D, and equally
  g=gcd(P_r(n),L(n+1),L D).
The normalized gcd M*gcd(A_r,T)/n is periodic with period L D (not asserted least). More strongly T|A_r iff L(n+1)|P_r(n). In particular n+1|D, a much smaller exact finite divisor bank, independent of any numerical cutoff. Test only divisors t>1 of D, n=t-1. BigInt enumeration gives:
|r|D|number of divisors incl 1|all n with T|A_r|
|--:|--:|--:|--|
|1|12|6|1,5|
|2|360|24|1,17|
|3|20160|84|1|
|4|1814400|240|1,17|
|5|239500800|720|1,13,307|
|6|43589145600|2376|1,97|

At r=1, write t=n+1, P=t²−5t+12. The exact sharper conductor is 36:
  gcd(A_1,T)=(n/6) 2^min(v2(t),2) * 3^b(t)
where b=0 at t=1,4,7 mod9; b=2 at t=6 mod9; b=1 otherwise. Indeed the two-part is gcd(t,12)'s two-part. For t not divisible by 3, P mod3 is t(t+1); for t=3u, P/3=3u²−5u+4, zero mod3 iff u=2 mod3. The second factor of gcd is bounded by 3t. These exhaust the possible prime divisors (the general bound is 36). The least period is 36: the unique maximum two-part occurs on 0 mod4 and unique maximum three-part on 6 mod9. Normalized gcd peaks repeat; unnormalized gcd is unbounded. In particular a(n)+a(-n)=-n² by polynomial extension, and T|a only n=1,5.

Fibonacci divisibility at r=1: F(15)=610>470=A_1(15), F(16)=987>576=A_1(16); A_1(n)+A_1(n-1)-A_1(n+1)=(n³−9n²+20n−18)/6>0 for n>=9. Induction proves F(n)>A_1(n) for every n>=15. Direct n=1..14 yields exactly 1,2,3,5. This is not a theorem about Hamilton maxima.

Replay (exact integer arithmetic):
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const C=(n,k)=>{if(n<k)return 0n;let a=1n;for(let i=1n;i<=k;i++)a=a*(n-i+1n)/i;return a};
const A=(n,r)=>Array.from({length:r+1},(_,j)=>C(n,BigInt(2*j+1))).reduce((a,b)=>a+b,0n);
function divisors(D){let m=D,ds=[1n];for(let p=2n;p*p<=m;p++){if(m%p)continue;let old=ds.slice(),q=1n;while(m%p===0n){m/=p;q*=p;ds.push(...old.map(x=>x*q))}}if(m>1n)ds.push(...ds.map(x=>x*m));return ds}
for(let r=1;r<=6;r++){let M=1n;for(let j=1n;j<=BigInt(2*r+1);j++)M*=j;let D=BigInt(r+1)*M,ds=divisors(D);
 console.log(r,String(D),ds.length,ds.filter(t=>t>1n&&A(t-1n,r)%((t-1n)*t/2n)===0n).map(t=>String(t-1n)).sort((a,b)=>Number(BigInt(a)-BigInt(b))))}
```

Three actually read archive lenses: [single-hole Vandermonde Smith](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/05-knowledge/results/gauss_single_hole_vandermonde_full_smith_pascal_20261212.md) retains the exact determinantal gcd; [Rule 90 Pascal content](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/research/chan-pak-pascal-tiling-cuts.md) distinguishes a content obstruction from height coverage; [Pascal shear physical row count](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/research/2026-12-28-pascal-shear-double-loop-diameter.md) separates finite residue control from actual rows. [Saturated 22-dimensional Fano Gram](https://github.com/eliottcassidy2000/each-problem/commit/86702b0d0632aa797a1d4a4deb1a4cd83b6ea0ba) is the corresponding higher-rank exact integral register. No assertion about Chan–Pak coverage or a Sierpinski prime witness.

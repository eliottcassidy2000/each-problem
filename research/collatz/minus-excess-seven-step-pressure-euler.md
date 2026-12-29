# Minus-rail excess: a seven-step pressure certificate

In the setting of [the earlier radius bracket](https://github.com/eliottcassidy2000/each-problem/commit/bb4835ef6bb70d404c91c34c4ea3813a96293ff0), the stabilized excess coefficients satisfy a_e=O((1+e)^2·2^(.688e)). Thus the lower bound for the series radius improves to 2^(−.688) from 2^(−.73); the upper bound 2^(−.51) is unchanged.

Use z=71/100. For every positive odd 3-unit y the sum of z^excess over all seven-step inverse words on the minus rail staying in the units is <(32/25)^7. The certificate below computes a fixed-point upper bound on the legal weight, using downward residue precision by one ternary digit per recursion. After truncating each exponent at U=160, the tail is at most z^U/(1−z) times the preceding table maximum. Every operation rounds up to units of 10^−18; no numerical tolerance or independence assumption is used. The result is the integer 5578757057193239135 in these units, which is below the claimed threshold.

A legal departure word can land in a nonunit only at its last step. Peel off that step and fewer than seven remaining steps after complete unit blocks, at constant weight overhead. Then N_(h,e)≪(100/71)^e(32/25)^h. For h≤.535e this is <2^(.688e) up to that constant, by the last certificate inequality. For h>.535e use the [critical inverse-mass bound](https://github.com/eliottcassidy2000/each-problem/commit/7900b802c2cd97cdac65d9c900c67d7abf4a30c5) to get N_(h,e)≪(1+h)2^e(2/3)^h, again ≤O((1+h)2^(.688e)). Bounded-excess stabilization allows only O(1+e) lengths, proving the result.

```js
function verify(){
const D=10n**18n,U=160,ceil=(a,b)=>(a+b-1n)/b;
const pow=[D];
for(let j=1;j<=U;j++)pow.push(ceil(71n*pow[j-1],100n));
let m=3,pr=[0n,D,D],mx=D;
for(let b=1;b<=7;b++){
 let n=m*3, a=Array(n).fill(0n),p=[1];
 for(let k=1;k<=U;k++)p[k]=2*p[k-1]%n;
 const tail=ceil(pow[U]*mx*100n,29n), old=mx;mx=0n;
 for(let y=1;y<n;y++)if(y%3){
  let z=tail;
  for(let k=1;k<=U;k++){
   const x=(p[k]*y+1)%n;
   if(x%3===0&&(x/3)%3)z+=pow[k-1]*pr[x/3];
  }
  a[y]=ceil(z,D);if(a[y]>mx)mx=a[y];
 }
 pr=a;m=n;
}
if(!(mx*25n**7n < D*32n**7n))throw Error("pressure");
if(!(3n**535n > 2n**847n))throw Error("long split");
if(!(100n**1000n*32n**535n < 71n**1000n*25n**535n*2n**688n))throw Error("short split");
return String(mx);
}
console.log(verify());
```

Three links: [actual weighted endpoint mass](https://github.com/eliottcassidy2000/each-problem/commit/53a8bf701ee8348bb40c196804b0a0fbeed00d5c) supplies the long-word side; [the width-16 ternary shore](https://github.com/eliottcassidy2000/each-problem/commit/e021049da98c60bcd814418d654d5ef6a5535b28) motivates tracking residue states; [moment-tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301) suggests charging the infinite geometric tail explicitly. The pressure bound does not identify the exact radius or imply convergence.

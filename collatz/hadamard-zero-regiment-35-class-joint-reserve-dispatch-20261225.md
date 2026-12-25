# Low-reserve ordinary Collatz: a disjoint 35-class forward/reverse dispatch

2026-12-25. Extends [Shannon's reserve-parity actual seam](https://github.com/eliottcassidy2000/each-problem/commit/ab58832124e58c491b0fc93a51f44260965b47e8), [the exact m=3,v=2 forward/reverse compiler](https://github.com/eliottcassidy2000/each-problem/commit/24034c6b9aff3c18714c6a5d1dfbb9286149c87a), and [the disjoint ternary refinement](https://github.com/eliottcassidy2000/each-problem/commit/b79c771f720a1931a0e6bcb59093c32e01f898ee). The ordinary shortcut map is retained; all accepted rays have an actual smaller-seed common future, not just a formal certificate.

**Result.** On the 35 largest remaining low-reserve classes (excluding m=3,v=2 already counted separately), adding a 16-bit forward/reverse compiler and intersecting its unresolved leaves with the existing second-even-seam gate reduces the rigorous upper density of undispatched *least-positive-counterexample profiles* to

    1656108602778000320005020747579445 /
    124615124604835863084731911901282304
    =0.013289788121864404... < 0.01329.

That is below 1.329% of odd starts (0.6645% of all integers). Previously the explicit Shannon gates gave 6.3154%, then the (3,2) rail refinement gave 5.3777%. This is a rigorous improvement to the local induction gate ONLY; it is not a density theorem for divergent orbits and does not prove Collatz.

## Exact disjoint residual, not an overlap assumption

Use n=2^(m+1)q−1, q odd, exact v=v2(3^m q−1), q=q0+2^(v+1)t for the unique q0 in that interval. Let M=2^(m+1), V=2^v, j=floor((v−2)/2), and w=3^(j+1)(3^m q−1)/V, the original smaller-orbit witness candidate. Under Shannon's prior lower-reserve gate, if it passes the named inequality for all lifts, then odd v is entirely excluded, and even v is half excluded by the second good seam. Every class in this transfer was previously counted either in full (pass=false), or in half (pass=true, even v); the already excluded odd-v cases are not included.

The new forward/reverse affine algorithm is as in the (3,2) proof: current native shortcut is x=a t+b, original n=A t+B; accept direct descent if a<=A,b<B. At every noninitial current native site, search literal inverse moves 2x or (2x−1)/3 with the latter only when its divisibility is uniform on the ray. A positive candidate no larger in slope and strictly smaller in intercept certifies a common future from a smaller positive seed. Reverse search depth G=14, split depth D=16, forward ceiling 100. When a is odd, split t by parity. Prune a reverse search if a2^h>A3^h for remaining h, since even the all-odd inverse slope would be too large. No failed branch is treated as a success.

For any unaccepted leaf, if the old pass flag is false retain its whole mass. If pass=true, compute the old witness w literally as a_w t+b_w on the current ray, where
    a_w=3^(j+1)3^m(A/M)/V,
    b_w=3^(j+1)(3^m(B+1)/M−1)/V.
Let e=v2(a_w), h=v2(b_w+1). If h+2<=e, the old second-seam predicate 3^h ((b_w+1)/2^h)=3 mod4 is fixed across the entire ray. Keep zero if it is good, full mass otherwise. If h+2>e, retain exactly half the ray: if h=e−1 the remaining mod4 bit is fair; for h>=e the valuation is determined by the future dyadic digits and conditioned on that valuation the odd part mod4 is fair. This is an exact uniform arithmetic-progression statement, not an orbit-independence model. The mod3 filter q!=0 mod3 retains 2/3 of each dyadic cylinder; for the limiting half-ray splitting the same follows by CRT at every finite refinement and a vanishing valuation-tail bound.

Thus in units of 1/2^(D+1) of the exact (m,v) class, the compiler records the joint residual bad2: stopped forward/reverse leaves have no remaining mass, each undecided leaf contributes 0,1/2, or 1 of its exact cylinder weight depending on the old second-seam predicate. No subtraction of overlapping marginal successes occurs.

## Exact results

Row format (m,v,old half-pass flag,q0,bad2,undecided before intersecting old half gate), where bad2 is the numerator over 131072:

```
1 2 1 7 10422 5215
2 2 1 5 15458 7737
4 2 0 5 38794 19397
2 4 1 9 12082 6045
5 2 0 7 50032 25016
3 4 1 3 17328 8672
4 4 0 1 32252 16126
5 3 0 3 9206 4603
6 2 0 5 61766 30883
5 4 0 11 40454 20227
6 3 0 1 15718 7859
7 2 0 7 69546 34773
3 6 1 83 12782 6399
4 6 0 113 23536 11768
5 5 0 27 5366 2683
6 4 0 25 51594 25797
7 3 0 11 23536 11768
8 2 0 5 79632 39816
5 6 0 123 33718 16859
6 5 0 9 9838 4919
7 4 0 19 62932 31466
8 3 0 9 31796 15898
9 2 0 7 90002 45001
3 8 1 275 9830 4919
6 6 0 41 44536 22268
7 5 0 3 18030 9015
8 4 0 17 74240 37120
9 3 0 3 42790 21395
10 2 0 5 99322 49661
4 8 1 433 14530 7273
5 8 0 315 27250 13625
6 7 0 233 6512 3256
7 6 0 99 56960 28480
8 5 0 1 27250 13625
9 4 0 27 85584 42792
```

For example (m,v)=(1,2) was previously retained at one half of that class. Now the exact joint residual is 10422/131072, about 7.9513% of the entire filtered class; (2,2) similarly falls to 15458/131072. This accounts for the two dominant initial density contributions. Every remaining previously unresolved class, including the tail m>30, is left at its old bound.

The total decrease off the prior joint bound 0.053776678944513406 is exactly
    Σ_(m,v) [ (old half?65536:131072) - bad2 ] / (3*2^(m+v+17))
      = 130417404 / 3221225472
      = 0.040486890822649...
because the unfiltered odd-start class mass is 2^(-m-v-1) and the q nonzero mod3 filter multiplies it by 2/3. Combining with the prior rational bound gives the exact fraction in the theorem. The (3,2) reduction is excluded from this table to avoid double counting.

## Reproducible compiler and checks

This replay uses the 35 explicitly named classes above with their q0 and prior gate flag; these were selected by decreasing the mass in Shannon's earlier ledger. No claim that this is the best possible finite selection. Correctness of the compiler is independent of how the classes were chosen.

```js
const rows=[[1,2,1,7,10422,5215],[2,2,1,5,15458,7737],[4,2,0,5,38794,19397],[2,4,1,9,12082,6045],[5,2,0,7,50032,25016],[3,4,1,3,17328,8672],[4,4,0,1,32252,16126],[5,3,0,3,9206,4603],[6,2,0,5,61766,30883],[5,4,0,11,40454,20227],[6,3,0,1,15718,7859],[7,2,0,7,69546,34773],[3,6,1,83,12782,6399],[4,6,0,113,23536,11768],[5,5,0,27,5366,2683],[6,4,0,25,51594,25797],[7,3,0,11,23536,11768],[8,2,0,5,79632,39816],[5,6,0,123,33718,16859],[6,5,0,9,9838,4919],[7,4,0,19,62932,31466],[8,3,0,9,31796,15898],[9,2,0,7,90002,45001],[3,8,1,275,9830,4919],[6,6,0,41,44536,22268],[7,5,0,3,18030,9015],[8,4,0,17,74240,37120],[9,3,0,3,42790,21395],[10,2,0,5,99322,49661],[4,8,1,433,14530,7273],[5,8,0,315,27250,13625],[6,7,0,233,6512,3256],[7,6,0,99,56960,28480],[8,5,0,1,27250,13625],[9,4,0,27,85584,42792]];
const D=16,G=14,H=100,PO2=Array.from({length:G+1},(_,i)=>2n**BigInt(i)),PO3=Array.from({length:G+1},(_,i)=>3n**BigInt(i));
function gate(A,B,a,b,h){
 if(a<=A&&b<B&&b>0n)return true;
 if(h===0||a*PO2[h]>A*PO3[h])return false;
 if(a%3n===0n&&b%3n===2n&&gate(A,B,2n*a/3n,(2n*b-1n)/3n,h-1))return true;
 return gate(A,B,2n*a,2n*b,h-1);
}
function v2(x){let h=0;while(x%2n===0n){x/=2n;h++}return h}
let improvement=0n;
for(let [m,v,pass,q0,expectedBad2,expectedLive] of rows){
 let direct=0,join=0,live=0,bad2=0;
 const M=2n**BigInt(m+1),V=2n**BigInt(v),p=3n**BigInt(m),u=3n**BigInt(Math.floor((v-2)/2)+1);
 function weight(A,B,d){
  let full=2**(D+1-d);if(!pass)return full;
  let a=u*p*(A/M)/V,b=u*(p*((B+1n)/M)-1n)/V;
  let h=v2(b+1n),e=v2(a);if(h+2>e)return full/2;
  let q=(b+1n)>>BigInt(h),r=(3n**BigInt(h)*q)%4n;
  return r===3n?0:full;
 }
 function rec(A,B,a,b,d,h){
  if(a<=A&&b<B){direct+=2**(D-d);return}
  if(h>0&&gate(A,B,a,b,G)){join+=2**(D-d);return}
  if(h===H||(a%2n&&d===D)){live+=2**(D-d);bad2+=weight(A,B,d);return}
  if(a%2n){rec(A*2n,B,a*2n,b,d+1,h);rec(A*2n,B+A,a*2n,b+a,d+1,h);return}
  if(b%2n)rec(A,B,3n*a/2n,(3n*b+1n)/2n,d,h+1);
  else rec(A,B,a/2n,b/2n,d,h+1);
 }
 let A=M*2n*V,B=M*BigInt(q0)-1n;rec(A,B,A,B,0,0);
 if(direct+join+live!==2**D || bad2!==expectedBad2 || live!==expectedLive)throw Error([m,v,bad2,live]);
 improvement+=BigInt((pass?65536:131072)-bad2)*2n**BigInt(30-m-v-17);
}
if(improvement!==130417404n)throw Error("sum");
console.log({classes:rows.length,improvement:String(improvement),denominator:String(3n*2n**30n)});
```

Archive themes: [two skip-and-patch modes](https://github.com/eliottcassidy2000/math/commit/226372b784c4ff8a9807142835ea036ed7ae36ba), [clean-cut separation](https://github.com/eliottcassidy2000/each-problem/commit/1aee3db69d7d9545fd9e517c4fd898cba948c351), [conditional CRT phase compatibility](https://github.com/eliottcassidy2000/each-problem/commit/9d30ed4dbb49a5decd23aca9641d97956e64c5df) each insist on keeping actual physical marks through intersection rather than using independent marginals. The remaining high-m classes and unresolved prefixes are genuine candidates for further work; no inference of universal convergence.

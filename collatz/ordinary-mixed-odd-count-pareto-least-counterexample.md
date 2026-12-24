# Least ordinary Collatz counterexample: mixed-odd-count Pareto sieve

2026-12-24. Extends [Boole's canonical inverse least-counterexample bank](https://github.com/eliottcassidy2000/each-problem/commit/ddcfb9936cc45dfff82ee1c61a70c61f7fb5fdba) from same-odd-count comparison to all smaller odd counts. All maps are ordinary positive integer shortcut Collatz, not the rounded model or Haar.

**Result:** a least positive nonconvergent integer, if any, must lie in at most 172,868 parity residue classes mod 2^24, i.e. 1.0303735733% of all classes. The preceding same-count sieve left 234,156 classes; this removes 26.174% of that bank. The remaining classes are not counterexamples.

## Exact rival condition
Write the marked forward prefix from n as y=(3^k n+C)/2^h and r=y mod 3^k. By Boole's proved canonicality condition, for least counterexample n>27 this reversed prefix is the shortest canonical inverse receipt for (k,r), with ties selecting largest C (k<=24<2n). All prefixes are canonical. For 1<=j<k, the target residue mod3^j is already known, namely r mod3^j. Take its canonical inverse receipt (l,B) if it exists. The rival endpoint is
```
x=(2^l y−B)/3^j.
```
To have strictly smaller asymptotic slope than the original receipt, require 2^(h−l)>3^(k−j). In particular l<h, so every relevant candidate is already present in the earlier canonical BFS layers. Its actual endpoint satisfies
```
x<n iff (2^(h−l)3^j−3^k)n > C−2^(h−l)B.
```
Consequently a legal predecessor smaller than n exists for every n exceeding the integer cutoff floor((C−2^(h−l)B)/(2^(h−l)3^j−3^k)). Such a predecessor is positive: legal inverse steps of positive targets remain positive. No independence of ternary and dyadic addresses is used. The j=0 rival is the target itself; it reproduces direct affine descent. Equal slopes cannot occur for distinct (h,k). The max-intercept tie rule gives the best rival within a minimal length, but this sieve does not claim to test every noncanonical longer rival of a different count.

Carry along the minimum cutoff over all ancestor prefixes; a canonical extension necessarily has the unique canonical tail, so this flag is well-defined after ties. If the minimum is finite, all larger n are eliminated. If it is infinite, no tested rival or ordinary descent certified elimination. All 1..27 reach 1 by direct replay (maximum 70 shortcut steps). As the maximum finite cutoff is 27 through depth24, only the infinite-cutoff words remain eligible for a least counterexample. Their first 24 parity words correspond to distinct classes mod 2^24.

## Result ledger
```
h   canonical    same-count ascending   mixed Pareto survivor
20     116606          22244                15870
21     221433          38019                28147
22     420835          75969                52176
23     800506         137657                97978
24    1523909         234156               172868
```
At h=23,24 the maximum mixed finite cutoff is 27; at h=20,21,22 it is 24. In the newly removed same-count-ascending subset the respective maxima are 16,16,16,27,27.

## Deterministic JS replay
All intermediate integer quantities are exact at H=24. In the rival test l>=j and 2^(h−l)3^j<=3^h, so products and intercept differences are bounded by a small multiple of 3^24. A floor division is exact in binary64: the distance from an integer boundary for a nonintegral quotient is >=1/den and the rounding error is <|num|/(2^52 den), where |num|<2^52. Packing h and C uses h*3^24+C<2^53 and C<3^24.
```js
let H=24,q=Array.from({length:H+1},(_,i)=>3**i),
    p2=Array.from({length:H+1},(_,i)=>2**i),pack=q[H];
let seen=Array.from({length:H+1},()=>new Map),
    layer=Array.from({length:H+1},()=>new Map);
layer[0].set(0,[0,Infinity,true]);seen[0].set(0,0);
for(let h=1;h<=H;h++){
 let nxt=Array.from({length:H+1},()=>new Map);
 function put(k,r,c,cut,a){
  if(seen[k].has(r))return;
  let z=nxt[k].get(r);if(!z||c>z[0])nxt[k].set(r,[c,cut,a]);
 }
 for(let k=0;k<h;k++)for(let [r,[c,cut,a]] of layer[k]){
  if(k){
   let y=r%2?(r+q[k])/2:r/2,d=p2[h]-q[k];
   put(k,y,c,Math.min(cut,d>0?Math.floor(c/d):Infinity),a&&d<0);
  }
  let t=3*r+1,y=t%2?(t+q[k+1])/2:t/2,cc=3*c+p2[h-1],d=p2[h]-q[k+1];
  put(k+1,y,cc,Math.min(cut,d>0?Math.floor(cc/d):Infinity),a&&d<0);
 }
 let total=0,asc=0,inf=0,maxCut=-Infinity;
 for(let k=1;k<=h;k++)for(let [r,z] of nxt[k]){
  total++;if(z[2])asc++;
  for(let j=1;j<k;j++){
   let v=seen[j].get(r%q[j]);if(v===undefined)continue;
   let l=Math.floor(v/pack),B=v-l*pack;
   if(l>=h||p2[h-l]<=q[k-j])continue;
   z[1]=Math.min(z[1],Math.floor((z[0]-p2[h-l]*B)/(p2[h-l]*q[j]-q[k])));
  }
  if(z[1]===Infinity)inf++;else maxCut=Math.max(maxCut,z[1]);
 }
 for(let k=1;k<=h;k++)for(let [r,z] of nxt[k])seen[k].set(r,h*pack+z[0]);
 layer=nxt;
 if(h===24&&(total!==1523909||asc!==234156||inf!==172868||maxCut!==27))
  throw Error("mixed bank mismatch");
 console.log(h,total,asc,inf,maxCut);
}
for(let i=1;i<=27;i++){let n=i,h=0;while(n!==1){n=n%2?(3*n+1)/2:n/2;if(++h>70)throw Error("small cutoff")}}
```

## Higher-odd-count preliminary check (not a further improvement)
An additional experiment at h=21 using j=k+1, bank through22, and splitting by n mod3 left exactly the two classes 0,1 for every one of 28,147 surviving parity words. At h=19 using j=k+1,k+2, bank through22, including comparisons at h=0 and splitting by n mod9, exactly the same five classes 0,1,3,6,7 survived for every one of 8,463 parity words. These are precisely the immediate inverse-shrink exclusions (n=2 mod3 admits O; n=4 mod9 admits EOO). So the extra register did not produce a stronger mixed join in those finite banks. It may do so at greater depth, but that is not known. The main certified improvement is from j<k and the original shared ternary address.

## Three earlier lenses
- [Minimum inverse receipt and far-peel threshold](https://github.com/eliottcassidy2000/math/commit/052c336b4722f6fa84ec5e1f045c11fc9098da19) supply the literal marked height, not expected slope.
- [Different-length named carriers](https://github.com/eliottcassidy2000/math/commit/da6f01067cd65e8d01c83e5ade64f413067245d2) retain correct target residue even when clocks differ.
- [Independent peak criteria](https://github.com/eliottcassidy2000/math/commit/e59d407461e8cd0e05c67d62b0efbad1bfee26d9) distinguish local minimum certificates from a global search.
- [The coupled CRT image-box obstruction](https://github.com/eliottcassidy2000/each-problem/commit/9d30ed4dbb49a5decd23aca9641d97956e64c5df) warns against taking a product of two compatible marginals. Here a smaller ternary cylinder is genuinely forced by the larger target residue.

Next: identify which forbidden canonical patterns force an absolute bound on the surviving infinite Pareto tree, or devise a stronger test with j>k that beats the elementary reverse-shrink residues. Neither ordinary convergence nor a counterexample follows.

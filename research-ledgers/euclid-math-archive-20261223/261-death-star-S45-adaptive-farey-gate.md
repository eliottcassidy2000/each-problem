# Transfer 261 — Exact adaptive denominator carriers by batched Farey gates

Source [death-star July17 S45 / THM-956](https://github.com/eliottcassidy2000/math/commit/e4a4ede22cae576c84af1b45ea87ecb72f6c8753). The archive correctly separates rational instants from (q,p) replicas but leaves component instantiation and the cardinality K. This transfers the component lemma into an exact adaptive denominator compiler, with a sharper width and a way to count replicas instead of discarding them.

## Sharp interval capacity

For D>=2 two distinct reduced fractions strictly between zero and one with denominators <=D have distance >=1/(D(D-1)). For distinct denominators this follows from the nonzero integer cross determinant and qb<=D(D-1); for the same denominator, distance>=1/D. The bound is sharp for D>=3 at 1/D,1/(D-1). Consequently an open component of width <=1/(D(D-1)) can hold at most one such rational instant (equality in the width is allowed since both endpoints are excluded). For a component of limiting width 1/(7v_top) it suffices that D(D-1)<=7v_top, rather than D²<7v_top.

## Batched least-denominator search

Given exact rational endpoints L=A/B and R=C/E with 0<=L<R<=1 and a denominator cap D, keep neighboring Farey fractions a/b,c/d enclosing (L,R), starting 0/1,1/1. Their determinant bc-ad=1. Every interior reduced fraction has denominator >=b+d: write its numerator-denominator vector as a positive integer combination of the neighbors using the unimodular matrix. Thus stop empty if b+d>D. If the mediant is strictly inside (L,R), it is a least-denominator fraction there. If it is <=L, replace a/b by (a+k c)/(b+k d), where
 k=min(floor((A b-B a)/(B c-A d)),floor((D-b)/d)).
The first quotient is the maximal nonnegative step staying <=L, and the second caps the search. If the mediant is >=R, symmetrically replace c/d by (c+k a)/(d+k b) with
 k=min(floor((E c-C d)/(C b-E a)),floor((D-d)/b)).
Denominator signs in these expressions are positive whenever the corresponding branch is used. Since b+d<=D and the mediant is outside the interval, k>=1. The moves preserve the determinant and enclose the entire target interval. Runs of the same update direction are batched exactly; unless the cap terminates, successive update directions alternate, so the denominators grow at least as Fibonacci numbers. Thus O(log D) quotient steps per interval. All endpoint equality cases are correctly excluded. This is an integer algorithm, not a floating approximation.

For each narrow open component, this returns either its unique primitive rational or an empty certificate. If an open set is the true deep set (depth>=6), evaluate the original depth at the returned rational to attach its exact penalty binom(c-1,5). This applies equally to the common-bad set for any specified subfamily, provided its components are narrow. The open set should be computed with literal strict bad bands; an isolated boundary is not silently added. To count all depth>=6 domains, use their actual union components, not the sum of six-subset counts.

## Divisor convolution and adaptive selection

Let A_d be the number of returned primitive rational instants with denominator d, W_d their summed penalty, for 2<=d<=D. Then for every q<=D the deep count on 1<=p<q is exactly sum_{d|q} A_d and its penalty exactly sum_{d|q} W_d. Indeed p/q in lowest terms occurs precisely for multiples of its reduced denominator, once in each such grid. This explicitly handles the nonreduced replicas that the archived carrier hypothesis needs to exclude. Reflection pairs all primitive carriers except 1/2 (which can occur only at d=2). No independent assumption about denominators is needed.

Thus the set of failing prime moduli is exactly {prime d: A_d>0}; composite carriers affect only their multiples. On an arbitrary candidate bank the marks are the union of multiples of the recorded d. Given a certified live floor on each q, compare it to the exact W-divisor sum, not 792 times a coarse component count. An adaptive selection is possible whenever any candidate wins that check; this construction does not establish the universal live floor.

## Exact replay and actual detuned ladder example

Take v_i=101*4^i+i+1, 0<=i<=6, D=200. The strict all-seven overlap has six components in (0,1) (two touching domain endpoints but excluding 0 and 1). Each has width <=1/(7v_6) and D(D-1)<7v_6. The batched search finds only 1/101 and 100/101, in two steps each. All denominator grids through 200 are free of all-seven points except q=101, which has two. An identical test at founders a=20,60,127,151 gives component counts 2,2,8,8 and actual primitive carrier counts 0,0,2,2; when present the fractions are 1/a and (a-1)/a. The five complete primitive-grid scans independently agree. 34,229 arbitrary rational interval/cap tests (D=2..70, including exact endpoint ties) agree with a brute minimum denominator search.

```js
const cmp=(x,y)=>x[0]*y[1]-y[0]*x[1];
function simplest(L,R,D){
 let a=0,b=1,c=1,d=1;
 while(b+d<=D){
  let u=a+c,v=b+d;
  if(cmp([u,v],L)>0&&cmp([u,v],R)<0)return [u,v];
  if(cmp([u,v],L)<=0){
   let k=Math.min(Math.floor((L[0]*b-L[1]*a)/(L[1]*c-L[0]*d)),Math.floor((D-b)/d));
   a+=k*c;b+=k*d;
  }else{
   let k=Math.min(Math.floor((R[1]*c-R[0]*d)/(R[0]*b-R[1]*a)),Math.floor((D-d)/b));
   c+=k*a;d+=k*b;
  }
 }return null;
}
```
Use BigInt integer division at large denominators. To reproduce the overlap components, intersect the current open intervals with each new speed's intervals ((14k-1)/(14v),(14k+1)/(14v)); restrict k to the integer range giving a strict overlap, then clip endpoints. For the modest replay values exact cross products are below JS safe-integer limits.

Three roots: [Pollock Vieta Stern–Brocot denominator detours](https://github.com/eliottcassidy2000/math/commit/e60662cb6cee2c5938b742416a95b860d7adc27b), [six-site zeta cancellation and Farey mediants](https://github.com/eliottcassidy2000/math/commit/eba8c1f3e4a4ab3f84768a05644cef44538631b9), [primitive dyadic quotient rails via divisor convolution](https://github.com/eliottcassidy2000/math/commit/65eef8b2fd7e97a1928cb9aa3ccbe24f8e97811c). Peer [prime-grid signed repairs](https://github.com/eliottcassidy2000/each-problem/commit/cc19dc47cc8885f1669022f82426c5bc7c72b33c) counts actual danger residues rather than the number of speed names; here the reduced denominator is the actual carrier mark.

This is a conditional exact compiler and restricted example, not a general supply theorem or LRC14 proof.

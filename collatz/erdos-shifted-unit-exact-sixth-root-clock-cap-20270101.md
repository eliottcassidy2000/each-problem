# Exact sixth-root clock cap by the other shifted coordinate

Use the positive shortcut inverse in shifted integer coordinates Z=x+1, E(Z)=2Z-1 and O(Z)=2Z/3 when 3 divides Z. As in [the bounded-conductor search](https://github.com/eliottcassidy2000/each-problem/commit/10899c9644e4cc067b9905d802b5e598de3af975), let X>Y>=3, follow a loop-free first descent, and stop at Z_f<Y. Let e,q be even- and odd-inverse counts. Then the last step is O, q>=1, every preterminal Z>=Y, and Z_f is even. This is a sharper elementary replacement for the square-root clock cap; the bounded-conductor premise remains.

Set a=ceil(Y/3), M=2 floor((Y-1)/2). In the original unshifted coordinate w=Z-1 the even branch is exactly doubling, whereas the odd branch becomes w -> (2/3)w(1-1/(2w)). Telescoping the multiplicative factors gives the exact identity
```
2^e = [(Z_f-1)/(X-1)] (3/2)^q prod_{O inputs Z} (2Z-2)/(2Z-3).
```
No reciprocal harmonic cancellation or approximation is necessary. The q O-inputs are distinct multiples of three >=Y. Order them increasingly; the factor is decreasing in Z. Therefore
```
2^e <= [(M-1)/(X-1)] (3/2)^q prod_{j=0}^{q-1} (6(a+j)-2)/(6(a+j)-3).
```
This exact rational upper bound keeps the actual launch X, the maximal possible terminal parity, and the actual q; no averaging over residues. In particular, if Y>=4 (a>=2),
```
2^e < [(M-1)/(X-1)] (3/2)^q [(a+q-1)/(a-1)]^(1/6).
```
For k>=2,
6 log((6k-2)/(6k-3)) < 1/(k-1/2) <= log(k/(k-1)),
where the first uses log(1+u)<u and the second convexity of 1/t averaged on [k-1,k]. Multiply and telescope. For Y=3, the k=1 term is 4/3; use the bound (4/3) q^(1/6) for the full product (non-strict if q=1).

The sixth root is the true order of the relaxed product (logarithm = (1/6)log q+O_a(1)), not a claim that actual paths attain that product. Raise to the sixth power to obtain an entirely integer search inequality, with no logarithmic or gamma evaluation. E-input ordering is not needed. This complements the named ternary weighted search but proves neither a bound on the necessary conductor nor existence of a descent.

Independent BigInt replay for 1,960 launch pairs Y=3..30, X=Y+1..Y+70, q<=7 and e<=8, loop-free first-hit search: 168 first hits, all exact factorizations and relaxed rational inequalities passed. Replay:
```js
let hits=0;
function dfs(x,Y,X,q,e,seen,os){
 if(x<Y){
  hits++;let M=2*Math.floor((Y-1)/2),a=Math.ceil(Y/3);
  let A=1n,B=1n;for(let z of os){A*=BigInt(2*z-3);B*=BigInt(2*z-2)}
  if(BigInt(X-1)*2n**BigInt(e+q)*A!==BigInt(x-1)*3n**BigInt(q)*B)throw "identity";
  let l=2n**BigInt(6*(e+q))*BigInt(X-1)**6n,r=BigInt(M-1)**6n*3n**BigInt(6*q);
  if(a>=2){l*=BigInt(a-1);r*=BigInt(a+q-1)}else{l*=3n**6n;r*=4n**6n*BigInt(q)}
  if(l>r)throw "cap";return;
 }
 if(q>=7||e>7||seen.has(x)||x%3===1)return;
 seen.add(x);
 if(x%3===0)dfs(2*x/3,Y,X,q+1,e,seen,os.concat(x));
 dfs(2*x-1,Y,X,q,e+1,seen,os);seen.delete(x);
}
for(let Y=3;Y<=30;Y++)for(let X=Y+1;X<=Y+70;X++)dfs(X,Y,X,0,0,new Set,[]);
if(hits!==168)throw hits;
```
Related [actual mixed-adic clock reset](https://github.com/eliottcassidy2000/each-problem/commit/9abf67b3120c05ca41744b37c7d31250ff120b2d): modular reachability fixes an accelerated clock but not a physical height; this bound keeps both clocks and the shifted height and requires a genuine first descent. No chronological rotation count is added.

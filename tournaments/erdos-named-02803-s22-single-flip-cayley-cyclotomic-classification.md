# Transfer 521 — complete single-backward-arc Cayley spectrum and finite-order classification

Source [opus S22](https://github.com/eliottcassidy2000/math/commit/619d7526ec4122c565210fccc8ea0752af47d22f). The real orthogonal spectrum is conjugation symmetric for EVERY tournament, so it never characterizes self-converseness. In the transitive case the roots are those of z^n+(-1)^n, not necessarily primitive roots (e.g. at even composite n). The circulant Paley spectrum is not generally roots of unity, as [klein S81](https://github.com/eliottcassidy2000/math/commit/6ca7e9471dcdc1373620fd8c68ef0ab81ebcb539) already corrected. This session gives an exact all-order answer to S22's span-to-circle question and realizes the order-30 spectrum identified as a candidate in the earlier nonintegral clock classification.

## Exact determinant from span
Let S be the skew ±1 adjacency of the transitive n-tournament, with exactly one forward arc (i,j), j-i=d, reversed. Set a=d-1 and b=n-d-1. Define O_k(t)=((1+t)^k-(1-t)^k)/2. Then
```
det(I+tS) = ((1+t)^n+(1-t)^n)/2 + 8t^2 O_a(t) O_b(t).
```
Proof: principal minors of real skew S are squares of Pfaffians. For every even vertex subset, the all-forward Pfaffian is 1 (expand the first row inductively). If the reversed edge's endpoints belong to the subset, the Pfaffian changes by minus twice its signed cofactor, which is (-1)^h when h is the number of selected interior sites between the endpoints. Thus the new Pfaffian is -1 for even h, 3 for odd h. Only odd h contributes a squared-minor increment 8. Since the total subset size is even, the number of other selected vertices outside the interval must also be odd. This is exactly the displayed product. Neither individual endpoint label nor absolute location enters, only span.

For 2<=d<=n-2 the coefficient of t^4 changes by 8ab. It therefore identifies unordered {a,b} at fixed n (sum a+b=n-2). Conversely the product is symmetric in a,b. The exact Cayley spectra of these single-backward-edge tournaments agree iff spans are d or n-d, including the boundary d=1,n-1 (which agree with the transitive spectrum).

## Classification of finite order
For U=(I+S)^(-1)(I-S), the characteristic polynomial in the interior case is
```
P(z)= [z^n+(-1)^n
       +(z+1)^2 (z^a-(-1)^a)(z^b-(-1)^b)]/2 .
```
Derive this by substituting t=(z+1)/(z-1) in the previous determinant, multiplying by (z-1)^n, and dividing by det(I+S)=2^n for a,b>0. In the boundary cases (a=0 or b=0), det(I+S)=2^(n-1) and P(z)=z^n+(-1)^n.

If U has finite order then its characteristic polynomial is integral: all roots are algebraic integers, coefficients are rational. Assume 1<=a<=b. The numerator modulo 2 reduces to
```
z^(a+b)+z^2+z^(a+2)+z^a+z^(b+2)+z^b.
```
If a=1 the term z^(b+2) is unique at highest degree unless b=1. If a>=3, z^(a+b) has uniquely highest degree. If a=2, cancellation leaves z^4+z^b, so b=4 is required. Hence the only interior integral cases are (a,b)=(1,1),(2,4) up to exchange. Their explicit polynomials are (z²+z+1)² and Φ30(z)=z^8+z^7−z^5−z^4−z^3+z+1. The Cayley matrix is orthogonal (normal, diagonalizable over C), so these have exact orders 3 and 30. This proves the complete single-backward-arc finite clock list:
* spans 1 or n−1: exact order n at odd n, 2n at even n;
* n=4,d=2: exact nonintegral clock order 3;
* n=8,d=3 or 5: exact nonintegral clock **order 30**;
* every other interior span: infinite order.

In particular the n8 order30 case is a concrete realization of an exceptional cyclotomic spectrum in the earlier broader dimension classification [S14](https://github.com/eliottcassidy2000/each-problem/commit/8f2862fa809a08cb6dcdb5e5cd2214ce24d90b83). It is nonintegral because integral orthogonal matrices are signed permutations, and an order-30 signed permutation on eight sites with no real eigenvalues cannot have characteristic polynomial Φ30: each signed cycle contributes z^r±1, none has exactly that irreducible degree-eight polynomial.

## Exact Hamilton non-identifiability
At d>=2 the Hamilton path count is 1+2^(d−1): the increasing path survives and any other path must traverse the sole backward arc j→i, with each of the d−1 intervening vertices assigned before j or after i. The exterior vertices are forced to their ascending ends. At d=1 the reversed pair is consecutive, so the board is still transitive and count 1. Thus **transitive and d=n−1 have identical Cayley spectra but Hamilton counts 1 and 1+2^(n−2)**. For interior d and n-d the same metric spectrum has unequal H unless d=n-d. In particular n8 the two order30 examples have H=5 and H=17. This is an explicit infinite family of exponential Hamilton separation despite entire circle-spectrum equality, including an exact cyclotomic case.

## Exact replay
```js
function pf(A,I){if(!I.length)return 1;let r=0;for(let i=1;i<I.length;i++)r+=(i%2?1:-1)*A[I[0]][I[i]]*pf(A,I.slice(1).filter((_,k)=>k!==i-1));return r}
function bin(n,k){if(k<0||k>n)return 0;let r=1;for(let j=1;j<=k;j++)r=r*(n-j+1)/j;return Math.round(r)}
let checks=0;for(let n=3;n<=10;n++)for(let d=1;d<n;d++){let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Math.sign(j-i)));A[0][d]=-1;A[d][0]=1;
let c=Array(n+1).fill(0);for(let m=0;m<1<<n;m++){let I=Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1);if(I.length%2===0){let p=pf(A,I);c[I.length]+=p*p;checks++}}
for(let k=0;k<=n;k+=2){let expect=bin(n,k);for(let h=1;h<=d-1;h+=2){let j=k-2-h;if(j>=1&&j%2===1)expect+=8*bin(d-1,h)*bin(n-d-1,j)}if(expect!==c[k])throw Error([n,d,k,expect,c[k]])}}
console.log(checks); // 8192
```

Three archive lenses: [honeycomb switch Pfaffian 2-torsion](https://github.com/eliottcassidy2000/math/commit/1e23fbf9e44c1fdd52dcb397265eff9f322d8743), [unit-flip Pfaffian span versus Hamilton gain](https://github.com/eliottcassidy2000/math/commit/0643a1ff8dbc62a31834b694db318db9aaa12e4a), [binary versus ternary Cayley](https://github.com/eliottcassidy2000/math/commit/d75decc61a780dc5e26000d6da953051ee5c23ab) (its period assertion needs care, as its own printed iteration already indicates). Kaczynski's [GS weight-two Hamilton interval law](https://github.com/eliottcassidy2000/each-problem/commit/4c65b96f3e304e4a3b0602c3d41a3b847f1de0ed) retains genuine nested intervals; here the same span read yields exact characteristic polynomials, and the two-sided ambiguity loses H. Next: classify the two-backward-edge finite clock families. No global spectral sufficiency, Chan–Pak or LRC proof.

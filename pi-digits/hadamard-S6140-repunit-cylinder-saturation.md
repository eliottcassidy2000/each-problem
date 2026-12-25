# Exact saturation of decimal 6/7 cylinder packing on repunit divisor clocks

2026-12-25 UTC. Rotation source [S6140 radical-clock cylinder packing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_radical_clock_cylinder_packing/README.md). Let C_L be the half-open union of length-L decimal cylinders with digits in {6,7}; A(M,L) is the largest intersection of C_L with a shifted M-grid. Let W_r be the integer r-digit 6/7 words, B=10^r.

**Theorem.** If M divides B−ε, where ε=+1 or −1, and K=(B−ε)/M, then for every L≥r+1,
```
A(M,L) = max_b |{w∈W_r : w≡b (mod K)}|.
```
In particular it is already attained by an infinite restricting-digit expansion; no more levels improve it. When M=B−1 or B+1, it is exactly 2^r, proving that the exponent log_10 2 in the archived sublinear bound cannot be improved uniformly as a bound on shifted packing.

**Upper bound.** In a common shifted grid, write two points x,x' in C_L, with difference d=k/M. Write Bx=w+t, Bx'=w'+t', where w,w'∈W_r and t,t'∈C_{L−r}. The first digit of each point and each tail is 6 or 7, so |d|<1/5 and |t−t'|<1/5. Since (B−ε)d is integral, 
```
(B−ε)d = w−w' + (t−t'−εd).
```
The last parenthesis is integral and of magnitude less than 2/5, hence zero. Thus w−w'=Kk, and distinct grid points give distinct words in a single residue class modulo K. This uses the literal two-ended carry, not equidistribution.

**Lower bound.** For ε=+1 take x_w=w/(B−1), the repeating decimal w. For ε=−1 let H=13(B−1)/9 (integer, sum of 13 times the decimal powers) and let v=H−w, which is the digitwise 6↔7 complement of w without borrows. Use the repeating two-block word wv:
```
x_w=(Bw+v)/(B²−1)=(w+H/(B−1))/(B+1).
```
In either case for all words in one residue class modulo K, x_w−x_w'=(w−w')/(B−ε) lies in (1/M)Z. Thus they fit one shifted grid and lie in every C_L. This directly distinguishes repeated and reflected 2r-periodic digit tapes, although their occupancy law is identical.

When M=B+1 at L=r, the archived arc sweep actually gives 2^r+1 (interval starts distinct, length 1/B, common baseline 2^r); at L=r+1 it drops to 2^r. When M=B−1, L=r already has maximum 2^r. The obstruction applies to the source's rational-approximation clock by using r+1 for L whenever that modulus hypothesis holds. It does not construct sufficiently strong approximants to pi, and the question about infinitely many other digits remains open.

**Exact finite cross-check.** Compare the word residue formula with the archived full cyclic phase sweep at L=r+1 for all M>1 dividing 10^r±1, 1≤r≤5: 51 checks. Example r=3, M=111 gives 3; M=91 gives 3; r=4, M=909 gives 6 and M=73 gives 1.
```js
function words(r){let w=[0];for(let j=0;j<r;j++)w=w.flatMap(x=>[10*x+6,10*x+7]);return w}
function pred(M,r,e){let C=new Map(),K=(10**r-e)/M;
 for(const w of words(r)){let k=w%K;C.set(k,(C.get(k)||0)+1)}return Math.max(...C.values())}
function sweep(M,L){let B=10**L,W=words(L),c=W.length*Math.floor(M/B),q=M%B,ev=new Map([[0,0],[B,0]]);
 const add=(x,d)=>ev.set(x,(ev.get(x)||0)+d);
 if(!q)return c;
 for(let w of W){let x=M*w%B,y=x+q;if(y>B){c++;add(x,1);add(y-B,-1)}else{add(x,1);add(y,-1)}}
 let m=0;for(let x of [...ev.keys()].sort((a,b)=>a-b)){c+=ev.get(x);if(x<B)m=Math.max(m,c)}return m}
let checks=0;for(let r=1;r<=5;r++)for(let e of [-1,1]){
 let N=10**r-e;
 for(let d=1;d*d<=N;d++)if(N%d===0)for(let M of new Set([d,N/d]))if(M>1){
  if(pred(M,r,e)!==sweep(M,r+1))throw Error('mismatch');checks++
 }
}console.log(checks);
```
Archive lenses: [Ferrers seam rigidity](https://github.com/eliottcassidy2000/math/commit/13fc6fc910bc80dc7058f48e0436a520174369ff), [missing affine slot](https://github.com/eliottcassidy2000/math/commit/342f0c8753576b7e7ae4e9d0a20673cdbbc02d53), [signed table receipts](https://github.com/eliottcassidy2000/math/commit/b12a90ab7806d1e2d9141a5035d05c3af1571640). The previous [alternating repunit Fourier orbit](https://github.com/eliottcassidy2000/each-problem/commit/847d71b1a06d9fcadcfef280c482c4d35dfdb46a) is now a literal occupancy law, not just a multiplier spectrum.

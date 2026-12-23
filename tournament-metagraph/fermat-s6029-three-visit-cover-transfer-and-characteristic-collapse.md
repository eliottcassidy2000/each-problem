# Exact banded cover-transfer operator, factorial growth, and finite-characteristic collapse (S6029)

[Archive source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/three_visit_triangle_switch_20261117/README.md) gives the three-visit gadget G, word 3 B 3 0, and proves W_k(G[B]) uses only W_j(B) with j≤k+2, with positive top. Here we determine every coefficient, the exact leading term of arbitrary iterates, and characteristic-dependent finite profile ranks.

## All-k exact transfer

W_j counts ordered nonempty spanning j-path covers. Set W_j=0 outside 1≤j≤|B| for a nonempty B. For every k≥1,
[
W_k(G[B])=\sum_{l=-5}^{2}\sum_{r=1}^{5}{k\choose r}a_{r,l}\,W_{k+l}(B).
]
The integer coefficient array, rows r=1..5, columns l=−5,−4,…,2, is
```
0   0    0    0   11   29   21  4
0   0    0   78  240  246   92 10
0   0  198  738  996  570  120  6
0 240 1056 1776 1392  480   48  0
120 600 1200 1200 600  120    0  0
```
This is an exact 8-diagonal band, not extrapolation in k. In particular uppermost coefficient is
[
4k+10{k\choose2}+6{k\choose3}=k(k+1)^2,
]
and the next one is 21k+92 C(k,2)+120 C(k,3)+48 C(k,4)=k(2k(k+2)^2+3).

**Proof of the array.** The five exterior vertices are the three spine positions and two apices. Name them 0,1,2,3,4, with the module marked by letter5. Outgoing masks of the compressed chart are (38,4,24,51,3,22). In an ordered k-cover choose r of its paths containing at least one exterior vertex; every other path is a single B run. Enumerate ordered partitions of all five exterior names into these r nonempty sets. For each exterior set, enumerate its permutations and insert at most one B letter in each of the slots before, between and after its names; retain exactly sequences with every consecutive arc present. The number of runs across those r paths is r+l, so a_{r,l} counts these configurations. Now any ordered (k+l)-cover of B can be assigned in its listed order to the B runs of this compressed trace. This lift is bijective. The choice of special path positions gives C(k,r), so the formula holds at every k and every nonempty B. The largest displacement 2 agrees with the source; negative displacement is exactly bounded by the five exterior vertices.

Reproducible array generation:

```js
const A=[38,4,24,51,3,22],B=5;
function perms(a){if(!a.length)return [[]];return a.flatMap(v=>perms(a.filter(x=>x!==v)).map(u=>[v,...u]))}
let W=Array.from({length:32},()=>Array(7).fill(0));
for(let m=1;m<32;m++){
 let names=Array.from({length:5},(_,i)=>i).filter(i=>m>>i&1);
 for(let p of perms(names))for(let s=0;s<1<<(p.length+1);s++){
  let w=[],j=0;
  for(let k=0;k<=p.length;k++){if(s>>k&1){w.push(B);j++}if(k<p.length)w.push(p[k])}
  if(w.every((v,i)=>i===0||(A[w[i-1]]>>v&1)))W[m][j]++;
 }
}
let D=Array.from({length:6},()=>Array.from({length:32},()=>Array(13).fill(0)));D[0][0][0]=1;
for(let r=1;r<=5;r++)for(let m=1;m<32;m++)for(let s=m;s;s=(s-1)&m)
 for(let a=0;a<13;a++)if(D[r-1][m^s][a])for(let b=0;b<7&&a+b<13;b++)
  D[r][m][a+b]+=D[r-1][m^s][a]*W[s][b];
console.log(D.slice(1).map((v,i)=>Array.from({length:8},(_,l)=>v[31][i+1+l-5]||0)));
```

Independent literal subset path DP plus ordered-cover convolution checked 195 actual B boards (all labeled boards of orders1..4, and 120 distinct deterministic masks at order5), 1860 k values.

## Exact leading term at every nesting depth

For the d-fold substitution G^d[B] the top coefficient in the H read is the product of the successive k→k+2 coefficients at k=1,3,…,2d−1:
[
\prod_{i=0}^{d-1}(2i+1)(2i+2)^2=2^d d!(2d)!.
]
Since W_j(TT_m)=j!S(m,j)=j^m+ lower exponentials, 
H(G^d[TT_m])=2^d d!(2d)! (2d+1)^m + O_d((2d)^m).
This strengthens the archive's base-growth obstruction to a specified amplitude. It also gives exact minimal dimension d+1 for a linear profile on transitive inputs that must answer the scalar H reads at depths 0,..,d (independent leading bases, and those d+1 reads form a sufficient profile). The whole unbounded family requires infinite dimension over Q.

## Finite characteristic: an exact upper register and actual exceptional primes

Use unordered path-cover counts V_j=W_j/j!. Let C(k,j)=Σ_r C(k,r)a_{r,j-k}. The normalized coefficient K(k,j)=j!C(k,j)/k! is an integer: fix a single unordered j-path cover of B, assign its j paths to the named runs in each ordered outer trace, then divide by k! (permuting the k nonempty paths acts freely on the resulting covers). Thus it is a legitimate physical integer transfer, not division in a finite field.

The two upward normalized entries are K(k,k+2)=k(k+1)^3(k+2), K(k,k+1)=(k+1)k(2k(k+2)^2+3). Fix ANY integer M≥2. For rows k≤M−1, columns j≥M can occur only in these two entries at k=M−2 or M−1. Their displayed factors make those entries divisible by M. Therefore V_1,..,V_(M−1) suffice for all iterated H reads modulo M, on arbitrary input tournaments. This finite-characteristic collapse is a consequence of exact integer transfer, not bounded probing. In characteristic zero there is no such fixed finite profile.

For a prime p, compute the Krylov span of e_1 and its successive right products with the (p−1)×(p−1) truncated K modulo p. Its rank is the exact minimal linear observable dimension on transitive inputs: the sequences S(m,j), j=1,..,p−1, are independent over F_p by the unit triangular evaluation at m=1,..,p−1. Any profile reproducing the full iterated scalar reads must span these functions. The following finite census (all 55 primes through257) finds rank p−1 except p=3 rank1, p=71 rank68, p=107 rank105, and p=227 rank225. Thus 107 has a literal one-dimensional defect not shared by 101,103,109 in this carrier. These are finite-prime rank results, not a claim of no other exceptions.

Replay (use fixed array above as tab):
```js
function choose(n,k){if(k>n)return 0n;let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x}
function T(k,j){let l=j-k;if(l< -5||l>2)return 0n;return tab.reduce((a,row,i)=>a+choose(k,i+1)*BigInt(row[l+5]),0n)}
function pow(a,b,p){let z=1;while(b){if(b&1)z=z*a%p;a=a*a%p;b>>=1}return z}
function rank(p){
 let n=p-1,f=[1];for(let i=1;i<=n;i++)f[i]=f[i-1]*i%p;
 let inv=f.map(x=>pow(x,p-2,p)),A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Number(T(i+1,j+1)%BigInt(p))*f[j+1]%p*inv[i+1]%p));
 let B=Array(n),v=Array(n).fill(0),rank=0;v[0]=1;
 for(let d=0;d<n;d++){
  let w=v.slice(),fresh=false;
  for(let i=0;i<n;i++)if(w[i]){
   if(!B[i]){let u=pow(w[i],p-2,p);B[i]=w.map(x=>x*u%p);rank++;fresh=true;break}
   let a=w[i];for(let j=i;j<n;j++)w[j]=(w[j]-a*B[i][j]%p+p)%p;
  }
  if(!fresh)break;
  let z=Array(n).fill(0);
  for(let i=0;i<n;i++)if(v[i])for(let j=Math.max(0,i-5);j<=Math.min(n-1,i+2);j++)z[j]=(z[j]+v[i]*A[i][j])%p;
  v=z;
 }
 return rank;
}
for(let p=2;p<=257;p++)if(!Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(d=>p%d===0)){
 let r=rank(p);if(r!==p-1)console.log(p,r);
}
```

## Dictionary

Three archive roots: triangle-module contraction through the two ports, surjection/Stirling lift of a transitive slot, and the unequal exponential-width Mandelbrot exclusion. Compare [Gauss's S191 integral two-apex continuation lattice](https://github.com/eliottcassidy2000/each-problem/commit/d5ba40257742915ec0e0f90927a414c086db7b7d) and [Hardy's elementary-CA scalar closure](https://github.com/eliottcassidy2000/each-problem/commit/666c5ddb6c0042aa7c72342f0671040be6163c9c): changing characteristic can yield an entirely different finite observable, although the original integer dynamics remains unbounded. This is a genuine characteristic-dependent finite receiver for a physical tournament grammar. It is not a construction of an absolute shtuka nor a proof of scalar count coverage.

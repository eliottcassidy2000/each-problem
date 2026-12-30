# The reflected Catalan spectra have an exact two-mark Narayana refinement

The [quadratic Catalan tree classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/60c70afdcfbca3103f461651301844060d6647f2), [real-spine distribution](https://github.com/eliottcassidy2000/each-problem/commit/1172dc7a01d828cb88d80ce2e7fb832613ce74b9), and [common sign and order of real eigenvalues](https://github.com/eliottcassidy2000/each-problem/commit/f30a2118bd76d01db94f022943629da56c6b3451) describe the reflection-fixed class. The spine measures real eigenvalue count. The following refinement retains a second literal marked pole statistic: the number of leaves of the rooted decorated tree (negative-residue pole domains adjacent to just one saddle edge). For the nontrivial n>=1 case the positive-residue root is not a rooted leaf.

## Exact joint histogram

For a conjugation-invariant sharp spectrum in dimension n, let k be its number of real eigenvalues and L its number of rooted leaves. Set m=(n-k)/2; counts are zero unless m is a nonnegative integer. Put r=floor(L/2), and define
\[
 T(m,a,r)=\frac{a}{m}\binom mr\binom{m+a-1}{r-1}\quad (m>0,a>0),
\]
with T(m,0,r)=0 for m>0; T(0,a,r)=1 if r=0 and 0 otherwise. Out-of-range binomials are zero. The exact number of spectra with the marks (n,k,L) is
\[
 \begin{cases}
 T(m,k,r),&L=2r+1,\\
 T(m,k+1,r)-T(m,k,r),&L=2r .
 \end{cases}
\]
In particular L is odd iff the terminal fixed-spine vertex is a leaf, equivalently there is one real leaf eigenvalue. All remaining leaves come in distinct complex-conjugate pairs. This is a natural geometric refinement of the uniform Catalan count, not a claim that eigenvalue magnitudes can be read off solely from leaf count.

## Proof by symmetric leaf-marked forest

Let C(z,v) enumerate ordinary rooted ordered trees by edges and leaves (the zero-edge tree has weight v). Root decomposition gives
\[
 C=v+\frac{zC}{1-zC}.
\]
This is the leaf-refined Catalan/Narayana tree carrier. Put A(z,v)=1/(1-zC(z,v)); it counts a forest of child-subtrees attached by one edge each.

For a mirror-fixed plane tree, the central spine of k edges has k intermediate vertices and one terminal vertex. At each intermediate vertex an ordered list of side subtrees determines its reflected list. These pairs double both edges and leaves, so their weight is A(z²,v²). At the terminal vertex the empty side-list makes it a genuine fixed leaf, whereas any nonempty list makes it a nonleaf. Thus the generating series with specified k is exactly
\[
 z^k A(z^2,v^2)^k\big(v+A(z^2,v^2)-1\big).
\]
This keeps the actual terminal leaf flag. Setting v=1 gives z^k C(z²)^(k+1), recovering the earlier ballot-spine law.

To extract the two-variable coefficient first let R=zC, so R=z(v+R/(1-R)) and A=(1-R)^(-1). Lagrange inversion for m>0 gives
\[
 [z^m v^r]A^a=\frac{a}{m}[t^{m-1}v^r](1-t)^{-a-1}(v+t/(1-t))^m
 =\frac{a}{m}\binom mr\binom{m+a-1}{r-1}.
\]
Selecting v or A-1 in the terminal factor gives exactly the odd and even rows of the theorem. The two counts sum over L to the known real-spine Catalan ballot coefficient.

## Conditional exact expectations and terminal leaf probability

Fix n>=1,k matching parity. All side forest choices across the k+1 spine positions are uniform after forgetting the leaf count; their count is [z^m]A(z,1)^(k+1). The total number r of paired leaves has law proportional to T(m,k+1,r). From binomial convolution, for general positive a,
\[
 \frac{\sum_r rT(m,a,r)}{\sum_r T(m,a,r)}=\frac{m(m+a)}{2m+a-1}
\]
for m>0, and zero for m=0. Indeed r binom(m,r)=m binom(m-1,r-1), and the remaining two sums are Vandermonde convolutions.

The probability that the actual fixed terminal is a leaf (the odd L rows) is the coefficient ratio
\[
 \frac{[z^m]A(z,1)^k}{[z^m]A(z,1)^{k+1}}=\frac{k(n+k+2)}{2n(k+1)}.
\]
The formula remains valid at k=0 and k=n for n>=1. Conditional mean of L is therefore
\[
 E[L\mid k]=\frac{(n-k)(n+k+2)}{2n}+\frac{k(n+k+2)}{2n(k+1)}.
\]
At the typical diffusive real-spine scale k~sqrt(n), the terminal-real-leaf probability tends to 1/2. The earlier [Rayleigh spine limit](https://github.com/eliottcassidy2000/each-problem/commit/1172dc7a01d828cb88d80ce2e7fb832613ce74b9) makes this an unconditional asymptotic for uniform conjugation-fixed projective spectra, by bounded convergence in probability. The conditional mean has leading n/2 even when the number of real poles is only diffusive. At n=5 there are 10 real-projective spectra, with marked pairs (k,L): (1,5):1, (1,4):2, (1,3):1, (1,2):1, (3,3):3, (3,2):1, (5,1):1. This is an exact refinement of the 42 -> 10 -> 1 hierarchy, not an identification with a different 42-object.

## Independent finite replay and archive context

The literal Dyck-tree enumerator checks all 82,500 trees through n=11, and 728 joint histogram entries (including impossible zero entries), including that L parity equals the terminal-fixed-leaf bit.

```javascript
const run=()=>{const trees=[[""]];for(let n=1;n<=11;n++){let v=[];for(let j=0;j<n;j++)for(const a of trees[j])for(const b of trees[n-1-j])v.push("("+a+")"+b);trees.push(v)}
 const children=w=>{let a=[],d=0,j=0;for(let i=0;i<w.length;i++){d+=w[i]==="("?1:-1;if(d===0){a.push(w.slice(j+1,i));j=i+1}}return a};
 const mir=w=>children(w).reverse().map(x=>"("+mir(x)+")").join("");
 const leaf=w=>!w?1:children(w).reduce((s,x)=>s+leaf(x),0);
 const fixed=w=>{const a=children(w);if(a.length%2){const [k,b]=fixed(a[(a.length-1)/2]);return [k+1,b]}return [0,a.length===0?1:0]};
 const choose=(n,k)=>{if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return Math.round(a)};
 function A(m,k,r){if(m===0)return r===0?1:0;if(k===0||r===0)return 0;return Math.round(k/m*choose(m,r)*choose(m+k-1,r-1))}
 let total=0,typechecks=0,res=[];
 for(let n=0;n<trees.length;n++){let hist=new Map();for(let w of trees[n]){total++;if(w===mir(w)){const [k,b]=fixed(w),l=leaf(w);if(l%2!==b)throw Error("parity");let key=[k,l].join(',');hist.set(key,(hist.get(key)??0)+1)}}
 for(let k=0;k<=n;k++)for(let l=0;l<=n+1;l++){let m=(n-k)/2,r=Math.floor(l/2),exp=m%1?0:l%2?A(m,k,r):A(m,k+1,r)-A(m,k,r);let got=hist.get([k,l].join(','))??0;if(got!==exp)throw Error(JSON.stringify({n,k,l,got,exp}));typechecks++}
 res.push({n,hist:Object.fromEntries(hist)})}
 return {total,typechecks,examples:res.slice(3,7)}
};
console.log(run());
```

Three unusually relevant archive branches:
- [Returned-switch-tree chronology and leaf bias](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/returned-tree-chronology-fuss-catalan-and-leaf-bias.md) distinguishes uniform histories from uniform geometric reports. The distribution here is uniform on spectra, not on Gaussian inputs or generated tree histories.
- [Keller weighted-dessin grade, odd trees and polygonal 3->5 transition](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/kaczynski-keller-noncoprime-grade-tree-count-odd-polygon-catalan.md) carries actual weighted leaves in a different geometric inverse. Here the reflection leaves are not automatically those weighted dessin leaves.
- [The (2,3)-Catalan triangle](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/04-computation/catalan_triangle_23.py) refines Catalan by node arities; our two-mark refinement instead keeps fixed spine and leaf parity. No implicit equality of these carriers.

This is a complete exact finite combinatorial/geometric refinement of the quadratic Gaussian class, not a new general Gaussian moments or cubic Jacobian theorem.

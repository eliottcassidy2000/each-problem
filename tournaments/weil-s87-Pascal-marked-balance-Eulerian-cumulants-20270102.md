# Three Pascal strands as marked balance probabilities: the Eulerian cumulant formula

AI-assisted extension of [S87](https://github.com/eliottcassidy2000/math/commit/9d6fb3ba03d8db2581d8e8befdeeb510f9f5949c), actual duplicate broadcast receipts read. Let A=C(2k+1,k), B=C(2k+2,k), C=C(2k+2,k+1). The source's ratios converge to (2,1,2), not (1.9,1.8,1.1): B/A=2(k+1)/(k+2), C/B=(k+2)/(k+1), A_(k+1)/C=(2k+3)/(k+2). C=2A exactly, and C-B=Catalan_(k+1). There is a literal tournament realization of these strands as counts of incident binary orientations, but not an identity with the odd-cycle fugacity.

Uniform independent labeled tournament edges on n vertices. Let I_v indicate that centered score s_v=out(v)-in(v) has minimal possible absolute value (0 for odd n, 1 for even n). For n=2k+2, p_n=Pr(I_v=1)=2A/2^(2k+1); for n=2k+3, p_n=C/2^(2k+2), so p_(2k+2)=2p_(2k+3). The adjacent nonzero absolute value 2 at odd n has probability 2B/2^(2k+2). The factors 2 are actual sign choices, not invented numerical analogies.

## Theorem: exact marked balance moments
Put ell=n-1, r=floor(ell/2), p=p_n. For a fixed marked k-set K, write F for a simple undirected graph on K, and say even if all degrees are even (Eulerian but not necessarily connected). Then
```
Pr(all marked vertices minimal-score) =
p^k sum_(F even on K) product_(v in K) a_(deg_F(v)/2),
a_j=binom(r,j)/binom(ell,2j), a_0=1.
```
In particular the indicators are pairwise independent, all joint balance probabilities are at least their independent value, and every distinct-vertex joint cumulant of order k>=3 is strictly positive (k<=n). Its exact formula is the same sum restricted to connected even F, times p^k. This is not a claim of all increasing-event association.

Proof: write each indicator as a Walsh polynomial on the ell incident signs, oriented outward. Exchangeability within a star makes its coefficient of degree d equal to p times the expectation of a product of d signs conditioned on balance. Under this conditioning the sum of all degree-d products is the coefficient of t^d in (1-t^2)^r: for ell even the balanced star has r plus/r minus; for ell odd the two possible signs of the extra entry are equally likely, and averaging (1+t) and (1-t) gives 1. Thus odd coefficients vanish and degree-2j coefficient is p*(-1)^j*a_j. In the product over marked vertices, every edge to an unmarked site must be absent (otherwise its independent sign has mean zero). For internal edges exactly zero or two appearances survive. Each selected edge appears once with each opposite outward orientation, contributing -1; vertex signs contribute (-1)^(sum_v deg(v)/2)=(-1)^|F|. These cancel. The remaining terms prove the formula with positive weights. Splitting F into connected components factors the weight, so ordinary joint moment-partition inversion shows the cumulant formula. A simple cycle spans every k>=3, giving strict positivity.

For a_1 the exact value is 1/(n-2) at odd n>=3 and 1/(n-1) at even n. Denote that denominator by d. Three marked vertices have probability p^3(1+d^-3); their cumulant is p^3/d^3. Four distinct vertices have cumulant 3p^4/d^4 (three undirected Hamilton cycles). For fixed k>=3,
```
cum(I_1,...,I_k)=p^k[(k-1)!/(2d^k)+O_k(n^(-k-1))].
```
Indeed a connected even graph uses >=k edges, with equality exactly for a spanning cycle. Each a_j=O_j(n^-j), so the remaining finite graphs with >=k+1 edges contribute the stated error. This gives a positive mixed higher-order witness where all the pair reads are identical. Let total minimal-score vertex count M=sum I_v. The exact variance is n p(1-p) by pairwise independence. The entire probability generating function also follows by summing over K and regrouping on the nonisolated support U(F) of each even graph on [n]:
```
E[(1+t)^M] =
sum_(F even on [n]) (pt)^|U(F)| (1+pt)^(n-|U(F)|)
 product_(v in U(F)) a_(deg_F(v)/2).
```
This is a separate connected-Eulerian graph expansion from the directed odd-cycle collision formula: the edge orientation signs cancel here for a different local reason. No general tournament extremum or Chan–Pak realization follows.

## Exact replay
All 33866 labeled tournaments of orders n=2..6, and every marked k=1..n, with integer Fourier coefficients and exact rational moment comparison:
```js
let checks=0,out=[];
for(let n=2;n<=6;n++){
let m=n*(n-1)/2,counts=Array(n+1).fill(0n),ell=n-1,N=1<<m,fourier=Array(ell+1).fill(0n)
for(let b=0;b<1<<ell;b++){
 let pos=0;for(let j=0;j<ell;j++)pos+=(b>>j)&1;
 let s=2*pos-ell;if(Math.abs(s)!==ell%2)continue;
 for(let d=0;d<=ell;d++){let parity=0;for(let j=0;j<d;j++)if(!(b>>j&1))parity^=1;fourier[d]+=parity?-1n:1n}
}
for(let b=0;b<N;b++){
 let score=Array(n).fill(0),q=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(b>>q++&1)score[i]++;else score[j]++;
 for(let k=0;k<=n;k++){if(k>0&&Math.abs(2*score[k-1]-ell)!==ell%2)break;counts[k]++}checks++
}
for(let k=1;k<=n;k++){
 let es=[];for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)es.push([i,j]);let num=0n;
 for(let b=0;b<1<<es.length;b++){
  let deg=Array(k).fill(0),e=0;
  for(let i=0;i<es.length;i++)if(b>>i&1){let [x,y]=es[i];deg[x]++;deg[y]++;e++}
  if(deg.some(d=>d%2))continue;
  let p=e%2?-1n:1n;for(let d of deg)p*=fourier[d];num+=p
 }
 if(num*BigInt(N)!==counts[k]*(1n<<BigInt(ell*k)))throw Error("fail");
}
out.push({n,counts:counts.map(String),fourier:fourier.map(String)})
}
if(checks!==33866)throw Error("count");
```
At n=5 the cumulative counts satisfying the first k marks for k=0..5 are [1024,384,144,56,24,24], at n=6 [32768,20480,12800,8064,5184,3488,2640]. Exact replay passed. The recent peer two-arc bank theorem and connected-block partition formula motivated retaining the named degree and Eulerian marks. Three archive links: [pair-normalized Pascal](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122), [marked lattice/ballot diagonal](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5), [complement overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0).

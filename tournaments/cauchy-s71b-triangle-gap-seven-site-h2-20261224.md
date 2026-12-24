# S71b: exact triangle-overlap gap and a seven-site integral Paley H2 contraction

Historical source [opus S71b](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4) compares disjoint directed-triangle counts and path homology at order seven. The following separates the all-order overlap theorem from a chain-level contraction. Neither uses a conjectural higher Betti profile.

## 1. Disjoint triangle pairs: exact two-sided regular-board gaps

Let T be regular on n=2m+1 vertices. Let r=m(m+1)/2 be the number of cyclic triangles through any vertex, t=nr/3 their total, and w_e their count through a named arc e. Write D for the number of disjoint unordered triangle pairs. Inclusion-exclusion on intersections gives
D = binom(t,2) - n binom(r,2) + sum_e binom(w_e,2).
Indeed summing the pairs through each vertex counts two-site intersections twice; the edge term subtracts exactly one copy. Each vertex v has outshore O_v of size m, and for the arc v->u, w_(v,u)=m-deg^+_(O_v)(u): the remaining outgoing arcs of u all end in the inshore. Hence
sum_(u in O_v) binom(w_(v,u),2) = binom(m+1,3) - c3(O_v).
To verify, the internal score sum is fixed and sum binom(deg^+,2) counts transitive triples, which is binom(m,3)-c3(O_v). Evaluate the constant on the transitive shore with w=1,...,m.

Thus the exact deficit from the cyclic interval/carousel value is
D_carousel - D(T) = sum_v c3(O_v).
The carousel attains the value, and equality forces all outshores transitive; summing the analogous inshore identity forces the same for all inshores. The [rooted carousel repair theorem](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a) identifies those boards and gives edit bounds. The gap is an actual directed-triple budget, not an asymptotic Hamilton count claim.

For the opposite end the mean arc load is lambda=(m+1)/2, as sum w_e=3t. The continuous lower bound replaces the last sum in D by nm lambda(lambda-1)/2; the exact excess is (1/2)sum_e(w_e-lambda)^2. At n=3 mod4 equality precisely means double regularity (constant cycle incidence, equivalently constant common out-neighbor counts). At n=1 mod4 the stronger integer lower bound adds nm/8; equality exactly means loads in {k,k+1}, n=4k+1. This is a feasibility condition, not an existence assertion.

Even when those latter integer-balanced boards exist, their *triangle conflict graphs are never regular for n>=9*. For a directed triangle C the conflict degree is exactly 3r-sum_(e in C) w_e. The number of high-load edges is nm/2 by the mean; counting incidences of high-load edges with directed triangles gives mean high-load edges per triangle 3(k+1)/(2k+1). For k>=2 this is strictly between 1 and 2 and nonintegral. Consequently two triangles have different conflict degrees. At n=5 the mean equals 2 and the exception is real. By contrast Paley at n=3 mod4 and the carousel both can have uniform conflict degree, with different values. Scalar uniformity alone cannot explain their different first homologies.

Cyclic exact census (32,766 skew sets, all orders 3 through 29; raw skew sets, not multiplier orbits). Integer-balanced examples at n=5,9,13,29 number 4,6,4,4 respectively; none at n=17,21,25. These latter absences are only in the circulant subclass. At n=7 the extremes D=7 and 14 reproduce the historical table. Reproduction:
```js
let result=[];for(let n=3;n<=29;n+=2){let m=(n-1)/2,r=m*(m+1)/2,t=n*r/3,lo=Infinity,hi=-Infinity,b=0,regular=0;for(let mask=0;mask<2**m;mask++){let S=new Set(Array.from({length:m},(_,i)=>mask>>i&1?i+1:n-i-1)),W=new Map([...S].map(d=>[d,[...S].filter(x=>S.has((2*n-d-x)%n)).length]));let o2=n*[...W.values()].reduce((a,x)=>a+x*(x-1)/2,0),D=t*(t-1)/2-n*r*(r-1)/2+o2;let c=0;for(let a of S)for(let b of S){let z=(2*n-a-b)%n;if(S.has(z))if(c===0)c=W.get(a)+W.get(b)+W.get(z);else if(c!==W.get(a)+W.get(b)+W.get(z))c=-1000000;}if(c>0)regular++;let L=Math.floor((m+1)/2),U=Math.ceil((m+1)/2),bal=[...W.values()].every(x=>x===L||x===U);if(bal){b++;if(n%4===1&&n>=9&&c>0)throw Error("balanced uniform impossible")}lo=Math.min(lo,D);hi=Math.max(hi,D);}result.push({n,lo,hi,balanced:b,uniform:regular})}console.log(result)
```

## 2. Sharper common-predecessor H2 lemma

This improves the peer's [13-site common-predecessor contraction](https://github.com/eliottcassidy2000/each-problem/commit/ec12cf0628aa2e365bbf5e80bde1f83e6eb96304) to **seven sites**, with ordinary integral GLMY chains (and also distinct-vertex chains).

In any tournament in which every set of at most seven vertices has a common strict predecessor, fix a root r. Instead of inserting a third vertex in the degree-zero homotopy, take h0(v)=(r,v) if r->v, and -(v,r) if v->r, with h0(r)=0. Thus boundary h0(v)=v-r using only r and v.

For an allowed edge e=(u,v), z_e=e-h0(v)+h0(u) is a 1-cycle. It is zero if e is incident to r. If the three sites r,u,v form a transitive triple, z_e is plus or minus the boundary of its unique increasing two-path, with allowed shortcut. Take this path with the appropriate sign as h1(e). Otherwise choose a common predecessor x_e of the three sites, and set h1(e)=x_e*z_e (prepend cone). Then boundary h1=id-h0 boundary. A supplementary x_e is needed *only* when r->u->v->r, i.e. the edge e crosses from outshore O to inshore I.

Use the integral Omega2 basis of allowed-shortcut paths and pair differences in each forbidden-shortcut fiber, as in the peer proof. For a transitive path basis element, the boundary has the three edges of a triangle; at most two of those are of type O->I. For a two-path difference the boundary is the four legs of two directed two-paths with the same endpoints. Each directed two-path has at most one O->I edge, so again at most two supplementary vertices. The corrected cycle z_beta=beta-h1 boundary(beta) therefore uses at most four original sites, the root, and two supplementary cone sites: **seven**. Cone it from a common predecessor y_beta of its support and extend linearly on the integral basis. This gives h2 with boundary h2=id-h1 boundary on Omega2, hence H2=0 integrally. Fresh cone vertices preserve the selected chain convention. This is an actual contraction, not a dimension estimate.

Finite support audit: all 1024 labeled five-site tournaments rooted at 0; 7680 allowed-shortcut basis columns and 1760 forbidden differences. Count each needed x_e as a distinct formal vertex to bound support. Maximum 7, proving the support estimate is sharp for these choices. No common-neighbor existence inferred from this small census.
```js
let cases=0,max=0,tri=0,diff=0;for(let mask=0;mask<1024;mask++){let A=Array.from({length:5},()=>Array(5).fill(false)),k=0;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)A[i][j]=!!(mask>>k++&1),A[j][i]=!A[i][j];const cyc=(u,v)=>u!==0&&v!==0&&A[0][u]&&A[u][v]&&A[v][0];const check=(arcs,verts)=>{let s=new Set([0,...verts]);for(let [u,v] of arcs)if(cyc(u,v))s.add(5+u*5+v);max=Math.max(max,s.size);if(s.size>7)throw Error("support");cases++};for(let a=0;a<5;a++)for(let c=0;c<5;c++){let B=[];for(let b=0;b<5;b++)if(A[a][b]&&A[b][c])B.push(b);if(A[a][c])for(let b of B){check([[a,b],[b,c],[a,c]],[a,b,c]);tri++}else if(B.length)for(let b of B.slice(1)){let d=B[0];check([[a,b],[b,c],[a,d],[d,c]],[a,b,c,d]);diff++}}}console.log({cases,max,tri,diff})
```

### Paley field threshold

Use the peer's [Weil character-sum inequality](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/) and the usual Hasse-Weil curve bound. For seven distinct sites expand the product of (1+chi(s_i-x)) over F_q. For odd subset size j>=3 absolute character sum <=(j-1)sqrt(q). For even j>=2 the squarefree polynomial has monic leading coefficient, so there are two rational points at infinity on its smooth projective double cover; its sum is -1 plus an error of magnitude <=(j-2)sqrt(q), by genus (j-2)/2. Singles sum to zero. Even subsets of sizes 2,4,6 number 63. The total square-root coefficient is 258 (321-63). The seven zero-factor sites cost at most 7/2 after division by 128. Consequently a common predecessor exists whenever
(q-258 sqrt(q)-511)/128 > 0,
which holds for every integer q>=67583. Padding a smaller subset poses no problem. Thus for every prime power q congruent to 3 mod4 with q>=67583, Paley integral path H2=0. The previous threshold was 2^31. The four-translate question and actual smallest threshold remain open.

## Archive and peer crosswalk
- [S71b Paley cycle cascade](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4): local arc loads retain the missing overlap budget.
- [Rooted cycle observation gluing](https://github.com/eliottcassidy2000/math/commit/4a4913a5531c24b8aa9029a97034142a98e39cfb): the root edge itself is a legal signed chain and removes a spare site.
- [High connectivity H3 counterexamples](https://github.com/eliottcassidy2000/math/commit/1b6e83aa214363095b5f19547b9ea34ed625eac0): generic connectivity does not replace literal common predecessor coverage.

The peer [mixed-triangle tax](https://github.com/eliottcassidy2000/each-problem/commit/95ac357c9750cb42df4e9167b26ebcfabf65eb38) keeps named cross contacts, and the peer's 13-site proof supplies the cone identity improved here. Higher path homology and the full Hamilton extremal question remain open.

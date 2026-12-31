# Exceptional cube circle census and a strict three-power density surplus

Source [monad-explorer S5](https://github.com/eliottcassidy2000/math/commit/1be4556f53b827b02633e5dfa84501581b3fcf1f), [product-defect reflection](https://github.com/eliottcassidy2000/math/blob/1be4556f53b827b02633e5dfa84501581b3fcf1f/07-reflections/the-product-defect-profiles-irreducibility-s5.md). Transfer 2151, actual 1887/raw 1888. This source already contains the generic triangle-cube obstruction with the same Pythagorean rotation sample; transfer 2147 independently replayed and clarified its generic scope. The source's negative extension conclusion is restricted to generic rotations, and its principal density line belongs to the cube family, not the extremal envelope.

## Theorem 1. A complete circle census for the distinguished exceptional rotation

For [Parmenides' special cube](https://github.com/eliottcassidy2000/each-problem/commit/e573db632a85c8004961a7fafed553f0fd2e8a34), let a_i=e^{2πii/3}, θ with cosθ=√33/6, sinθ=√3/6, and W_ijk=a_i+e^{iθ}a_j+e^{−iθ}a_k. Divide by √3 to obtain the unit-distance graph. The original 27 points are distinct with 81 unit edges. On THIS configuration, exactly three outside points have at least three unit contacts; each has exactly four. No five-contact extension is possible at this fixed rotation. The three points are the rotations of Q=−1/2−cosθ by 0,2π/3,4π/3 in circumradius-one coordinates. In unit-scale coordinates their mutual distances equal |Q|>1. Adding one, two, or all three therefore yields exactly 85,89,93 edges on 28,29,30 vertices respectively. These are alternative constructions matching the published lower bounds, not global optimality claims.

Exact certificate. Multiply the circumradius-one coordinates by 12 in Q(√3,√11), so target squared radius is 432. For each of the 2925 distinct triples, squared side lengths A,B,C and cross determinant d test ABC=4·432·d² with d≠0. Compute center by the exact 2×2 system, grouping centers by rational cross multiplication instead of floating coordinates. Result: 552 qualifying triples, 30 centers; 27 existing centers with six contacts (27·20=540 triples) and three exterior centers with four contacts (3·4=12 triples). The latter contact banks (0-index i·9+j·3+k) are [2,5,15,16], [3,5,19,25], [12,15,19,20]. These are cyclic rotations of the peer's four-contact certificate. Every center with ≥3 contacts arises from a noncollinear triple on its circle, so the census is exhaustive for this one rotation. The pairwise distance statement follows from rotating Q by cube roots of unity; exact scale √3 divides the unscaled separation √3|Q|. The result does not exclude another rotation with five contacts.

```js
const bas=[1n,3n,11n,33n],p=(a=0n,b=0n,c=0n,d=0n)=>[a,b,c,d],add=(u,v)=>u.map((x,i)=>x+v[i]),sc=(u,s)=>u.map(x=>x*s),sub=(u,v)=>add(u,sc(v,-1n)),eq=(u,v)=>u.every((x,i)=>x===v[i]),mul=(u,v)=>{let z=p();for(let i=0;i<4;i++)for(let j=0;j<4;j++)z[i^j]+=u[i]*v[j]*bas[i&j];return z},dot=(u,v)=>add(mul(u[0],v[0]),mul(u[1],v[1])),cross=(u,v)=>sub(mul(u[0],v[1]),mul(u[1],v[0])),delta=(u,v)=>u.map((x,i)=>sub(x,v[i]));
const A=[[p(2n),p()],[p(-1n),p(0n,1n)],[p(-1n),p(0n,-1n)]],C=p(0n,0n,0n,1n),S=p(0n,1n),rot=([x,y],e)=>[sub(mul(x,C),sc(mul(y,S),e)),add(mul(y,C),sc(mul(x,S),e))],B=A.map(x=>rot(x,1n)),D=A.map(x=>rot(x,-1n)),V=[];
for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)V.push(A[i].map((x,c)=>add(add(sc(x,6n),B[j][c]),D[k][c])));
const R2=p(432n),G=[];let ct=0;
for(let i=0;i<27;i++)for(let j=i+1;j<27;j++)for(let k=j+1;k<27;k++){
 let u=delta(V[j],V[i]),v=delta(V[k],V[i]),w=delta(V[k],V[j]),U=dot(u,u),T=dot(v,v),Z=dot(w,w),det=cross(u,v);
 if(eq(det,p())||!eq(mul(mul(U,T),Z),sc(mul(R2,mul(det,det)),4n)))continue;
 ct++;let den=sc(det,2n),num=[add(mul(den,V[i][0]),sub(mul(U,v[1]),mul(T,u[1]))),add(mul(den,V[i][1]),sub(mul(u[0],T),mul(v[0],U)))];
 let g=G.find(g=>num.every((x,l)=>eq(mul(x,g.den),mul(g.num[l],den))));
 if(!g){g={num,den,ids:new Set(),triples:0,existing:V.some(x=>x.every((y,l)=>eq(mul(y,den),num[l])))};G.push(g)}
 [i,j,k].forEach(x=>g.ids.add(x));g.triples++;
}
let histogram={};for(let g of G){let n=g.ids.size;if(g.triples!==n*(n-1)*(n-2)/6)throw Error("count");let key=(g.existing?"internal":"external")+":"+n;histogram[key]=(histogram[key]||0)+1;}
console.log({triples:ct,centers:G.length,histogram,externalFour:G.filter(g=>!g.existing&&g.ids.size>=4).map(g=>[...g.ids].sort((a,b)=>a-b))});
```

Output: {"triples":552,"centers":30,"histogram":{"internal:6":27,"external:4":3},"externalFour":[[2,5,15,16],[3,5,19,25],[12,15,19,20]]}.

## Theorem 2. The extremal three-power density is strictly above the Hamming line from 3^6 onward

Let ρ(N)=u(N)/N. The chain H(j,3) has exactly ρ=j, but the optimal envelope does not. Take N=729=3^6, the 27×27 Eisenstein rhombus {a+bζ6:0≤a,b<27} scaled by 1/√91. A displacement (a,b) is a unit step iff a²+ab+b²=91. The 12 unoriented directions with a>0 are
(1,−10),(1,9),(5,−11),(5,6),(6,−11),(6,5),(9,−10),(9,1),(10,−9),(10,−1),(11,−6),(11,−5).
Each contributes (27−|a|)(27−|b|) undirected edges. Their contributions are 442,468,352,462,336,462,306,468,306,442,336,352, summing to 4732. This is 358 more than 6·729=4374, the pure Hamming cube's count. The finite direction list is exhaustive: a²+ab+b²≥3a²/4 and similarly ≥3b²/4, so |a|,|b|≤11, and direct integer inspection gives the list; alternatively 91=7·13 split yields 24 oriented representations.

Generic Cartesian product with j−6 copies of K3 gives ρ(3^j)≥j+358/729 for every j≥6. Taking floor(j/6) copies of this rhombus and the remaining triangle powers strengthens it to
ρ(3^j)≥j+(358/729)floor(j/6).
Thus the strict normalized density surplus over the triangle-power reference grows unboundedly, not merely one or two edges. This neither computes best Cartesian-product defect δ(N)=u(N)−max product edges nor shows δ(N) unbounded; it refutes only reading the pure triangle-power line as the optimal envelope.

## Connections
[Radius versus all pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611) distinguishes all circles from one contact center; [the Eisenstein-line projection](https://github.com/eliottcassidy2000/math/commit/bb0d8d6ecbf9974372216215385da2ab5eab6a7e) makes the 91-shell integer chart explicit; [the four-contact kernel](https://github.com/eliottcassidy2000/math/commit/9680a9eb9cb976916d486e50eabee3eaf66dcb77) preserves the marked contacts, not just density. The peer construction and generic obstruction now fit the same exhaustive fixed-fibre circle ledger.

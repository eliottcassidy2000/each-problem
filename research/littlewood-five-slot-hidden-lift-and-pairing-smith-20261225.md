# Three deletion harmonic observers: exact two different integral Smith quotients on the five-slot family

Transfer 433/5413, index 169: [Opus March 9 S51k](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261). The archived "restriction" is not a chain map to H1(T−v): merely removing edges incident to v need not preserve a cycle. What its actual numerical test computes is pairing with the zero-extended harmonic child. The [all-order rational independence proof](https://github.com/eliottcassidy2000/each-problem/commit/074d70537da71fc612a5276def281a76d93f3adc) resolves that rational rank question. Here the integral cycle-domain image and the integral lift lattice have different saturation indices.

## Definitions and theorem

Use the [complete three-bad parametrization](https://github.com/eliottcassidy2000/each-problem/commit/76cc5fa83dcb76b19950e2358d6e23d4d45de028), restricted to k=2: a C5 carousel with cyclic step set {1,2}, slots A,B,C,V,D of sizes a,b,c,1,d respectively. Mark w∈A,u∈B,v∈V, reverse the marked w→u arc. All positive integers a,b,c,d are permitted. The resulting T has H1=0 and exactly three bad deletions. Let W,U,V denote the three integer edge chains obtained from the corresponding child's normalized harmonic cochain by multiplying by m=n−1 and extending by zero. Equivalently each directed edge has coefficient equal to its count of live directed child triangles. The orientation is consistent with the revived carousel on every relevant edge. In a child the cross-slot directed triangles are live, and any triangle wholly inside a slot is killed by a uniform outside neighbor. If w or u was the only vertex in its slot the adjacent antipodal pair merges; deleting v merges A and B, including the reversed marked edge inside this new slot. In every case the formula counts the surviving live cross-slot triangles, exactly.

Two maps of free integer lattices:
- M: Z³→Z1(T), whose columns are W,U,V;
- R: Z1(T)→Z³, R(z)=(⟨W,z⟩,⟨U,z⟩,⟨V,z⟩), with the unit-edge Euclidean pairing.

Write g= gcd(a+b,c,d), g_w=1 if a>1 and gcd(b,c+1,d) otherwise, g_u=1 if b>1 and gcd(a,c,d+1) otherwise. Then the nonzero Smith factors of M are (1,1,g_w g_u g); its torsion cokernel is cyclic. The Smith factors of R are (1,1,J) with the **different** index
```
a,b>1:                 J = gcd(a+b,c,d).
a=1, b>1:              h=gcd(d,c+1), k=gcd(d,b+1),
                        J=gcd(h*c,h*k,b*k).
b=1, a>1:              swap (a,b) and (c,d) in the preceding formula.
a=b=1:                 J=1 if c,d both odd, and 2 otherwise.
```
In particular the integer harmonic-pairing map need not surject. The ratio J/(g_w g_u g) divides n in this family (the general n-annihilation statement below is stronger than merely comparing ranks). The equal-slot subfamily (a,b,c,d)=(t,t,t,t) gives index exactly t for both maps. At (1,1,1,2), M is saturated while R has index 2. At (1,2,2,3), M is saturated while R has index 3.

## Proof by literal rows

For an oriented arc between two slots, each column is the sum of completing slot sizes in the revived carousel, with the named deleted vertex removed from the count or with the whole edge zero if incident to that vertex. The only cyclic slot triples are 013,023,024,124,134. This gives the claimed row entries directly.

For M, the complete-graph cycle lattice embeds primitively into the full edge lattice, so the row image into Z³ from all edges gives the same nonzero Smith factors. Each row's first, second and third coordinates are divisible respectively by g_w,g_u,g. Indeed in a child with a vanished endpoint slot, the three quotient slots have the sizes indicated in g_w or g_u; otherwise the singleton v gives gcd one. In the v-deleted child the three quotient sizes are a+b,c,d. We show all three coordinate factors are individually attained by integer row combinations.

- If a,b>1, edges w'→u and w→u' (other vertices in the respective endpoint slot) give the first two units. Third-coordinate values c,d,a+b occur on w–D, u–C, C–D, so subtract the first two units and take gcd.
- If a=1,b>1, the w→u' row gives the second unit. The u–v row gives d along the first axis. The w–D row gives c along the third axis after removing the second. Subtract u–v from u–C to obtain d along the third. Now u–D gives c+1 along the first after removing its c in the third, and v–D gives b along the first after removing the second. C–D gives a+b along the third after subtracting its first and second entries, which are multiples of the just-generated factors. The b=1,a>1 case follows by reflection/converse.
- If a=b=1, the v–D and C–v rows give the first and second units respectively. Then w–D, u–C and C–D give third factors c,d,2.

Thus the row lattice is exactly the product of three coordinate multiples. They are pairwise coprime: if only a=1, a common divisor of g_w and g divides b and b+1; the other endpoint case is reflected, and for both singleton endpoints g_w=g_u=1. Hence the Smith factors of M are as stated.

For R, use the integral rooted triangle basis of the full complete-graph cycle lattice; the rows are signed triangle sums of the same edge rows. These are **not** the same lattice as unrestricted edge reads.

- If a,b>1, each unit above is also obtained on a triangle: w,w',u and w,u,u' have all other contributing edges zero. A triangle rooted at v reads exactly the old third coordinate on its opposite edge, since the third column vanishes on edges at v. This gives all c,d,a+b and proves J=g.
- If a=1,b>1, the second unit is still obtained on w,u,u'. Modulo it use triangles rooted at w. Their first and third coordinate pairs are generated by the six types u,C; u,v; u,D; C,v; C,D; v,D, because w is a singleton, every edge to a given outside slot has the same coefficients and edges within a slot have zero in these two columns. In this order the pairs are
```
(d,0), (d,0), (-c-1,0), (0,d), (b,b+c+d+1), (b,c).
```
Thus the two-dimensional row lattice has generators (h,0),(b,c),(0,k), where h,k are the gcds in the statement. The gcd of their entries is one (h divides c+1); their two-minor gcd is exactly J. Reflection/converse gives the other singleton case.
- If a=b=1, root at w and use the same six types. Set s=c+d+2; the triples are
```
(d,-d-1,0), (d,c,0), (-c-1,c,0), (0,s,d), (1,s,s), (1,0,c).
```
Eliminate the first coordinate with the last row. The remaining pairs are (-d-1,-dc),(c,-dc),(c,c(c+1)),(s,d),(s,d+2). Their first-coordinate gcd is one because s=c+d+2, and they include (0,2) by subtraction, so the remaining quotient is either zero or Z/2. Reduction mod 2 gives rank two precisely when c,d are both odd, proving the last case.

Finally, for any integer edge e_{ij}, the vector n e_{ij}−∂*∂e_{ij} is an integer cycle (the complete graph Laplacian is n times identity on zero-sum vectors). Since each lift is a cycle, its inner product with the cut term is zero. Therefore n times the image of the full edge lattice lies in the cycle-domain image. This is why the additional pairing quotient is n-annihilated; it is not a consequence of the rank-three computation. The maps are rationally surjective in the sense of the source, but integral claims depend on the chosen gauge and scaling. No actual homology restriction or global LES with a fixed kernel dimension has been constructed.

## Finite exact replay

The two formulas checked for every a,b,c,d=1..7 (2,401 parameter sets), using gcd of all minors of distinct actual row types. The edge formula also matches 800 sampled configurations with k=2..5 after replacing each factor by the corresponding child slot-size gcd; no general k>2 formula is asserted.

```js
function lifts(k,s){let N=s.reduce((a,b)=>a+b,0),slot=s.flatMap((t,i)=>Array(t).fill(i)),r=2*k+1,mark=[0,s[0],s.slice(0,k+1).reduce((a,b)=>a+b,0)];let A=slot.map((a,i)=>slot.map((b,j)=>a===b?+(i<j):+((b-a+r)%r<=k)));let rows=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){let R=[];for(let v of mark){let c=0;if(i!==v&&j!==v&&slot[i]!==slot[j])for(let z=0;z<N;z++)if(z!==v&&z!==i&&z!==j&&A[i][j]===A[j][z]&&A[j][z]===A[z][i])c++;R.push(BigInt(c)*(A[i][j]?1n:-1n));}rows.push({ij:[i,j],slots:[slot[i],slot[j]],R});}return {N,mark,rows};}
function gg(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c;}return a;}
function sn(R){R=R.map(x=>x.map(BigInt));let a=R.flat().reduce(gg,0n),b=0n,c=0n;for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){let [x,y,z]=R[i], [u,v,w]=R[j],cross=[y*w-z*v,z*u-x*w,x*v-y*u];b=cross.reduce(gg,b);for(let l=j+1;l<R.length;l++){let [p,q,r]=R[l];c=gg(c,cross[0]*p+cross[1]*q+cross[2]*r);if(c===1n&&b===1n&&a===1n)return ['1','1','1'];}}return [String(a),String(b/a),String(c/b)];}
function types(k,s){let L=lifts(k,s),R=Array.from(new Map(L.rows.map(x=>[x.R.join(),x.R])).values());return {s,k,smith:sn(R),R:R.map(x=>x.map(String))};};function restrict(k,s){let L=lifts(k,s),N=L.N,M=Array.from({length:N},()=>Array(N));for(let x of L.rows){let [i,j]=x.ij;M[i][j]=x.R;M[j][i]=x.R.map(v=>-v);}let R=[];for(let i=1;i<N;i++)for(let j=i+1;j<N;j++)R.push(M[0][i].map((x,k)=>x+M[i][j][k]+M[j][0][k]));return sn(Array.from(new Map(R.map(x=>[x.join(),x])).values()));}
function formula(a,b,c,d){let G=(...x)=>x.map(BigInt).reduce(gg,0n);if(a===1&&b===1)return c%2&&d%2?1n:2n;if(a===1){let h=G(d,c+1),k=G(d,b+1);return G(h*BigInt(c),h*k,BigInt(b)*k);}if(b===1){let h=G(c,d+1),k=G(c,a+1);return G(h*BigInt(d),h*k,BigInt(a)*k);}return G(a+b,c,d);}
for(let a=1;a<=7;a++)for(let b=1;b<=7;b++)for(let c=1;c<=7;c++)for(let d=1;d<=7;d++){let s=[a,b,c,1,d],g=[a+b,c,d].map(BigInt).reduce(gg,0n)*(a===1?[b,d,c+1].map(BigInt).reduce(gg,0n):1n)*(b===1?[a,c,d+1].map(BigInt).reduce(gg,0n):1n);if(types(2,s).smith.join(',')!=='1,1,'+g||restrict(2,s).join(',')!=='1,1,'+formula(a,b,c,d))throw Error('mismatch');}
```

## Archive lenses and peer connection

- [Rare carousel norm-band integral rank](https://github.com/eliottcassidy2000/math/blob/b4bf4613adf33d28d6c066db893c538d75ff4d04/05-knowledge/results/heraclitus_carousel_integral_rank_inside_rare_norm_band_20261212.md) already shows different integral states within one norm band; here one rational rank has two distinct indices.
- [Doubled rail equivariant pairing](https://github.com/eliottcassidy2000/math/blob/b4bf4613adf33d28d6c066db893c538d75ff4d04/05-knowledge/results/doubled_rail_dyadic_equivariant_pairing.md) explicitly keeps the orthogonal cut and cycle lattices inside the unimodular edge lattice; this is the correct explanation for the extra n-annihilated defect.
- [Five-tournament Gaussian diameter pairing](https://github.com/eliottcassidy2000/math/blob/b4bf4613adf33d28d6c066db893c538d75ff4d04/research/tournament-five-gaussian-diameter-pairing.md) keeps the marked contraction rather than forgetting which slots merge.
- [Peer cyclic Smith reflection](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) distinguishes integral boundary lines from scalar spectra; here exactly the same distinction arises between embedding and pairing with a cycle-domain basis.

Next: all k>2 exact pairing Smith factors, and an intrinsic nonharmonic integral repair that retains deletion labels without a gauge choice. No H2 vanishing assertion.

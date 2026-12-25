# Affine Tate descent at order p²: complete Jordan-block criterion and minimal integral rank

25 Dec 2026. Extends [the noncoprime affine Tate orbit classification](https://github.com/eliottcassidy2000/each-problem/commit/1d4f6fc12c467e5271f9b94abf88a3ce33840efd) and [the order-four no-fixed-origin example](https://github.com/eliottcassidy2000/math/commit/444a54bcb6ef3dc6de3048f3014fbcdba028b972). We examine the specific marked lattice chart L=pΛ, M of exact order p², t=p. It illustrates an actual affine descent obstruction at every prime, not an absolute-shtuka or halting construction.

Let A=Λ/pΛ, B=M^p, C=A/(B−I)A, N=Σ_(i=0)^(p−1)B^i, D=ker(N:C→A^B). The residual component group Q=C_p acts by M on C and its norm image. Write J=M−I over F_p. Then J^(p²)=0, B−I=J^p and
`N=J^(p²−p).`
This follows from the characteristic-p geometric sum identity. Set L0=p²−p.

## Exact block classification

On a Jordan block J_s, 1≤s≤p², write the basis 1,J,…,J^(s−1), with J shifting the basis. Its coinvariant quotient C has basis 1,…,J^(c−1), c=min(p,s). The norm image has dimension u=max(0,s−L0); its basis consists of J^L0,…,J^(s−1). Therefore D has dimension c−u and is represented by the last c−u basis vectors in C.

If u=0 the norm is zero. If s=p² the norm is an isomorphism of C onto its image and every norm value has a unique descent. For intermediate block lengths
`p²−p < s < p²,`
we have 0<u<p. The fixed subspace C^M is the line spanned by J^(p−1), whose norm is zero. The norm image has a nonzero fixed line spanned by J^(s−1). Thus its nonzero fixed norms have **no fixed lift**. The same linear action on D then yields different affine torsor counts according to the marked value.

For a direct sum of blocks, put d=Σ(c−u), and let b be the number of blocks with c−u>0. For a realized norm y, if My≠y its stabilizer is trivial and the unbased descent count is p^d. If My=y, a fixed origin exists iff every intermediate block has zero norm component (full-length blocks have unique lifts, zero-norm blocks are harmless). When it exists, Burnside gives (p^d+(p−1)p^b)/p descents, since all nonidentity powers of M have the same fixed subspace and D^M has dimension b. If any intermediate block has nonzero fixed norm, no fixed origin exists; all the affine orbits have length p and the count is p^(d−1).

In particular an augmentation Jordan block s=p²−1 has d=b=1. At zero norm there are p distinct descents, while a nonzero fixed norm leaves exactly one. This is the order-four example uniformly at all primes.

## Sharp minimum integral rank

With rational fixed directions allowed, an affine twist requires an intermediate block and hence rank at least p²−p+1. It is attained by the integral companion matrix of (X−1)Φ_(p²)(X): its eigenvalues are distinct complex p²-th roots so its exact order is p², and mod p its polynomial becomes (X−1)^(p²−p+1), one Jordan block of the first intermediate size.

Without rational fixed directions, the rational representation is a direct sum of copies of Φ_p and Φ_(p²); at least one Φ_(p²) must appear. Their dimensions are p−1 and p²−p. To reach an intermediate block requires rank strictly greater than p²−p, so the next possible rank is at least p²−1. This is attained by the companion of Φ_pΦ_(p²)=(X^(p²)−1)/(X−1), the cyclic augmentation lattice. Its mod-p polynomial is (X−1)^(p²−1), a single intermediate block. Thus the exact rank costs are p²−p+1 and p²−1 respectively.

## Exact quotient replay

The following enumerates the p^c points of each Jordan quotient for p=2,3,5 and every allowed s. The norm read is its first u coefficients, with M shifting once. It checks the fixed-origin criterion and the affine Burnside fiber size for every realized norm orbit.

```js
let cases=0;
for(let p of [2,3,5])for(let s=1;s<=p*p;s++){
let c=Math.min(p,s),u=Math.max(0,s-p*(p-1)),d=c-u,total=p**c;
function dig(x,n){return Array.from({length:n},(_,i)=>Math.floor(x/p**i)%p)}
function code(a){return a.reduce((x,v,i)=>x+v*p**i,0)}
function M(x,n){let a=dig(x,n);return code(a.map((v,i)=>(v+(i?a[i-1]:0))%p))}
let fibers=new Map();for(let x=0;x<total;x++){let y=x%p**u;if(!fibers.has(y))fibers.set(y,[]);fibers.get(y).push(x)}
for(let [y,X] of fibers){if(X.length!==p**d)throw Error("fiber");
if(M(y,u)!==y)continue;let fixed=X.filter(x=>M(x,c)===x).length;
let bad=u>0&&u<c&&y!==0;
if(fixed!==(bad?0:p**Number(d>0)))throw Error("fixed");
let seen=new Set(),orbits=0;for(let x of X)if(!seen.has(x)){orbits++;let z=x;do{seen.add(z);z=M(z,c)}while(z!==x)}
if(orbits!==(X.length+(p-1)*fixed)/p)throw Error("orbit");cases++}}
console.log(cases,"fixed norm fibers");
```

This is specifically the mod-p, order-p² primary chart. Ramified integral lattices at higher modulus p^e, other vertical indices, and deck-group isomorphism refinement remain separate.

# S130: Seidel spectra, a wall-orbit obstruction at every order ≥8, and the even-order bicycle register

Actual source [mac-mini 2026-07-20 S130 / THM-1440](https://github.com/eliottcassidy2000/math/commit/046b05e905d27f987f064fa82b547bca5e643c43), session, theorem and replay read. Its sine/cosine comparison is motivational; the linear parity mechanisms are exact. The root normalization below uses [the wall classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/d1a287231a21e8fe28a77a89cbfc820ab4575568) and [the independent arbitrary-anchor proof](https://github.com/eliottcassidy2000/each-problem/commit/2cc07dad6e6b96c9956019c37659825f920cf0b5).

## 1. Exact switching spectrum census

Normalize a fixed root to be a source by switching, so a labeled normalized board is a free tournament on n−1 sites. Encode its bits on lexicographic pairs, first pair LSB, 1 for a forward arc. To find the entire orbit under permutations and switches, choose each possible root of the original board, make it a source, and permute its remaining vertices. This is exhaustive because each labeled board has a unique root-source normalization in its labeled switching orbit. Mark the normalized masks so that scanning the full (n−1)-vertex cube gives each switching-isomorphism class once. For spectra use exact integer coefficients, not numerical eigenvalue rounding: coefficient of x^(n−2j) is the sum of squared Pfaffians of the principal 2j-site skew matrices. Use recursive Pfaffian expansion on the finite subsets.

| n | switching classes | distinct spectra |
|---:|---:|---:|
|3|1|1|
|4|2|2|
|5|2|2|
|6|6|6|
|7|12|11|
|8|79|50|

Order eight has 33 singletons, 8 doublets, 7 triplets, one quartet and one quintet of switching classes at common spectrum. Appending the full **unmarked vertex-deletion spectrum deck** gives 66 distinct registers for 79 classes, with exactly thirteen doublets (no larger fiber), least normalized masks:
     
    (144,167), (145,163), (151,175), (177,179), (273,291),
    (274,277), (276,306), (280,305), (284,297), (292,301),
    (664,665), (4643,4658), (4709,4722).
     
The old order-seven pair 73,81 is distinguished by the deletion-spectrum multiset. Both have zero wall-realizable labeled representatives in their switching orbit. At eight, the original spectrum alone does NOT determine whether *any member* of a switching orbit is wall-realizable. Three spectral fibers have differing wall counts, with switches taken modulo complement:
     
    masks (42,137,147): counts (14,0,0)
    masks (152,290): counts (30,0)
    masks (677,4657,4705): counts (0,30,0).
     
This is a switching-invariant geometric property (existence somewhere in the switch orbit), distinct from wall admissibility of a particular board. The thirteen joint-spectrum/deletion-deck doublets have equal wall-admissible counts within each pair: 48 for (144,167), 72 for (151,175), zero for all others. This last equality is finite evidence only.

## 2. All orders, not just common multiples

Take the two root-normalized leaders 42 and 147 at order eight. Their out-neighbor row masks (bit j signifies arc to j) are:
     
    A = [254,168,2,4,14,28,62,124]
    B = [254,76,16,4,10,30,60,126].
     
Both have skew characteristic polynomial P=x^8+28x^6+182x^4+252x²+49. Deleting vertex 0 of A, or vertex 3 of B, gives the same polynomial Q=x^7+21x^5+99x³+71x. The original A is wall-realizable: switch mask 85 gives SCC masks 253 and 2, each original-transitive. In the entire labeled switch orbit of B, no member is wall-realizable: all 128 original switches modulo complement, and all 128 potential witness switches for each, were checked literally by SCC and original-transitivity. The complete switch-orbit comparison does not assume a spectral distinction.

Replace the marked vertex in each by a transitive fiber of t≥1 vertices. For any such fixed t-site skew block F, write D(x)=det(xI−F), g(x)=1ᵀ(xI−F)⁻¹1. If M=xI−S_deleted and u is the original signed row from the expanded vertex to the residual, then P=xQ+uᵀadj(M)u. The inflated skew matrix has rank-one cross blocks 1uᵀ and −u1ᵀ; Schur complement gives its characteristic polynomial
     
    D(x) · [Q(x)+g(x)(P(x)−xQ(x))].
     
This is a polynomial identity (derive generically, then clear denominators), entirely determined by P,Q and the common fiber. Thus the inflated A,B are cospectral for **every t**, hence every order n≥8, not merely a common multiple. On the A side any transitive fiber at the same geometric position is an admissible refinement, ordered consistently in the total tie order. On the B side every potential switch retains the old B switching class as an induced card by selecting one vertex from the fiber, so heredity rules out admissibility anywhere in its orbit. In particular the inflated boards cannot be switching-isomorphic. This proves the all-order failure of spectrum to detect switching-orbit wall existence; the first such failure is eight by the finite census. No fixed-clock or LRC assertion follows.

Independent Pfaffian replays for t=1..5 matched exactly; successive coefficient lists start (1,28,182,252,49), (1,36,286,532,169), (1,45,418,994,541,49), (1,55,586,1742,1445,267), (1,66,799,2908,3343,1026,49).

## 3. Correction: actual splitting field of the seven-site collision

The source's Q(√2) is the field of the two nonrational SQUARED magnitudes, not the full splitting field. For either quartic x⁴±14x²+17, set a=±7+4√2 (sign chosen consistently with the roots); conjugate a′=±7−4√2, aa′=17. The splitting field is F=Q(√2,√17,√a). The norm of a over Q is 17 and that of a/17 is 1/17. Neither is a square in Q, hence neither a nor a/17 is a square in Q(√2). In a quadratic extension by √17, a scalar from the base can become a square only if it or its quotient by 17 was already a square (expand (u+v√17)²). Thus [F:Q]=8; the quartic is irreducible and its Galois group is a Sylow-2 subgroup of S4, dihedral of order 8. The three quadratic subfields are Q(√2), Q(√17), Q(√34), since they already occur and D4 has exactly three index-two subgroups. Adjoining √−7 for the skew-polynomial x²+7 (or √7 for the Hermitian spectrum polynomial) doubles the degree to 16. The full group is D4×C2. This is an exact field correction, not a consequence of the numerical rhyme.

## 4. The even-n cut/cycle split: what no invariant projection can do, and what one marked root repairs

Here work with the ordinary F₂ edge space E on unordered pairs, with its **linear** permutation action, not the affine tournament-orientation relabeling. Let ∂:E→V be the incidence map, L=∂ᵀ∂, cut C=im∂ᵀ, cycle Z=ker∂. At even n≥4, ∂∂ᵀ=J on V, so L²=0, image L=C∩Z, rank n−2. The source's assertion 'image is even iff n odd' means *the entire map* I+L lands in the cycle space iff odd n; at even n particular inputs can already be even. At odd n the map I+L is the canonical cycle projection.

Every S_n-equivariant linear endomorphism of E is αI+βL+γJ_E, because two unordered edges are equal, share one vertex, or are disjoint. If it annihilates the cut space, then L already kills cuts at even n. Apply the map to a nonzero even cut (a two-vertex set): J_E kills it (its number of edges is even) forcing α=0. Apply to a singleton cut (odd edge count), forcing γ=0. Thus the ONLY nonzero equivariant read on the quotient E/C into E is L itself, whose image is the bicycle subspace. In particular no equivariant linear section of E/C exists at even n≥4 (dimension quotient (n−1)(n−2)/2 > n−2 for n≥4); no equivariant cycle projection exists either. The lost dimension of L on the quotient is (n−2)(n−3)/2.

A single marked root r repairs this in an exact S_(n−1)-equivariant way. Gauge-fix incident root bits to zero by the unique switch modulo complement. The remaining (n−1)-site binary graph x has odd order, so uniquely split x=z+∂'ᵀ d with z an even graph on those sites and d=∂'x the zero-sum degree vector, since ∂'∂'ᵀ is identity on zero-sum vectors. Lift d with root coordinate zero: L on the original gauge-fixed edge vector is precisely ∂ᵀ(d,0) and gives every bicycle uniquely. The z register is independent and has the lost dimension. A marked root therefore splits the full switching quotient into an (n−2)-bit bicycle register plus the exact cycle space on n−1 sites; forgetting the mark cannot be replaced by an equivariant linear selection.

## Replay and scope

Exact normalized cube enumeration and Pfaffian coefficients:
```js

function adj(n,mask){let a=Array(n).fill(0),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++){if((mask>>k)&1)a[i]|=1<<j;else a[j]|=1<<i;}return a}
function sw(a,s){let all=(1<<a.length)-1;return a.map((x,i)=>x^((s>>i)&1?all^s:s))}
function scc(a){let r=a.map((x,i)=>x|(1<<i));for(let k=0;k<a.length;k++)for(let i=0;i<a.length;i++)if(r[i]>>k&1)r[i]|=r[k];let todo=(1<<a.length)-1,out=[];while(todo){let i=31-Math.clz32(todo&-todo),m=0;for(let j=0;j<a.length;j++)if((r[i]>>j&1)&&(r[j]>>i&1))m|=1<<j;out.push(m);todo^=m}return out}
function trans(a,m){for(let i=0;i<a.length;i++)if(m>>i&1)for(let j=0;j<a.length;j++)if((m&a[i])>>j&1){if((m&a[j])&~a[i])return false}return true}
function good(a,b){return scc(b).every(m=>trans(a,m))}
function brute(a){for(let s=0;s<1<<(a.length-1);s++)if(good(a,sw(a,s)))return true;return false}
function close(b,m){let all=(1<<b.length)-1,active=all^1;while(true){let add=0;for(let i=1;i<b.length;i++)if(!(m>>i&1)){let bits=b[i]&m;if(bits&&bits!==m)add|=1<<i}if(!add)return m;m|=add}}
function modules(b){let M=new Set();for(let i=1;i<b.length;i++){M.add(1<<i);for(let j=i+1;j<b.length;j++)M.add(close(b,(1<<i)|(1<<j)))}return M}
function poly(a){let n=a.length,all=(1<<n)-1;if(trans(a,all))return true;let t=all^1^a[0],b=sw(a,t);for(let m of modules(b)){let i=31-Math.clz32(m&-m),s=(all^m)&~b[i];if(good(a,sw(b,s)))return true}return false}
function exactModules(b){let out=new Set();for(let m=2;m<1<<b.length;m+=2)if(close(b,m)===m)out.add(m);return out}

function perms(a){let out=[];function f(i){if(i===a.length){out.push(a.slice());return;}for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];f(i+1);[a[i],a[j]]=[a[j],a[i]]}}f(0);return out;}
function normalize(a,v){let s=((1<<a.length)-1)^a[v]^(1<<v);return sw(a,s)}
function maskRooted(b,p){let m=0,k=0;for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++,k++)if(b[p[i]]>>p[j]&1)m|=1<<k;return m}
function pf(a,mask){if(mask===0)return 1;let bit=mask&-mask,i=31-Math.clz32(bit),r=mask^bit,z=0,sign=1;for(let y=r;y;y&=y-1){let b=y&-y,j=31-Math.clz32(b);z+=sign*((a[i]>>j&1)?1:-1)*pf(a,r^b);sign=-sign;}return z;}
function polyCo(a,mask){let z=Array(Math.floor(a.length/2)+1).fill(0);for(let s=mask;;s=(s-1)&mask){let k=s.toString(2).replace(/0/g,'').length;if(k%2===0)z[k/2]+=pf(a,s)**2;if(!s)break}while(z.length>1&&z[z.length-1]===0)z.pop();return z.join(",")}
function switchingClasses(n){let k=n-1,N=1<<(k*(k-1)/2),seen=new Uint8Array(N),P=perms(Array.from({length:k},(_,i)=>i)),spec=new Map(),classes=0,representatives=[];for(let m=0;m<N;m++)if(!seen[m]){classes++;let a=adj(k,m).map(x=>x<<1);a.unshift((1<<n)-2);let specKey=polyCo(a,(1<<n)-1),del=a.map((_,i)=>polyCo(a,((1<<n)-1)^(1<<i))).sort().join(";"),row={m,specKey,del};representatives.push(row);if(!spec.has(specKey))spec.set(specKey,[]);spec.get(specKey).push(row);for(let v=0;v<n;v++){let b=normalize(a,v),rem=Array.from({length:n},(_,i)=>i).filter(i=>i!==v);for(let p of P){let z=0,jj=0;for(let i=0;i<k;i++)for(let j=i+1;j<k;j++,jj++)if(b[rem[p[i]]]>>rem[p[j]]&1)z|=1<<jj;seen[z]=1}}}let hist={};for(let v of spec.values())hist[v.length]=(hist[v.length]||0)+1;return {n,classes,spectra:spec.size,hist,collisions:[...spec.values()].filter(x=>x.length>1)}}
for(let n=3;n<=8;n++){let r=switchingClasses(n);console.log(r);}

```
For the two concrete boards the literal second switch loop is simply
```js
// same adj, sw, good, brute as above
for (const m of [42,147]) {
  let a=adj(7,m).map(x=>x<<1); a.unshift(254);
  let pass=[]; for(let s=0;s<128;s++) if(brute(sw(a,s))) pass.push(s);
  console.log(m,pass);
}
```
The algebraic identities and exact finite witnesses, not floating point coincidences, are the basis of the all-order claims. Related archives: [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [deletion labels versus inclusion](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2), [normalized cocycle of a flipped board](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3). No claim about all-order joint spectrum+deck wall counts, Hamilton-path maximality, or Lonely Runner.

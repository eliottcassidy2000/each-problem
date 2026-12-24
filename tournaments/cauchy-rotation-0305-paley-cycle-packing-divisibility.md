# S12: exact affine divisibility for Paley odd-cycle packings

Source [opus Mar6 S12](https://github.com/eliottcassidy2000/math/commit/f7fef84cc2c42db7f10a9bc9e60e2e09cf5c1b66) asks systematically which alpha_k are multiples of |Aut(Paley)| after noticing alpha_3(Paley11)=1155=55*21. Let alpha_k count unordered sets of k vertex-disjoint directed odd simple cycles length>=3, with all directed cycles counted rather than just their supports. For prime p≡3 mod4 let G=F_p ⋊ Q, where Q is the nonzero-square subgroup (order q=(p−1)/2). G acts on these packings. We establish exact universal prime-power factors and an explicit quotient test for the remaining primes. No claim about real-rootedness is needed.

## Translation and multipliers

For k>=2, no order-p translator fixes a packing. Translation acts transitively on vertices, so a nonempty invariant packing must cover all p vertices. Its components either form an orbit of length p (impossible with k<=p/3) or each is itself fixed, then each must cover all vertices. The latter forces k=1. Therefore p divides alpha_k for k>=2. For k=1 the invariant cycles are exactly the constant-step Hamilton cycles with nonzero square step: a translation acts as a rotation of their cyclic ordering, and their successor map commutes with every translation, hence is x→x+d. Thus alpha_1≡(p−1)/2 mod p. This already explains the mismatch between alpha_1 and alpha_3 divisibility at p11.

Let ell be an odd prime dividing q. Every order-ell element of G is affine conjugate to a centered scalar of order ell, fixing just one center. If a directed cycle is setwise fixed by this element, its action on the cyclic order is a rotation; it cannot contain the center (a nontrivial rotation has no fixed vertices; pointwise fixing the entire cycle is impossible). Hence its length is a multiple of ell. Likewise any invariant packing cannot contain the center in a nonfixed cycle, as the cycle containing that vertex would have to be fixed. Thus an invariant packing occupies at most p−1 vertices, and all but f of its k cycles come in ell-orbits, f≡k mod ell. Fixed cycles have length at least ell (ell>=3); other cycles length>=3. Consequently a necessary condition is
3k+(ell−3)(k mod ell) <= p−1.
If it fails, every packing stabilizer has order prime to ell, by Cauchy's theorem. Each orbit size therefore contains the FULL ell^v_ell(q) factor, not merely ell. Together with p for k>=2 this is a uniform divisibility theorem.

## Maximal packing at p≡11 mod12

Write p=3k+2 (k=(p−2)/3), q odd and coprime to3; every prime ell|q is >=5. Since 3k≡−1 mod ell, k mod ell is nonzero. Thus 3k+(ell−3)(k mod ell)>=p>p−1. All scalar prime stabilizers are excluded, and p is also excluded. The action of G on maximal k-packings is FREE. In particular
(p(p−1)/2) divides alpha_((p−2)/3) for every p≡11 mod12.
This is an exact group-action explanation of 1155/55=21 at p11; for p≡7 mod12 the same statement is false. Example p7 alpha_2=7 not divisible by 21.

## The other shore p≡7 mod12: exact prime-modular quotient

Now k=(p−1)/3. Every maximal packing consists of exactly k triangles and leaves one vertex unused. Invariance under a centered scalar means that unused vertex must be the center0. The remaining sites split into m=(p−1)/ell orbits O_i of size ell.
For ell>3 no triangle can itself be setwise fixed. An orbit of ell disjoint triangles must use three DISTINCT scalar orbits, one vertex from each in a representative. If it used two vertices from the same scalar orbit, their translates would collide. Conversely a triangle with one vertex per scalar orbit gives an orbit of ell disjoint triangles covering exactly those three scalar orbits. Anchor the first orbit at one fixed representative; the other two choices range over their ell members. Thus give each unordered triple of distinct orbit indices weight w_ijk equal to the number of these ell² choices forming a directed triangle. The invariant maximal packing count is the weighted perfect 3-matching number on the m scalar orbits. For ell=3, additionally each single orbit can be covered by its unique internal directed triangle (the order3 rotation acts transitively on the three vertices, forcing a cyclic orientation). So allow singleton blocks of weight1 as well. This bijection is exact and disjoint.

The resulting fixed-packing count F_ell gives alpha_k≡F_ell mod ell by the orbit-count congruence for the cyclic scalar action. In particular F_ell nonzero mod ell disproves divisibility by ell, even when all individual triangles look symmetric. Exact examples:
- p=7, ell=3, scalar 4, 2 quotient sites: F=1, residue 1.
- p=19, ell=3, scalar 11, 6 quotient sites: F=124, residue 1.
- p=31, ell=3, scalar 25, 10 quotient sites: F=57116, residue 2.
- p=31, ell=5, scalar 4, 6 quotient sites: F=517, residue 2.
- p=43, ell=3, scalar 36, 14 quotient sites: F=56206053, residue 0.
- p=43, ell=7, scalar 4, 6 quotient sites: F=1753, residue 3.
- p=67, ell=11, scalar 9, 6 quotient sites: F=10225, residue 6.
- p=79, ell=13, scalar 64, 6 quotient sites: F=19813, residue 1.
At p31 the maximal packing is divisible by31, but not by3 or5: both quotient residues are2. This is the same prime where [S4 rotation298](https://github.com/eliottcassidy2000/each-problem/commit/dcfca9295279e8674fa03a3a39d31078b5994da6) finds five rather than eight cyclic Steiner systems. Distinguish the two objects: here scalar-invariant disjoint triangle packings on vertices; there additive-invariant exact edge coverings by many triangles.

## Replay

Generate scalar orbits by repeatedly multiplying by g of order ell. For each i<j<k anchor a=O_i[0] and count pairs b in O_j,c in O_k with A(a,b)=A(b,c)=A(c,a). A subset DP D(empty)=1 selects least uncovered orbit i, adds D(S minus i) if ell=3, plus sum w_ijk D(S minus {i,j,k}) over triples contained in S. This yields the fixed counts in the table by exact integers.

For independent small-order cycle-packing DP, use least vertex in each cycle and endpoint subsets so all cyclic orders, not just the first on each support, are counted:
```js
function pack(n,A){
let N=1<<n,pop=new Uint8Array(N),cy=new Float64Array(N);
for(let x=1;x<N;x++)pop[x]=pop[x>>1]+(x&1);
for(let v=0;v<n;v++){let dp=Array.from({length:N},()=>new Float64Array(n));dp[1<<v][v]=1;for(let s=1<<v;s<N;s+=1<<(v+1)){if(!(s>>v&1))continue;for(let i=v;i<n;i++)if(dp[s][i]){let q=dp[s][i];if(i!==v&&pop[s]>=3&&pop[s]%2&&A(i,v))cy[s]+=q;for(let j=v+1;j<n;j++)if(!(s>>j&1)&&A(i,j))dp[s|1<<j][j]+=q}}}
let h=Math.floor(n/3),p=Array.from({length:N},()=>new Float64Array(h+1));p[0][0]=1;for(let s=1;s<N;s++){let bit=s&-s,q=s^bit;for(let k=0;k<=h;k++)p[s][k]=p[q][k];for(let u=s;u;u=(u-1)&s)if((u&bit)&&cy[u])for(let k=1;k<=h;k++)p[s][k]+=cy[u]*p[s^u][k-1]}return Array.from(p[N-1])
}
for(let p of [3,7,11]){
 const sq=new Set(Array.from({length:(p-1)/2},(_,i)=>(i+1)**2%p));
 console.log(p,pack(p,(i,j)=>sq.has((j-i+p)%p)));
}
```
Outputs [1,1], [1,80,7], [1,21169,10879,1155]. Roots S12 Paley alpha divisibility/verification bug, S298 difference register, S281 conductor, S278 cycle-cover cancellation. Peer robust Paley marker work [S24](https://github.com/eliottcassidy2000/each-problem/commit/1f98cf91283c592fcce2bb67b81568623d163dba) similarly retains the actual affine orbit rather than merely its count. This is an exact structural divisibility and exclusion lemma, not an infinite-prime theorem or a proof of the independence polynomial real-root conjecture.

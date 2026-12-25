# Reflected directed cycles require a different last-edge seam

Transfer 385; [Opus S57](https://github.com/eliottcassidy2000/math/commit/24a89e243443a360ad3c549dddf127c48e64cc15) counts reflected Hamilton path orbits. Extend the literal reflection calculation from paths to individual directed odd cycles of every length.

Let T be an odd circulant on n=2m+1 and act on cycles by inversion followed by reversal of their cyclic order. A fixed directed cycle of length 2r+1 has a unique fixed vertex of its reversed cyclic order; since inversion has unique fixed site 0, its rooted representation is precisely

    0 → x1 → … → xr → −xr → … → −x1 → 0,

with one signed representative from each of r distinct antipodal pairs. The last seam xr→−xr is required, i.e. −2xr lies in S. This distinguishes fixed cycles from fixed Hamilton paths. Starting at0 in the forward direction, use a DP on antipodal-pair subsets and current signed vertex; whenever the seam holds record the value at that subset size. It counts each fixed directed cycle once (center and direction are fixed). No full cycle conflict graph and no identification of multiple directed cycles on the same support.

At prime p, nontrivial translations cannot fix a proper support. On a Hamilton cycle a nontrivial translation fixed cycle must be a constant-step cycle (because the translation is a rotation in the cycle order of prime length); there are m such cycles. Thus with c_l ordinary directed cycle counts and F_l above, the number of dihedral cycle orbits is

    (c_l + p F_l + (p−1)m [l=p])/(2p).

Every reflection has the same fixed count by translation. At p7, lengths3,5,7 respectively: Paley c=(14,42,24), F=(0,6,6), giving 1,6,6 orbits. Interval c=(14,28,17), F=(2,4,5), giving 2,4,5. The total fixed cycle observer and the H observer are not interchangeable.

**An exact mod-eight seam.** For l=3, F_3=|{x∈S:−2x∈S}|. In Paley, F_3=m if χ(−2)=+1 (p≡3 mod8), else0 (p≡7 mod8). In the carousel F_3=ceil(m/2). This is a literal marked reflection parity effect rather than an unrestricted cycle-count difference (regular c3 is fixed). 

Selected computed fixed-cycle vectors, indexed l=3,5,…,n:
 p11 Paley (5,10,40,75,85); interval (3,12,39,88,103).
 p19 Paley (9,36,288,1710,9234,38988,124974,265923,282519);
     interval (5,40,290,1840,9770,41316,131817,283656,308475).
 p23 Paley (0,66,594,5280,38280,240174,1247422,5187820,16173916,33623678,34953886);
     interval (6,60,555,4640,34040,213036,1114439,4695632,14901330,31648468,33870117).
All are exact counts of actual cycles, not support approximations. p31 also runs with pair masks; no factorial enumeration needed. Reproduction:
```js
const fixed=(n,S)=>{let m=(n-1)/2,q=1<<m,adj=new Set(S),D=new Float64Array(q*(n-1)),pc=new Uint8Array(q),F=Array(m+1).fill(0);for(let z=1;z<q;z++)pc[z]=pc[z>>1]+(z&1);let pair=i=>Math.min(i,n-i)-1;for(let i=1;i<n;i++)if(adj.has(i))D[(1<<pair(i))*(n-1)+i-1]=1;for(let mask=1;mask<q;mask++)for(let i=1;i<n;i++){let v=D[mask*(n-1)+i-1];if(!v)continue;if(adj.has((2*n-2*i)%n))F[pc[mask]]+=v;for(let j=1;j<n;j++)if(!(mask>>pair(j)&1)&&adj.has((j-i+n)%n)){let k=(mask|(1<<pair(j)))*(n-1)+j-1;D[k]+=v;if(!Number.isSafeInteger(D[k]))throw Error("overflow")}}return F.slice(1)};
for(const p of [7,11,19,23,31]) console.log(p,fixed(p,Array.from({length:(p-1)/2},(_,i)=>i+1)),fixed(p,[...new Set(Array.from({length:p-1},(_,i)=>(i+1)**2%p))]));
```
The [peer's reflection-fixed odd-pack polynomial](https://github.com/eliottcassidy2000/each-problem/commit/7b550544168cd3ef3fbcc79ab0147ac925975d41) requires the extra paired blocks; our seam is exactly its central individual fixed-cycle case, now with explicit all-length prime Burnside weights. This has no implication for ordinary H extremal behavior.

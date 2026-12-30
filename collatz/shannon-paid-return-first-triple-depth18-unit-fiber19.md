# The first all-clock strict 7/4 return triples are not unit triples

Extend [Hardy's all-clock certificate through depth 17](https://github.com/eliottcassidy2000/each-problem/commit/e53cef2156989970ab686a29e39d0e5abf697568), retaining the strict forward debt condition 7j-4K_j>0 at every proper odd checkpoint, and final K>=ceil(7m/4). Exact full proper-prefix enumeration through depths 18 and 19 gives:

| odd depth | prefixes | singleton bins | double bins | triple bins | largest unit fiber |
|--:|--:|--:|--:|--:|--:|
|18|7,510,193|7,427,422|41,381|3|2|
|19|24,812,400|24,461,833|175,177|71|2|

No bin has four or more. All 74 triple bins consist of three roots in an arithmetic progression with common gap 4. The quotients of their carries by 3^m occupy every residue modulo 3, so for any terminal lift exactly one of the three roots is divisible by 3. Thus the first *unrestricted* triple is at depth 18, while on the actual odd 3-unit graph every fiber still has size <=2 through depth 19, for EVERY final K. This is a finite-clock result, not an all-depth bound or convergence proof.

## The three initial triples

For m=18, P=3^18=387420489, the carry residues and quotient / final proper clock pairs are:

- 11463239: (2,27),(6,29),(10,29)
- 234322832: (1,23),(5,29),(9,29)
- 279672464: (1,23),(5,29),(9,29).

Each triple has exactly two fresh pairs and one inherited pair (equal last exponent), using the definition of a fresh final meeting in the source. For the first residue at K=32, actual positive roots 6197530863, 6197530859, 6197530855 all land at y=559038119, with respective exact odd-valuation words:

    1,1,1,2,1,1,1,1,3,2,1,1,1,1,4,2,3,5
    1,2,2,1,1,2,2,1,2,1,1,2,2,3,1,1,4,3
    1,1,2,1,1,2,4,1,2,2,2,1,1,3,1,2,2,3

Verified by direct BigInt odd iteration, every proper debt positive, terminal debt -2. The first root is divisible by 3; the others are units. Adding 2*3^18 to the terminal increases each root by 2^33 and cyclically moves the excluded root. This yields the other two possible unit choices for the same triple. No claim these are hypothetical bad owners.

## Exact finite enumeration replay

For each m let P=3^m and J=floor((7m-1)/4). Enumerate proper increasing partial sums k satisfying 4k<7j; their carry C does not depend on the last exponent. Pack r=C mod P, q=floor(C/P), and last proper sum k into an exact integer r*4096+64*q+k. Both q and k are <64 on the tested depths, checked at generation. Sorting groups literal residues without hash assumptions. In a bin [q_i], any source is x_i=T-q_i for a common T=(2^K y-r)/P. Taking y in any allowed odd lift modulo 3^(m+1) cycles T mod3; unit capacity is len-min(count q_i in each mod 3 class). This proves the all-clock filter without selecting terminal representatives one at a time. Every relevant r is a unit mod3 since C has last term a power of 2. All packed numbers are <2^53. Exact replay:
```js
for(const [m,n] of [[18,7510193],[19,24812400]]){
 const P=3**m,J=Math.floor((7*m-1)/4),B=4096,A=new Float64Array(n);
 let i=0;
 function rec(j,k,C){
  if(j===m-1){if(k>=J)return;
   const c=3*C+2**k,q=Math.floor(c/P),r=c-q*P;
   if(q>=64||k>=64||i>=n||!Number.isSafeInteger(r*B+q*64+k))throw Error("overflow");
   A[i++]=r*B+q*64+k;return}
  const hi=Math.min(Math.floor((7*(j+1)-1)/4),J-(m-j-1));
  for(let k2=k+1;k2<=hi;k2++)rec(j+1,k2,3*C+2**k)
 }
 rec(0,0,0);if(i!==n)throw Error(i);A.sort();
 let hist={},pairs={},unitmax=1,triples=0;
 for(let p=0;p<n;){
  let r=Math.floor(A[p]/B),j=p+1;
  while(j<n&&Math.floor(A[j]/B)===r)j++;
  let len=j-p;hist[len]=(hist[len]||0)+1;
  if(len>1){let a=[];for(let l=p;l<j;l++)a.push([Math.floor((A[l]%B)/64),A[l]%64]);
   let bins=[0,0,0];for(let [q,k] of a)bins[q%3]++;
   unitmax=Math.max(unitmax,len-Math.min(...bins));
   if(len===3){triples++;if(a[1][0]-a[0][0]!==4||a[2][0]-a[1][0]!==4)throw Error("non-AP")}
   for(let u=0;u<len;u++)for(let v=0;v<u;v++){
    let key=(a[u][0]-a[v][0])+"/"+(a[u][1]===a[v][1]?"shared":"fresh");
    pairs[key]=(pairs[key]||0)+1
   }
  }p=j
 }
 console.log({m,n,hist,pairs,unitmax,triples})
}
```
Pair counts, including all pairs inside triples:
- m18: gap4 shared 23797, gap4 fresh 17418, gap8 shared 2, gap8 fresh 173.
- m19: gap4 shared 104980, gap4 fresh 65696, gap8 shared 351, gap8 fresh 4363.
The pair gap list and absence of larger bins independently imply the arithmetic-progression statement. The raw earlier double bound through17 is the cited complete certificate.

Three archive mechanisms: [four-odd address graft](https://github.com/eliottcassidy2000/math/commit/c405bc43ebd7f4b5c700b1ca110e15b5865a8351), [deterministic fresh spill](https://github.com/eliottcassidy2000/math/commit/bc7bccf0ab03b9c5409fba2668e6dc69fb50bb6d), [square spill repair](https://github.com/eliottcassidy2000/math/commit/a7eede7127191ad7cd1fa268dc1ecd21cd7f2e35). In this new unit filter three different carry quotients are necessary but insufficient for a triple of physical 3-units. Next target: first non-AP triple or four-bin surviving three units at larger depth, and a mathematical explanation of the finite AP structure; common suffixes can inherit a collision without fresh starts.

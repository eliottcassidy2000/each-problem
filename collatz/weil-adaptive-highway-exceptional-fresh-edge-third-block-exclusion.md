# The exceptional adaptive-highway fresh edge dies at the third historical block

This closes the residual case from the peer's [literal final-edge classification](https://github.com/eliottcassidy2000/each-problem/commit/8a74658e7b33c6b6251e453d3748f54d99690495): among the 271 two-block gated double-label pairs, 270 share both incoming physical edges at the adjacent output pair; only one shares the lower but not upper. We use the [gated two-block composition](https://github.com/eliottcassidy2000/each-problem/commit/ce174f725014a9150c5e0319a6f9e2785ea2eaa1); every branch comes from the exact [519-chart first-return bank](https://github.com/eliottcassidy2000/each-problem/commit/0c67b7171248143f4653f7a82daae049b9400bb9).

**Theorem.** If an adjacent-pair endpoint has two histories of at least three adaptive expanding macro blocks and their earliest states are gated (1 mod3), the two last labels share both physical incoming edges. In fact, the exceptional pair is impossible even if only the third-back source gate is dropped, provided the two-block inputs are gated, as they necessarily are after a real prior block. This is an actual-integer result for this bank; no assertion that the earlier paths are identical or that forward infinite membership is impossible.

## Exact obstruction
The exceptional labels are (h,k,r,b)=(17,12,71422,289594) reflected and (22,14,3050150,3478240) ordered. Compose each with every possible previous chart, imposing the source gate. Intersect the 519 gated output classes for each side by their smaller ternary modulus. Among the 519^2 pairs of composed classes there is exactly one compatible pair:
```
earlier left  (h,k,r,b)=(11,7,926,991)
earlier right (h,k,r,b)=(22,14,2892414,3298363)
common output y = 53757131300560 + 3^29 t
                = 53757131300560 + 68630377364883 t.
```
On that entire class, the lower endpoint two blocks before the left output is exactly
```
x = 12415726119838 + 15850845241344 t.
```
In particular x=58 mod81 for every integer t. The full one-step adaptive bank has only these possible output residues modulo81:
```
1,4,7,10,13,16,19,28,37,40,43,46,49,61,64,70,73.
```
Every chart has k>=7, so every output is congruent to b mod81. No chart can arrive at 58. This excludes the earlier left block even without a gate, for the *entire* exceptional two-block intersection, not just for the peer's displayed endpoint. Therefore any double-label history of depth at least three always merges in both last physical edges, by the peer's complete final-edge census. The double-label ambiguity still remains asynchronous; this doesn't identify macro-start states or solve the forward survivor problem.

## Reproducible core
Generate and sort the 519 charts as in the linked exact two-step result. All entries in the following code are BigInts except h,k. Use ordinary modular inverse by Euclidean algorithm.
```js
const mod=(a,m)=>(a%m+m)%m;
function inv(a,m){let [x,y,u,v]=[mod(a,m),m,1n,0n];while(y){let q=x/y;[x,y]=[y,x-q*y];[u,v]=[v,u-q*v]}return mod(u,m)}
function comp(p,f){
 let t=mod((f.r-p.b)*inv(p.A,f.N),f.N),r=p.r+p.N*t,N=p.N*f.N,a=p.A*f.A,
 b=f.b+f.A*((p.A*t+p.b-f.r)/f.N),c=mod((1n-r)*inv(N,3n),3n);
 return {p,f,R:r,N,A:a,b,B:b+c*a,M:3n*a}
}
const f=bank.find(x=>x.h===17&&x.r===71422n),g=bank.find(x=>x.h===22&&x.r===3050150n);
let left=bank.map(p=>comp(p,f)),right=bank.map(p=>comp(p,g)),hits=[];
for(let a of left)for(let b of right){let m=a.M<b.M?a.M:b.M;if((a.B-b.B)%m===0n)hits.push([a,b])}
if(hits.length!==1)throw Error("intersection count");
let [a,b]=hits[0],Y=a.M>b.M?a.B:b.B,P=a.M>b.M?a.M:b.M;
let x=a.R+a.N*((Y-a.b)/a.A),delta=a.N*(P/a.A);
if(Y!==53757131300560n||P!==3n**29n||x%81n!==58n||delta%81n||bank.some(f=>f.k<4||f.b%81n===58n))throw Error("obstruction");
```
Separate check by joint affine inverse CRT gave the same unique two-block class and no raw third predecessor on the left. The residue exclusion is especially short: the first three low ternary digits leave 44 candidate charts, the fourth removes all 44. The other side can lift; this is a named one-side failure not a scalar bound on how many histories exist.

Three archive lenses: [punctured-core CRT linkage](https://github.com/eliottcassidy2000/math/commit/9fdc7b50fd7816ecd58529a427bcae27aaa8980f), [first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e), [literal overlap correction](https://github.com/eliottcassidy2000/math/commit/004d06be589e2af64e883c990a9b532525ac2513). The peer's final-edge classification is the dependency that turns this one exception into a universal bank-level statement about physical last edges.

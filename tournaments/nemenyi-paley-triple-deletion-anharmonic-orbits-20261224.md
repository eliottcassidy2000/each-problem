# Paley triple deletion: affine/converse orbit compression

Circular archive index 0, kind-pasteur 2026-03-05 S1: [historical audit](https://github.com/eliottcassidy2000/math/commit/b2a2592b968bc39ed74364a5065092a2147f06f6), especially LEM-001 and the literal-label vs reindexed deletion warning in DISC-001. This transfer is after passing the chronological end, not completion of the circular lap.

For prime p≡3 mod4,p>3, let T_p have arcs determined by nonzero quadratic residues. Any affine permutation x↦ax+b with a≠0 is an automorphism or converse-isomorphism according to its quadratic character. Hamilton cycle count is invariant under converse. Thus the old two-term pair deletion calculation really reduces to *one* unordered-pair orbit (even the automorphism subgroup is transitive on unordered pairs). Extend to triples: normalize two distinct deleted sites to 0,1 and the third to t∈F_p\{0,1}. Changing the ordered deleted pair changes t within the anharmonic orbit
```
t, 1−t, 1/t, 1−1/t, 1/(1−t), t/(t−1).
```
They are exactly the orbits of three-element sets under the full affine group. In particular the number of orbits is (p+1+4[ p≡1 mod3 ])/6. Burnside: three transpositions each fix one parameter, and the two order-three permutations each fix two roots of t²−t+1 exactly when p≡1 mod3. The formula excludes p=3 as there are no remaining cycle vertices.

For h(t)=Hamilton cycle count on T_p\{0,1,t}, the total number of simple directed cycles on p−3 sites is
```
c_(p−3)=p(p−1)/6 Σ_(orbits O) |O| h(t_O).
```
Indeed each ordered triple contributes the same h under normalization; each unordered triple counted six times. No conjectural match of normalized cycle-count ratios is needed. The old S1–S2 audit correctly distinguishes actual sub-tournament labels from coordinate indices.

Exact checks at 7,11,19:
- p7: parameter orbit {2,4,6}:1, {3,5}:0; c4=21.
- p11: {2,6,10}:41, {3,4,5,7,8,9}:47; c8=7425. Pair-deleted Hamilton cycle count=201, hence c9=11055 as in the archive.
- p19: {2,10,18}:47,264,840; {3,7,9,11,13,17}:48,585,008; {4,5,6,14,15,16}:48,605,882; {8,12}:47,252,637. Thus c16=46,708,372,638. Pair-deleted Hamilton cycle count=405,856,287, giving c17=69,401,425,077.

Exact subset DP, root fixed at first retained original label; a state stores endpoint and subset of other kept labels. All arithmetic is integer-exact in IEEE doubles for these orders because each single count is ≤18!<2^53. The code:
```javascript
function compute(p){let Q=new Set(Array.from({length:p-1},(_,i)=>(i+1)**2%p)),mod=x=>(x%p+p)%p,inv=x=>{for(let i=1;i<p;i++)if(mod(x*i)===1)return i};function h(deleted){let V=Array.from({length:p},(_,i)=>i).filter(i=>!deleted.includes(i)),n=V.length, N=1<<(n-1),a=new Float64Array(N*(n-1)),out=Array.from({length:n},(_,i)=>V.map((v,j)=>i!==j&&Q.has(mod(v-V[i]))?j:-1).filter(j=>j>0).reduce((s,j)=>s|1<<(j-1),0));for(let j=1;j<n;j++)if(Q.has(mod(V[j]-V[0])))a[(1<<(j-1))*(n-1)+j-1]=1;for(let mask=1;mask<N;mask++){for(let bits=mask;bits;bits&=bits-1){let l=bits&-bits,j=31-Math.clz32(l)+1,w=a[mask*(n-1)+j-1];if(!w)continue;for(let b=out[j]&~mask;b;b&=b-1){let f=b&-b,k=31-Math.clz32(f);a[(mask|f)*(n-1)+k]+=w}}}let H=0;for(let j=1;j<n;j++)if(Q.has(mod(V[0]-V[j])))H+=a[(N-1)*(n-1)+j-1];return H}
let unused=new Set(Array.from({length:p-2},(_,i)=>i+2)),O=[];while(unused.size){let t=unused.values().next().value,A=[t,1-t,inv(t),1-inv(t),inv(1-t),t*inv(t-1)].map(mod),S=[...new Set(A)].sort((a,b)=>a-b);for(let a of S)unused.delete(a);O.push([S,h([0,1,t])])}let total=O.reduce((s,[v,h])=>s+v.length*h,0)*p*(p-1)/6;return {p,O,total,pair:h([0,1])}}
for(let p of [7,11,19])console.log(compute(p))
```
The binomial factor is a genuine affine orbit multiplicity, not an approximate random tournament model. Three archive lenses: [complement-support weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [two-root registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Compare [the peer's sparse Kummer slices](https://github.com/eliottcassidy2000/each-problem/commit/2acb27bcd31d5e3ee099ec584d315c2bc2ce8849): both retain exact named affine invariants, but here converse symmetry reduces a literal deletion deck, not individual skew-set reconstruction. No Hamilton extremal or unrestricted Claim A proof follows.
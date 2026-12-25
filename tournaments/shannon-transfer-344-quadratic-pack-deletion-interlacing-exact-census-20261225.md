# Transfer 344 (KPS S18b): exact quadratic pack deletion interlacing criterion and seven-vertex census

[Archived S18b](https://github.com/eliottcassidy2000/math/commit/a7869c322a5400953ddaea04514b95310f1c002f) corrects S17's apparently universal interlacing claim: failures already at order seven. Here give a field-free scalar criterion for every **packing-number-at-most-two** tournament and certify the full labeled order-seven failure count independently. The criterion also works for arbitrary positive cycle weights.

## Compatibility degree reads the missing condition

Let G have one vertex per directed odd cycle, edges when cycles are vertex-disjoint. If the maximum odd-cycle packing size is ≤2, G is triangle-free. Put a=sum of cycle weights, b=sum of products along edges. In the unweighted case the packing polynomial is 1+az+bz². A tournament vertex deletion removes an independent set in G (all removed cycles share that vertex). Let A be the total weight of removed cycles and B the total weighted compatibility edges incident to them. Child polynomial is 1+cz+dz² for c=a−A,d=b−B. Every compatibility edge has at least one retained endpoint.

Define parent reciprocal-root parameters λ₁≥λ₂≥0, λ₁+λ₂=a, λ₁λ₂=b. They are real: if Δ is maximum weighted neighbor sum in G, the neighborhood of a maximizing vertex is independent. Summing weighted degrees over its complement gives b≤Δ(a−Δ). Thus the quadratic t²−at+b at Δ is ≤0 and λ₁≥Δ. The same argument gives real child parameters μ₁≥μ₂≥0.

For A>0 and b>0, the exact criterion for weak vertex-deletion interlacing (zero reciprocal root denotes a missing linear factor) is
```
λ₂ ≤ B/A ≤ λ₁  ⇔  B²−aAB+bA²≤0
                 ⇔  B²−cAB+dA²≤0.
```
Indeed r(t)=t²−ct+d differs from parent t²−at+b by At−B; evaluating at both parent roots gives opposite signs exactly under this criterion. This is equivalent to λ₁≥μ₁≥λ₂≥μ₂: r(λ₂)≤0 puts λ₂ between child roots, r(λ₁)≥0 puts λ₁ above μ₁ (since λ₁≥λ₂), including equalities by continuity. The reverse alternating orientation would force c≥a and is impossible for A>0. When no cycles removed parent=child.

The upper inequality is automatic: B/A is the weighted average of the removed cycles' neighbor sums, so B/A≤Δ≤λ₁. Therefore failures occur **only through the lower gate B/A<λ₂**. In particular if the child loses packing degree (d=0), then B≤Ac and the criterion always holds. This proves the absence of failures for n≤6 without an exhaustive tournament computation (one vertex deletion from ≤6 leaves ≤5 sites). At n=7 the child can retain two disjoint triangles while the deleted near-universal cycle stock has too little compatible mass.

A useful rigidity: uniformly multiply all removed-cycle weights by s>0. Child is unchanged, new parent coefficients c+sA,d+sB. The criterion is independent of s since the s terms cancel in t²−ct+d at t=B/A. Thus **no positive uniform reweighting of the deleted independent stock repairs a failing interlacing ray**, even though every point on the ray is real-rooted. One must change the actual compatibility read, not just the deleted mass magnitude. This restriction is not global real-rootedness for pack size≥3.

## Seven-vertex sharp failure count

Use one representative per 6-vertex unlabelled child and all 64 possible apex neighborhoods, weighting each child representative by its labeled class size. This covers every labeled seven-vertex board with one fixed deletion label exactly once. Results:
- n=5: 4 child classes ×16 masks, 0 failures.
- n=6: 12 child classes ×32 masks, 0 failures.
- n=7: 56 child classes ×64 masks, 294 failures among 3,584 representative/mask tests. With labeled class-size weights, exactly **144,800 of 2,097,152** fixed-deletion boards fail (about 6.905%), including 2,720 with B=0. There are 96 distinct failing (a,b,A,B) profiles.
- The smallest number of odd cycles among failing parents is 9. Explicit board on 0,...,6 with rows
```
0001111  1011101  1000101  0010001  0001000  0111101  0000100
```
where the matrix entry 1 signifies outgoing arc. Delete vertex 2. Parent has 1+9z+3z² and child 1+2z+z², so A=7,B=2 and the exact criterion is 4−126+147=25>0. Its five directed triangles have supports 023,234,015,025,346; disjoint pairs are (234,015), (015,346), (025,346). Its three directed 5-cycles and one directed 7-cycle are unique on their respective supports, all containing 2. Thus the lower gate fails even though both polynomials are individually real-rooted.

## Exact labeled-weight replay

Canonicalize each child by first sorting its score groups and then minimizing the adjacency bit signature over permutations within tied-score groups. This is a complete isomorphism classifier: any isomorphism preserves scores. A cycle of given support has exactly one representation with smallest vertex first, so the recursion counts each directed cycle once. The same computation counts disjoint pairs; on n≤7 only triangle pairs fit.

```js
function board(n,m){let A=Array.from({length:n},()=>new Uint8Array(n)),p=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=m>>p++&1;A[j][i]=1-A[i][j]}return A}
function canon(A){let n=A.length,s=A.map(a=>a.reduce((x,y)=>x+y)),ss=s.slice().sort((a,b)=>a-b),used=new Uint8Array(n),p=[],min=Infinity;function f(){if(p.length===n){let b=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)b=2*b+A[p[i]][p[j]];min=Math.min(min,b);return}for(let i=0;i<n;i++)if(!used[i]&&s[i]===ss[p.length]){used[i]=1;p.push(i);f();p.pop();used[i]=0}}f();return min}
function info(A){let n=A.length,u=n-1,a=0,X=0,tri=[];for(let s=1;s<1<<n;s++){let v=[];for(let i=0;i<n;i++)if(s>>i&1)v.push(i);if(v.length<3||v.length%2===0)continue;let r=v[0];function f(rem,last){if(!rem)return A[last][r];let z=0;for(let j=r+1;j<n;j++)if(rem>>j&1&&A[last][j])z+=f(rem^(1<<j),j);return z}let c=f(s^(1<<r),r);a+=c;if(s>>u&1)X+=c;if(c&&v.length===3)tri.push(s)}let b=0,Y=0;for(let i=0;i<tri.length;i++)for(let j=i+1;j<tri.length;j++)if(!(tri[i]&tri[j])){b++;if((tri[i]|tri[j])>>u&1)Y++}return {a,b,X,Y}}
for(let n=5;n<=7;n++){let k=n-1,F=new Map;for(let m=0;m<2**(k*(k-1)/2);m++){let A=board(k,m),id=canon(A),x=F.get(id);if(x)x.count++;else F.set(id,{A,count:1})}
 let tests=0,fail=0,weighted=0,zero=0,types=new Set;
 for(let v of F.values())for(let mask=0;mask<2**k;mask++){
  let A=v.A.map((r,i)=>Uint8Array.from([...r,mask>>i&1]));A.push(Uint8Array.from([...Array.from({length:k},(_,i)=>1-(mask>>i&1)),0]));
  let {a,b,X,Y}=info(A);tests++;if(X&&b&&Y*Y-a*X*Y+b*X*X>0){fail++;weighted+=v.count;if(!Y)zero+=v.count;types.add([a,b,X,Y].join(","))}
 }
 console.log(n,F.size,tests,fail,weighted,zero,types.size);
}
```

Three randomized archive lenses: [S25h bipartite skeleton and triangle parity](https://github.com/eliottcassidy2000/math/commit/ff54f4c4b00e08b4fd8278e93da7856e2453987d) retains actual edge structure instead of just root counts; [S183 binding-pair carrier](https://github.com/eliottcassidy2000/math/commit/47ba12f8d88cf889bbbcee7b9421b55528398b85) keeps which obstruction binds, here only the lower reciprocal root; [S216 nontruncatable cancellation versus transfer](https://github.com/eliottcassidy2000/math/commit/2e24a93fddabe341bbdbf1447e44722bdb547cd7) motivates an exact low-degree condition rather than extrapolating finite interlacing to arbitrary degrees. The peer [tied-score derivative proof](https://github.com/eliottcassidy2000/each-problem/commit/fab828ef487aef7bad49f545c6e3dae882818c8d) similarly cancels a named shared register, but is a probabilistic high-order result.

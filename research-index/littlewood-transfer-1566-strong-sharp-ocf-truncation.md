# Transfer 1566 — sharp omitted OCF term even on arbitrarily large strong tournaments

Source [Oracle May29 S1](https://github.com/eliottcassidy2000/math/commit/73f7f26044120582d8e126e0f4427303287f459f): first Lean H≠7 formalization. Its opaque alphaCount and globally truncated OCF axiom (degree four) must not be read as the full combinatorial identity. Prior transfers already audited safe low-height truncations; here we make the first omitted term sharp *among strongly connected tournaments at every admissible order* and compute the entire actual odd-cycle polynomial.

## Construction and theorem

For m≥2, u≥0, form a transitive ordered sequence of m cyclic triangles and u singleton modules. Place all singletons strictly between first and last triangle. Reverse precisely one cross arc a→b, a in the first triangle, b in the last. Let T_m,u be the resulting tournament on n=3m+u.

It is strongly connected: the first and last triangle are internally strong, ordinary arcs point between successive modules forward, and the exceptional b→a returns from the last to the first. Every intermediate vertex can reach b and can be reached from a. In the case of two modules the missing direct a→b does not obstruct a path from a to b via another first-triangle vertex.

Let I(z)=∑α_j z^j count unordered packs of pairwise vertex-disjoint *unrooted* odd directed cycles. Then
```
I(z)=(1+z)^m + z/2 [ 9·2^u(10+z)^(m−2) − 1_[u=0](z−2)^(m−2) ] .
```
The coefficient α_m=1, and all higher coefficients vanish. In the genuine [odd-cycle collection formula](https://arxiv.org/abs/2412.10572), H=I(2), so
```
H(T_m,u)=3^m + 9·2^u·12^(m−2) − 1_[u=0 and m=2].
```
For truncation at r=m−1, its exact error is H−∑_{j=0}^r 2^j α_j=2^m. Every nonzero truncation error is at least 2^m by positivity. Therefore for every r≥1 and n≥3(r+1) the minimum positive OCF omission is achieved by a strongly connected tournament at exactly that order. For n<3(r+1) the omission identically vanishes, since each cycle occupies at least three distinct sites. This sharpens the earlier disjoint-triangle counterexample with no claim that H=7 or 21 is thereby newly proved.

## Proof of polynomial

Every directed cycle meeting multiple modules must use the unique reversed arc b→a. Thus at most one such cycle can belong to any pack; it includes a and b, destroying the eligibility of both endpoint triangles. Without a cross cycle, independently select any of the m internal triangles, giving (1+z)^m. A pack with a cross cycle has at most m−1 cycles, so the coefficient at degree m is exactly one.

For a cross cycle, cut at the marked return b→a to obtain its unique simple path a→...→b. The remaining intermodule arcs are forward, so each module visited contributes one directed run. Mark the total number of vertices of that path by t; its parity is exactly the parity of the closed cycle's length. Each endpoint triangle has path inventory P(t)=t+t²+t³ (a fixed starting or ending vertex, with a unique eligible path at each size). For each intermediate triangle, if empty it contributes 1+z, permitting its internal cycle as an independent pack option; when visited it contributes 3t+3t²+3t³, because for k=1,2,3 a cyclic triangle has exactly three directed paths on k distinct vertices. A singleton contributes 1+t. Thus the path-and-residual-pack inventory before enforcing odd length is
```
Q(t,z)= P(t)^2 [(1+z)+3t+3t²+3t³]^(m−2) (1+t)^u .
```
The invalid path directly a→b has even length in vertices and disappears in the odd filter, irrespective of residual pack options. Every other enumerated path is valid. The odd filter (Q(1,z)−Q(−1,z))/2 multiplied by z counts one cross odd cycle and all eligible neighboring internal cycles exactly once, without dividing by length. Evaluate P(1)=3,P(−1)=−1; middle factor 10+z or z−2; singleton factors 2 or 0 (empty product=1). This proves the formula.

In particular, the degree-four global truncated axiom in the historical Oracle proof fails at every n≥15 even restricted to strongly connected tournaments, with the exact least positive gap 32. At m=5,u=0 the polynomial is 1+4509z+1354z²+148z³+9z⁴+z⁵, and H=15795, truncated count 15763. The historical H=7 reasoning can use the true full sum and its nonnegative tail, so this is an axiom audit rather than a refutation of H≠7. Exact low-bit truncation modulo 2^(r+1) remains safe.

## Exact replay

Enumerate odd simple directed cycles rooted at their least vertex, keep support multiplicities, then compute the pack polynomial by including/excluding the least available site. Fourteen cases m=2..5,u=0..3 with n≤16, compared at nine integer z values from −3 to 5 (degree at most 5). All agree; this is independent of using the path-inventory formula. Reviewer PASS for strong connectivity, polynomial, endpoint parity, and sharp omission.
```javascript
function check(m,u){const n=3*m+u,blocks=[];let ptr=0;for(let b=0;b<m;b++){blocks.push([ptr,ptr+1,ptr+2]);ptr+=3;if(b==0)for(let i=0;i<u;i++)blocks.push([ptr++])}
let A=Array.from({length:n},()=>Array(n).fill(false));for(let i=0;i<blocks.length;i++)for(let j=i+1;j<blocks.length;j++)for(let v of blocks[i])for(let w of blocks[j])A[v][w]=true;for(let B of blocks)if(B.length==3)for(let i=0;i<3;i++)A[B[i]][B[(i+1)%3]]=true;
A[0][n-1]=false;A[n-1][0]=true;let C=new Map();for(let s=0;s<n;s++){function dfs(v,mask,d){if(d>=3&&d%2&&A[v][s])C.set(mask,(C.get(mask)||0n)+1n);for(let w=s+1;w<n;w++)if(!(mask>>w&1)&&A[v][w])dfs(w,mask|1<<w,d+1)}dfs(s,1<<s,1)}
const by=Array.from({length:n},()=>[]);for(let [mask,c] of C)for(let i=0;i<n;i++)if(mask>>i&1)by[i].push([mask,c]);const memo=new Map([[0,[1n]]]);function poly(S){if(memo.has(S))return memo.get(S);let v=31-Math.clz32(S&-S),p=poly(S^(1<<v)).slice();for(let [M,c] of by[v])if((M&S)==M){let q=poly(S^M);for(let k=0;k<q.length;k++)p[k+1]=(p[k+1]||0n)+c*q[k]}memo.set(S,p);return p}
const p=poly((1<<n)-1);function P(z){return (1n+z)**BigInt(m)+z*(9n*(2n**BigInt(u))*(10n+z)**BigInt(m-2)-(u==0?(z-2n)**BigInt(m-2):0n))/2n}
for(let z=-3n;z<=5n;z++){let v=p.reduce((a,b,j)=>a+b*z**BigInt(j),0n);if(v!==P(z))throw [m,u,z,v,P(z)]}return {m,u,n,coeff:p.map(String),cycles:String(p[1]),H:String(P(2n))}}
for(let m=2;m<=5;m++)for(let u=0;u<=3;u++)if(3*m+u<=16)console.log(check(m,u));
```

Crosswalk: [archive's H7 axiom audit](https://github.com/eliottcassidy2000/math/commit/73f7f26044120582d8e126e0f4427303287f459f), [S7 formalization guardrails](https://github.com/eliottcassidy2000/math/commit/fba5cf2ee62d43d7e851127ce334785508826df9), [S15 good-cut condensation](https://github.com/eliottcassidy2000/each-problem/commit/514e78d71234763ebb58c3d2e936f091cd7144a4). The one return carries drastic changes in all small packing coefficients but leaves the top coefficient exactly rigid. This is a precise example of low-degree versus high-degree information, and a method for auditing truncated formal statements. No claim of a new Lean build or replacement of the cited published OCF.

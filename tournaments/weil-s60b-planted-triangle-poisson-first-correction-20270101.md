# S60b: Exact planted-triangle block law and first finite-size Poisson correction

Transfer 970. Source [opus S60b, archived OCF / Adler-Alon-Ross connection](https://github.com/eliottcassidy2000/math/commit/73ff56a57a447c7c09442a6439cf286a5d319d4e). We independently establish an exact finite model and a uniform first correction. This is not a claim about an unreviewed literature result, or that this correction gives the maximum over all tournaments.

## Model and exact law

Let T be a linear 3-uniform family on n sites: distinct triples intersect in at most one vertex. In a uniform permutation let X be the number of triples appearing as three consecutive positions (in any internal order). For a chosen r-subfamily U, form its intersection graph. All of U appear consecutively iff that graph is a disjoint union of paths (isolated vertices allowed), in the sense of existence of such a permutation. In that case the probability is
((n-2r)!/n!) * 6^a 8^c,
where a is the number of isolated triple occurrences and c the number of nontrivial path components. Otherwise the probability is zero; also zero when 2r>n.

Proof: two overlapping consecutive triples can share only their end position, since their physical intersection has size one. Their starting positions differ by exactly two. The resulting graph on starts is a disjoint union of paths. Conversely, in a path of r' triples the successive shared sites are distinct (otherwise ends or nonadjacent triples intersect); there are exactly 2r'+1 sites. If r'=1 any of six internal orders works. If r'>=2, the cluster order has two directions, the two end triples have two choices each for their nonshared vertices, and each intermediate triple has its shared vertices at the two ends with its remaining vertex forced. This gives eight internal orders, independent of path length. Compress each component into one block, preserving all other unconstrained singleton sites. The reduction in number of entries is 2r exactly. Distinct blocks may be adjacent, and their internal words and compressed order reconstruct the unique original permutation. This proves the count. Summing over subfamilies gives an exact all-order binomial-moment and probability-generating polynomial:
E z^X = sum_{U : intersection graph is paths} ((n-2|U|)!/n!) 6^a 8^c (z-1)^|U|.
The graph observation resembles overlap banks for closed-walk corrections, but the coefficient 8 is a physical contiguous-block count, not a chromatic coefficient.

## First correction (uniformly over linear triple systems of quadratic size)

Write M=|T|, P=number of unordered pairs of intersecting triples, lambda=6M/n². Suppose M>=c0 n² for a fixed c0>0 (automatically M<=n(n-1)/6). For any fixed bounded complex z, w=z-1,
E z^X = e^(lambda w) [1 + (lambda w+2lambda²w²)/n - 28P w²/n⁴] + O(n^-2),
uniformly over the family at fixed c0 and z bound.

Proof with error control: linearity gives maximum triple-intersection degree O(n); hence P=O(n³). For r<=K=ceil(10 log n/log log n), the disjoint subfamily count is binom(M,r)-P binom(M-2,r-2) up to O(P² binom(M-4,r-4)+M n² binom(M-3,r-3)), by the union bound for two distinct intersection edges (disjoint edges or a shared triple). Similarly the count with exactly one intersection is P binom(M-2,r-2) up to the same error, including double counting of larger intersections. A negative-index binomial is zero. One intersection gives weight eight rather than 36 at its two triples, ratio 2/9. Every subfamily weight is at most 6^r, since 8<6². Therefore
E binom(X,r) = (6^r/(n)_(2r)) [binom(M,r)-(7/9)P binom(M-2,r-2)+O(P² binom(M-4,r-4)+M n² binom(M-3,r-3))].
Here (n)_j is the falling factorial. Expand its inverse as n^-2r[1+r(2r-1)/n+O(r^4/n²)] and binom(M,r)=M^r/r![1+O(r²/n²)], with constants uniform for r<=K. Expand the other binomial analogously, multiplying by P=O(n³). The discarded terms after absolute multiplication by |w|^r are bounded by O(n^-2) times C^r(1+r)^4/r! with C depending only on c0 and |w| bound (r small cases separately exact). This is summable uniformly. For the entire tail note (n)_(2r)>=(n/e)^(2r) for 2r<=n since the mean of the first 2r decreasing log factors is at least log(n!)/n>=log n-1. Hence E binom(X,r) <= e^(2r)/r!. The tail beyond K, also for the approximating series, is o(n^-2) by factorial decay. Summing the main terms using the exponential series and its first two differentiated forms yields the displayed expansion; specifically (7/9)*6²=28, and r(2r-1)=2r(r-1)+r.

For a Steiner triple system M=n(n-1)/6 and P=n binom((n-1)/2,2)=n(n-1)(n-3)/8. Thus lambda=1-1/n, and after cancellation of its linear correction,
E z^X = exp(z-1) [1 - 3(z-1)²/(2n)] + O(n^-2).
This is a universal first correction for every such design, not just a specific cyclic one. It concerns the distribution of contiguous triples under a random permutation.

## Connection to actual Hamilton paths in a random planted tournament

Independently orient every designated triple as one of its two directed 3-cycles with equal probability, and orient uncovered edges fairly and independently. Fix a permutation. Distinct constraints on consecutive arcs are independent unless the two arcs both belong to the same triple. Such a pair must be consecutive within the permutation (two disjoint arcs cannot fit on three sites), and the chance that both are oriented in the required direction is 1/2 rather than 1/4. One required arc in a designated triple is fair. Consequently the path probability is exactly 2^X / 2^(n-1). Summing over all permutations yields E H=(n!/2^(n-1)) E 2^X. For an STS every sampled board is regular (each incident triple contributes one out and one in), and
E H/(n!/2^(n-1)) = e [1-3/(2n)+O(n^-2)].
This gives a finite correction in the particular triangle-planted ensemble, not an asymptotic upper bound on arbitrary tournaments or evidence for prime independence. Some outcome reaches at least the ensemble mean.

## Literal exact checks

Fano STS on 7 sites (cyclic triples {i,i+1,i+3}) has permutation counts X=0,1,2,3: 1008,3024,1008,0. Affine 3x3 plane on 9 sites has counts X=0,1,2,3,4: 93312,186624,72576,10368,0. Subfamily-component formula matches all binomial-moment numerators in both cases independently of literal permutation enumeration.

Three archive lenses: [all-conflict table](https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a), [lattice-gas dictionary](https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de), [complementary triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2). The [norm cube critical Poisson correction](https://github.com/eliottcassidy2000/each-problem/commit/f6d065b441f695faed4db3a760507f78e24a52b7) is a peer's different marked-cluster mechanism: our linear 3-uniform physical overlaps produce a polynomial 1/n correction rather than a binary-cube exponential correction.

```js
function pg(n,ts){let m=ts.length,ans=Array(Math.floor(n/2)+1).fill(0),fact=x=>{let a=1;while(x>1)a*=x--;return a};for(let b=0;b<1<<m;b++){let vs=[];for(let i=0;i<m;i++)if(b>>i&1)vs.push(i);if(2*vs.length>n)continue;let E=vs.map(i=>vs.filter(j=>i!==j&&ts[i].some(x=>ts[j].includes(x))));if(E.some(e=>e.length>2))continue;let used=new Set(),weight=1;for(let i=0;i<vs.length;i++)if(!used.has(vs[i])){let todo=[vs[i]],c=0,d=0;while(todo.length){let j=todo.pop();if(used.has(j))continue;used.add(j);c++;let es=E[vs.indexOf(j)];d+=es.length;todo.push(...es)}if(d!==2*(c-1)){weight=0;break}weight*=c===1?6:8}if(weight)ans[vs.length]+=weight*fact(n-2*vs.length)}return ans}
function literal(n,ts){let counts=Array(Math.floor(n/2)+1).fill(0),S=new Set(ts.map(t=>t.reduce((b,x)=>b|1<<x,0)));function dfs(a,used,x){if(a.length===n){counts[x]++;return}for(let i=0;i<n;i++)if(!(used>>i&1)){let inc=a.length>=2&&S.has(1<<i|1<<a[a.length-1]|1<<a[a.length-2]);a.push(i);dfs(a,used|1<<i,x+(inc?1:0));a.pop()}}dfs([],0,0);let choose=(a,b)=>{let r=1;for(let j=1;j<=b;j++)r=r*(a-j+1)/j;return b>a?0:r};return {counts,mom:counts.map((_,r)=>counts.reduce((a,v,k)=>a+choose(k,r)*v,0))}}
const fano=Array.from({length:7},(_,i)=>[i,(i+1)%7,(i+3)%7]);let a9=[];for(let i=0;i<9;i++)for(let j=i+1;j<9;j++){let k=((6-i%3-j%3)%3)+3*((6-Math.floor(i/3)-Math.floor(j/3))%3);if(k>j)a9.push([i,j,k])}
let out=[];for(let [n,S] of [[7,fano],[9,a9]]){let a=pg(n,S),b=literal(n,S);if(JSON.stringify(a)!==JSON.stringify(b.mom))throw Error(JSON.stringify({n,a,b}));out.push({n,triples:S.length,mom:a,counts:b.counts})}return out
```

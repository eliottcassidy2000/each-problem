# S105h: complete-bipartite observation preserves the entire even-block mixture exactly

Archive transfer 1047 / 5415; index 279. Source [S105h](https://github.com/eliottcassidy2000/math/commit/4539b91afceeb510ec5cbebbabf28f27f8cf8332), actual two scripts (120 and 308 lines) and output blocks (34 and 81). The direct n=6 output has 360 P5 supports of magnitude 1/8 and 90 pairs of wedges of magnitude 1/4; both contribute 45/8. The exploratory covering-count hypothesis fails: 135 four-edge spanning sets at n=5, only 60 nonzero; 330 spanning sets at n=6, only 90 nonzero. The total nonzero n=6 count is 450, not 720. The level-4 energy is nonetheless 45/4.

## Exact balanced and unbalanced two-shore transfer

Let H be the number of directed Hamilton paths in a uniform random labeled n-tournament, normalized by its mean. Reveal just the orientations across a fixed cut of sizes a,b, a+b=n. Write W_{j,c} for the level-2j squared Fourier energy from supports having c nontrivial components, and W_{j,c}(a,b) for that energy in the conditional expectation given the cut edges.

For every j>=1, c>=1 for which W_{j,c} is nonzero,

    W_{j,c}(a,b) / W_{j,c} = (a)_j (b)_j / (n)_{2j}.

Here falling factorials are zero when the nonnegative integer argument is less than the subscript. This is independent of c, and indeed independent of the individual even lengths. Thus the entire component-size distribution conditional on any fixed Walsh level is unchanged, even though a cut observation can eliminate all high levels. For a fixed n, the factor is a polynomial in m=ab:

    (a)_j(b)_j = product_{i=0}^{j-1} [m - i(n-i)].

The balanced cut simultaneously maximizes every retained level (strict at a nonzero level when it changes the product, apart from exchanging a,b); the degree is <=2 min(a,b), in contrast to unrestricted observations of the same edge cardinality. There is actually a further ceiling 2 floor((n-1)/2). For a/n -> alpha, b/n -> 1-alpha and fixed j, the fraction tends to [alpha(1-alpha)]^j. This is a statement about the variance of the conditional mean, not deterministic Hamilton extremization.

Proof. For each edge set S, expansion of the normalized H over all vertex permutations gives a zero Fourier coefficient unless S is a forest of disjoint even-length paths. Non-path shapes cannot occur along a Hamilton path, odd-length components cancel upon reversing that path. A support of 2j edges in c even components has squared coefficient 4^c/(n)_{2j}^2: contract each component and independently orient it. Fix positive half-lengths l_1,...,l_c summing to j, in a chosen order. Count labeled oriented embeddings with c alternating paths, allowing outside isolated vertices. Each component uses l_i vertices on one shore and l_i+1 on the other. If exactly i components have their larger shore in A the count is binom(c,i)(a)_{j+i}(b)_{j+c-i}. Summing i and taking out (a)_j(b)_j gives (a)_j(b)_j (n-2j)_c by falling-factorial Vandermonde. If a<j or b<j there are no embeddings. The unrestricted count is (n)_{2j+c}; division by the same orientations and ordering multiplicities (or summing ordered length compositions and dividing by 2^c c!) preserves the ratio. Conditioning on independent fair edge orientations deletes exactly the Fourier characters containing an unrevealed edge. This proves the formula.

## Why three shores are different

This exact shape-blindness fails at the next fixed-size color count. On six named vertices with three colors used twice each there are 90 balanced colorings. A fixed P5 plus singleton admits 36 proper colorings; a fixed disjoint pair of wedges admits 42. To see 36: the singleton color is the unique color occurring once on P5, while the other two occur twice. For a chosen singleton color, put it at position 1 or 5 (2 each), position 2 or 4 (2 each), or position 3 (4): total 12. For the two wedges, distinguish their middle vertices. If they have the same color, the remaining four leaves have two of each of the other colors, six arrangements for each of three middle colors (18). If the middle colors differ, each must occur once as a leaf on the opposite wedge, and the third color occurs on the other leaves, four arrangements for each of six ordered middle-color pairs (24). Total 42. Independent unconstrained colors do not have this distinction for any number q: every forest is proper with probability (1-1/q)^{2j} by multiplying along its edges. The breaking comes precisely from fixed occupancy.

## Finite integer replay

The JS below enumerates all subsets of every K_{a,b}, 0<=a<=b, a+b<=8; 108,631 subsets and 50 nonzero-level/component comparisons. It also checks both three-shore counts.

```js
const fact=(n,k)=>{let p=1n;for(let i=0;i<k;i++)p*=BigInt(n-i);return p};
const C=(n,k)=>k<0||k>n?0n:fact(n,k)/fact(k,k);
let checks=0,subsets=0;
for(let a=0;a<=4;a++)for(let b=a;b<=8-a;b++){
 const n=a+b,E=[];
 for(let i=0;i<a;i++)for(let j=a;j<n;j++)E.push([i,j]);
 const map=new Map();
 for(let m=0;m<(1<<E.length);m++){
  subsets++;let adj=Array.from({length:n},()=>[]),e=0;
  for(let i=0;i<E.length;i++)if(m>>i&1){const[u,v]=E[i];adj[u].push(v);adj[v].push(u);e++}
  if(e%2||adj.some(x=>x.length>2))continue;
  let seen=new Set,c=0,ok=true;
  for(let u=0;u<n;u++)if(adj[u].length&&!seen.has(u)){
   let q=[u],d=0;seen.add(u);
   for(let i=0;i<q.length;i++){d+=adj[q[i]].length;for(const v of adj[q[i]])if(!seen.has(v)){seen.add(v);q.push(v)}}
   if(d/2!==q.length-1||(d/2)%2){ok=false;break}c++
  }
  if(ok){let key=`${e/2},${c}`;map.set(key,(map.get(key)??0n)+1n)}
 }
 for(let j=1;j<=a;j++)for(let c=1;c<=j;c++){
  let want=C(j-1,c-1)*fact(a,j)*fact(b,j)*fact(n-2*j,c)/(2n**BigInt(c)*fact(c,c));
  if((map.get(`${j},${c}`)??0n)!==want)throw Error("shape");checks++
 }
}
if(checks!==50||subsets!==108631)throw Error("count");
let out=[];
for(const edges of [[[0,1],[1,2],[2,3],[3,4]],[[0,1],[1,2],[3,4],[4,5]]]){
 let s=0,total=0;for(let m=0;m<729;m++){
  let t=m,co=[],cnt=[0,0,0];for(let i=0;i<6;i++){co.push(t%3);cnt[t%3]++;t=Math.floor(t/3)}
  if(cnt.some(x=>x!==2))continue;total++;if(edges.every(([u,v])=>co[u]!==co[v]))s++
 }out.push([s,total])
}
if(JSON.stringify(out)!=="[[36,90],[42,90]]")throw Error("three-shore");
```

The exact factorisation mirrors the archive's [named mixed-sign quartic expansion](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), [physical marked seven-clock exception](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), and [named wedge cut-code](https://github.com/eliottcassidy2000/each-problem/commit/21204c250ab86d4e6933094f682b87436342b8a1). The latter uses retained named parity, unlike our aggregate. Compare the peer's [hidden half-period Fourier test](https://github.com/eliottcassidy2000/each-problem/commit/eaf13961e3aa80c99a1cd316142997cd25710f63): a symmetry may make whole frequency classes disappear, but it does not follow that other physical marks are uniform.

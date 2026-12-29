# Diameter-parity masses: full order-eight census and two quotient theorems

Source [boxeph S162](https://github.com/eliottcassidy2000/math/commit/b21e31deead3f7a0024170cf2a99c2ccbd26d377) predicts the quarter-law break at K8 from a Wallis sequence. The quantity is the **substitute** e of [the corrected Burnside audit](https://github.com/eliottcassidy2000/each-problem/commit/ca8dceb7b2b64ec846d3caf419b1e8d090bab0cf): count physical diameter edges in even vertex cycles, not reversing edge orbits. Its average M(G) over Aut(G) is not the true orientation-character average. This paper gives a complete census through eight and exact general transport laws.

## 1. Census: six exceptional positive fractions at eight

The independent census uses vertex augmentation and degree-sorted permutation canonicalization, then exactly all automorphisms of each representative. No automorphism cap. The complete rational histograms are:

| n | unlabeled | M=0 | M=1 | M=1/2 | M=-1/2 | M=3/8 | M=1/4 | M=5/8 |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|2|2|1|1|0|0|0|0|0|
|3|4|2|2|0|0|0|0|0|
|4|11|5|4|2|0|0|0|0|
|5|34|18|12|4|0|0|0|0|
|6|156|88|56|10|2|0|0|0|
|7|1044|548|456|32|8|0|0|0|
|8|12346|5253|6880|159|48|2|2|2|

Check 170,510 automorphisms at order eight and 15,761,728 degree-respecting permutations in augmentation/census combined. Six order-eight graphs break the S162 positive-fraction quarters: f+=(1+M)/2 takes new values 11/16, 5/8, 13/16, twice each. Explicit examples respectively 4K2, K4 disjoint union 2K2, and 2K4. The two 3/8 examples are already accounted for by the archived K8 formula and the matching theorem. Thus K8 is not the only new mass nor the only new graph at the onset.

For K_m, the cycle-index EGF for M(K_m) is exp(sum_odd x^l/l + sum_even (-1)^(l/2)x^l/l)=(1+x)/sqrt(1-x^4). In particular M(K4)=1/2 and M(K8)=3/8. This recovers the source result exactly.

## 2. Repeated connected components: a universal scalar lift

Let H be a nonempty connected graph with a=M(H). For r>=0,
```
sum_r M(rH) x^r = (1+x)^((a-1)/2) (1-x)^(-(a+1)/2).
```
The automorphism group of rH is Aut(H) wreath S_r. For a cycle of l components, the product of the internal transports is a uniform element h of Aut(H), independent across cycles. A vertex cycle of h of length j lifts to one cycle of length lj. A diameter can be an edge only if both endpoints are in the same component, i.e. j is even. Its occupied orbit has lj/2 diameter edges; if l is even this contributes +1 regardless, while for odd l it has exactly the substitute sign from the original h-cycle. Thus each even component cycle averages to 1 and each odd component cycle to a. The exponential cycle index gives exp(sum_even x^l/l + a sum_odd x^l/l), the stated formula.

In particular M(2H)=(1+a²)/2, M(3H)=(a³+5a)/6. Thus 2K4 yields 5/8 rather than the archived Wallis 3/8, while for the two-triangle bridge B, M(B)=-1/2 implies M(2B)=5/8 and M(3B)=-7/16. The 2rK2 formula from pass 605 is the special case a=0. For components of *different* isomorphism types the masses multiply: automorphisms cannot permute the component types. So K4 union 2K2 gives 1/4. This is a component-level species lift of arbitrary connected input, not merely the clique/matching examples.

## 3. False-twin quotient: parity of fiber sizes retains both signs

Partition any graph G by identical open neighborhoods. Each fiber is independent, between two fibers the edges are all or none, and the quotient Q is marked by sizes b_i. Automorphisms permute these intrinsic fibers by size-preserving automorphisms pi of Q; the kernel is the product of their symmetric groups. Every pi lifts, since fibers of equal size can be identified.

For an l-cycle of pi on fibers of common size b, let h be the return permutation in a fiber. Its j-cycle becomes an lj-cycle on actual vertices. A diameter edge can be occupied only if l is even, j odd, and the opposite pair of quotient fibers is joined. If l is odd or j even, the diameter stays in the same independent fiber or (for odd l) cannot have half-turn across distinct fibers. When eligible, the contribution to e is (-1)^(lj/2), so odd j gives the same sign as the base l-cycle. The number of odd cycles of h has parity b (summing cycle lengths mod2). The **true** sign instead counts one reversing orbit per such j-cycle, so it too is the quotient sign raised to power b. Therefore both sign functions are independent of the internal return permutation. They descend exactly to the induced quotient on odd-sized fibers, with acting group the restriction of Aut(Q,b), not necessarily its full automorphism group.

Consequences:
- If all fibers have even size, the graph is orientation-sign-even, even for arbitrary quotient Q.
- Odd uniform independent inflation of a graph without false twins preserves M and the full non-quadraticity obstruction on the quotient group.
- K_(b,...,b) with s independent shores of size b has M=1 if b even; if b odd, M=M(K_s). Thus K_(3,3,3,3) already exhibits the archived S4 non-quadraticity without any adjacent true-twin complete core. Restricting to simultaneous fiber permutations recovers the S4 violation. This refutes an exhaustion by complete *twin* cores and isolated matchings. It does not refute the vacuous property of containing a K4 subgraph (the example does contain K4).

## Exact replay

```js
let classes=[0]
for(let n=2;n<=8;n++){
 let es=[],idx=Array.from({length:n},()=>Array(n))
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i][j]=idx[j][i]=es.length;es.push([i,j])}
 let old=[];for(let i=0;i<n-1;i++)for(let j=i+1;j<n-1;j++)old.push(idx[i][j])
 let seen=new Set(),permCount=0
 function maps(x,cb){
  let d=Array(n).fill(0),edges=[]
  for(let k=0;k<es.length;k++)if(x>>k&1){let [i,j]=es[k];d[i]++;d[j]++;edges.push([i,j])}
  let groups=[];for(let a=0;a<n;a++){let g=[];for(let i=0;i<n;i++)if(d[i]===a)g.push(i);if(g.length)groups.push(g)}
  let p=Array(n)
  function group(k,offset){
   if(k===groups.length){let y=0;for(let [i,j] of edges)y|=1<<idx[p[i]][p[j]];cb(y,p);permCount++;return}
   let g=groups[k]
   function fill(t,mask){if(t===g.length){group(k+1,offset+g.length);return}for(let j=0;j<g.length;j++)if(!(mask>>j&1)){p[g[j]]=offset+t;fill(t+1,mask|(1<<j))}}
   fill(0,0)
  }
  group(0,0)
 }
 for(let x of classes){let y=0;for(let i=0;i<old.length;i++)if(x>>i&1)y|=1<<old[i];for(let m=0;m<1<<(n-1);m++){let z=y;for(let i=0;i<n-1;i++)if(m>>i&1)z|=1<<idx[i][n-1];let best=1<<es.length;maps(z,im=>{if(im<best)best=im});seen.add(best)}}
 classes=[...seen];let h={},checks=0
 function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
 for(let x of classes){let den=0,sum=0;
  maps(x,(y,p)=>{if(y!==x)return;den++;let used=0,sign=0;
   for(let i=0;i<n;i++)if(!(used>>i&1)){let c=[],v=i;do{used|=1<<v;c.push(v);v=p[v]}while(v!==i);if(c.length%2===0)for(let j=0;j<c.length/2;j++)sign^=(x>>idx[c[j]][c[j+c.length/2]])&1}
   sum+=1-2*sign;checks++})
  let g=gcd(sum,den),key=`${sum/g}/${den/g}`;h[key]=(h[key]||0)+1
 }
 console.log({n,classes:classes.length,h,checks,permCount})
}
```

Archive links: [even-cut cycle charts](https://github.com/eliottcassidy2000/math/commit/484e61c81f70e3a2a9fbfed08d68f6807c394ff5) distinguish incidence parity, [apex-twin separation](https://github.com/eliottcassidy2000/math/commit/5461dff3a1f67fc54304023086a03a9300f88465) keeps named fibers, [Lucas/Jacobsthal return](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13) distinguishes physical and quotient cycles. [Gauss's asymptotic twin bank](https://github.com/eliottcassidy2000/each-problem/commit/e80cfde960d9ede2e141b96fc0c4185c9e1b0199) concerns true orientation sign, whereas this pair of laws retains both signs exactly. Next: characterize the allowed nonquadratic quotients in graphs whose twin and component reductions are trivial. No general set bijection is claimed.

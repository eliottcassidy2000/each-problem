# Transfer 227–229: only two powers survive the three-triangle inflation difference

Archive reads: [S70](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391) counts physical simplicial faces; [S71](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c) separates the zero mode from the other incidence registers; [S71b](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4) starts its finite cycle cascade from disjoint triangle pairs. Here actual five-site supports isolate the next difference; there is no homology claim.

Take two base tournaments on the same number n of vertices such that each of their vertices is in a common number a of directed triangles, and the boards have the same ordered-pair physical intersection histogram. Inflate by a common odd cyclic interval fiber of size t. Let F(t) be the difference in ordered disjoint triples of directed triangles of the inflated boards. Then

    F(t)=(F(1)−B)t^6+Bt^5,
    B=Δ sum_{ordered distinct base triangles C1,C2,C3 with |C1∪C2∪C3|=5} 2^|C1∩C2∩C3|.

The three-triangle correction gap is 9F(t)/6. This independently proves the [matrix two-power law](https://github.com/eliottcassidy2000/math/commit/e2d10398e69300d1509c65f49fd9c49957bafb0e) under these hypotheses and identifies a purely local five-site test for the fifth power.

Mixed/internal terms cancel by the [common-fiber argument](https://github.com/eliottcassidy2000/each-problem/commit/8c21330d77d2dee918162703c616cf95f919fd79). An external triple with u base sites used at least twice and d sites used thrice contributes t^(9−u−d)(t−1)^u(t−2)^d. Repeated base triangles cancel from matching pair histograms. Distinct base triangles use ≥5 sites: four vertices can have at most two directed triangles, since at least two out-star pairs occur by convexity of binom(outdegree,2). Thus the difference has no terms below t^5, and precisely the five-site packets contribute to t^5, each with coefficient 2^d because u+d=4.

For the upper powers put s=u+2d, the sum of the three pair intersections. The coefficients at t^9,t^8,t^7 are 1, −s, (s²−s−2d)/2. In the sum over all ordered triples the pair histogram fixes the first two and the three individual square terms in s². Each cross-term sum is c(3a)^2 because each base triangle meets all triangles with total intersection mass 3a; c is the common triangle count. Finally the sum of d is na³. Hence all three upper coefficients cancel. At t=1, F gives the remaining coefficient.

The [vertex-trace base check](https://github.com/eliottcassidy2000/each-problem/commit/34e2a808eaa3c35c0f0a035a62ac74decf1cd938) gives F(1)=−396 at order 33. Replay gives equal five-site sums 6174036, so its gap is purely t^6, as in the [long polynomial replay](https://github.com/eliottcassidy2000/each-problem/commit/205ce1256c25a68db14e0629bba4fd7ea3129c50). At 15 the five-site sums tie at 82350; at 13 the gap 702 equals F(1), giving a pure fifth power instead.

```js
function fiveContact(n,S){
 const D=new Set(S), arc=(x,y)=>D.has((y-x+n)%n);
 const pop=x=>{let d=0;for(;x;x&=x-1)d++;return d};
 let ans=0;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)
 for(let d=c+1;d<n;d++)for(let e=d+1;e<n;e++){
   const V=[a,b,c,d,e], C=[];
   for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++)
     if(arc(V[i],V[j])===arc(V[j],V[k])&&arc(V[i],V[j])===arc(V[k],V[i]))C.push((1<<i)|(1<<j)|(1<<k));
   for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++)for(let k=j+1;k<C.length;k++)
     if((C[i]|C[j]|C[k])===31)ans+=6*(1<<pop(C[i]&C[j]&C[k]));
 }
 return ans;
}
const data=[
 [13,[2,7,8,9,10,12],[1,2,4,7,8,10],35646,34944],
 [15,[2,3,4,8,9,10,14],[2,3,4,5,8,9,14],82350,82350],
 [33,[1,2,3,4,5,6,10,11,12,13,14,15,16,24,25,26],
     [2,3,4,11,12,13,14,15,16,23,24,25,26,27,28,32],6174036,6174036]];
for(const [n,S,T,a,b] of data)if(fiveContact(n,S)!==a||fiveContact(n,T)!==b)throw Error(n);
```

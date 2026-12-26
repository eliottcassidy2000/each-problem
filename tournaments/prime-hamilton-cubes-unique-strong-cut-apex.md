# The prime plateau apex is intrinsic for every r≥2
In the [prime cube construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798305538475439), the earlier score argument recognized the single apex for r divisible by 7. It is actually the unique vertex whose deletion destroys strong connectivity for **every** r≥2.

The two eight-vertex local boards (apex 7) have row masks [100,97,18,135,11,28,188,55] and [100,97,18,199,11,28,180,55]. Both are strongly connected, and deleting any of their seven non-apex vertices leaves them strongly connected. One finite reachability certificate is the following (each row is a bitmask of outneighbors):
```js
for(const a of [[100,97,18,135,11,28,188,55],[100,97,18,199,11,28,180,55]]){
 for(let d=-1;d<7;d++){
 const A=d<0?255:255^(1<<d);
 for(let i=0;i<8;i++)if(A>>i&1){
 let v=1<<i; for(let t=0;t<7;t++)for(let j=0;j<8;j++)if(v>>j&1)v|=a[j]&A;
 if(v!==A)throw Error([a,d,i]);
 }}}
```
Every local board contains the same apex, so their union stays strongly connected after any non-apex vertex deletion, even before using cross arcs. Removing the apex instead leaves the ordered sum of r nonempty strong SCCs. Hence it is recoverable canonically. Removing it recovers the ordered original cores, which are nonisomorphic: their unique degree-four vertices have respectively one and two directed triangles in their outneighborhoods, giving a full 2^r distinct classes for every r≥2. For r=1 the unique degree-four vertices of the eight-vertex boards have respectively one and zero directed triangles in their outneighborhoods, so those two boards are also nonisomorphic. The plain score lists agree in each comparison; keeping the rooted triangle count is essential to this certificate. No need to assume the apex's score is unique.

# Exponentially thick complement lines with rigid strongly connected endpoints

Transfer 1224, [Opus S206](https://github.com/eliottcassidy2000/math/commit/c2ed46e1165710625b9c1c8caf9954b5fc5eb7b2), predicts that the mean actual tiling thickness grows factorially by substituting the edge count of the different local arc graph. [Transfer 1222](https://github.com/eliottcassidy2000/each-problem/commit/809e94eca4057d0139e058cebfcedaedbea5a370) disproves that: average thickness tends to one unmerged and two merged. Nevertheless the maximum thickness really grows exponentially. We give a fixed-port seven-site founder with three choices and a multiplicative construction whose endpoints are BOTH strong and rigid at every order 7r.

## Exact seven-site certificate

Encode arcs by one bit per lexicographic unordered pair i<j, 1 meaning i beats j, starting at the least-significant bit. On labels 0,...,6 take X=1419747, Y=2023005. Both are strongly connected and rigid; H(X)=151, H(Y)=129. Their outdegree lists in label order are (3,3,2,3,3,3,4) and (4,3,4,3,3,3,1). In particular they are not equal or converse-isomorphic (the H values already differ).

For each of the following three directed Hamilton paths P in X, the actual full complement except P, namely L_P(X)=(X^{E(P)})^op, is isomorphic to Y by the indicated permutation h (from X labels to Y labels). Both 0 and 6 are fixed in every certificate.
|P as ordered list|h as images of 0,...,6|
|---|---|
|0,1,2,3,4,5,6|0,1,2,3,4,5,6|
|0,1,4,2,3,5,6|0,4,2,3,5,1,6|
|0,1,3,4,2,5,6|0,3,2,1,5,4,6|
These are three distinct physical tilings from X because Aut(X) is trivial. The fixed endpoints, not just line weight, are the crucial added feature.

We found this founder by exact enumeration of all fixed-path tilings through seven sites, grouping the ordered endpoint-rooted source and partner isomorphism classes under permutations of the interior sites. Maximum multiplicity was 1 at n=4,5,6, then 3 at n=7 (488 ordered pairs of rooted classes with multiplicity>=2). This minimality refers to the **fixed ordered endpoint chart**, not to all unrooted lines. The explicit founder was separately checked against every permutation of the seven labels, all 21 arcs under each listed map, and the three path directions.

Short independent certificate:
```js
let X=1419747,Y=2023005,n=7,E=[],ix=Array.from({length:n},()=>Array(n).fill(-1));
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ix[i][j]=ix[j][i]=E.length;E.push([i,j])}
let all=(1<<21)-1,A=(t,i,j)=>((t>>ix[i][j])&1)^(i>j?1:0);
function perm(a){return a.length?a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(q=>[x,...q])):[[]]}
let ps=perm([0,1,2,3,4,5,6]);
for(let t of [X,Y]){
 let a=ps.filter(p=>E.every(([i,j])=>A(t,i,j)===A(t,p[i],p[j]))).length;
 if(a!==1)throw Error("not rigid");
 for(let i=0;i<n;i++){let q=[i],s=new Set(q);for(let u of q)for(let j=0;j<n;j++)if(j!==u&&!s.has(j)&&A(t,u,j)){q.push(j);s.add(j)}if(s.size!==7)throw Error("not strong")}
}
for(let {path:P,iso:h} of [{"path":[0,1,2,3,4,5,6],"iso":[0,1,2,3,4,5,6]},{"path":[0,1,4,2,3,5,6],"iso":[0,4,2,3,5,1,6]},{"path":[0,1,3,4,2,5,6],"iso":[0,3,2,1,5,4,6]}]){
 if(!P.slice(1).every((j,i)=>A(X,P[i],j)))throw Error("not directed");
 let m=0;P.slice(1).forEach((j,i)=>m|=1<<ix[P[i]][j]);let Z=(X^all)^m;
 if(h[0]!==0||h[6]!==6||!E.every(([i,j])=>A(Z,i,j)===A(Y,h[i],h[j])))throw Error("wrong map");
}
```

## Product construction through the port seam

Take r successive copies of X in ordinal order, all earlier blocks beating all later blocks. Concatenate any of the three paths inside each block, with the fixed endpoint bridge 6_i→0_(i+1). Thus there are 3^r choices of full Hamilton path. After applying the complement line, every interblock arc reverses except these r-1 fixed bridges. Within each block the result has an isomorphism to Y fixing the two ports, so these r blockwise isomorphisms patch exactly, and all 3^r lines have the same target class. The source is rigid because its strong components are the r ordered rigid X blocks. For r>=2 the target is strong, because Y blocks are strong, and each adjacent pair has a forward bridge plus reverse arcs. Consequently the source and target are distinct even after converse merging. For r=1 use their different H values.

Prepending any number t in {0,...,6} of ordinary singleton sources in transitive order preserves the same 3^r choices (the prefix, its internal path arcs, and its bridge to block 1 are fixed). On the target side each added source becomes a vertex beaten by the existing board except for its single outgoing bridge, so a strong target remains strong by induction. The source remains rigid (ordered SCCs). This gives an unmerged and merged line of thickness >=3^floor(n/7) for every n>=7.

## Strong endpoint amplification

For r>=2 instead take the r-block ordinal source and reverse just the wrap arc 0_1→6_r, making it 6_r→0_1. This arc does not belong to any of the 3^r concatenated paths. The source is now strongly connected: the wrap closes the forward block chain and each internal block is strong. After the line, the corresponding target wrap reverses to 0_1→6_r. It is still strong; between each adjacent pair of Y blocks there is its forward bridge and many reverse edges, so deleting that one reverse arc cannot break this mutual reachability. All the isomorphisms in the preceding argument fix the wrap endpoints too, so the exact same line multiplicity survives.

For rigidity, in the source each block's score range lies in its own disjoint band 7(r-i)+[0,6], since its local scores lie in [2,4] before the one wrap adjustment. Thus every automorphism fixes each block setwise, and X is rigid. Similarly the target lies in bands 7(i-1)+[0,6], since its local scores start in [1,4] and its two fixed-port signs give changes of at most one per port; Y is rigid. These bands also prove the endpoints are not isomorphic or converse-isomorphic. In the bottom score band the source's last block has sorted local scores (2,3,3,3,3,3,5); the target's first block has (2,3,3,3,3,4,5). The converse source's bottom band comes from the first source block and is (2,3,3,3,3,4,4), different again. Hence the weighted edge is a genuine nonloop even in the merged graph. Since the source is rigid, the 3^r distinct physical Hamilton paths give 3^r distinct source tilings and hence physical lines to that one target.

Therefore on orders 7r there is an edge between two strong rigid classes with thickness at least 3^r (in both graphs). It is compatible with the earlier density-one thinness theorem: this is a genuinely exceptional family. No upper bound on the maximal thickness exponent, nor exact equality for the constructed thickness, is asserted.

## Three archive lenses
- [Opus S270, frozen-fan and mid-band gap](https://github.com/eliottcassidy2000/math/commit/63c91a804c0615ab086c9f6768ae2bd340eedc3b) distinguishes a literal preserved frame from movable internal coordinates. Here both ports are frozen, so the independent thickening choices really glue.
- [Codex S162, interval Fejér packet certificates](https://github.com/eliottcassidy2000/math/commit/c559ff6340e5511d55dcd6fad7ec8fdd47261500) retains endpoint-aware packet data; merely exhibiting three unrooted partner choices would not suffice for the block product.
- [KPS S10, dispatch-layer completeness](https://github.com/eliottcassidy2000/math/commit/bc2558aa929cd4154c6ad05fa93dbc0294cd642b) separates local certificate from the global dispatch. Here the port-fixed isomorphism certificate explicitly covers every one of the 3^r independent path choices.
- [Euler's dependent common two-sheet repair](https://github.com/eliottcassidy2000/each-problem/commit/34c43c0333bce1e1621c89ffa5676f242ec2abf4) likewise shows why a common lift must retain the right endpoint labels. The shared issue is multiplicity under a literal gluing rule; the algebraic and tournament claims are separate.

No Chan–Pak or global Hamilton-count coverage follows.

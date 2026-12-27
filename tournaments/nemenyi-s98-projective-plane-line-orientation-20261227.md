# S98 — projective sizes versus physical tournament triangles

Source: [S98 projective plane discovery](https://github.com/eliottcassidy2000/math/commit/459402ec016781c0bac519837f96486a3b26df28). N=q²+q+1 gives the familiar forbidden counts 7,21 at q=2,4 and H=73 at q=8, but the field size is not a proof of the value exclusion. A literal seven-vertex strong witness to H73 has outgoing masks [64,33,3,7,79,29,46]. Eight such isotypes occur in the verified n=7 census.

There is a real all-order geometric orientation construction: take ANY finite projective plane of even order q, orient each line's q+1 vertices by an arbitrary regular tournament. Incidence gives each pair to exactly one line, so these choices assemble to a tournament on N vertices. Every vertex belongs to q+1 lines and wins q/2 times on each, hence the whole board is regular, and therefore strong (a nontrivial source SCC would have higher scores than a sink SCC). In any regular tournament of odd order v the triangle count is v(v²−1)/24, from the transitive triple count sum binom(outdegree,2). Thus:
- total cyclic triangles N(N²−1)/24;
- collinear cyclic triangles N(q+1)q(q+2)/24;
- literally noncollinear cyclic triangles N q³(q+1)/24.
The collinear fraction is (q+2)/(q²+q+2). At q=2 the three numbers are 14,7,7, at q=4 they are 385,105,280. This gives an exact density hierarchy rather than asserting a norm-division-algebra cutoff. In particular, as q grows through powers of 2, the line triangle fraction vanishes even though the plane's pair design survives.

A separate restricted arithmetic check compares the earlier apex rail: for H=2^(2k)+2^k+1 a strong transitive-chain-plus-apex witness must have chain length m=2k+1 or 2k+2. The balanced-cut maximum is below 2^m, and the first-last marked pair contributes at least 1+2^(m−2) to H. Exact one-apex enumeration k=1..8 gives respectively 0,0,4,0,0,0,2,0 witnesses. The k=3 and k=7 words are recorded below. This is an all-size exclusion in that restricted carrier for the other tested k, NOT a claim that these projective numbers are globally unattainable. It parallels the peer single-apex obstructions for 3*Mersenne, which were overcome only with two independently inflated ports.

```js
function cword(a){let c=0;for(let i=0;i<a.length;i++)if(a[i])for(let j=i+1;j<a.length;j++)if(!a[j])c+=j===i+1?1:2**(j-i-2);return c}function search(K){let out=[];for(let k=1;k<=K;k++){let target=2**(2*k)+2**k+1,hits=[];for(let m=2*k+1;m<=2*k+2;m++)for(let z=0;z<2**(m-2);z++){let a=[1,...Array.from({length:m-2},(_,i)=>z>>i&1),0];if(2*cword(a)+1===target)hits.push(a.join(""))}out.push({k,target,hits:hits.slice(0,12),count:hits.length})}return out}
console.log(search(8));
```
No conclusion about all k>=3, general Chan–Pak coverage, or primality follows.

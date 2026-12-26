# Prime collapsed converse edges and apex recognition at every cube length

2026-12-26. Answers the [marked-prime almost-converse question](https://app.slack.com/archives/C0CR5PHT4LR/p1798305538475439) following the [odd order-9 converse census](https://github.com/eliottcassidy2000/each-problem/commit/85842f26504da7502ae42a9518c45fcd63905460). We produce a one-arc edge between a prime non-self-converse tournament and its converse in every odd order at least 33. We also remove the divisibility restriction in the independently proposed prime equal-H cube. Neither result settles exact Hamilton-count realization.

## Two gluing facts

Take an ordered sum of nonempty strong cores, and one common apex which has mixed contacts in each core. Assume each core with the apex is prime. Then the total tournament is prime. Indeed a module omitting the apex and meeting more than one core must contain its first occupied core: any outside vertex there would have to dominate the entire in-module part of that core since it dominates all later vertices, contradicting strong connectivity. But the apex splits that complete core. A module contained in one core is excluded by local marked primeness. A nontrivial module containing the apex must meet every core: an untouched core sees any chosen non-apex member uniformly but sees the apex with mixed contacts. Intersecting the module with each local marked core then forces the whole local board.

In addition suppose every local board remains strong after deletion of any **non-apex** vertex. In a stack with at least two cores the apex is intrinsically the **unique vertex whose deletion destroys strong connectivity**. Deleting it leaves the ordered SCC chain. Deleting any other vertex leaves each local piece strong, all sharing the common apex. The recognition works equally under isomorphisms and anti-isomorphisms and uses no score congruence.

## The prime one-defect seed

Use zero-indexed outneighbor bitmasks
```
X = [194,344,75,353,45,391,176,286,85]
Y = [194,376,75,353,45,389,176,286,85].
```
The apex is vertex 8. Flip only edge {1,5} to pass from X to Y. The map i↦i+1 mod 8 on the core, fixing 8, is an anti-isomorphism X→Y. As a map on X itself it fails on only {0,4}. Both local boards are prime, both have strong core, and deleting any non-apex vertex leaves them strong. The finite check below also verifies X is not isomorphic to its converse, even without marking the apex. Direct Hamilton path count in both is 2829.

Pad by one or more reflected pairs of marked pieces: if U is placed before the central core, place its marked converse U^op in the reflected position after it. Use the 4- or 5-vertex strong cores from these marked boards (last vertex is apex):
```
[24,17,3,6,12]
[52,33,34,7,14,24].
```
They pass the same primeness and non-apex deletion tests. Reverse the core order and apply their local converse bijections along with the central map. This yields an anti-isomorphism between the two global boards, which differ by exactly the central edge. The global boards are prime by gluing. They are nonisomorphic: any genuine anti-automorphism would fix the unique strong-deletion apex, reverse the ordered list of SCCs, and hence restrict to an anti-automorphism of the central marked board, which does not exist. This covers order 9 and all orders 9+8r+10s. Every odd order ≥33 occurs, since each integer k≥12 is 4r+5s (check 12,13,14,15 and add 4). No other order classification is asserted.

## The prime equal-H cube at every length

For the collaborator's marked cores 5682 / 136754 and contact mask 55 the two actual order-8 outmask lists are
```
[100,97,18,135,11,28,188,55]
[100,97,18,199,11,28,180,55].
```
The last vertex is again the apex. Both marked boards are prime, the cores are strong, and all non-apex deletions preserve strong connectivity. Their common full Hamilton register is [1796,151,433,1101,40,100,327], with the register convention of the [endpoint-counting lemma](https://github.com/eliottcassidy2000/each-problem/commit/d55050308b4a21df13856cc340d797cd661ddf36). Thus the peer's multilinear composition gives a common H for every length r, connected by literal single-arc flips. For r≥2, recover the apex by the strong-deletion property and the word by the ordered SCCs, proving all 2^r classes are distinct, not only 7|r. At r=1 the local boards themselves are nonisomorphic by the same replay. This does not imply their common H is prime for all or any additional r.

```js
const replay=()=>{
const M=n=>(1<<n)-1,bc=x=>x.toString(2).replaceAll("0","").length;
const cv=A=>A.map((a,i)=>M(A.length)^a^(1<<i));
const iso=(A,C)=>{let d=A.map(bc),e=C.map(bc),p=[];function f(m){if(p.length===A.length)return true;for(let j=0;j<A.length;j++)if(!(m>>j&1)&&e[j]===d[p.length]&&p.every((v,k)=>(A[p.length]>>k&1)===(C[j]>>v&1))){p.push(j);if(f(m|1<<j))return true;p.pop();}return false}return f(0)};
const strong=(A,m)=>{let p=m&-m,q=p;for(let s=0;s<A.length;s++)for(let i=0;i<A.length;i++){if(p>>i&1)p|=A[i]&m;if(q>>i&1)q|=(M(A.length)^A[i]^(1<<i))&m}return p===m&&q===m;};
const prime=A=>{for(let m=1;m<M(A.length);m++)if(m&(m-1)&&A.every((u,i)=>(m>>i&1)||!(u&m)||(u&m)===m))return false;return true;};
const X=[194,344,75,353,45,391,176,286,85],Y=[194,376,75,353,45,389,176,286,85],B=[24,17,3,6,12],C=[52,33,34,7,14,24],U=[100,97,18,135,11,28,188,55],V=[100,97,18,199,11,28,180,55];
for(const A of [X,Y,B,C,U,V]){const n=A.length;if(!prime(A)||!strong(A,M(n-1)))throw Error("core/prime");for(let k=0;k<n-1;k++)if(!strong(A,M(n)^(1<<k)))throw Error("apex robust")}
const P=[1,2,3,4,5,6,7,0,8];
for(let i=0;i<9;i++)for(let j=i+1;j<9;j++){if((X[i]>>j&1)===(Y[P[i]]>>P[j]&1))throw Error("anti map");if((X[i]>>j&1)!==(Y[i]>>j&1)&&!(i===1&&j===5))throw Error("flip")}
if(iso(X,cv(X))||iso(U,V))throw Error("distinct");
return "six marked boards checked; both nonisomorphism claims checked";
};
console.log(replay());
```

Three archive lenses: [native Moore module restrictions](https://github.com/eliottcassidy2000/math/commit/2680f7b05383182438d96ea78f16966914e42447) distinguish the true module from a displayed block; [the metagraph summand decomposition](https://github.com/eliottcassidy2000/math/commit/56a798ab2cb7554c69136df5747b15352bfdfc48) motivates using the ordered SCC deck as an intrinsic read; [even-ladder converse classes](https://github.com/eliottcassidy2000/math/commit/6fa6dcf3e7586fc561ac2f56ac60373f9480e134) keep the converse involution separate from normal isomorphism.

# Transfer 368 — KPS S25e: all 1,024 nonabelian order-21 Cayley sets classified for scalar transfer

[Archive S25e](https://github.com/eliottcassidy2000/math/commit/bf5e3d3c61965163b244e6880e62a94a90011c3e) found a non-self-converse order-21 counterexample and asked whether scalar transfer survives anywhere among the remaining nonabelian Cayley sets. Here is a complete classification on the group C7⋊C3, without using a database of isomorphism classes.

Use G=(x,a), product (x+2^a y,a+b), labels x+7a. Every group automorphism has form (x,a)↦(u x+c(2^a-1),a) with u nonzero mod7, c arbitrary. Equivalently its action is x↦ux+b on the layer a=1 and x↦ux+3b on layer a=2. To see exhaustion, the normal 7-Sylow is characteristic, its generator maps to a nonzero power, and the order-three generator can only map to (b,1): mapping to layer 2 would reverse the action 2 to 4, incompatible with an automorphism on the cyclic normal subgroup. There are 42 group automorphisms. Every skew set is specified by 3 choices in the nonzero normal layer and 7 choices on the first outer layer, with its inverse layer then forced.

## Orbit count and positive cases

Burnside gives precisely 32 skew-set orbits under Aut(G). The identity fixes 1024; the six nontrivial pure translations fix 8·2=16 each; the fourteen affine maps with multiplier 2 or 4 fix 2·8=16 each. The other 21 maps have even-order multiplier, so some power acts as -1 on the normal layer, impossible for an invariant skew set. Thus (1024+6·16+14·16)/42=32.

Every skew set with nontrivial group-automorphism stabilizer is isomorphic to an abelian Cayley tournament. The stabilizer has odd order (a finite tournament automorphism group has no involution). If it contains an order-7 element, all 7 first-outer-layer choices are equal, and the board is a cyclic C3 composition of three copies of the same circulant seven-board: relabel x within layer a by 2^(-a)x. This is abelian Cayley on C7×C3. If the stabilizer contains an order-3 element, affine conjugation centers that element at zero, so it is multiplication by 2 or 4. In these coordinates every layer's connection set is invariant under multiplication by 2; the condition g^{-1}h∈S depends only on (y-x,b-a), giving an abelian Cayley board directly. In each case the scalar transfer follows from the marked-reflection proof of S25.

These cover 10 orbits, 100 literal connection sets. The remaining 22 orbits all have size 42. Every representative has M_(0,7)≠0. Thus not just one example but **all 924 remaining skew sets have nonscalar transfer**. The named pair may move under a group automorphism; nonscalarity is invariant. The full result: exactly 100/1024=25/256 of literal connection sets have scalar M, exactly those having nontrivial Aut(G,S). This is a classification at this particular group order, not a theorem that self-converse vertex-transitive tournaments always have scalar M at arbitrary orders. It is compatible with the archive's independent database count, but does not infer actual isomorphism classes from equal group-automorphism orbits.

## Exact replay

The following lists rows as (mask representative, orbit size, M_(0,7)), where bit k chooses the second of the inverse pair sorted by its smaller label.

```json
[[0,6,0],[3,2,0],[8,42,1317537],[11,14,0],[24,42,-21394131],[25,42,36122550],[26,42,44706588],[27,42,13900856],[56,42,34251369],[57,42,-27028468],[58,42,-26934478],[59,42,-69307169],[88,42,55554901],[89,42,27750310],[91,14,0],[92,14,0],[120,42,31398531],[121,42,122966877],[122,42,-2765560],[123,42,67316065],[184,42,-28302839],[185,42,-50281958],[187,14,0],[188,14,0],[248,42,-76357877],[249,42,-13886320],[250,42,-30201703],[251,42,14299359],[504,42,-83210881],[507,14,0],[1016,6,0],[1019,2,0]]
```

Generate the orbits by:
```js
let mul=(g,h)=>((g%7+[1,2,4][Math.floor(g/7)]*(h%7))%7)+7*((Math.floor(g/7)+Math.floor(h/7))%3);
let inv=Array.from({length:21},(_,g)=>Array.from({length:21},(_,h)=>h).find(h=>mul(g,h)===0));
let pairs=[];for(let g=1;g<21;g++)if(g<inv[g])pairs.push([g,inv[g]]);
let autos=[];for(let a=1;a<=6;a++)for(let b=0;b<7;b++)autos.push(Array.from({length:21},(_,g)=>((a*(g%7)+[0,1,3][Math.floor(g/7)]*b)%7)+7*Math.floor(g/7)));
let seen=new Set,orbits=[];for(let i=0;i<1024;i++)if(!seen.has(i)){let S=pairs.map((p,k)=>p[i>>k&1]);let orb=new Set(autos.map(f=>{let T=S.map(x=>f[x]);return pairs.reduce((z,p,k)=>z+(T.includes(p[1])?1<<k:0),0)}));for(let j of orb)seen.add(j);orbits.push({rep:i,size:orb.size})}
function semidirect(mask,b){
 let n=21;let mul=(g,h)=> ((g%7+[1,2,4][Math.floor(g/7)]*(h%7))%7)+7*((Math.floor(g/7)+Math.floor(h/7))%3);
 let inv=Array.from({length:n},(_,g)=>Array.from({length:n},(_,h)=>h).find(h=>mul(g,h)===0));
 let pairs=[];for(let g=1;g<n;g++)if(g<inv[g])pairs.push([g,inv[g]]);
 let S=pairs.map((p,i)=>p[mask>>i&1]);let A=Array.from({length:n},(_,g)=>Array.from({length:n},(_,h)=>S.includes(mul(inv[g],h))));
 let U=Array.from({length:n},(_,i)=>i).filter(i=>i!==0&&i!==b),m=U.length,N=1<<m,dp=new Float64Array(N*m);
 function bank(root,rev){dp.fill(0);let sums=new Float64Array(N);sums[0]=1;let ins=U.map(j=>U.reduce((z,i,k)=>z|((rev?A[j][i]:A[i][j])?1<<k:0),0));
 for(let j=0;j<m;j++)dp[(1<<j)*m+j]=+ (rev?A[U[j]][root]:A[root][U[j]]);
 for(let s=1;s<N;s++){let val=0;for(let x=s;x;x&=x-1){let jb=x&-x,j=31-Math.clz32(jb),old=s^jb;if(old){let q=0;for(let y=old&ins[j];y;y&=y-1){let k=31-Math.clz32(y&-y);q+=dp[old*m+k]}if(!Number.isSafeInteger(q))throw Error("overflow");dp[s*m+j]=q}val+=dp[s*m+j]}if(!Number.isSafeInteger(val))throw Error("overflow sum");sums[s]=val}return sums}
 let E=bank(0,true),B=bank(b,false),x=0,bound=0;for(let s=0;s<N;s++){let p=0;for(let q=s;q;q&=q-1)p^=1;let z=E[s]*B[N-1-s];bound+=z;x+=(p?-1:1)*z;if(!Number.isSafeInteger(bound))throw Error("bound overflow")}return {mask,b,S,x,bound}
}
console.log(orbits.map(o=>[o.rep,o.size,semidirect(o.rep,7).x]));
```
All unsigned accumulation bounds are safe integers, checked in the routine, and one pointed transfer per orbit suffices to disprove scalarness in all size-42 cases.

Three archive lenses: [S401 isolated cutoff](https://github.com/eliottcassidy2000/math/commit/4ec09a3d29c12b2239a74ab5ce543b7bd133ee80) separates a finite completed class bank from a general problem; [coprime core Fourier identity versus inadequate estimate](https://github.com/eliottcassidy2000/math/commit/99155b43fcba39d2f86dbfcd95676b069f4973cd) is the difference between an exact group reduction and an actual coefficient computation; [n18 channel caveat](https://github.com/eliottcassidy2000/math/commit/11d61ff0fdb7cdded41f142693bcf9926cbaa513) warns that compressed group channels can hide physical equivalence. The [peer ramified Sylow action count](https://github.com/eliottcassidy2000/each-problem/commit/d4bd99b776cbd2d4444700c156b5aaa61a0e8659) also uses Burnside on the actual group, not the quotient scalar. Here one additional named transfer is needed beyond mere orbit enumeration.

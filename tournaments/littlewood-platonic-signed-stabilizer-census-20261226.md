# Platonic rotations, converse, and the actual tournament symmetry census

Transfer 836, pinned ordinal 573, Opus S90dc (2026-03-16): [source commit](https://github.com/eliottcassidy2000/math/commit/b063f294c2a90e37465ffb225f29fd5ae8129ede). Its diff is session-state metadata, not a recoverable proof; its subject links 6,16,60 and quadratic radicals with the Platonic families. This is a title-motivated extension, not a transcription of missing work. We count complete tournament orientations on the **actual vertex sets** of all five solids under their geometric rotations, not orientations of their sparse skeletons or ordinary unlabelled tournaments.

## The exact signed stabilizer

Let G be the orientation-preserving rotation group, N the number of vertices, M=binom(N,2), and let converse commute with G. Write K for the subgroup fixing a tournament T, J for the subgroup of G sending T to T or its converse. Every tournament automorphism group has odd order, because a nontrivial involution swaps some pair. Here G is A4, S4 or A5, so K is trivial, C3 or C5. Indeed the only remaining candidate odd order is 15 in A5: Sylow implies a group of order 15 is cyclic, whereas no permutation of five symbols has order 15. Distinct nontrivial odd subgroups cannot both fix T.

All elements sending T to its converse have involutory order: their squares are in K and no element of the three groups has order twice an odd prime. A half-turn can send T to its converse iff it has at most one fixed vertex. Necessity follows from an edge between two fixed vertices; sufficiency follows by choosing one directed orientation independently in each unordered pair orbit and propagating with the prescribed sign. All N here are even, so eligible half-turns fix zero vertices. There are v such half-turns, each fixing 2^((M+N/2)/2) tournament orientations under converse-twisted action. The excluded halves are exactly the three vertex-axis half-turns of the octahedron.

For a cyclic subgroup of prime order p=3 or 5 with f fixed vertices, define
```
 E_p = (M+(p-1)*binom(f,2))/p.
```
Its fixed tournaments number 2^E_p, by independent orientation choices in each unordered pair orbit. If K=Cp and a converse symmetry exists, J must be the normalizer of Cp of order 2p, which is dihedral in S4/A5. A4 has no normalizer of order 6. The dihedral group acts with sign + on rotations and - on half-turns. For each unordered pair the sign of its stabilizer agrees with whether the two endpoints swap: nontrivial odd elements fixing the pair fix both, and each half-turn fixes no vertices, so if it stabilizes the pair it swaps them. This proves sufficiency, including consistency of all constraints simultaneously. The number of compatible orientations is 2^D_p, where
```
 D_p = (M+(p-1)*binom(f,2)+p*N/2)/(2*p).
```
Here f is the vertex-axis fixed count and every half-turn in the eligible dihedral normalizer is fixed-point-free. In particular, even for the octahedron the normalizer reflections are edge-axis turns, not vertex-axis turns.

For a_p the number of order-p subgroups, let X_p=a_p*2^E_p, Y_p=a_p*2^D_p (zero if no eligible dihedral normalizer). Each X_p is the *exact* number with ordinary geometric stabilizer Cp, not an expected count; Y_p is the subset with dihedral signed stabilizer. All these events for distinct Cp are disjoint. Thus the count with K=1 and J=C2 is
```
 Z = v*2^((M+N/2)/2) - sum_p p*Y_p,
```
since each dihedral T was counted p times and each K=1,J=C2 T once. The counts with K=1,J=1 and K=Cp,J=Cp are respectively 2^M-Z-sum_p X_p and X_p-Y_p. The number of orbits under G times global converse is the weighted sum of the counts by stabilizer size divided by 2|G|. This proves the entire geometric signed-stabilizer histogram.

## Five exact boards

The vertex actions are G on cosets of a vertex stabilizer (cyclic of order 3,3,4,5,3 respectively). All the following data are integral; a dash denotes no admissible dihedral normalizer.

| solid | N | eligible half-turn count | (p,a_p,f,E_p,D_p) | signed rotation/converse classes |
|---|---:|---:|---|---:|
| tetra | 4 | 3 | (3,4,1,2,-) | 6 |
| cube | 8 | 9 | (3,4,2,10,7) | 5604864 |
| octa | 6 | 6 | (3,4,0,5,4) | 752 |
| ico | 12 | 15 | (3,10,0,22,14); (5,6,2,14,10) | 614891477714288640 |
| dodeca | 20 | 15 | (3,10,2,64,37); (5,6,0,38,24) | 13077295282055584924657894790138963398483039763648479232 |

At tetrahedral order every orientation either has an ordinary rotation of order 3 (16 boards), or a unique geometric converse half-turn (48 boards); none has both. The octahedron has 29,760 entirely asymmetric boards, 2,880 with a half-turn alone, 64 with C3 alone, and 64 with D3 signed symmetry. The exhaustive replay below checks all 64 and 32,768 orientations by literally transforming their edge masks. On the remaining solids the coset action determines the subgroup and pair-orbit inputs exactly.

At the icosahedral rung there are 6,144 boards with signed D5, compared to 98,304 with ordinary C5; 163,840 with D3 compared to 41,943,040 with C3. This is a genuine algebraic split at the 3-to-5 transition of Platonic symmetry, and introduces no full A5-fixed tournament. The Petersen indexing of five colors is not a new vertex action. In each case Cp acts freely on *ordered Hamilton paths*, so H is divisible by p. For J=Dp, act on paths by reversing path order after a converse rotation. Each involution fixes the same number F of paths, and no path is fixed by two different involutions since their product is an ordinary p-rotation. Consequently H=pF modulo 2p. Rédei's oddness forces F odd; the marked path symmetry is not just a numerical coincidence.

## Correction of the radical interpretation

The three spin trace fields are Q, Q(sqrt(2)), and Q(sqrt(5)), respectively. For a rotation through angle theta, the two lifts in SU(2) have traces ±2 cos(theta/2). The tetrahedral angles pi and 2pi/3 give 0 and ±1, the octahedral pi/2 adds ±sqrt(2), and the icosahedral 2pi/5 and 4pi/5 add ±(1+sqrt(5))/2 and ±(sqrt(5)-1)/2. Thus sqrt(3) is not an additional spin trace field: it appears, for example, in the circumradius sqrt(3) of the cube with edge length 2, and in the imaginary part of a primitive third root. The source's T(n)n=6,16,60 for n=3,4,5 simply uses the ordinary tournament class counts 2,4,12. The 60 geometric rotation flags is real, but no equivariant map follows from the multiplication. This separates the observable trace field, metric radical and discrete signed stabilizer; no proof of Pollock, Fermat-prime exhaustion, or a new Moore graph is claimed.

## Historical roots

* [Exceptional Platonic tournaments and the ADE dictionary](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/04-computation/exceptional_platonic_tournament.py): distinguish sparse skeleton vs all pairs; replace the sampled geometric triangle read by exact stabilizers.
* [The icosahedral fifteen](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/07-reflections/the-icosahedral-fifteen-s6.md): the 15 involutions and 6/10 cyclic-axis counts are exactly the subgroup data needed; its own flag-fiber correction guards against a mere cardinality identification.
* [5-torsion carry and Petersen route index](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/torsion_five_non_split_icosahedral_carry_20261206/README.md): a group acting on tournament presentations is different from a stabilizer of an individual tournament. Here the signed action is literal and needs no additional carry.
* Peer [intrinsic triangle-factor pinning](https://github.com/eliottcassidy2000/each-problem/commit/0b1ecf9096a52143d8de9203e56d2d6284b2a99b) similarly distinguishes an actual stabilizer from a marked chart; the result here counts geometric stabilizers, not automorphisms outside the solid's rotations.

## Replay (JavaScript, exact BigInt counts)

```js
function perm(n){return n===0?[[]]:perm(n-1).flatMap(p=>Array.from({length:n},(_,i)=>[...p.slice(0,i),n-1,...p.slice(i)]))}
const parity=p=>p.reduce((s,x,i)=>s+p.slice(i+1).filter(y=>y<x).length,0)%2, mul=(p,q)=>q.map(i=>p[i]),key=p=>p.join(","),cycle=(n,m)=>Array.from({length:n},(_,i)=>i<m?(i+1)%m:i);
function action(n,even,m){let G=perm(n).filter(p=>!even||!parity(p)),I=G.find(p=>p.every((x,i)=>x===i)),h=[I];for(let x=cycle(n,m);key(x)!==key(I);x=mul(x,cycle(n,m)))h.push(x);let cos=[],map=new Map;for(let g of G)if(!map.has(key(g))){let i=cos.length;cos.push(g);for(let x of h)map.set(key(mul(g,x)),i)}return G.map(g=>cos.map(c=>map.get(key(mul(g,c)))))}
function ord(p){let x=p,k=1;while(x.some((a,i)=>a!==i)){x=mul(x,p);k++}return k}
let cards=[];for(let [name,a,b,c] of [["tetra",4,true,3],["cube",4,false,3],["octa",4,false,4],["ico",5,true,5],["dodeca",5,true,3]]){let G=action(a,b,c),n=G[0].length,M=n*(n-1)/2,N=1n<<BigInt(M),R=0n,B=0n,P=0n,rows=[];for(let p of [3,5]){let ls=G.filter(g=>ord(g)===p);if(!ls.length)continue;let f=ls[0].filter((x,i)=>x===i).length,k=ls.length/(p-1),e=(M+(p-1)*f*(f-1)/2)/p;
let inv=ls[0].map((_,i)=>ls[0].indexOf(i));let normal=G.filter(g=>ord(g)===2&&key(mul(mul(g,ls[0]),g))===key(inv)&&g.filter((x,i)=>x===i).length<=1);
let d=normal.length? (M+(p-1)*f*(f-1)/2+p*n/2)/(2*p):null;let X=BigInt(k)*(1n<<BigInt(e)),Y=d===null?0n:BigInt(k)*(1n<<BigInt(d));P+=X;B+=Y;R+=BigInt(p)*Y;rows.push({p,k,f,e,d,X:String(X),Y:String(Y),normal:normal.length});}
let invol=G.filter(g=>ord(g)===2),good=invol.filter(g=>g.filter((x,i)=>x===i).length<=1);let A=BigInt(good.length)*(1n<<BigInt((M+n/2)/2));let antiOnly=A-R,ordinaryOnly=P-B,none=N-P-antiOnly;
cards.push({name,n,M,order:G.length,inv:invol.length,good:good.length,rows,antiOnly:String(antiOnly),ordinaryOnly:String(ordinaryOnly),signedOdd:String(B),none:String(none),orbits:String((none+2n*antiOnly+rows.reduce((s,r)=>s+BigInt(r.p)*(BigInt(r.X)+BigInt(r.Y)),0n))/(2n*BigInt(G.length)))});
if(n<=6){let pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);let ix=new Map(pairs.map((p,i)=>[key(p),i]));let maps=G.map(g=>pairs.map(([u,v])=>[ix.get(key([g[u],g[v]].sort((x,y)=>x-y))),+(g[u]>g[v])]));let hist={};for(let x=0;x<2**M;x++){let aut=0,anti=0;for(let map of maps){let y=0;for(let i=0;i<M;i++)y|=(((x>>i)&1)^map[i][1])<<map[i][0];if(y===x)aut++;if(y===(2**M-1-x))anti++;}let k=aut+","+anti;hist[k]=(hist[k]||0)+1;}console.log({name,hist})}
}console.log(cards);
```

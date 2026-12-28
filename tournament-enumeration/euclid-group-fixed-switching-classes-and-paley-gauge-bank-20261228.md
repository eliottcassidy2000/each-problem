# Exact group-fixed switching class counts and minimum Paley gauge banks

Corpus pass 77, chunk 120 lines 45631–46071. The phase/winding and edge-cut model asks how much information survives a change of perspective. Here the gauge is literal tournament switching, not graph edge-change linearization or a model of consciousness. We count the joint group-fixed classes and the minimal ordinary orientation bank inside one such class. The prime Paley frame has exactly two optimal banks, a source orbit and a sink orbit.

## 1. Fixed count for an arbitrary prescribed permutation group

Let finite G≤Sym(V), |V|=n≥2. Put o=#G-orbits on V, e=#G-orbits on unordered pairs of distinct vertices, h=dim_F2 Hom(G,C2). Then the number of labeled tournament switching classes invariant under G is

    0, unless a Sylow 2-subgroup of G is cyclic or dihedral and semiregular on V;
    2^(e−o+1−h), otherwise.

This uses the foundational [Babai–Cameron paper](https://doi.org/10.37236/1516), Theorems 4.1, 5.1, and in particular their uniqueness of the cohomology class of the central double cover with exactly one involution. Their §7 gives a single-permutation formula; the present formula counts **simultaneous fixation under the whole specified group**. We claim no literature priority.

### Proof

Represent a tournament by skew off-diagonal signs S_ij. Its switching class consists of DSD with diagonal sign matrices D, modulo global sign. Each G-invariant class determines the group of signed permutation lifts of G preserving S. Its kernel is exactly ±I, since the complete off-diagonal entries are nonzero. Any involution downstairs has both lifts squaring to −I: on a transposed pair the two signs must multiply to −1. Thus the cover has only the one involution. By the cited theorem the extension E of G by C2 has one possible class (not merely one abstract group), in the admissible cases. Existence of a class for the given action is exactly the admissibility criterion in the cited theorem. The point stabilizers are odd because the Sylow 2-subgroup acts semiregularly.

Fix one E-action on the signed basis lines of V. Every other such signed E-action differs from it by a diagonal gauge. Indeed, on each transitive vertex orbit choose a reference site v; the scalar action of the preimage of G_v is a sign character sending the central involution to −1. It is unique: the ratio of any two descends to a sign character on G_v, which has odd order. Transport one signed basis vector from v to each other site using arbitrary lifts of transporters. The scalar character ensures consistency of the comparison between the two actions. This gives the diagonal conjugation on every orbit, hence on all V. Therefore every invariant switching class has a representative invariant under the fixed monomial action of E.

There are exactly 2^e such invariant representatives: choose the sign on one ordered endpoint-pair per unoriented pair orbit. Transport with the signed action. The existence of one invariant representative proves all closure signs are consistent, and the e independent initial signs exhaust the choices.

Two of these representatives S,S'=DSD lie in the same switching class iff D is one of the gauges that takes invariant representatives to invariant representatives. Since each particular g has exactly two preserving signed lifts, this is equivalent to D M_g D=χ(g) M_g for a sign character χ of G. Writing D_vv=(-1)^f(v), the condition is
    f(gv)−f(v)=χ(g) in F2.
For each χ, point stabilizers are odd and thus χ vanishes on each. All choices of f exist by choosing one initial bit per vertex orbit and propagating. There are 2^o solutions; after quotienting by the global switch there are 2^(o−1). Distinct characters yield disjoint choices, so each invariant switching class has exactly 2^(o−1+h) representatives in the fixed-lift bank. Dividing 2^e proves the formula. For cyclic G this specializes to the already known level-permutation counts (h=0 for odd order, 1 for even order). It is not the product of individual cyclic fixed counts.

## 2. Exact minimum within a single switching class

If G stabilizes a switching class C, any ordinary tournament stabilizer inside G has odd order. Conversely every odd subgroup H≤G fixes some tournament in C by affine averaging over the F2 cut torsor: average the H-orbit of any representative in affine coordinates, possible because |H| is odd. The fixed-gauge set then has 2^(o_H−1) elements (the H-invariant cut vectors are exactly constant on H-orbits, modulo the global constant; odd averaging proves this also for the quotient).

Let m be the largest order of an odd subgroup of G. The smallest nonempty G-invariant bank *within C* has size |G|/m. This is immediate from the preceding existence and orbit-stabilizer. If G is solvable its odd Hall subgroup makes the minimum exactly 2^v2(|G|); a factor of 2 is not enough to predict the loss for nonsolvable G. In particular for odd n every class stabilizer has odd order, so a relabeling-equivariant representative section exists (choose one stabilizer-fixed representative per isomorphism class, then transport). For even n a free involution preserves some switching class by the criterion in §1 and fixes no ordinary tournament, so there is no such global section. This concerns affine tournament orientations, not the earlier linear edge-change gauge threshold.

## 3. Projective Paley prime frame exactly p+1

Let p≡3 mod4 be prime and use the quadratic determinant signs on projective lines P¹(F_p), with the action G=PSL2(p). Determinant-one transformations preserve the switching class. G has order p(p²−1)/2. The Borel point stabilizer B has odd order p(p−1)/2.

Any odd-order subgroup H containing p has a unique Sylow p-subgroup: each Sylow p-subgroup fixes exactly one projective point, and there is only one order-p root group per such point. The number of Sylow p-subgroups of H is at most p+1, congruent to 1 mod p, and odd, hence it is 1. Therefore H normalizes this root group, lies in a conjugate B, and has |H|≤|B|.

For an odd H with p not dividing its order, use the action on P¹ over the algebraic closure. Every nonidentity element has exactly two fixed points (it is semisimple, with distinct eigenlines). Stabilizers of points are cyclic: in a chart fixing infinity, the slope character has translation kernel a p-group, so it is injective on the p-free stabilizer, and finite subgroups of the multiplicative field are cyclic. Let m_i>1 be stabilizer orders of orbits of exceptional points whose stabilizers are nontrivial. Counting pairs (nonidentity element, fixed point) gives
    Σ_i (1−1/m_i)=2−2/|H|.
For nontrivial odd H, each term is ≥2/3, and the total is between 4/3 and 2. There must be exactly two orbits. Then Σ_i 1/m_i=2/|H|, and m_i≤|H| forces both m_i=|H|. Thus H is cyclic, and its order divides (p−1)/2 or (p+1)/2 by the split or nonsplit torus of PSL2(p). In either case |H|<|B| (including p=3). Hence m=|B|, and all largest odd subgroups are point stabilizers.

It follows that the smallest invariant ordinary bank in the projective Paley class has **exactly p+1** orientations. Moreover a point stabilizer has two orbits, its fixed point and the remaining p points, so precisely two gauges are fixed, the source and sink presentations at that point. No other representative can attain minimum orbit size: its stabilizer would have to be a point stabilizer. The source and sink orbits are distinct since the remaining Paley rail is regular (or since an odd point stabilizer transitive on remaining sites forbids a second unique extremal point). Consequently there are exactly two minimum banks, each of p+1 orientations. This regularity statement uses PSL2(p) as the specified group, not an assumption about the automorphism group at composite field degree.

## 4. Exact replays

The first replay constructs affine equations on the root-normalized triangle bits and independently counts the fixed classes by Gaussian elimination over F2. The predicted values use actual generated groups and their Sylow/involution conditions. 1,174 generated-action checks through n6, 443 nonzero/731 zero; additional D8 regular gives16, C2³ regular gives0, natural A4 gives2, and two regular C4 orbits give64. No need to enumerate all possible switching classes at n8.

```js
function perms(a){return a.length===0?[[]]:a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(t=>[x,...t]))}
const compose=(a,b)=>b.map(x=>a[x]),key=p=>p.join(",");
function gen(n,gs,vals=null){let id=Array.from({length:n},(_,i)=>i),G=[id],seen=new Map([[key(id),0]]),signs=[0];for(let i=0;i<G.length;i++)for(let j=0;j<gs.length;j++){let h=compose(gs[j],G[i]),k=key(h),s=signs[i]^(vals?vals>>j&1:0);if(seen.has(k)){if(vals!==null&&signs[seen.get(k)]!==s)return null}else{seen.set(k,G.length);G.push(h);signs.push(s)}}return G}
function ord(p){let q=p.slice(),r=1;while(q.some((v,i)=>v!==i)){q=compose(p,q);r++}return r}
function orbs(n,gs,pairs=false){let A=pairs?Array.from({length:n},(_,i)=>Array.from({length:n-i-1},(_,j)=>[i,i+j+1])).flat():Array.from({length:n},(_,i)=>[i]);let idx=new Map(A.map((v,i)=>[key(v),i])),seen=new Set,o=0;for(let j=0;j<A.length;j++)if(!seen.has(j)){o++;let Q=[j];seen.add(j);for(let i=0;i<Q.length;i++)for(let g of gs){let y=idx.get(key(A[Q[i]].map(v=>g[v]).sort((a,b)=>a-b)));if(!seen.has(y)){seen.add(y);Q.push(y)}}}return o}
function fixed(n,gs){let map=new Map,M=0;for(let i=1;i<n;i++)for(let j=i+1;j<n;j++)map.set(i+","+j,M++);let C=1n<<BigInt(M),basis=new Map;
function edge(a,b){let q=map.get(Math.min(a,b)+","+Math.max(a,b));return (a>b?C:0n)^(q===undefined?0n:1n<<BigInt(q))}
function tri(a,b,c){return edge(a,b)^edge(b,c)^edge(c,a)}
for(let g of gs)for(let i=1;i<n;i++)for(let j=i+1;j<n;j++){let w=tri(0,i,j)^tri(g[0],g[i],g[j]);for(let k=M-1;k>=0;k--)if(w>>BigInt(k)&1n){if(basis.has(k))w^=basis.get(k);else{basis.set(k,w);w=0n;break}}if(w===C)return 0n}return 1n<<BigInt(M-basis.size)}
function predicts(n,gs){let G=gen(n,gs),orders=G.map(ord),s=G.length&-G.length;let semi=G.every((g,i)=>orders[i]!==2||g.every((v,j)=>v!==j));let type=orders.includes(s);if(!type&&s>=4){let I=G.filter((g,i)=>orders[i]===2);type=I.some(g=>I.some(h=>ord(compose(g,h))===s/2))}if(!semi||!type)return 0n;let hom=0;for(let m=0;m<2**gs.length;m++)if(gen(n,gs,m))hom++;return (1n<<BigInt(orbs(n,gs,true)-orbs(n,gs)+1))/BigInt(hom)}
let checks=0,yes=0,no=0,samples=[];for(let n=2;n<=6;n++){let P=perms(Array.from({length:n},(_,i)=>i)),sets=[];for(let i=0;i<P.length;i++)sets.push([P[i]]);for(let i=0;i<Math.min(P.length,150);i++)sets.push([P[i],P[(i*i+7*i+11)%P.length]]);for(let gs of sets){let x=fixed(n,gs),y=predicts(n,gs);if(x!==y)throw Error("fixed count "+JSON.stringify(gs));checks++;if(x)yes++;else no++}}
for(let [n,gs] of [[8,[[1,2,3,0,5,6,7,4],[4,7,6,5,0,3,2,1]]],[8,[[1,0,3,2,5,4,7,6],[2,3,0,1,6,7,4,5],[4,5,6,7,0,1,2,3]]],[4,[[1,0,3,2],[2,3,0,1],[1,2,0,3]]],[8,[[1,2,3,0,5,6,7,4]]]]){let x=fixed(n,gs),y=predicts(n,gs);if(x!==y)throw Error("extra");samples.push([n,gen(n,gs).length,String(x)])}
console.log({checks,yes,no,samples})
```

The second replay gives complete gauge-orbit censuses for p3,7,11,19. Columns p,number of gauges,orbits,minimum size,number of minimum orbits:
    3,8,2,4,2
    7,128,4,8,2
    11,2048,8,12,2
    19,524288,172,20,2.
The two projective generators are x↦x+1 and x↦−1/x.

```js
function study(p){let n=p+1,M=1<<p,qr=new Set(Array.from({length:p-1},(_,i)=>(i+1)*(i+1)%p)),mod=x=>(x%p+p)%p;
let det=(a,b)=>a===p?1:b===p?-1:mod(a-b),sg=(a,b)=>qr.has(mod(det(a,b)))?0:1;
let T=Array.from({length:n},(_,x)=>x===p?p:(x+1)%p),J=Array.from({length:n},(_,x)=>x===0?p:x===p?0:mod(-Array.from({length:p},(_,i)=>i).find(i=>i*x%p===1)));
let gens=[T,J].map(g=>[g,Array.from({length:n},(_,i)=>i===p?0:sg(p,i)^sg(g[p],g[i]))]);
function move(mask,[g,d]){let y=0;for(let i=0;i<n;i++)if(((mask>>i)&1)^d[i])y|=1<<g[i];if(y&M)y^=(2*M-1);return y}
let seen=new Uint8Array(M),min=M,count=0,all=0;for(let i=0;i<M;i++)if(!seen[i]){let Q=[i];seen[i]=1;for(let q=0;q<Q.length;q++)for(let g of gens){let y=move(Q[q],g);if(!seen[y]){seen[y]=1;Q.push(y)}}all++;if(Q.length<min){min=Q.length;count=1}else if(Q.length===min)count++}
if(min!==n||count!==2)throw Error("Paley "+p);return [p,M,all,min,count]}
console.log([3,7,11,19].map(study))
```

## 5. Archive links

- [Solvable odd stabilizer correspondence](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/tournament-solvable-odd-stabilizer-correspondence.md): matches ordinary tournaments to sign-even graphs by a different mechanism. Here the Hall odd price is inside one actual switching class and sharp even in nonsolvable prime Paley examples.
- [Dodecahedral ordinary/switching bank](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/riemann-luminet-dodecahedral-tournament-bank-and-switching-obstruction.md): distinguishes regular binary-icosahedral actions from their paired A5 labels. Our count for arbitrary admissible point stabilizers keeps that distinction.
- [Converse-twisted switching cycle index](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/shannon-crypto-notes-081-converse-fixed-switching-orbits-odd-even-burnside.md): the old individual-permutation formula cannot count simultaneous fixation by a full group. The common signed lift bank and its Hom(G,C2) quotient supply the missing register.
- [Atlas common-wheel switch cube](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/common-wheel-switch-cubes-and-three-way-sieve-coupling.md) retains joint compatibility; the [peer Gewirtz incidence obstruction](https://github.com/eliottcassidy2000/each-problem/commit/4dc33920b6b22efc9e4ce783154600fbc29679d7) also shows why a group acting on named sites matters beyond constituent dimensions. Neither implies a Moore graph or Chan–Pak result.

Next: compute the largest odd subgroups of PSL2(p^r) and determine whether prime-field two-bank uniqueness persists or splits into subfield orbits. The exact fixed-class formula also permits subgroup-lattice inversion for the full stabilizer histogram.

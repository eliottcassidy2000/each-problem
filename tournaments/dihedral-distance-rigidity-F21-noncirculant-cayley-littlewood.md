# Dihedral point-set rigidity at all orders, plus exact noncirculant F21 Cayley classes (S589)

Source [S589/HYP-2125](https://github.com/eliottcassidy2000/math/commit/6a11cc52fad6b7b04bb0d02d3fed75e090d720d6) distinguishes regular polygon, alternating bracelet, and nonabelian Cayley mesh. Two exact upgrades remove the finite-profile ambiguity and the possibility that a nonabelian presentation might secretly be circulant.

## 1. Local distance profiles force an alternating bracelet on any circle

Let P be at least three distinct points on a circle of circumference N, with circular geodesic distance. The multiset of distances from a point to every other point is the same for all points iff P has all equal cyclic gaps, or even cardinality and gaps alternating two distinct positive sizes. Hence local distance-profile equality is equivalent to vertex-transitivity under ambient dihedral isometries, for all N (including continuous circle point sets).

Proof. Let δ be the globally least cyclic gap. Every shortest distance equals δ only for adjacent points separated by one δ-gap, because each of the two connecting arc paths is a sum of positive gaps ≥δ and any path with two or more gaps exceeds δ. Uniform local distance profiles force each vertex to have the same positive number of δ-neighbors, either two (all gaps δ) or one. In the one-neighbor case the δ-gaps form a perfect matching around the cycle and alternate with larger gaps. Let L>δ be the globally least larger gap. From a vertex, every path to a point outside its matched δ-pair must traverse at least one larger gap, hence has length≥L. At endpoints of an L-gap this minimum distance to any outside point is exactly L; there are at least two larger gaps so their least length cannot exceed N/2. Uniform local profiles after removing the one δ entry force every point to achieve distance L to an outside vertex. A path of length L traverses a single L-gap and no other gap. Thus every vertex is incident to an L-gap, forcing all larger gaps equal L. Conversely equal gaps have a transitive rotational action; alternating gaps have rotations transitive on each parity class and reflection through a suitable gap midpoint exchanges the two, so they are dihedrally transitive and local profiles equal. QED.

For points in Z/N containing 0 and size≥3, regular polygons number #{s|N:s≥3}, one subgroup per size. Alternating bracelets of size 2m≥4 are exactly the union of two cosets of the subgroup of order m, with period d=N/m and short gap δ an integer 1≤δ<d/2. The two anchored forms {0,δ} and {0,−δ} modulo d are distinct and exhaust all. Thus the exact number is
    2 sum_{m|N,m≥2} floor((N/m−1)/2).
Summing N=3,...,18 gives precisely 31 regular and 52 nonregular bracelets (83 local-profile-equal sets), explaining the archived census at every order.

## 2. Abstract vertex-transitive tournaments need not be circulant, even under isomorphism

Let F21 be C7 semidirect C3 with elements encoded j=a+7b, 0≤a<7,0≤b<3, multiplication (a,b)(c,d)=(a+2^b c mod7,b+d mod3). Each of its 10 inverse pairs gives one orientation choice S; arc u→v iff u^(-1)v∈S. The 1024 connection sets all produce vertex-transitive regular tournaments on 21 vertices, so all have ordinary score10 and the same directed-triangle count 385.

One explicit choice S={1,2,3,8,9,10,11,12,13,14} yields Aut(T)=F21 by the following certificate. Start color refinement with the identity singled out; at each round color each vertex by its previous color and counts of directed in/out-neighbors in every old color class. The first round partitions into identity, its out and in sets. The second gives the classes
    [0], [1], [2], [3,9], [4,20], [5], [6],
    [7,15], [8,10,11,13], [12,14], [16,17,18,19].
The third is entirely singleton. Any root-fixing automorphism preserves colors inductively, so must be identity. Left translations already give 21 automorphisms acting regularly, thus the entire automorphism group is exactly F21. Since its element orders are only 1,3,7, there is no order21 automorphism. A circulant tournament on 21 vertices has an order21 cyclic translation, and this property is invariant under abstract isomorphism. Therefore this is a genuine noncirculant vertex-transitive tournament, not merely a noncyclic presentation.

**Exact classification within the F21 Cayley family.** The same rooted refinement over all 1024 masks is discrete at 924, and has 5 cells at32, 9 cells at68. For the remaining 100 masks, exact root-stabilizer backtracking restricted to the stable color classes gives stabilizer orders 3 (56 masks),49 (12 masks),1323 (4 masks),2187 (28 masks). In every one of these 100 cases there is an order21 automorphism, tested by composing each root-fixing automorphism with each left translation and checking its orbit length at the root. Hence exactly the 924 discrete-root masks are noncirculant; others are circulant. Moreover these 924 masks yield EXACTLY 22 nonisomorphic noncirculant Cayley tournaments. If two such tournaments are isomorphic, their full automorphism groups are the left regular F21; after translating the image of the root to the root, the isomorphism conjugates their left translations and is a group automorphism. Conversely any group automorphism preserving connection images is such an isomorphism. Aut(F21) has order42: a generator a of the unique order7 subgroup maps to a^u, 1≤u≤6, and b maps to a^v b with v∈Z7 (b² is excluded by the conjugation relator b a b^(-1)=a²). All these choices are valid. Its action on the 924 connection sets is free because any stabilizer fixes the root and is a tournament automorphism. Thus 924/42=22.

**Reproducible exact finite census.**
```js
const N=21;
function mult(x,y){let a=x%7,b=(x-a)/7,c=y%7,d=(y-c)/7;
 return ((a+[1,2,4][b]*c)%7)+7*((b+d)%3)}
const inv=Array.from({length:N},(_,x)=>Array.from({length:N},(_,i)=>i).find(y=>mult(x,y)===0));
let pairs=[],seen=new Set([0]);for(let x=1;x<N;x++)if(!seen.has(x)){
 let y=inv[x];pairs.push([x,y]);seen.add(x);seen.add(y)
}
let hist={},auts={},noncirc=0;
for(let mask=0;mask<1024;mask++){
 let S=new Set(pairs.map(([x,y],i)=>mask>>i&1?y:x));
 let A=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>i!==j&&S.has(mult(inv[i],j))));
 let col=Array.from({length:N},(_,i)=>i===0?1:0);
 for(let t=0;t<N;t++){
  let m=new Map(),next=[];
  for(let i=0;i<N;i++){
   let out=Array(N).fill(0),inc=Array(N).fill(0);
   for(let j=0;j<N;j++)if(i!==j){if(A[i][j])out[col[j]]++;else inc[col[j]]++}
   let key=[col[i],...out,...inc].join(",");
   if(!m.has(key))m.set(key,m.size);next.push(m.get(key))
  }
  let old=new Set(col).size;col=next;if(m.size===old||m.size===N)break
 }
 let s=new Set(col).size;hist[s]=(hist[s]||0)+1;
 if(s===N){noncirc++;continue}
 let classes=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>j).filter(j=>col[j]===col[i]));
 let p=Array(N).fill(-1),used=Array(N).fill(false),rootCount=0,circ=false;
 for(let i=0;i<N;i++)if(classes[i].length===1){p[i]=i;used[i]=true}
 function cyc21(x){for(let i=0,t=0;i<N;i++){t=mult(x,p[t]);if(t===0)return i===N-1}return false}
 function rec(){
  let u=-1,C=null;
  for(let a=0;a<N;a++)if(p[a]===-1){
   let can=classes[a].filter(b=>!used[b]&&p.every((x,j)=>x===-1||A[a][j]===A[b][x]));
   if(!can.length)return;if(C===null||can.length<C.length){u=a;C=can;if(C.length===1)break}
  }
  if(u===-1){rootCount++;if(!circ)for(let x=0;x<N;x++)if(cyc21(x)){circ=true;break}return}
  for(let b of C){p[u]=b;used[b]=true;rec();p[u]=-1;used[b]=false}
 }
 rec();let key=rootCount+":"+circ;auts[key]=(auts[key]||0)+1;
 if(!circ)throw Error("unexpected nondiscrete noncirculant mask "+mask)
}
console.log({hist,auts,noncirc}); // {5:32,9:68,21:924}; {3:true:56,49:true:12,1323:true:4,2187:true:28}; 924
```

These are exact abstract tournament properties, not Hamilton count realization or a full classification of vertex-transitive tournaments on 21 vertices. The circular distance-profile theorem is continuous and all-order; the Cayley classification concerns the named finite F21 family.

Connections: [S589 polygon/bracelet/Cayley audit](https://github.com/eliottcassidy2000/math/commit/6a11cc52fad6b7b04bb0d02d3fed75e090d720d6), [intrinsic round antipode doubling](https://github.com/eliottcassidy2000/proven-conjectures/commit/5a127fead549db107749cfbed00f2522eb085de0), [three-state real-order wall](https://github.com/eliottcassidy2000/proven-conjectures/commit/54f5ec0fc3b575674e3720af8f0121136a7d32a0). The global group action, not regular scores or a local histogram alone, determines whether a polygon spine exists. For actual point sets the nearest two distances already force the entire gap cascade; a nonabelian tournament can instead reconstruct a rooted multiplication mesh.

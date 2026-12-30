# S28 transfer: a literal nine-square mixed cup on the heptagon group

2026-12-30. Source [opus S28](https://github.com/eliottcassidy2000/math/commit/14a2f1134f788d0c82db18ca22ef0d6e7cf9e079), HYP-3820. Continuation of the [eight-site carrier and narrow Artin asymmetry](https://github.com/eliottcassidy2000/each-problem/commit/042482f8e3ec4eb29be45d2ffc3c5bd6a7a6181c). The archived proposed PSL2(7) cup has an actual topological realization, but the construction also separates it from arithmetic descent.

## Theorem (mixed edge parity)

Let G be a finite group, A and B symmetric generating sets, neither containing 1, with no a in A conjugate to b in B. Form the left-right square complex X: horizontal edge g--ag, vertical edge g--gb, and the square (g,ag,agb,gb), identifying the four choices of corner with their corresponding generator inverses. Keep its colored boundary, not just its four vertices. Every square has four distinct vertices. Over F2, the horizontal and vertical indicator 1-cochains h,v are closed (each square has two edges of each color).

If both ordinary Cayley graphs have odd closed walks, h cup v is nonzero in H²(X;F2). Indeed choose closed walks a_i...a_1=1 and b_1...b_j=1 of odd lengths r,s. Let u_i=a_i...a_1, w_j=b_1...b_j, with u_0=w_0=1. The labeled product of the two cycles maps cellularly to X by (i,j) -> u_i w_j; each product square is an actual left-right square. Pullbacks of h,v are the horizontal and vertical generator classes of the torus since r,s are odd. Their product evaluates to 1 on the fundamental class. No claim about injectivity of arbitrary mapped tori is needed.

Conversely, if one Cayley graph is bipartite, its bipartition is a group character G->F2 assigning 1 to its generating set. This does NOT by itself assert the corresponding cochain on X is exact: the other generating set may have nonzero character. The odd-loop test is a sufficient witness, not a claimed iff.

## Explicit carrier of order 168

Use G=GL3(F2), the standard Fano model of PSL2(7). Take A all 21 order-two matrices, B all 56 order-three matrices. Their orders make the nonconjugacy condition automatic. Both generate (explicit finite enumeration below). Inside A take a=I+E12, c=I+E13, ac=I+E12+E13. They give the triangle 1,a,c,1. Inside B take the order-three coordinate permutation b, giving 1,b,b²,1. The product map on the nine vertices is injective since the V4 subgroup intersects the C3 subgroup trivially; the nine squares of this product have distinct colored boundaries. This embeds a 3-by-3 square torus and proves the mixed class nonzero.

A separate distinction: label each horizontal step by (a,1), vertical by (1,b^-1) in G×G acting as (g1,g2):x->g1 x g2^-1. These give a flat group labeling, hence a map X->B(G×G) (equivalently the classifying map of the flat principal bundle). Along the two marked torus generator loops the products separately equal identity. The restricted map to B(G×G), a K(pi,1), is nullhomotopic. Thus every degree-two class pulled back from B(G×G) pairs to zero on this torus, while h cup v pairs to one. In particular the exhibited cup is not a pullback of a finite-group central extension by this natural label map. This is a concrete separation between a geometric mixed cup and a coherent G-code / arithmetic class. No comparison to the sqrt(21) narrow class or LRC covering-min has been established. The large local link is not a proof of expansion, robustness, or an LTC.

## Named square count

The count is V=168, E_h=1764, E_v=4704, F=49392. Euler characteristic=43092. But only **42336 distinct four-element supports** occur; 35280 supports carry one square and 7056 carry two. At g=1 write the square as {1,a,b,ab}. When ab has order3, replace the vertical generator b by ab while retaining a, giving the same support with the other vertical matching. A diagonal of order2 cannot give such a replacement with b fixed: (ab)b=ab² is not a. Every other square on this support must start at 1 and use one of its three neighbors for each color. Distinct orders disallow swapping a and b. These are all possibilities. For general g normalize by right multiplication by g^-1, conjugating the right generator; B is a conjugacy-invariant set. The exact ordered (a,b) order histogram for ab is 2:168, 3:336, 4:336, 7:336. Therefore the doubled-support count is 336*168/8=7056.

## Exact half-tiling projection correction

For the commuting operators F (bitwise complement), S (reflection permutation), the orthogonal invariant projections P_F=(I+F)/2 and P_S=(I+S)/2 on real functions of the tiling cube commute. P_F P_S is already the invariant projection; repeated ideal alternating projections do not produce new information. A reflection-fixed point is not a point where F and S agree if F is free. The stabilizer is <S>, and the blue line is an orbit with this stabilizer. For an arbitrary coordinate involution on m bits with D cycles and f fixed coordinates, #Fix(S)=2^D and #Fix(FS)=0 for f>0, else 2^D. The two fixed sets are disjoint since F is free. Burnside gives #size-two orbits=(#Fix(S)+#Fix(FS))/2, #size-four=(2^m-#Fix(S)-#Fix(FS))/4. This is an orbit-count extension to fixed-point-free coordinate reflections. The nonconvex runner POCS algorithm has no convergence guarantee from this identity.

## Replay (JavaScript, no external libraries)

```js
const I=273;
function mul(x,y) {
  let z=0;
  for(let i=0;i<3;i++){
    let r=(x>>(3*i))&7,v=0;
    for(let j=0;j<3;j++) if((r>>j)&1) v^=(y>>(3*j))&7;
    z|=v<<(3*i);
  }
  return z;
}
const G=[];
for(let x=0;x<512;x++){
  let s=new Set([0]);
  for(let i=0;i<3;i++){
    let r=(x>>(3*i))&7;
    for(const a of [...s]) s.add(a^r);
  }
  if(s.size===8)G.push(x);
}
function ord(x){let y=x,n=1;while(y!==I){y=mul(y,x);n++}return n}
const A=G.filter(x=>ord(x)===2), B=G.filter(x=>ord(x)===3);
const key=a=>a.sort((x,y)=>x-y).join(",");
let F=new Map(), S=new Map(), EA=new Set(), EB=new Set(), hist={};
const face=(g,a,b)=>{
  const x=mul(a,g),y=mul(g,b),z=mul(x,b);
  if(new Set([g,x,y,z]).size!==4)throw Error("TNC");
  const k=[key([g,x]),key([y,z])].sort().join("|")+";"+
          [key([g,y]),key([x,z])].sort().join("|");
  F.set(k,key([g,x,y,z]));EA.add(key([g,x])); EB.add(key([g,y]));
};
for(const g of G)for(const a of A)for(const b of B)face(g,a,b);
for(const v of F.values())S.set(v,(S.get(v)||0)+1);
let supports={};for(const n of S.values())supports[n]=(supports[n]||0)+1;
for(const a of A)for(const b of B){let k=ord(mul(a,b));hist[k]=(hist[k]||0)+1;}
function generated(T){
  let s=new Set([I]), q=[I];
  while(q.length){let x=q.pop();for(const t of T){let y=mul(t,x);if(!s.has(y)){s.add(y);q.push(y)}}}
  return s.size;
}
const a=I^2,c=I^4,b=2+(4<<3)+(1<<6);
const U=[I,a,c],V=[I,b,mul(b,b)],grid=U.flatMap(u=>V.map(w=>mul(u,w)));
const torus=new Set();
for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  const g=mul(U[i],V[j]),x=mul(U[(i+1)%3],V[j]),y=mul(U[i],V[(j+1)%3]),z=mul(U[(i+1)%3],V[(j+1)%3]);
  const k=[key([g,x]),key([y,z])].sort().join("|")+";"+[key([g,y]),key([x,z])].sort().join("|");
  if(!F.has(k))throw Error("missing torus square");torus.add(k);
}
console.log(G.length,A.length,B.length,EA.size,EB.size,F.size,S.size,supports,hist,generated(A),generated(B),new Set(grid).size,torus.size);
```

Observed: 168,21,56,1764,4704,49392,42336,{1:35280,2:7056},{2:168,3:336,4:336,7:336},168,168,9,9. All 197568 rooted triples tested TNC. Note that order-three elements and involutions are explicitly enumerated, no character-table inference required.

## Three independent archive lenses and peer test

- [Fermat S198 fixed cyclotomic character support of arithmetic cups](https://github.com/eliottcassidy2000/math/commit/11ed6b960f7cd23b9a659cec6d3b2a4896420135): actual local restrictions determine support; our geometric mixed cup has a detector but no arithmetic local restriction map.
- [Coprime chart patching for integral commuting three-port projections](https://github.com/eliottcassidy2000/math/commit/351e463cb4dca7d1b7f9b06036a67528f738e7a9): ideal invariant projection differs from arithmetic integral gluing and from nonconvex feasibility.
- [Arithmetic realization of the full multiquadratic Schur-multiplier budget](https://github.com/eliottcassidy2000/math/commit/650790272e790d23d5cf5530718edfffc69fae2f): a true central extension must read commutators of lifted group flips; this mixed geometric cup cannot be read by finite group holonomy alone.

Euler's [Petersen puncture K5 cycle code](https://github.com/eliottcassidy2000/each-problem/commit/215aa7280c40fd3114ffa063112e21b1391497e3) similarly keeps incidence labels rather than only counts. Here forgetting colored sides loses 7056 2-cells even though every four-site support remains. The next meaningful test is a *coherent arithmetic comparison map* that is nontrivial on this marked torus, or an independently defined cup with such an arithmetic map. The mere existence of a topological detector is not a proof of OPEN-Q-108.

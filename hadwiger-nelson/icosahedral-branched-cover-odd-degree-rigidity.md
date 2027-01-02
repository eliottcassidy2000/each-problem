# Odd-degree rigidity for the marked icosahedral orbit surface

Source: [orbit](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/orbit.tex) and [size](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/size.tex), read through their final proofs. The source already gives the sharp unmarked 72-vertex bound and a degree-seven example; we retain the base vertex labels. This is a consequence of its auxiliary surface hypotheses, not a rerun of the HN proof.

Let a connected finite triangular surface cover the icosahedron facewise, with local degree one or two above vertices, unramified on open edges and faces, and no adjacent degree-two vertices. (The source's finiteness lemma provides finiteness for the infinite-orbit application.) Let D be the number of sheets, c_i the number of local-degree-two preimages of base vertex i, C=sum c_i, N the number of local-degree-one vertices.

Each center has ten normal neighbors counted with multiplicity; a normal has at most two center incidences in its five-cycle. Hence N>=5C. Euler gives 6 chi=N-4C>0 (including C=0). The surface inherits orientation, so it is a sphere. Counting faces and vertices, or Riemann-Hurwitz, gives C=2D-2. The inequality N>=5C and N+2C=12D then gives D<=7.

For each of the twenty base faces {i,j,k}, its D lifts are triangular and each contains at most one center. Each center above one corner participates in exactly two of those face lifts. Therefore

    c_i+c_j+c_k <= floor(D/2).

The sum of the twenty left sides is 5C=10(D-1). When D is odd this equals 20 floor(D/2), so EVERY face inequality is equality. Subtract equations on two adjacent base faces: their opposing vertices have the same c. The graph joining opposite corners of neighboring triangles is connected: write the poles p,q and staggered pentagons u_i,v_i (v_i adjacent to u_i,u_(i+1)). Opposite corners across each u_i u_(i+1) join p to v_i, and those across v_i v_(i+1) join q to u_(i+1). A mixed edge u_i v_i joins opposing corners from these two groups. Thus every c_i=c, and 3c=(D-1)/2. This forces D=1 mod6; as D<=7, **odd degrees 3 and 5 are impossible, and degree 7 forces exactly one center over EACH of the twelve base vertices**. Degree 1 is unbranched. This is stronger than the unmarked size bound; no classification of even-degree realization is asserted.

The following finite census counts all nonnegative integral marked multiplicity vectors satisfying C=2D-2 and the face inequalities, NOT all covers. It provides candidate counts for D=1,...,7 of 1,36,0,222,0,276,1. In particular all 36 nonadjacent pairs are the degree-two candidate vectors.

```js
const F=[];
for(let i=0;i<5;i++){
 let j=(i+1)%5,k=(i+4)%5;
 F.push([10,i,j],[11,5+i,5+j],[i,j,5+i],[i,5+k,5+i]);
}
let got=[];
for(let d=1;d<=7;d++){
 let n=0,B=Math.floor(d/2),x=Array(12).fill(0);
 function dfs(i,t){
  if(i===12){if(t===2*d-2)n++;return}
  for(let v=0;v<=B;v++){
   if(t+v>2*d-2||t+v+(11-i)*B<2*d-2)continue;
   x[i]=v;
   if(F.some(f=>f.reduce((s,j)=>s+(j<=i?x[j]:0),0)>B))continue;
   dfs(i+1,t+v);
  }
 }
 dfs(0,0);got.push(n)
}
if(got.join()!=="1,36,0,222,0,276,1")throw Error(got);
console.log("PASS",got);
```

The branch occupancy, not just valences or total curvature, is the surviving marked register. The odd-degree phenomenon is an exact double-incidence obstruction: every target face must use all but one sheet in its center incidences. The gap at three and five occurs despite the unmarked Euler counts admitting those orders. It is a structural analogy to the odd/even tournament score shores and the user's degree-two to degree-three Moore transition, not a Chan–Pak theorem.

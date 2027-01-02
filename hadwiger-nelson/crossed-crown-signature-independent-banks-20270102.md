# Crossed crown signature graph: sharp 30, exactly 18 maximum banks

2027-01-02. Personal HN section 28 source read to EOF: [knots.tex](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/knots.tex), [knots.rs](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/verification/knots.rs). Source uses the final Band to classify ties (quiet, narrow, crystal, wide), narrow arcs of length <60 degrees, oriented signs, single/double knots of graph degree two, complementary legal-triple pinwheel, and crossed-crown distance>=2. The last assertion in knots.rs rules out the all-off-diagonal-nonempty Port test at nonzero Bow gap. The source also provides a geometric proof of the Crossed Lemma conditional on the preceding chain rules; Free Hit then distinguishes the wide diagonal intrinsically by varying free designations. Reading these statements and the code is not a fresh Band verification.

## Exact finite signature theorem

A signature is an ordered partition into three unordered pairs of six named colors. There are 6!/(2!^3)=90. Form the graph on these signatures where two are adjacent when all six off-diagonal intersection cells are nonempty, precisely the source's crossed relation. By row and column totals, all six cells are singletons and diagonal cells are empty. At a fixed signature each row has two colors and there are exactly two ways to assign them to the other two parts, independently in all three rows, giving degree8.

Every crossed edge belongs to exactly one triangle. Indeed each color is in a different part at its two endpoints; for a third signature crossed to both it must occupy the unique remaining part. This assignment is legal, since each part receives two colors from the two off-diagonal cells between the other parts, and it crosses both endpoints. Thus each vertex lies in four triangles, and there are 120 triangles total. Any independent set selects at most one vertex per triangle, so its size is <=120/4=30. A bank fixing one named color in one of the three parts has size30 and is independent (the shared color gives a diagonal entry). The bound is sharp.

Moreover there are exactly 18 maximum independent banks, precisely the 6*3 fixed-color fixed-part banks. This last uniqueness statement uses a finite exact-cover census, separate from the elementary bound. If an independent set has size30, it covers every triangle exactly once. Conversely an exact cover of the 120 triangles by vertex-incidence 4-sets is such an independent set because every edge lies in a triangle. The following standalone enumeration checks the entire finite exact cover:

```js
let S=[];const pop=a=>a.toString(2).replace(/0/g,"").length;
for(let a=0;a<64;a++)if(pop(a)===2)
 for(let b=0;b<64;b++)if(!(a&b)&&pop(b)===2)S.push([a,b,63^a^b]);
function cross(a,b){return a.every((x,i)=>!(x&b[i])&&
 b.filter((z,j)=>i!==j).every(z=>{let y=x&z;return y&&(y&(y-1))===0}))}
let T=[];
for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++)if(cross(S[i],S[j]))
 for(let k=j+1;k<S.length;k++)if(cross(S[i],S[k])&&cross(S[j],S[k]))T.push([i,j,k]);
let masks=S.map((s,i)=>T.reduce((m,t,j)=>t.includes(i)?m|(1n<<BigInt(j)):m,0n));
let full=(1n<<BigInt(T.length))-1n,count=0,nodes=0,dict=0;
function go(c,chosen){
 nodes++;if(c===full){count++;
  if([0,1,2].some(j=>[0,1,2,3,4,5].some(a=>chosen.every(i=>S[i][j]&(1<<a)))))dict++;
  return}
 let best=null;for(let j=0;j<T.length;j++)if((c>>BigInt(j)&1n)===0n){
  let av=T[j].filter(i=>(masks[i]&c)===0n);
  if(!av.length)return;
  if(best===null||av.length<best.length){best=av;if(best.length===1)break}
 }
 for(let i of best)go(c|masks[i],[...chosen,i]);
}
go(0n,[]);
if(S.length!==90||T.length!==120||nodes!==477||count!==18||dict!==18)throw Error("census");
```

Actual run: 90 vertices, 120 triangles, 477 recursive nodes, 18 exact covers, 18 dictator banks. Choosing one uncovered triangle guarantees every exact cover lies in exactly one recursive branch; overlap rejection is exact, so the count is exhaustive without graph-isomorphism reduction.

## Geometric implication and limits

In any family of crowns of diameter strictly below two satisfying the manuscript's geometric hypotheses, the set of *distinct intrinsic signatures* is independent by its Crossed Lemma. Hence at most 30 distinct signatures occur, and if exactly 30, one fixed color appears in a common part (narrow, wide, or outside) of every crown. Identical signatures can occur at multiple spatial points. This does not bound the number of crowns, guarantee these maximal banks are physically realizable, or independently prove the Crossed Lemma. The useful connection to [named cycle overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) is precise: the crossing graph's actual edge partition into triangles forces a sharp linear capacity and a unique equality mechanism up to relabeling.

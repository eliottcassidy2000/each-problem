# S46: critical wall rigidity and a cubic chamber-radius certificate

**Status:** proved fixed-core critical peeling (seven outsiders at threshold 1/14); polynomial improvement to the later THM-2112 first-ratio bound. General LRC(14) remains open.

Historical session: [mac-mini S46 research close](https://github.com/eliottcassidy2000/math/commit/acc6265eb417af85167436a3c76b170d26bc54f2), [administrative receipt](https://github.com/eliottcassidy2000/math/commit/d7c3143b741d766e9144dff23c052fba94babfa2). It explicitly distinguishes separated independent tails from locked tails. We credit the later [THM-2112 connected two-torus strip theorem](https://github.com/eliottcassidy2000/math/blob/d1fddd56c623c16c2409987ed87842dde4886b89/01-canon/theorems/THM-2112-finite-guard-speed-ratio-from-two-torus-strip-tiling.md) for the critical seven-strip method, rather than presenting that mechanism as new. The improvement below replaces its determinant-to-area-to-inradius estimate; it also extends the qualitative statement to arbitrary fixed open cores.

## A. Fixed-core critical peeling, with every resonance allowed

For any nonempty open interval I in the time circle and any integer r>=2, put alpha=1/(2r). There exist constants N(I,r), c(I,r)>0 such that every r-tuple of positive integer speeds v_i>=N satisfies

    meas {t in I : ||v_i t|| > alpha for all i} >= c(I,r).

Repetitions are allowed. Therefore a fixed positive-measure strict safe core of finitely many speeds cannot be covered by seven sufficiently large outsiders at alpha=1/14, whether or not those outsiders are mutually resonant. For fewer outsiders the elementary union bound suffices. This does not prove such a bound uniformly over shrinking cores or for eight or more outsiders at the same threshold.

Proof. If false, take min v_i -> infinity with the displayed measure tending to zero. Pass to a diagonal subsequence of characters on T^(r+1), for (t,v_1 t,...,v_r t), so each integer frequency is eventually zero or eventually nonzero against (1,v_1,...,v_r). The eventual-zero lattice is saturated (division by an integer preserves exact zero); thus the limit measure is Haar on a connected subtorus K. The first character x and each outsider character y_i are pairwise rationally independent: a fixed relation a+b v_i=0 is impossible as v_i grows. All marginal boundary sets have zero Haar measure. Weak convergence therefore passes the asserted zero safe measure to K.

Each danger strip ||y_i||<alpha takes fraction 1/r over x in I, since (x,y_i) is onto T². A cover of I must consequently have multiplicity exactly one almost everywhere. If (x,y_i,y_j) is independent, the intersection of the two strips has measure |I|/r² there, contradiction. Fixing i=1, every y_j lies in the rational span of x,y_1. These generate the character lattice rationally, so K has rank two.

Partition the y_i into unoriented rational rays, each written m_i psi for a primitive character psi. Its integer-valued contribution S(z)=sum_i 1[||m_i z||<alpha] is nonconstant: near z=0 it equals the ray size, but its mean is size/r. Select a nonzero jump. The corresponding level of psi meets x in I in an open arc because (x,psi) is independent. All different-ray boundaries meet it in finitely many points. Crossing away from them changes the total multiplicity inside I, contradicting its value one on both sides. This argument is the THM-2112 strip-jump argument with an arbitrary interval and arbitrary critical r; we have no independence assumption on the outsider phases.

The independent product (1-1/r)^r is not the right lower bound without hypotheses: for r=7, two equal-speed walls leave 6/7 rather than 36/49; for slopes 1 and 2, a common phase y has both danger sets intersect on ||y||<1/28, so the safe fraction is 11/14 rather than 36/49. The distinction is a physical common phase, analogous to [Hardy's mixed-J shared-clock CRT law](https://github.com/eliottcassidy2000/each-problem/commit/358e6c6f1a85f1528ee6d6ca695edec2aeb66f9e): conditional structure precedes unconditional multiplication.

## B. Replace the area tariff by barycentric slack

**General chamber lemma.** Let P be a bounded, full-dimensional polytope in R^d, cut out by integer normals a_j of Euclidean length <= L and offsets in (1/q)Z, q a positive integer. Let Delta bound the absolute determinant of any d independent normals. P contains an open ball of radius at least 1/[q(d+1)Delta L]. If inequalities include redundant rows or extra unit-square boundaries the same bound holds, provided those rows also satisfy the stated bounds.

Choose d+1 affinely independent vertices. At each vertex v the coordinates have a common denominator q |det A| by Cramer, for some independent active row matrix A. For each defining inequality a_j·v<=b_j, at least one of the chosen vertices is strictly below that hyperplane; otherwise all d+1 lie in it. Its positive slack is at least 1/(q Delta), not the reciprocal of the product of all independent coordinate denominators. Every other chosen slack is nonnegative. Average the vertices. Every inequality retains slack >=1/[q(d+1)Delta], so the Euclidean ball with the stated radius fits. This works even for extremely skinny cells and involves no lower bound on triangle area.

Apply it to THM-2112's nonempty chamber of the two-torus strip arrangement, clipped by an integer translate of the unit square. All normal coordinates have magnitude <=M, Delta<=2M² and L<=sqrt(2)M. The offsets are multiples of 1/14. We obtain

    radius >= 1/(84 sqrt(2) M³),

in place of the archived 1/[5(28M²)^8]. The primitive integer direction n misses that open ball if it yields a contained packet. Its circle geodesic has covering radius 1/(2||n||₂), hence ||n||₂ <=42 sqrt(2) M³. Each physical speed or guard is a dot product with a form of norm <=sqrt(2)M, so every height is <=84 M⁴. Use the exact lattice-coordinate norm bound from THM-2112, M=7*57^42, and retain its other branches (57 and 91421508108581). Both are smaller than our replacement. Thus its explicit first reduced guard/speed ratio bound may be replaced by

    R_7 = 84*(7*57^42)^4,

instead of 5*28^8*(7*57^42)^17. We claim only the first-ratio theorem with improved constant; the ensuing huge audit still needs doing. This reduces the exponent of 57 from 714 to 168. For a general d-dimensional rational chamber, the same simplex-slack trick gives O(M^(-d-1)) radius using Hadamard, instead of multiplying all vertex coordinate denominators.

## C. Prior-theme reactivation

- [March-to-December rational subdivision and marked face coefficients](https://github.com/eliottcassidy2000/math/blob/d1fddd56c623c16c2409987ed87842dde4886b89/research/marked-face-subdivision-exact-overlap-and-height.md): the retained physical face must preserve the actual coefficients, not just the overlap count. Here retained row slack replaces summed triangle area.
- [Five-point line-metric interval-sum preorder atlas THM-3462](https://github.com/eliottcassidy2000/math/blob/d1fddd56c623c16c2409987ed87842dde4886b89/01-canon/theorems/THM-3462-five-point-line-metric-interval-sum-preorder-atlas.md): Cramer witnesses encode each named comparison; common determinants, not independently reduced denominators, are the information register.
- [The 4-even-vertex cube dissection / twin-sandwich tetrahedron](https://github.com/eliottcassidy2000/math/blob/d1fddd56c623c16c2409987ed87842dde4886b89/05-knowledge/results/sun_tetrahedron_twin_sandwich_cube_dissection_20261209.md): d+1 independent anchors separate every facet, the dimension-three tetrahedral analogue of our three witnesses. The surrounding cube's full volume is not needed.
- Hardy's common-phase CRT result linked above gives a complementary distinction between conditional and aggregate factorization.

Exact replay: 800 seeded full-dimensional rational arrangements, 16,000 facet slack comparisons, using integer determinants and squared inequalities. This checks the chamber construction, not every LRC packet.

```js
// Exact rational chamber replay, seeded deterministic integers.
// Each A*x+B*y<=C/14. Vertex [X,Y,D] means x=X/(14D), y=Y/(14D).
let seed=20261223n;
function rng(n){seed=(1664525n*seed+1013904223n)%4294967296n;return Number(seed%BigInt(n));}
const abs=x=>x<0n?-x:x;
let checks=0, chambers=0;
for(let t=0;t<800;t++){
 const M=1+rng(20), P=1+rng(100), Q=1+rng(100);
 const rows=[[1,0,14],[-1,0,0],[0,1,14],[0,-1,0]];
 for(let j=0;j<8;j++){
  let a=rng(2*M+1)-M,b=rng(2*M+1)-M;if(!a&&!b){a=1;}
  const n=14*(a*P+b*Q);
  const cuts=j===0?[2,12]:[1,13], k=Math.floor(n/1414);
  const levels=[];for(let v=k-2;v<=k+2;v++)for(let c of cuts)levels.push(14*v+c);
  const lo=Math.max(...levels.filter(z=>101*z<n)), hi=Math.min(...levels.filter(z=>101*z>n));
  if(!Number.isFinite(lo)||!Number.isFinite(hi))throw Error("bounds");
  rows.push([a,b,hi],[-a,-b,-lo]);
 }
 const R=rows.map(z=>z.map(BigInt)), V=[];
 for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){
  let [a,b,c]=R[i],[e,f,g]=R[j],d=a*f-b*e;if(!d)continue;
  let x=c*f-b*g,y=a*g-c*e;if(d<0n){x=-x;y=-y;d=-d;}
  if(R.every(([h,k,l])=>h*x+k*y<=l*d))V.push([x,y,d]);
 }
 let v;
 outer:for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)for(let k=j+1;k<V.length;k++){
  const [x,y,d]=V[i],[a,b,e]=V[j],[c,f,g]=V[k];
  if((a*d-x*e)*(f*d-y*g)!==(b*d-y*e)*(c*d-x*g)){v=[V[i],V[j],V[k]];break outer;}
 }
 if(!v)throw Error("full dimension");
 let D=v.reduce((p,z)=>p*z[2],1n), X=v.reduce((p,z)=>p+z[0]*(D/z[2]),0n),Y=v.reduce((p,z)=>p+z[1]*(D/z[2]),0n);
 // barycenter denom 42D; verify distance >=1/(84 sqrt(2) M^3)
 for(const[a,b,c]of R){const s=3n*c*D-a*X-b*Y;if(s<=0n)throw Error("not interior");
  if(8n*BigInt(M)**6n*s*s < D*D*(a*a+b*b))throw Error("radius bound");
  checks++;
 }chambers++;
}
console.log({chambers,checks});
```

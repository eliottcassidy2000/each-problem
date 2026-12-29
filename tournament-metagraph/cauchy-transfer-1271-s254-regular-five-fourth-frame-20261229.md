# Transfer 1271 — conference geometry and exact fourth-moment spectrum of regular five-tournaments

Source [Opus S254 Platonic/24-cell analogy](https://github.com/eliottcassidy2000/math/commit/1f3c1a52496870fea0982651fc9fde115bba0d52). [Nemenyi's reviewed frame audit](https://github.com/eliottcassidy2000/proven-conjectures/commit/58dae7c4f211cd2e6e1505722346b5bfe1705a18) already proves the ambient cycle space is six-dimensional and the rooted S4 triangle-reversal Cayley graph, not a metric D4 24-cell. Here is an exact fourth-order geometry, answering the next question.

Use lexicographic unordered-pair coordinates, with bit 1 denoting smaller→larger. There are exactly 24 regular five-site masks; choose one from each complement pair (the smaller integer). For mask x let s_x∈{±1}^{10} be its sign vector, norm√10. The antipodal line representatives split into two ordered six-sets
L=(76,217,313,341,355,410),
R=(298,284,467,105,202,326).
Their matched coordinatewise pairs are orthogonal. Inside either six-set, every distinct absolute inner product is 2; across sets, all other absolute inner products are 4. Thus the |inner product|=4 graph on the twelve lines is the crown graph K_{6,6} minus its perfect matching, not an icosahedron. Within either part are six equiangular directions forming a basis, not a simplex.

**Conference basis decomposition.** Let C_L,C_R be the signed off-diagonal Gram matrices divided by 2, with zero diagonal. Their entries are ±1 away from diagonal and C_L²=C_R²=5I. The cross Gram divided by4, K, has zero matched diagonal, ±1 elsewhere, and KKᵀ=5I. Thus C_L and C_R are symmetric conference matrices, with eigenvalues ±√5 each three times; both six-vector frame operators have eigenvalues 10+2√5 (3) and 10−2√5 (3). The cross-contact scale 4√5 is exactly the geometric mean of those two eigenvalues. Their total frame operator is 20I in the six-cycle space, as expected from the independently proved isotropy.

**Exact fourth-moment operator.** Normalize u_x=s_x/√10 and let M(X)=E[(u_xᵀXu_x)u_xu_xᵀ] over the 24 regular orientations, acting on the 21-dimensional space Sym² of the cycle space with trace pairing. The nonzero eigenvalues with multiplicities are
1/6 (1), 1/30 (1), 1/15 (5), 7/75 (5);
zero multiplicity 9.
Proof: antipodes have identical rank-one projector, so M=(1/12)∑_{12 lines} |u uᵀ><u uᵀ|. Its nonzero spectrum is the spectrum of the 12×12 Gram matrix G with G_ij=(s_i·s_j)^2, divided by1200. In the matched L,R order let P exchange the two parts via their matched indices, J the all-ones 12×12 matrix, and A the crown adjacency [[0,J₆−I₆],[J₆−I₆,0]]. By the line inner products,
G=96I+4J−4P+12A.
The all-ones direction has value200; the sign-of-part direction has value40; the zero-sum equal-paired-coordinate subspace has eigenvalue80 and dimension5; the zero-sum opposite-paired-coordinate subspace has eigenvalue112 and dimension5. All positive, so rank12; divide by1200. This also gives the exact multiplicity split absent from covariance alone. A uniform spherical 4-design in six dimensions would have values 1/6 on trace and 1/24 on all twenty traceless directions. These are very different.

For example the fourth moment of projection onto a named unit triangle circulation is **41/900**: the dot product of the raw triangle with s is ±3 on a cyclic triple and ±1 otherwise; each specified triple is cyclic with probability 5/10 because every regular five-tournament has 5 triangles. Divide E(dot)^4=41 by norm factors 3²·10². Along a unit direction corresponding to one of the regular lines it is **71/750**, since its squared-inner-product row is 100, five 16s, five 4s, and zero (for the raw vectors); square once more and divide by12·10⁴. Both differ from the spherical moment 1/16. Thus the fourth-order read detects a named triangle direction versus a regular-line direction, while the second-order frame sees equal Euclidean norms only.

## Reproducibility
Enumerate masks 0..1023 with all five outdegrees exactly2, pair complements, take the 12 smaller masks. Compute dot(a,b)=10−2popcount(a XOR b). The following exact certificate checks the pair and conference structure:
```js
const L=[76,217,313,341,355,410], R=[298,284,467,105,202,326];
function dot(a,b){let x=a^b,k=0;while(x){k+=x&1;x>>=1}return 10-2*k}
function mul(A,B){return A.map(row=>B[0].map((_,j)=>row.reduce((s,x,k)=>s+x*B[k][j],0)))}
function tr(A){return A[0].map((_,j)=>A.map(r=>r[j]))}
for(const S of [L,R]){
 let C=S.map((x,i)=>S.map((y,j)=>i===j?0:dot(x,y)/2));
 let Q=mul(C,C);
 for(let i=0;i<6;i++)for(let j=0;j<6;j++)if(Q[i][j]!==5*(i===j))throw Error("conference");
}
let K=L.map(x=>R.map(y=>dot(x,y)/4)),Q=mul(K,tr(K));
for(let i=0;i<6;i++)for(let j=0;j<6;j++){if(Math.abs(K[i][j])!==+(i!==j)||Q[i][j]!==5*(i===j))throw Error("cross")}
```
The row data were also independently used to compute the exact 12×12 Gram characteristic polynomial, with roots 40,80^5,112^5,200. This agrees with the hand spectral split.

Archive lenses: [polygon observer-richness threshold](https://github.com/eliottcassidy2000/math/commit/371387b7beb25a9946cae4cf06f49b65e4b2b7dc) keeps the extra fourth-order register; [tower strict-gap ledger](https://github.com/eliottcassidy2000/math/commit/71c718a236b9bfb30b2930efc5e64b4ad04dee14) distinguishes exact certificate from scalar convergence; [Steinhaus scaling law](https://github.com/eliottcassidy2000/math/commit/56ce32a48b3c7f8def96a2eb7c940ea8d2f25bdd) separates a rescaling identity from an actual ambient geometry. This is an exact five-site geometry, not a universal Cayley–Dickson phase transition, nor a Moore graph or Chan–Pak proof.

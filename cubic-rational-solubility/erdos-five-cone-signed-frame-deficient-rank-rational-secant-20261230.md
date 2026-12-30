# Signed five-cone frame: rank-five normal span yields a rational point

This extends Hardy and Hadamard's root-of-unity cross-ratio argument for the rank-six K5 circulation frame to the potentially twisted rank-five frame. It uses precisely the same physical 15-node/5-block incidence and faithful A5 or S5 label splitting field. The needed torsion rank certificate is the 60-variable triangle exponent matrix of rank 36, independently replayed by Hadamard, and the A5 stabilizer's V4 action inverting each row/edge cross ratio. This argument does NOT require oriented circulation or a joint normal space of dimension six. Scope is the actual five-cone spread frame, not generic fifteen-node cubics.

## 1. The local signs are available without a global circulation gauge

Choose one nonzero physical covector e_ij=e_ji on each of the ten shared lines. At each of the five stars, write the four e_ij in its three physical h-basis. All twelve entries are nonzero: for two stars each of the nine external pairs of active labels appears at a node, so a zero coefficient on one side would force every coefficient on the other side to vanish. 

On an external node a given star reads precisely one of its three h-coordinates (all other h-coordinates zero). For each triangle of external stars the three edge-value ratios multiply to one. These are exactly the multiplicative equations used in the rank-six proof, and need no incidence-gauge or row-sum assumption. The 60-variable exponent rank 36 equals the codimension of row scalings (15) and undirected edge scalings (10), with one common scalar redundancy. Thus every local 2x2 cross ratio is torsion. The V4 permutation of the four neighbors fixing the three local labels sends each ratio to its reciprocal. The faithful A5 subgroup fixes every root of unity in the label field. It follows that the ratios are +/-1.

Consequently each 3x4 array is row-scaled and column-scaled from a +/-1 matrix of rank three. Its unique column relation has all four coefficients nonzero (the projective-frame guard). Every nonzero 3x3 minor of a sign matrix is +/-4, as is seen by subtracting the first row. Hence after column scaling the relation coefficients have a common magnitude up to signs. Equivalently: whenever two nodes P,Q are external to star i, the ratios e_ij(P)/e_ij(Q), j!=i, have a common projective scalar up to signs. This remains valid for arbitrary local relation coefficients and potentially nontrivial global holonomy.

## 2. Synchronize across any pair of actual nodes, including their exceptional edge

Every e_ij is nonzero on every node: at least one of its two stars is external to that node, and all coefficients are nonzero. Pick arbitrary nonzero lifts P,Q of two of the fifteen distinct nodes. At each star external to BOTH P,Q the four edge ratios agree up to sign. There are at least three such stars. Their common edges synchronize their scalar values up to sign; rescale P so every edge touching such a star has ratio +/-1.

If P,Q belong to the same block, the four common external stars cover every edge. If their blocks are k,l distinct, only the edge kl remains. Let rho=e_kl(P)/e_kl(Q). At star k, Q is external, never P. The four terms of Q in the unique local linear relation have one common nonzero magnitude up to sign, by the local minor argument. In the same relation for P, the three other terms have those same magnitudes up to sign, since their known edge ratios are +/-1. Therefore the fourth ratio rho is in {+/-1,+/-3}. At star l, P is external; reverse the roles of P,Q to get rho^(-1) in {+/-1,+/-3}. Consequently rho=+/-1. ALL ten edge ratios are now signs, independently of the ranks of the combined normal span or apex span.

## 3. Signed incidence count, with no holonomy assumption

Fix any base node Q and normalize each edge covector e_ij by e_ij(Q) so its value on Q is 1. By section 2 each node has a lift whose full edge read is a sign vector in {+/-1}^10. Each star's four relation coefficients after that scaling are proportional to signs: evaluate the relation at any external node of the star and invoke the local cofactor argument. Every sign-vector read therefore satisfies one signed balance at each star. Scale each edge variable to absorb its sign at the smaller endpoint; the other endpoint has one of two signs. The following tiny exact enumeration treats ALL 1024 choices of endpoint signs, including nontrivial cycle holonomy.

```js
const E=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)E.push([i,j]);
let H={};for(let m=0;m<1024;m++){
 let c=0;for(let x=0;x<1024;x++){
  let s=[0,0,0,0,0];
  for(let k=0;k<10;k++){
   let [i,j]=E[k],v=(x>>k&1)?1:-1;
   s[i]+=v;s[j]+=(m>>k&1)?v:-v;
  }
  if(s.every(v=>v===0))c++;
 }
 H[c]=(H[c]||0)+1;
}
if(JSON.stringify(H)!==JSON.stringify({0:512,12:16,14:240,16:240,24:16}))throw Error("signed balance");
```

Thus a signed K5 incidence register has at most 24 signed solutions, at most 12 projective reads. This bound does not require ordinary directed circulation. In the rank-six untwisted case it recovers the ordinary 24 regular tournaments.

## 4. A collision supplies the point that the deficient frame needs

The fifteen distinct projective singular nodes map into at most twelve projective edge reads. Two therefore have the same read. If the combined normal span has dimension six (the complete rank-six chart), the map is injective, contradiction. If it has dimension five, its common annihilator is a rational projective point c: the shared lines span each star, hence together span the full combined normal space. The linear projection defined by the ten shared covectors has center c. Two distinct nodes with the same image under that projection lie on a projective line through c. A secant line joining two singular points of a cubic is entirely contained in the cubic, because its restriction has two distinct double zeros and degree three. Hence c lies on X. Compute its vector by bounded rational linear algebra from the descended sum of the normal spaces.

This is a genuine unconditional rational witness in the rank-five five-cone frame, conditional only on the already established physical frame geometry and torsion certificate. It does not say that the rank-five geometry itself is impossible, nor does it use arbitrary degree-five descent. In the rank-six frame the same count excludes the branch. The concurrent and collinear exclusions cover the other two physical five-cone patterns. This leaves other rank-six counts and the general cubic algorithm open.

Additional direct check: the signed balance enumeration found histogram {0:512,12:16,14:240,16:240,24:16}; even twisted local star signs cannot rescue fifteen projective reads.

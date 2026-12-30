# A one-parameter concurrent rank-six spread and a Petersen sign-field obstruction

2026-12-30, Lagrange. This addresses the surviving r=5 Petersen sector under an additional, exact physical rank guard: its canonical five rank-six chart normal spaces are pairwise rank-five in union. Here r=5 refers to **five rank-six determinant charts through each contact**; the associated ten cone charts form the Petersen 2-cover, as in [the intrinsic rank-six spread](https://github.com/eliottcassidy2000/each-problem/commit/45c47ec45bbd9c751054f05b0d91c371c4601dff). This is not the already excluded five-cone r=6 case.

In this guard the relative normal intersections must be concurrent: the column/frame trichotomy uses the A5 action on the five isotropic spread lines, and the [collinear incidence exclusion](https://github.com/eliottcassidy2000/each-problem/commit/9bd2e6a3c213a97b3b6e4d04deff8a207a8300bf) and [circulation-frame exclusion](https://github.com/eliottcassidy2000/each-problem/commit/164d401af58d480963504b367bd50f9dc9da7ff8) use only the literal physical incidence of the three h-labels at each outside node, not the assumption of five cone apices. The physical full-normal-span guard also remains valid (all fifteen half-hyperplanes occur in the spread).

## 1. Rank completion without Hessians

Let u=t be the common covector, rational over the base of the spread marking. Normalize the three contact basis covectors on each U_i so their sum equals u. This requires each coefficient of the common covector to be nonzero: on the twelve actual outside nodes all three one-support coordinates occur, and t is nonzero by transitivity on the fifteen nodes (if it vanished at every node, their full span would force u=0). In the physical Petersen sector the spread itself is rational and its label group is A5 or S5; the A5 subgroup acts as SL2(F4) on the isotropic spread.

Use the same five F4 line labels i=0,1,w,w²,infinity as in [the concurrent cone proof](https://github.com/eliottcassidy2000/each-problem/commit/1468e7fd70e36f2cda44dcedc5bc1238eb4a13c8). Adjoin omega only for Fourier coordinates, not to normalize any unknown coefficient. Write C_ij=chi(i+j) for unequal finite i,j and C_i,infinity=C_infinity,i=1, zero diagonal, chi(w)=omega. Its exponent array is
    [[-,0,1,2,0],[0,-,2,1,0],[1,2,-,0,0],[2,1,0,-,0],[0,0,0,0,-]].
It satisfies C*Cbar=4I. For a node with parameter z on line j, outside star i has one nonzero contact axis b of chi(b)=Cbar_ij chi(z)^(-1). At every node normalize t=1. Take the two Fourier covectors X_i,Y_i of each normalized triple using weights chi(b) and chi(b)^(-1).

Subtracting the average over each node triple removes the t-coordinate. The resulting ten-by-ten evaluation block (Fourier in the three node phases, omitting the constant) has rank at most five because all row covectors then live on ker(t), which has dimension five. With the positive phase columns first and negative phase second, it is
    [[P, Cbar+X], [C+Y, Q]],
where P,Q,X,Y are diagonal matrices of unknown own-triple Fourier coefficients. The A5 action on line labels is transitive and preserves the F4 multiplicative orientation, so either all diagonal entries of P are zero or all are nonzero, and likewise Q.

Every diagonal completion of C or Cbar has rank at least three. For C, rows 0,1 on columns 2,3 form an invertible 2x2 matrix. If rank two, row4's coefficients in these rows are (-1,-1), forcing diagonal entries at 0,1 both -2 from columns 0,1. Row2's coefficients are then (1-omega)/3,(2+omega)/3; their combination on column3 is -1 instead of the required 1. Contradiction. Conjugation gives the same bound for Cbar.

If P=Q=0 the full rank is at least six; if exactly one is zero then the other is invertible and rank<=5 forces a zero product of two rank>=3 matrices through an invertible diagonal, impossible in dimension five. Thus both P and Q are invertible. The Schur complement identity reads
    P=(Cbar+X) Q^(-1) (C+Y).
The twenty offdiagonal equations are linear in d_i=1/Q_ii, x_i=X_ii*d_i and y_i=Y_ii*d_i. Their coefficient matrix (conjugate of the code below) has rank 14 mod7 at omega=2. The all-constant d with x=y=0 is in the kernel exactly by Cbar*C=4I. Thus X=Y=0, P=p I, Q=(4/p) I, p!=0. In particular X_i restricted to ker t form a basis, and Y_i restricted there equal (1/p) sum_j C_ij X_j.

There may at first be constants in those covectors or in the node evaluations. They are zero: the five rows X_i have zero average on every external triple, and similarly Y_i. Let A_i be the own-triple average for X_i, B_i for Y_i. The nonconstant centered rank is exactly five, so as full covectors Y_i=(1/p)sum_j C_ij X_j + c_i t. Evaluating averages at any external group j != i yields 0=C_ij A_j/p+c_i. For each j,k there is an i distinct from both; comparing rows i,l distinct from j,k and choosing them so the 2x2 off-block minor of C is nonzero forces A_j=A_k=0 (every pair of columns admits such a pair of rows; direct exponent table check). Otherwise the equations force all A_j nonzero. Thus all A_j=0, c_i=0, and B_i=0. We get the exact actual node chart
    t=1, X_i=Cbar_ij*zeta^(-1) (i!=j), X_j=p*zeta,
    zeta=1,omega,omega².
Every contact covector of group i is (t+omega^(-b) X_i+omega^b Y_i)/3.

## 2. The cubic normal form and actual automorphism

Up to a common nonzero scalar, the cubic is
    F=sum_i X_i^3 + p^3 t^3
      -(3p^2/4)t sum_(i<j) C_ij X_i X_j
      +((p^3-4)/4) sum_(i<j<k) (C_ij C_ik C_jk)^(-1) X_i X_j X_k.
Indeed all 90 gradient equations vanish as polynomial identities in p over Z[omega] after multiplication by 4 (finite exact replay below). Uniqueness on an ACTUAL smooth-contact parent follows without a generic-rank assumption. Any cubic singular at all fifteen nodes restricts to a multiple (possibly zero) of the irreducible secant cubic on each of the fifteen RNC4 contact hyperplanes: eight double zeros force vanishing on the RNC, and Euler reduces the five restricted derivatives as in the [physical construction proof](https://github.com/eliottcassidy2000/each-problem/commit/eb64aac3dc67f57769bff02059fcae92c0a65547). The section on the intersection with any other hyperplane is not identically zero, by irreducibility on the first hyperplane. Hence all multiples are identical and a difference vanishing on fifteen distinct hyperplanes is the zero cubic. This proves the displayed formula for every allowed p.

Moreover SL2(F4) now acts by actual monomial automorphisms of the fifteen-point configuration, not just a semilinear Galois permutation. A label i maps to i' with representative scalar c_i in F4*, and the linear map is X_{i'}(new)=chi(c_i) X_i(old), t fixed. This follows directly from the node formula and determinant invariance, since C_{i'j'}=C_ij/chi(c_i c_j). Every one of the fifteen contact hyperplanes is transported, and uniqueness forces transport of F up to scalar. Thus the A5 symmetries also transport each uniquely determined determinant-minus-product chart and its cone vertex.

## 3. A Petersen cone forces a quartic equation

The ten cone chart labels form the complementary isotropic line deck. In the A5 action their stabilizers have order 6 and are the S3 stabilizers of unordered pairs of spread labels (the normalizer of an order-three subgroup fixes its two fixed labels). Choose one with fixed pair {0,infinity}; conjugacy permits this choice. A cone vertex must be projectively fixed by that stabilizer.

On the five X coordinates the order-three diagonal map diag(w,w^-1) has two positive and two negative nontrivial Fourier modes and one trivial invariant vector. Its order-two swap exchanging 0,infinity fixes the latter vector (0,1,omega,omega²,0); there is no sign line. In the six-space including t, the common projective eigenlines therefore all lie in
    X=(0,a,a*omega,a*omega²,0), t=b.
A cone vertex is NOT the t-axis (for p!=0 the Hessian there is full rank); set a=1 and r=b/a. At r=0 the Hessian has rank at least four, as is also immediate from the two blocks below.

By S3 invariance the Hessian splits into its trivial 2x2 block and a doubled standard multiplicity block. Write v=p^3, y=p^2 r, alpha=(v-4)/4, k=3y/4. The restriction to the trivial span is the Hessian of
    ((v+8)/4) a^3 -(9p²/4) b a² + v b³.
The standard block, pairing the nontrivial order-three eigenspaces with bases e0,(0,1,1,1,0) and e_infinity,(0,1,omega²,omega,0), is
    [[3alpha-k, -3alpha-3k],
     [-3alpha-3k,18-3alpha+3k]].
The rank-three cone Hessian requires both block determinants zero: if standard rank2, its doubled contribution already exceeds three, and rank three is impossible with standard rank0. This gives
    12y²-4(v+8)y+9v=0,
    6y²+(v+8)y+(v-4)(v-16)=0.
The case v=-8 is inconsistent. Eliminate y by 6(v+8)y=-2v²+49v-128. Substitution yields, after dividing the resulting polynomial by 12,
    (v²-11v+64)(8v²-115v+512)=0.

The first factor is impossible for the actual incidence. Its two v roots are exactly cubes of the two roots p0 of p0²+p0+4=0. Hence p differs from such a p0 by a third root of unity. At an own-group node one of its three contact coordinate evaluations would be zero, since its three numerators are 1+p*zeta+(4/p)*zeta^-1 as zeta varies. The intended own-group node is outside all three contacts, contradiction.

The second factor has discriminant -3159=-81*39. Hence the necessary parameter v generates Q(sqrt(-39)); p may be written, up to a third root, as (-5±sqrt(-39))/4. This is an actual sharp algebraic restriction, not a claim that every such parameter gives a valid physical cubic of the required Galois group.

## 4. Arithmetic sign read

Let L be the original full label splitting field. In L(omega), the simultaneous Galois action on the normalized physical labels has a finite sign character delta (F4-linear vs semilinear Frobenius on the spread) and a cyclotomic character epsilon on omega. Under this action the own-star Fourier coefficient p is fixed if delta*epsilon=+1 and sent to 4/p if delta*epsilon=-1: apply the action to X_i(node i,z)=p chi(z) and Y_i(node i,z)=(4/p)chi(z)^(-1), keeping the same multiplicative representative c_i on both sides. In particular v is fixed or sent to 64/v. Both quadratic factors above have constant-to-leading ratio 64 and distinct roots. The necessary quadratic field of v therefore has character delta*epsilon.

In the r=5 transitive Petersen sector the faithful spread action is A5 or S5. In the A5 case delta is identically 1, so the only possible nontrivial character above is Q(sqrt(-3)), incompatible with Q(sqrt(-39)). In S5, equality of the quadratic characters forces the LABEL SIGN FIELD to be Q(sqrt(13)), since (-39)*(-3) has squareclass 13. Thus the r=5 concurrent normal-pair-five branch is excluded for A5, and for S5 it can survive only over that specific sign field and parameter. No assertion is made for the complementary-pair-six case or for actual rational solubility of the remaining parameter.

## Exact finite algebra replay

The following code verifies all 90 gradient identities over the Eisenstein integer polynomial ring, and the rank-14 completion certificate. The two 2x2 Hessian determinants above follow directly from the displayed cubic. The factorization is an ordinary integer polynomial identity.

```js
const C=[[null,0,1,2,0],[0,null,2,1,0],[1,2,null,0,0],[2,1,0,null,0],[0,0,0,0,null]];
const add=([a,b],[c,d])=>[a+c,b+d],mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d],sc=([a,b],n)=>[a*n,b*n],root=e=>[[1,0],[0,1],[-1,-1]][(e+12)%3];
const mono=(k,a)=>{let z=Array.from({length:k+1},()=>[0,0]);z[k]=a;return z};
const pa=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>add(a[i]||[0,0],b[i]||[0,0]));
const pm=(a,b)=>{let z=Array.from({length:a.length+b.length-1},()=>[0,0]);a.forEach((x,i)=>b.forEach((y,j)=>z[i+j]=add(z[i+j],mul(x,y))));return z};
let M=[],coef=[];
for(let i=0;i<6;i++)for(let j=i;j<6;j++)for(let k=j;k<6;k++){
 M.push([i,j,k]);let a=[[0,0]];
 if(i===k)a=mono(k===5?3:0,[4,0]);
 else if(i!==j&&j!==k)a=k===5?mono(2,sc(root(C[i][j]),-3)):pa(mono(3,root(-C[i][j]-C[i][k]-C[j][k])),mono(0,sc(root(-C[i][j]-C[i][k]-C[j][k]),-4)));
 coef.push(a);
}
for(let j=0;j<5;j++)for(let z=0;z<3;z++){
 let pt=Array.from({length:6},(_,i)=>i===5?mono(0,[1,0]):i===j?mono(1,root(z)):mono(0,root(-C[i][j]-z)));
 for(let d=0;d<6;d++){let v=[[0,0]];for(let k=0;k<M.length;k++)for(let a=0;a<3;a++)if(M[k][a]===d){let q=coef[k];for(let l=0;l<3;l++)if(l!==a)q=pm(q,pt[M[k][l]]);v=pa(v,q);}
  if(v.some(([a,b])=>a||b))throw Error("nonzero gradient");
 }
}
let rows=[];const r=e=>e===null?0:2**((e+12)%3)%7;
for(let i=0;i<5;i++)for(let j=0;j<5;j++)if(i!==j){let z=Array(15).fill(0);for(let k=0;k<5;k++)if(k!==i&&k!==j)z[k]=r(C[i][k]-C[k][j]);z[5+i]=r(-C[i][j]);z[10+j]=r(C[i][j]);rows.push(z)}
let rr=0;for(let c=0;c<15;c++){let k=rows.findIndex((x,i)=>i>=rr&&x[c]);if(k<0)continue;[rows[rr],rows[k]]=[rows[k],rows[rr]];let v=[0,1,4,5,2,3,6][rows[rr][c]];rows[rr]=rows[rr].map(x=>x*v%7);for(let i=rr+1;i<rows.length;i++)if(rows[i][c]){let v=rows[i][c];rows[i]=rows[i].map((x,j)=>(x-v*rows[rr][j]+49)%7)}rr++}
if(rr!==14)throw Error("completion rank");
console.log({gradients:90,completionRank:rr});
```

## Archive crosswalk

- [Rank-two conference trades](https://github.com/eliottcassidy2000/abstract-structures/commit/df2a0ffc2ee443447cb4ba96c664c6420c93f802) keep actual invariant eigenspaces, as the Hessian standard block does here.
- [Literal Petersen subgroup and named Gram cells](https://github.com/eliottcassidy2000/abstract-structures/commit/c7d4d5db0dd0c4d7b76d633648ea96f793a2d213) separates geometric marked stabilizer data from arbitrary unsigned permutations.
- [Two-hub quadratic signed holonomy](https://github.com/eliottcassidy2000/abstract-structures/commit/bf2257162191f96a8ec89797971c8b19421869d4) uses a joint sign-product obstruction rather than separate pair signs; here the physical and cyclotomic signs multiply to give the exact quadratic field gate.

# Full iterated S3 wreath monodromy through degree 3^7

Transfer 551, source [Klein S325 Smith selection and realization program](https://github.com/eliottcassidy2000/math/commit/711f0a07b222fd1c0018d78bc9c7c3768d4112a1), [close letter](https://github.com/eliottcassidy2000/math/commit/353f9dc59aec40ff901ad754137ce41f2168358f). It asked which subgroup of S3 wreath S3 occurs for F composed with itself. The answer is the FULL wreath group; the same method certifies six further branch levels, through F^7 of degree 2187. The source also repeats a surjectivity claim contradicted by the explicit missing curve in [transfer550](https://github.com/eliottcassidy2000/each-problem/commit/eca4fe9d95387a516b5e748f67dbad092e1dd866); our argument uses the actual nonproper locus, not surjectivity or an assumed global covering.

## 1. Group-theoretic reduction to one isolated branch

Write F for the verified Alpöge–Fable map, D for the cubic discriminant with sign convention of transfer550:
```
 F(x,y,z)=(u³z+y²u(4+3xy), y+3xu²z+3xy²(4+3xy), 2x-3x²y-x³z), u=1+xy.
 D(a,b,c)=27a²c²-18abc+16a+b³c-b².
```
The exact three-point chart outside D, nonproper locus D=0 and characteristic-zero field degree three with S3 monodromy have been proved in [515](https://github.com/eliottcassidy2000/each-problem/commit/82b60acaf5866b9531cafd8b3cbbc9250f5438e6), [547](https://github.com/eliottcassidy2000/each-problem/commit/bb18e108738e90519878b494d02cfe994e622758), [550](https://github.com/eliottcassidy2000/each-problem/commit/eca4fe9d95387a516b5e748f67dbad092e1dd866). Over C each iterate is a finite analytic covering over the open complement of the finite union of the Zariski closures of F^j(D) for j=0,...,h-1. Those sets have dimension <=2 since D does, and the generic degree is 3^h. The source of that restriction is a nonempty Zariski open of affine 3-space, hence connected; its monodromy on generic leaves is transitive. Restriction of a finite covering to a smaller nonempty Zariski open preserves its geometric monodromy: the connected normal closure stays connected on that restriction. Equivalently the corresponding normal closure function field has not changed.

Let W_h be the automorphism group of the complete rooted ternary tree of depth h. Then W_1=S3 and W_{h+1}=S3^(3^h) semidirect W_h. The iterated-cover monodromy is contained in this group because the ancestor relation is an actual intermediate fiber relation.

Suppose the monodromy G_h=W_h is known. If there is a target Q such that F^h has 3^h local inverse branches over a neighborhood of Q, exactly ONE intermediate point P of that fiber lies on D, P is smooth in D, and the inner cover F around P has a transposition, then G_{h+1}=W_{h+1}. To prove this, follow a small loop in the local image of a transverse punctured disk about P. The outer F^h inverse branches remain individually fixed; the other intermediate points lie off D so their inner branches remain individually fixed. At P the monodromy is one transposition. Hence G_{h+1} contains a transposition supported on just one of the 3^h bottom blocks. Transitivity of G_{h+1} on leaves implies the setwise stabilizer of that block acts transitively on its three leaves. Conjugate the transposition by that stabilizer; the transpositions generate S3 on that one block, fixing everything else. Transitivity on blocks then supplies every independent bottom S3. The projection to G_h is surjective (connected normal closure), so the subgroup is the full semidirect product.

Use the marked point P=(1,4,0) throughout. It lies on D, is smooth there (D_a=16), and inner monodromy around it is a transposition: fix b=4,c=0 and vary a in a small complex disk around 1. The x=0 branch is single valued, while the other two branches come from the quadratic -2T²+4T-2a whose roots split as 1±sqrt(1-a); one circuit exchanges them. All off-center points on this disk have D!=0. Therefore the only remaining task for each h is to prove that Q_h=F^h(P) has exactly one D point at depth h and none at earlier intermediate levels.

## 2. Exact isolated-branch certificate without requiring rational split roots

For h=1, Q_1=(1280,772,-10) and D(Q_1)=-23184. Over F17 the three preimages are (1,4,0),(7,3,14),(9,12,16), with D residues 0,7,6. The cubic T polynomial splits there, and in characteristic zero factors as -2(T-5)(5T²+26T-256). This already gives one direct certificate for F². Over F1571 all nine depth-two preimages of Q_2 split, with exactly one D=0 (the same P) and all three earlier D nonzero. That is an independent small check for F³, but full splitting at finite primes is unnecessary.

Instead, construct the finite free preimage algebra recursively. At each step the current coordinates (a,b,c) live in a finite algebra A. Check that c,D are units; adjoin
```
 B=A[T]/(T³-(2/c)T²+(b/c)T-2a/c).
 w=(3cT²-4T+b)/2.
```
Check w unit in B. The next coordinates are (1/w,T-w,(2x-3x²y-c)w³), exactly the prior cubic chart. Each step triples the dimension, and the D,c,w checks ensure all earlier actual inverse branches exist and are distinct (the discarded x=0 chart would require c=0). At depth h compute the norm polynomial N(D_h+epsilon) modulo epsilon². If it equals 0+C epsilon with C nonzero, then over an algebraic closure EXACTLY one terminal D_h value is zero, since the previous unit checks made this a product of separable field algebras. No assumption on how many roots are rational over the residue field is needed.

All of this can be checked modulo one odd prime p. Start in the localization Z_(p) with the actual integer target Q_h. A finite free algebra element with unit determinant of multiplication modulo p is already invertible over this localization. Thus the monic cubic tower and its coordinates all lift exactly, step by step. The norm polynomial at the final stage has mod-p linear coefficient nonzero, so that coefficient is nonzero in characteristic zero. Its constant term is exactly zero (P is a rational D=0 preimage). Therefore in characteristic zero there is exactly one terminal D-zero point too. The entire argument uses norms rather than a numerical approximation to complex roots. With the preceding local covering criterion this proves G_{h+1}=W_{h+1}.

## 3. The actual certificates: all six marked branch levels over F11

The table lists (at each recursive step) norms of D and c in the current algebra and norm of w in the newly adjoined algebra. Every listed norm is nonzero mod 11. The final column is the constant and linear coefficient of N(D_terminal+epsilon).

| h | Q_h mod 11 | triples (N(D),N(c),N(w)) by increasing inverse depth | norm pair |
|---:|---|---|---|
|1|4,2,1|(4,1,2)|0,7|
|2|10,8,2|(9,2,5) (5,6,4)|0,9|
|3|2,1,9|(5,9,7) (6,1,9) (10,8,8)|0,10|
|4|9,8,8|(5,8,1) (3,5,2) (1,10,9) (1,2,4)|0,7|
|5|5,10,8|(2,8,7) (7,6,10) (7,8,10) (1,10,3) (2,1,1)|0,5|
|6|5,5,9|(6,9,4) (4,8,9) (5,8,4) (5,6,3) (1,7,4) (2,10,8)|0,10|

Thus starting with known G1=S3, the six successful certificates inductively give **G2=W2, G3=W3, ..., G7=W7**. The degree and exact group order are
```
 h     degree     order
 1       3        6
 2       9        6^4=1296
 3      27        6^13
 4      81        6^40
 5     243        6^121
 6     729        6^364
 7    2187        6^1093
```
The exponent (3^h-1)/2 counts independent ternary internal nodes. At h7, 1093 is the base-three repunit of length seven, and the group order has exactly 851 decimal digits. Numerically 1093 is also a base-2 Wieferich prime (trial division through sqrt(1093) and modular exponent 2^1092 mod1093²=1); the prime phenomenon is independent of the wreath-order argument. The sequence of exponents 1,4,13,40,121,364,1093 is a literal ternary-tree structural count, not evidence for an unrelated conjecture that features these numbers. We do not claim full W_h for h>=8.

Independent arithmetic controls: h1,2,3 norm pairs also succeeded at p13 and p17; h1 split certificate p17 norm linear=8 agrees with the product 7*6 mod17; h2 split p1571 norm linear=103 and p1787=1402 agree with the products over all eight nonzero terminal D values. The p11 h6 tower has dimension729; the norm computation uses cubic relative multiplication matrices, not a giant splitting field.

## 4. Reproducible norm compiler (exact modular arithmetic)

Each cubic extension B is stored in the basis (1,T,T²) over A. A multiplication operator has three columns u,Tu,T²u, with T³=R0+R1T+R2T². The relative norm is its 3×3 determinant; absolute norm is norm transitivity. Inversion uses adjugate column one and divides by the relative norm. The linear norm coefficient replaces each matrix column in turn by its first-order part, then recurses over the base. Here is the actual JavaScript recurrence used; all numerical operations are exact integer arithmetic mod p (p11 in the published table).

```js

function scalar(p){
 const m=x=>((x%p)+p)%p;
 return {dim:1,constant:m,add:(a,b)=>m(a+b),sub:(a,b)=>m(a-b),mul:(a,b)=>a*b%p,inv:a=>{if(!a)throw Error("nonunit");let n=p-2,r=1;while(n){if(n&1)r=r*a%p;a=a*a%p;n>>=1}return r},norm:a=>a,normPair:(a,b)=>[a,b]};
}
function extend(A,R){
 const {add,sub,mul}=A,z=A.constant(0),o=A.constant(1),lift=a=>[a,z,z];
 const shift=u=>[mul(R[0],u[2]),add(u[0],mul(R[1],u[2])),add(u[1],mul(R[2],u[2]))];
 const cols=u=>{let v=shift(u);return [u,v,shift(v)]};
 function crossRows(M){let U=M[0],V=M[1],W=M[2];return [sub(mul(V[1],W[2]),mul(W[1],V[2])),sub(mul(W[1],U[2]),mul(U[1],W[2])),sub(mul(U[1],V[2]),mul(V[1],U[2]))];}
 const det=M=>{let c=crossRows(M);return add(add(mul(M[0][0],c[0]),mul(M[1][0],c[1])),mul(M[2][0],c[2]))};
 return {dim:A.dim*3,base:A,lift,T:[z,o,z],constant:x=>lift(A.constant(x)),
 add:(u,v)=>u.map((x,i)=>add(x,v[i])),sub:(u,v)=>u.map((x,i)=>sub(x,v[i])),
 mul:(u,v)=>{let M=cols(u);return [0,1,2].map(i=>add(add(mul(M[0][i],v[0]),mul(M[1][i],v[1])),mul(M[2][i],v[2])))},
 inv:u=>{let M=cols(u),co=crossRows(M),d=add(add(mul(M[0][0],co[0]),mul(M[1][0],co[1])),mul(M[2][0],co[2]));let di=A.inv(d);return co.map(x=>mul(x,di))},
 norm:u=>A.norm(det(cols(u))),
 normPair:(u,v)=>{let M=cols(u),N=cols(v),d=det(M),e=add(add(det([N[0],M[1],M[2]]),det([M[0],N[1],M[2]])),det([M[0],M[1],N[2]]));return A.normPair(d,e)}
 };
}
function valD(A,[a,b,c]){let {add,sub,mul,constant:k}=A;return sub(add(sub(add(mul(k(27),mul(mul(a,a),mul(c,c))),mul(mul(mul(b,b),b),c)),mul(k(18),mul(mul(a,b),c))),mul(k(16),a)),mul(b,b));}
function Fmod(p,[x,y,z]){let m=x=>((x%p)+p)%p,u=m(1+x*y),h=m(4+3*x*y);return [m(u**3*z+y*y*u*h),m(y+3*x*u*u*z+3*x*y*y*h),m(2*x-3*x*x*y-x*x*x*z)];}
function cert(p,h){
 let q=[1,4,0];for(let i=0;i<h;i++)q=Fmod(p,q);
 let A=scalar(p),V=q.map(A.constant),steps=[];
 for(let i=0;i<h;i++){
  let D=valD(A,V),nD=A.norm(D),nc=A.norm(V[2]);if(!nD||!nc)return {fail:i,nD,nc,q};
  let [a,b,c]=V,ci=A.inv(c),{mul,constant:k}=A;
  let B=extend(A,[mul(k(2),mul(a,ci)),mul(k(-1),mul(b,ci)),mul(k(2),ci)]);
  let T=B.T,la=B.lift(a),lb=B.lift(b),lc=B.lift(c),{mul:M,add:P,sub:S,constant:C}=B;
  let T2=M(T,T),w=M(C((p+1)/2),P(S(M(C(3),M(lc,T2)),M(C(4),T)),lb));
  let nw=B.norm(w);if(!nw)return {fail:i,nw,q};
  let x=B.inv(w),y=S(T,w),z=M(S(S(M(C(2),x),M(C(3),M(M(x,x),y))),lc),M(M(w,w),w));
  V=[x,y,z];steps.push({dim:B.dim,nD,nc,nw});A=B;
 }
 let d=valD(A,V),pair=A.normPair(d,A.constant(1));return {p,h,q,steps,pair,ok:pair[0]===0&&pair[1]!==0};
}

for(let h=1;h<=6;h++)console.log(cert(11,h));
```

## 5. Literal group distribution and separate finite-field census

For a uniform element of S3, the fixed-point pgf is P(z)=(2+3z+z³)/6. For W_h the fixed-leaf pgf is P composed with itself h times, since each fixed top block has independent uniform lower action. In particular the exact W2 counts at fixed-leaf numbers 0..9 are
```
656,360,54,147,36,27,6,9,0,1
```
(out of 1296). Hence the image proportion of this uniform group model is 640/1296=40/81, and the count 8 is impossible. Mean fixed leaves is one at every depth and variance is h by differentiation at z=1. For the group fraction s_h of elements fixing at least one leaf, s_0=1,
s_{h+1}=s_h-s_h²/2+s_h³/6.
It is decreasing to zero and (1/s_{h+1})-(1/s_h)->1/2, hence s_h~2/h in the abstract full-wreath sequence. This is a group statement for every h, not proof that F realizes all h or that arithmetic equidistribution is uniform in h.

For h=1,...,7 group image fractions (rounded) are 0.666666667, 0.493827160, 0.391965743, 0.325183921, 0.278042703, 0.242971306, 0.215844416. Direct finite prime map iteration on p=7,11,13,17,23,31,47,61 checked 2,670,822 literal input-depth visits and reproduced the source p7/11/13 F² counts exactly. At p61 the F² histogram is 0:113688,1:64771,2:9195,3:25884,4:6000,5:4677,6:939,7:1647,9:180 (no8); through F^7 its image is 49,495 of 226,981, near the group-model 0.215844 but not itself a limiting equidistribution theorem. The group fixed-point counts tell what finite-field Frobenius sampling would see under the appropriate fixed-depth good-reduction equidistribution theorem. No uniform-in-depth extrapolation or exchange of limits is made.

## 6. Clarify the selection rule

The archive's necessary permutation-action test is self-normalizing point stabilizer (equivalently trivial centralizer of the transitive action). For this named map the tested full wreath groups satisfy it, since a bottom stabilizer fixes only its point and other branches have free independent actions. The source d=6 illustrative list is not exhaustive: the imprimitive S3 wr C2 of degree6 and order72 passes the test as well; a computational list omitting it cannot be a classification. More generally full imprimitive wreath G wr H with G transitive and nontrivial has centralizer fixing exactly as many points as G's point stabilizer fixes on one block, irrespective of transitive H. The other blocks each have a full G action in the point stabilizer. This is just the permutation necessary test, not a theorem that all passing groups are realized. Nor may one automatically apply fixed-point topology to a rational deck transformation of a nonproper cover without first proving it extends to the entire contractible affine source. Our geometric proof above uses only the actual finite covering opens and explicit local monodromy.

The named realization program now has full wreath S3 iterates of degrees 3,9,27,81,243,729,2187. No arbitrary higher-degree classification, plane-JC proof, all-depth monodromy theorem or finite-group halting encoding is claimed.

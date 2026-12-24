# S337: a thirteen-zero rank-one seam on the first strong triangle terrace

Source: [S337 terrace and corridor](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session337_rooted_line_surfaces_20261114). This extends the archived two-positive-gap inverse to arbitrarily many positive gaps. It is a precise factorization and a restricted obstruction for Chan–Pak, not a global spectrum theorem.

## Exact transfer

Let the reverse-chain gap word start and end positive, with positive lengths a_1,...,a_k and zero-corridor lengths q_1,...,q_(k-1) between them. Set w_i=2^a_i. The archive's four-state transfer counts odd-cycle interval packings (with weight two per cycle), hence counts Hamilton paths. Its states (E,A,O,V) mean closed, open containing a positive gap, pure-zero odd, pure-zero even. The positive transfer is (E+A+2V, w(E+A+O+V),0,0); the zero transfer is (E+A+2V,A,E+V,O). At the end read E+A+2V.

After a positive gap the state has only E,A. Let K_q be the symmetric matrix [[e_q,f_q],[f_q,g_q]], with the initial triples (1,1,1),(1,2,2),(3,3,4) and thereafter tribonacci recursion. Then a zero corridor of q followed by positive weight w is precisely diag(1,w) K_q on the two-component column. Indeed set u=(E,O+A/2,V+A/2). During zeros u is multiplied by T=[[1,0,2],[1,0,1],[0,1,0]], and the next positive reads L u with L=[[1,0,2],[1,1,1]], multiplying the second component by w. At the start u=R(E,A)^t with R=[[1,0],[0,1/2],[0,1/2]]. Thus K_q=L T^q R. Direct three initial values and Cayley–Hamilton prove symmetry and the recursion.

In particular let v(w)=(1,w)^t, D(w)=diag(1,w). The full count is
H=v(w_k)^t K_(q_(k-1)) D(w_(k-1)) ... D(w_2) K_(q_1) v(w_1).
For k=2 this is exactly the archived corridor polynomial.

## A hidden rank-one reset

D_q=det K_q is the corresponding matrix coefficient of the exterior square of T. Its characteristic polynomial is x^3+x^2+x-1 (the pairwise products of the roots of x^3-x^2-x-1); hence D_(q+3)=-D_(q+2)-D_(q+1)+D_q, initially 0,-2,3. First fourteen terms:
0,-2,3,-1,-4,8,-5,-7,20,-18,-9,47,-56,0.

At q=13 we have e=2209=47^2, f=2632=47*56, g=3136=56^2. Thus K_13=(47,56)^t(47,56), integral rank one, despite thirteen adjacent zero gaps. This is the shortest nonempty reset, and the only one through q=80. No claim about later zeros is made.

Every occurrence of this corridor exactly cuts the entire weighted product into two scalar integer factors: replace K_13 by the outer product and reassociate. Both factors exceed one (all matrix entries positive, positive end weights), so such terrace words cannot represent a prime Hamilton count. This is a global factorization across arbitrary other corridor lengths, not just an equality at two ends.

If every interior corridor is length thirteen,
H=(47+56w_1)(47+56w_k) product_(1<i<k)(2209+3136w_i).
In particular a_1=a_2=1 produces H=159^2=25281 at order 18. Interior positives can be permuted freely without changing H; the original normalized anchor marking can nevertheless distinguish classes. Compare the original q=0 product reset, with vector (1,1). Concatenating arbitrary chunks using either reset yields a typed multiplicative grammar, rather than an approximate asymptotic independence. This is a different mechanism from the archived shallow-line obstruction: it does not identify a literal line move.

## Replay (JavaScript, exact integers)

```js
const K=[[1n,1n,1n],[1n,2n,2n],[3n,3n,4n]];
for(let i=3;i<=80;i++) K.push(K[i-1].map((v,j)=>v+K[i-2][j]+K[i-3][j]));
const Z=K.map(([e,f,g])=>e*g-f*f);
for(let i=3;i<=80;i++) if(Z[i]!==-Z[i-1]-Z[i-2]+Z[i-3]) throw Error("exterior");
if(Z.flatMap((d,i)=>d===0n?[i]:[]).join()!= "0,13") throw Error("zeros");
function h(gaps){
 let [E,A,O,V]=[1n,0n,0n,0n];
 for(const r of gaps) if(r){
  let w=2n**BigInt(r);
  [E,A,O,V]=[E+A+2n*V,w*(E+A+O+V),0n,0n];
 }else [E,A,O,V]=[E+A+2n*V,A,E+V,O];
 return E+A+2n*V;
}
function mat(gaps){
 let [x,y]=[1n,2n**BigInt(gaps[0])],q=0;
 for(let i=1;i<gaps.length;i++){
  if(!gaps[i]){q++;continue}
  let [e,f,g]=K[q],w=2n**BigInt(gaps[i]);
  [x,y]=[e*x+f*y,w*(f*x+g*y)];q=0;
 }
 return x+y;
}
let count=0;
for(let k=2;k<=5;k++)for(let mask=0;mask<3**k;mask++){
 let m=mask,a=[];for(let i=0;i<k;i++){a.push(1+m%3);m=Math.floor(m/3)}
 for(let q=0;q<=15;q++){
  let gs=a.flatMap((v,i)=>i?[...Array(q).fill(0),v]:[v]),z=h(gs);
  if(z!==mat(gs)) throw Error("matrix");
  if(q===13){
   let b=a.map(r=>2n**BigInt(r));
   let z2=(47n+56n*b[0])*(47n+56n*b.at(-1));
   for(let i=1;i+1<k;i++)z2*=2209n+3136n*b[i];
   if(z!==z2)throw Error("reset");
  }count++;
 }
}
console.log(count, Z.slice(0,14).map(String));
```

5,760 full-word checks passed. Three inherited lenses: S337's literal line versus triangle-move cube, S331's integral observer Smith factors, S333's affine-flat perfect matching obstruction. In particular a rank-one reset is a *named* loss of boundary information, not a claim that every projection preserves a global class. Cauchy's exact gap projection (commit aae90a44357f7e96b39a4444a4a87e1a493f4177) provides the complementary interval occupancy interpretation; the new result identifies a nonempty corridor that decouples the two sides exactly.

# Even winding completions: universal skew spectrum and exact directed-spectrum autocorrelation classifier

Chronological transfer 2568. [Actual mac-mini S47](https://github.com/eliottcassidy2000/math/commit/3cb3179e91dc20901e9b916b1ac2c402e9f6762b) gives the 14-grid winding dictionary and an induction analogy, not an exhaustive irreducible-core reduction. The [earlier complete antipodal necklace theorem](https://github.com/eliottcassidy2000/each-problem/commit/c6009182970aa23cf2058e3b13b390ba5bea67aa) proves rotation isomorphism, converse reflection, winner-shore equivalence, and invariant transitive-set polynomial. The new result identifies **precisely what the full spectra can and cannot read**, with infinitely many non-converse cospectral completions.

## 1. Universal skew characteristic polynomial and integral determinant

On the grid Z/(2m), i->j for 0<j-i<m mod 2m. Resolve each antipodal arc i->i+m by a sign epsilon_i=+1 for forward, -1 for backward, 0<=i<m. Let A be the m-by-m transitive skew matrix (upper +1, lower -1), D=diag(epsilon), and S the full skew adjacency (upper orientation signs, zero diagonal). In the two halves,
S=[[A,-A+D],[-A-D,A]].
In the orthonormal symmetric/antisymmetric half-turn basis it becomes [[0,-D],[D,2A]]. Thus
det(xI-S)=det(B(x)), B(x)=(x²+1)I-2xA,
independent of D by the Schur complement, first for x!=0 and then identically.

Let P be negacyclic shift: Pe_i=e_(i+1), Pe_(m-1)=-e_0. A=-sum_(d=1)^(m-1)P^d=-(I+P)(I-P)^(-1). Putting a=(x+1)^2, b=(x-1)^2 gives B=(aI-bP)(I-P)^(-1). Since P^m=-I, det(I-P)=2. Therefore
K(x)=det(xI-S)=[(x+1)^(2m)+(x-1)^(2m)]/2.
Every completion has the same entire skew spectrum and integral determinant 1 (at x=0), hence unimodular skew matrix and all unit Smith factors. This invariance concerns a skew adjacency, not the directed adjacency.

## 2. Full directed adjacency: exact negacyclic autocorrelation classifier

Let T=(J-I+S)/2 be ordinary directed adjacency. Define C_d=epsilon^T P^d epsilon, with C_0=m and C_(m-d)=-C_d; for even m, C_(m/2)=0. For x=2z+1, the matrix determinant lemma gives 2^(2m)det(zI-T)=K(x)(1-1^T(xI-S)^(-1)1). The plus-plus inverse block in the half-turn basis is x^-1(I-D B^-1 D). Consequently
2^(2m)det(zI-T)=K(x)(1-2m/x+2 epsilon^T B^-1 epsilon/x).

Using lambda=b/a,
(aI-bP)^(-1)=(sum_(d=0)^(m-1)lambda^d P^d)/(a(1+lambda^m)).
Multiply by I-P: constant coefficient 1+lambda^(m-1), and coefficient lambda^d-lambda^(d-1) at d>=1. It follows that
Q(x)=epsilon^T B^-1 epsilon=[m(1+lambda^(m-1))+(lambda-1)sum_(d=1)^(m-1)lambda^(d-1) C_d]/[a(1+lambda^m)].
Equivalently the exact scaled directed characteristic polynomial at x=2z+1 is
K(x) + m(a^(m-1)+b^(m-1)-2K(x))/x - 4 sum_(d=1)^(m-1) a^(m-d-1)b^(d-1) C_d.
The apparent division by x cancels.

Equality of C proves equality of directed spectra. Conversely equality of spectra gives equality of Q as a rational function of x; cancel the nonzero common factors and substitute the nonconstant lambda=(x-1)^2/(x+1)^2. A polynomial in lambda vanishing identically is zero, so each C_d agrees. Thus the whole directed spectrum sees EXACTLY the negacyclic autocorrelation vector (no higher marked data). There is no approximation or eigenvalue sorting ambiguity.

## 3. First non-converse collision and infinite inflation

Encode eps_i=+1 by bit i of the mask, little-endian. The prior necklace theorem shows that any isomorphism is a cyclic rotation of the 2m-word eps followed by -eps; converse adds reflection (a global sign is already half-turn rotation). The negacyclic autocorrelation census through m=12 gives:

| m | rotation classes | classes modulo converse | distinct directed spectra |
|---:|---:|---:|---:|
| 2 | 1 | 1 | 1 |
| 3 | 2 | 2 | 2 |
| 4 | 2 | 2 | 2 |
| 5 | 4 | 4 | 4 |
| 6 | 6 | 5 | 5 |
| 7 | 10 | 9 | 9 |
| 8 | 16 | 12 | 12 |
| 9 | 30 | 23 | 23 |
| 10 | 52 | 34 | 34 |
| 11 | 94 | 63 | 63 |
| 12 | 172 | 102 | 96 |

At m=12 (24 vertices), masks 20 and 66, i.e. positive entries {2,4} and {1,6}, have C_1..C_5=(2,4,2,0,2), C_6=0 and the negated reflected remaining entries. They are neither rotation-equivalent nor reflection-equivalent. In the intrinsic degree-m winner shore, the actual tournament is DAD, so a distinguishing graph invariant is the Hamilton count of that induced shore: 39,479 vs 30,359 (exact subset DP). Even the winner-shore score multisets differ: (2,3,3,3,4,5,6,7,8,8,8,9) vs (2,2,3,4,5,5,6,6,7,8,9,9). The full 24-vertex adjacency spectra agree, as do full skew and transitive-subset spectra. This is not a claim about full 24-vertex Hamilton counts.

For any integer L>=1, repeat every letter in each antiperiodic word L times. For m'=Lm and d=Lq+r, 0<=r<L, the new correlation is
C'_d=(L-r) C_q + r C_(q+1),
using the antiperiodic extension for C. Each starting position within a repeated block either stays in the corresponding q-offset block or crosses to q+1, giving this exact split. Thus the new adjacency spectra remain equal. A rotation identifying the inflated nonconstant words must send a transition location to a transition location, hence shift by a multiple of L; it would descend to a rotation of the original words. The same argument for reflection (using seam coordinates) descends to original dihedral equivalence. Therefore these completions remain distinct even modulo converse at every order 24L. This inflation is literal of the diameter resolution word, not a lexicographic blow-up of tournament vertices.

## 4. Replay

All 508 masks m=2..8 at x=2,3 checked both direct integer Bareiss determinants against closed formulas. For the two order-24 witnesses, checked both determinants across 25 integer x values, hence the entire degree-24 characteristic polynomial independently. Total 2,132 exact determinant evaluations. The rotation/converse census examines every binary word to m=12. The winner-shore subset DP uses 2^12 subsets with exact integer values (12! < 2^53).

```js
function pop(x){x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0F0F0F0F)*0x01010101)>>>24}
function shift(x,m){return ((x<<1)&((1<<m)-1))|(1-(x>>>(m-1)&1))}
function rev(x,m){let y=0;for(let i=0;i<m;i++)y=(y<<1)|((x>>i)&1);return y}
for(let m=2;m<=12;m++){
 let seen=new Uint8Array(1<<m),g=new Map(),classes=0,dc=0;
 for(let x=0;x<(1<<m);x++)if(!seen[x]){
  let y=x,orbit=[];do{seen[y]=1;orbit.push(y);y=shift(y,m)}while(y!==x);classes++;
  let rr=rev(x,m);if(!orbit.includes(rr)){if(seen[rr])continue;let z=rr;do{seen[z]=1;z=shift(z,m)}while(z!==rr);classes++}
  dc++;let C=[],t=x;for(let d=1;d<Math.ceil(m/2);d++){t=shift(t,m);C.push(m-2*pop(x^t))}
  let key=C.join(",");if(!g.has(key))g.set(key,x);
 }
 console.log(m,classes,dc,g.size);
}
function det(A){let a=A.map(r=>r.slice()),n=a.length,p=1n,sg=1n;for(let k=0;k<n-1;k++){if(!a[k][k]){let i=k+1;while(i<n&&!a[i][k])i++;if(i===n)return 0n;[a[k],a[i]]=[a[i],a[k]];sg=-sg}let z=a[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let w=a[i][j]*z-a[i][k]*a[k][j];if(w%p)throw Error("Bareiss");a[i][j]=w/p}for(let i=k+1;i<n;i++)a[i][k]=0n;p=z}return sg*a[n-1][n-1]}
function mat(m,mask,x,J){let n=2*m;return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>{if(i===j)return x-BigInt(J);let d=(j-i+n)%n,s=d<m?1:d>m?-1:(i<m?1:-1)*((mask>>(i%m)&1)?1:-1);return BigInt(-s-J)}))}
function corr(m,mask){let ep=Array.from({length:m},(_,i)=>(mask>>i&1)?1:-1);return Array.from({length:m},(_,d)=>{let z=0;for(let i=0;i<m;i++){let j=i-d;z+=ep[i]*ep[(j+m)%m]*(j<0?-1:1)}return BigInt(z)})}
function form(m,mask,x){let a=(x+1n)**2n,b=(x-1n)**2n,M=BigInt(m),K=(a**M+b**M)/2n,C=corr(m,mask),z=0n;for(let d=1;d<m;d++)z+=a**BigInt(m-d-1)*b**BigInt(d-1)*C[d];return [K,K+M*(a**(M-1n)+b**(M-1n)-2n*K)/x-4n*z]}
let checks=0;
for(let m=2;m<=8;m++)for(let mask=0;mask<1<<m;mask++)for(let x of [2n,3n]){let [k,f]=form(m,mask,x);if(det(mat(m,mask,x,0))!==k||det(mat(m,mask,x,1))!==f)throw Error("mismatch");checks+=2}
for(let x=1n;x<=25n;x++){let F=[];for(let mask of [20,66]){let [k,f]=form(12,mask,x);if(det(mat(12,mask,x,0))!==k||det(mat(12,mask,x,1))!==f)throw Error("collision");F.push(f);checks+=2}if(F[0]!==F[1])throw Error("not equal")}
if(checks!==2132)throw Error("count");
```

The winding observer loses metric clearance even before spectral compression. This result shows an additional exact loss *within the completed even-grid tournament itself*. It neither proves an LRC extremum nor equates the tournament-induction analogies with geometric descent.

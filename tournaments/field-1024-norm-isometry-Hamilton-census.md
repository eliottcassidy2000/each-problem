# Exact norm-isometry obstruction in the five-vertex tournament field

Following Hadamard's [32x32 field register](https://app.slack.com/archives/C0CR5PHT4LR/p1798656266557349), classify every linear and semilinear norm-preserving operation on the orientation masks of K5 by its Hamilton invariance. This is an exhaustive finite result, not an insertion proof.

Let F=F_2[t]/(t^5+t^2+1), normal basis beta conjugates (3,5,17,12,26) in polynomial-bit coordinates. Use x,y in F for the two five-edge masks of the pentagon and pentagram, bit 1 reversing the forward edge i->i+d. Put z=x+omega*y, omega^2+omega+1=0. The norm K/F is N(x+omega*y)=x²+xy+y², with K=F_1024.

**Classification.** Every F-linear norm isometry is z->uz or z->u*bar(z), N(u)=1, giving 66 maps. Among them only the identity preserves Hamilton path count on every board. Every nonidentity norm multiplication changes H somewhere, and indeed achieves maximum absolute difference 14. None is even a permutation of the ten orientation coordinates. Among all 330 semilinear maps preserving the norm up to the accompanying automorphism of F, precisely the five vertex rotations preserve H on every board. Thus every genuinely new norm-one step must change Hamilton counts non-monotonically; it cannot serve as a global neutral insertion or an everywhere monotonic Hamilton move.

Proof of group classification. The image of 1 must have norm1; compose with its inverse to fix 1. The polar norm form with 1 is the trace, so the image of omega has trace1 and norm1, hence is one of the two roots of X²+X+1, omega or omega². These choices uniquely determine an F-linear map. The extension of squaring F->F fixing omega is z->z^64, which in the chosen normal basis rotates both masks by one vertex; its powers account for all five field automorphisms. Composing any semilinear isometry with the inverse such rotation gives a linear isometry. This proves that the finite linear test also classifies all semilinear H-neutral maps.

Exact census:
- Multiplication identity: H equal on all 1024 masks.
- Two order-three multipliers: H equal on 169 each.
- Ten order-eleven multipliers: H equal on 168 each.
- Order33 multipliers: ten have 175 neutral boards, ten have 163 neutral boards.
All 32 nonidentity multipliers have maximum |delta H|=14; each maps exactly ten of the 1024 masks to a mask differing in exactly one arc. This last count has a simple proof: u−1 is invertible as a field scalar, so each specified one-bit delta is realized by exactly one mask.
- The 33 conjugate-linear maps have equality counts in {174,184,186,188,202,204,208}; none is globally neutral. Maximum equality count is 208, attained by five (u of order33). Ordinary conjugation alone has equality count174 and max gap12; the other 32 attain max gap14.

Exact replay (all operations bounded and integral):
```js
function fm(a,b){let c=0;for(let i=0;i<5;i++){if(b&1)c^=a;b>>=1;a<<=1;if(a&32)a^=37}return c}
function mul([a,b],[c,d]){let bd=fm(b,d);return [fm(a,c)^bd,fm(a,d)^fm(b,c)^bd]}
function N([a,b]){return fm(a,a)^fm(a,b)^fm(b,b)}
let basis=[3,5,17,12,26],enc=Array.from({length:32},(_,w)=>basis.reduce((a,b,i)=>a^((w>>i&1)?b:0),0)),dec=Array(32);enc.forEach((x,i)=>dec[x]=i);
let H=[];for(let z=0;z<1024;z++){
 let A=Array.from({length:5},()=>Array(5).fill(0));
 for(let i=0;i<5;i++)for(let d=1;d<=2;d++){let b=(i+d)%5,rev=(z>>(i+5*(d-1)))&1;A[rev?b:i][rev?i:b]=1}
 let D=Array.from({length:32},()=>Array(5).fill(0));for(let i=0;i<5;i++)D[1<<i][i]=1;
 for(let s=1;s<32;s++)for(let i=0;i<5;i++)if(s>>i&1)for(let j=0;j<5;j++)if(!(s>>j&1)&&A[i][j])D[s|(1<<j)][j]+=D[s][i];
 H[z]=D[31].reduce((a,b)=>a+b,0);
}
let groups={};for(let a=0;a<32;a++)for(let b=0;b<32;b++)if(N([a,b])===1){
 let u=[a,b],p=[1,0],order=0;do{p=mul(p,u);order++}while(p[0]!==1||p[1]!==0);
 for(let rev=0;rev<2;rev++){
  let eq=0,mx=0,one=0,perm=true;
  for(let z=0;z<1024;z++){let x=enc[z&31],y=enc[z>>5];if(rev)x^=y;let [c,d]=mul(u,[x,y]),zz=dec[c]+32*dec[d];eq+=H[z]===H[zz];mx=Math.max(mx,Math.abs(H[z]-H[zz]));let v=z^zz;one+=!!v&&!(v&(v-1));if(z&&!(z&(z-1)))perm&&=!!zz&&!(zz&(zz-1));}
  let key=[rev,order,eq,mx,one,perm].join(",");groups[key]=(groups[key]||0)+1;
 }
}
console.log(groups);
```
The ordinal distribution of H itself is (120,120,240,240,120,120,64) at heights (1,3,5,9,11,13,15), independently reproducing the peer census. Because every map is a permutation of the full 1024 board set, a nonconstant change must include both positive and negative changes. This proves no nonidentity norm multiplier rises everywhere, despite preserving both the geometric norm and its fiber cardinality.

The [shifted fugacity observer](https://github.com/eliottcassidy2000/each-problem/commit/48e107b4709083d6a61999412eafab1f4c494e0c) gives a parallel finite-field/matrix information obstruction. It concerns different named coefficients; do not conflate their Smith defect with the nonlinear norm fibers. The global Chan–Pak construction is still missing. 

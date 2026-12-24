# Opus Nov11 S92: joint seam pencils distinguish flip/spin hidden by single local laws

Archive [THM-5135](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5135-class-laws-of-bilinear-seams-and-the-algebras-behind-them.md) and [S92 broadcast](https://github.com/eliottcassidy2000/math/commit/8a3462fdec8b46b904132d3964d953edf6ee9240). Chronological pass 154, actual index5303. THM-5135 proves that a single bilinear seam with unit determinant has the same local law whatever its signature. We retain two seams of the **same** two state vectors and obtain an exact pencil invariant. For split versus irreducible rank-two pencils the joint discrepancy is sharp and independent of p-adic depth.

## General joint Fourier/Smith law

Fix a prime p, m=p^k, and two integral r×r matrices G,H. Draw u,v independently uniform in (Z/m)^r. The joint output is (X,Y)=(u^T G v,u^T H v). Write e_1(a,b),...,e_r(a,b) for valuations of Smith elementary divisors of aG+bH over Z_p (infinite for a zero divisor in the Smith diagonal). Then its entire characteristic function is

    E exp(2πi(aX+bY)/m)=p^(−Σ_i max(0,k−e_i(a,b))).

Proof: average over v first, giving precisely the indicator (aG+bH)^T u=0 modulo m; the elementary-divisor count is the stated power of p. Fourier inversion recovers the joint law, including correlations of different residues. The formula is valid at p=2 and for degenerate pencil members without extra conditions. Moreover knowing this characteristic function for every k and every fixed pair of p-adic arguments (a,b) determines the full Smith valuation multiset at that argument: first differences of the negative base-p logarithms count e_i<k. Thus joint laws at all depths are equivalent to equality of the **marked Smith pencil** data, not to equality of just det G or separate signatures. This is a uniform-state theorem, not an assumption of physical equidistribution in any tournament family.

## A sharp split versus nonsplit contrast

Let r=2, p odd, G=I. Compare two choices H:
* split H_s=diag(λ_1,λ_2), where λ_1,λ_2 are distinct nonzero residues modulo p;
* nonsplit H_n with irreducible characteristic polynomial modulo p (e.g. [[0,d],[1,0]] for a nonsquare unit d).

Both G and H have unit determinant, so **each coordinate marginal** has the same rank-two law by THM-5135. The joint laws differ:

1. In the split case (X,Y)=(z_1+z_2,λ_1 z_1+λ_2 z_2), with z_i=u_i v_i independent products. The change from z to X,Y is invertible modulo every p^k. For v_i=min(k,v_p(z_i)), the class factor m² P(X,Y) is D_k(v_1) D_k(v_2), where q=1/p and

    D_k(v)=(1−q)(v+1) if v<k,
    D_k(k)=1+k(1−q).

   These are exactly the rank-one multiplication-table factors from the archive.

2. In the nonsplit case, for a primitive vector u the rows u^T and u^T H_n are linearly independent modulo p, since otherwise u would be a left eigenvector. For u of content p^j, 0<=j<k, conditioning on u makes (X,Y) uniform in the submodule p^j(Z/m)^2. The content probability is p^(-2j)(1−p^-2). Therefore with w=min(k,v_p(X),v_p(Y)) the exact joint factor is

    N_k(w)=(1−q²)(w+1) if w<k,
    N_k(k)=1+k(1−q²).

    In particular every nonsplit H with irreducible reduction has the **same** joint law, with no sensitivity to its individual nonsplit trace or determinant.

The nonsplit factor is invariant under GL2 change of output coordinates, because it depends on content only; in the split z coordinates w=min(v_1,v_2).

## Exact total variation, every odd p and k

For any such pair of kernels,

    TV(P_split,P_nonsplit)= (2/p)(1−1/p)^3,

independent of k>=1.

Proof: for v_1,v_2<k let w=min and z=max. The ratio of split factor to nonsplit factor is (1−q)(z+1)/(1+q). For p>=3 this is <1 exactly when z=0; for p=3,z=1 it equals one, and otherwise it is greater. If z=k>w, the ratio is D_k(k)/(1+q)>=1. At v_1=v_2=k the factor difference is k(k+1)(1−q)²>0. Therefore the only strict region where the nonsplit law exceeds the split law consists of two unit z coordinates. Its density among all output classes is (1−q)². There the difference of factors is (1−q²)−(1−q)²=2q(1−q). Their product gives the total variation formula, since the positive and negative discrepancies sum to equal masses.

For p=2 the same pencil argument works provided the split eigenvalues are distinct (one necessarily zero, so not both H unit). The joint formula gives TV=1/8 for k=1 and 7/32 for all k>=2: the deficit region for k>=2 has max(v_1,v_2)<=1, with the contributions 1/8,1/16,1/32 from (0,0), the two (0,1) orders, and (1,1), respectively. This does not have equal coordinate marginals like the odd-prime comparison because H_s cannot be unit with two distinct eigenvalues at p=2.

## Direct exact enumeration

```js
function hist(p,k,dA,dB){
 let m=p**k,t=new Array(m*m).fill(0),mod=a=>(a%m+m)%m;
 for(let u=0;u<m;u++)for(let v=0;v<m;v++)
  for(let a=0;a<m;a++)for(let b=0;b<m;b++){
   let x=mod(u*a+v*b),
       y=mod(u*(dA[0]*a+dA[1]*b)+v*(dB[0]*a+dB[1]*b));
   t[x*m+y]++;
  }
 return t;
}
let checks=0,cells=0;
for(const [p,k,d] of [[3,1,2],[3,2,2],[3,3,2],[5,1,2],[5,2,2],[7,1,3],[11,1,2]]){
 let m=p**k,a=hist(p,k,[1,0],[0,p-1]),b=hist(p,k,[0,d],[1,0]);
 const mod=x=>(x%m+m)%m,inv=[...Array(m).keys()].find(i=>mod((p-2)*i)===1);
 const val=z=>{let i=0;while(i<k&&z%p===0){z/=p;i++}return i};
 const N=v=>v<k?(m-m/p)*(v+1):m+k*(m-m/p);
 for(let x=0;x<m;x++)for(let y=0;y<m;y++){
  let v2=val(mod((y-x)*inv)),v1=val(mod(x-mod((y-x)*inv))),w=Math.min(val(x),val(y));
  let expA=N(v1)*N(v2),
      expB=w<k?(m*m-m*m/(p*p))*(w+1):m*m+k*(m*m-m*m/(p*p));
  if(a[x*m+y]!==expA||b[x*m+y]!==expB)throw Error("cell");cells++;
 }
 let D=a.reduce((s,x,i)=>s+Math.abs(x-b[i]),0);
 if(D!==4*(p-1)**3*p**(4*k-4))throw Error("TV");
 checks+=2*m**4;
}
console.log(checks,cells); // 1892750,1639
```

For the dyadic case use H_s=diag(0,1) and H_n=[[0,−1],[1,−1]] (characteristic polynomial x²+x+1 modulo2); the same exhaustive histogram at k=1,2,3,4 gives the two stated constants.

## Connections

THM-5135 rank-r Smith local law is the one-seam marginal of a genuinely two-coordinate pencil. KPS Nov11 S23 flip/spin kernel signatures motivate the distinction: a second marked seam can read a split direction even if each single seam's histogram is identical (not a general assertion that a sign of a real determinant is recovered by a p-adic pair). S237's joint CRT tail memory already warns against independent coordinate readout; S248's observer-syndrome threshold supplies the analogous information-loss mechanism. Riemann's all-level mixed CD transport has genuinely different joint generators, not merely isolated residue laws. No equidistribution of actual rank-four physical module states, no F1 even-modulus extension, and no Chan–Pak occupancy theorem are inferred.

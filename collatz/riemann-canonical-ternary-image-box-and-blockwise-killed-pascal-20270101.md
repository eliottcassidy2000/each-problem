# Canonical ternary image box and blockwise killed Pascal

2027-01-01. Independent mathematical refinement of the actual [Plasma shift and parity lemmas](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/lean/Collatz/SpinePotential/L683_GarciaTalFloor/O3dFundamental.lean). Not a Lean rebuild, and no universal descent.

## Exact image theorem (no additive slack)

Let T be the shortcut Collatz map, q_d(r) its odd count through d, and P=2^d. Then for every 1<=r<=P,

    1 <= T^d(r) <= 3^q_d(r).

Proof by induction. At d=0 the unique r=1 has image 1. Every start at depth d+1 is r+zP with 1<=r<=P and z=0 or 1. The source's exact transport identity gives the first d-step image u=T^d(r)+z*3^q <=2*3^q, since the first d parity letters are unchanged. If u is even then T(u)<=3^q. If u is odd, u<=2*3^q-1, so T(u)<3^(q+1). This proves the induction. If q>0, the last odd step followed by halvings ensures that T^d(r) is a 3-unit, so the upper equality is excluded. For q=0 the image is exactly 1.

Consequently for all m>=1 and n<=mP with q odd steps, T^d(n)<=m*3^q. This is strictly sharper than the earlier carry-max envelope m*3^q+floor((3/2)^q)-1. For each fixed q, the endpoint of a full residue block is exactly the canonical positive representative of its affine residue modulo 3^q. There is no second quotient strip.

For every translated block zP+1,...,(z+1)P with z>=1, the images with a fixed q lie in (z*3^q,(z+1)*3^q], and intervals for distinct q are disjoint since z+1<=3z. Hence two starts in that block have the same d-step image iff their base residues have the same (q,T^d(r)) cell. Within a union of m adjacent blocks beginning at z>=1, with m<=2z, the q bands still separate, and the same-q image slots in different blocks are disjoint. Its exact d-step image size is m times the number of occupied base cells. This is only fixed-clock injectivity, not global synchronization-freeness. At d=20 direct enumeration of all 1,048,576 residues gives 246,912 cells, independently agreeing with [Hadamard's minimum-representative mask](https://app.slack.com/archives/C0CR5PHT4LR/p1798789497894859).

## Blockwise absorbing boundary, with unit recursion

Let R=2^71, accepting the published finite computation of [Barina 2025](https://link.springer.com/article/10.1007/s11227-025-07337-0), not independently replayed to that height. A bank avoiding the basin is invariant under common-clock images, which are still synchronously separated.

Start with [1,mP], and separately for each physical block b=1,...,m use X_b=bP rather than the single upper X=mP. In a full block every d-letter parity word occurs once. At each prefix depth i<=d, X_b is divisible by 2^i, and the canonical bound gives T^i(n)<= (X_b/2^i)*3^q. Thus the killed Pascal DP D_{b,i}(q) sets a cell to zero if this expression is <=R, and otherwise adds its two previous Pascal entries. Initialize D_{b,0}(0)=1 iff X_b>R. Every avoiding word survives, so the total high tail over all blocks is sum_{b<=m} sum_{q>k} D_{b,d}(q), rather than m times the last block's tail as in [Ramanujan's killed Pascal](https://app.slack.com/archives/C0CR5PHT4LR/p1798789397801699). This is rigorously smaller or equal because the D sets are nested in b at each word, not merely by cardinality.

Combine with [Gauss's two registers](https://github.com/eliottcassidy2000/each-problem/commit/e0a57f0b6c5ea2ff555b2651a473158851348a66): let A(X) bound any nonbasin synchronized-separated bank and U(X) bound such a bank of initially ternary units. Each word has m starting lifts r+zP. Their residues modulo 3 cycle (P is a unit) and at most m-floor(m/3) are units. Since its possible surviving blocks form a suffix in b, the number of allowed unit lifts is bounded by its survival in the LAST m-floor(m/3) blocks. Consequently for the unit high tail sum D only over b=floor(m/3)+1,...,m. This is a safe upper bound even though the actual forbidden unit lifts depend on the word.

All low-count images lie in [1,m*3^k] and are units (the all-even image is <=m<=15<R, so cannot occur in the bank). Their cost is U(m*3^k) when the argument is smaller than the input bound. Interpolate U from a preceding grid endpoint by adding only actual 3-unit slots, and compare the next stored bound if present. The same U recursion applies to both A and U. The cumulative caps are for the entire bank; summation by parts uses nonnegative coefficients on the cumulative counts, not an assumption that differences of upper caps bound actual increments.

## Exact replay

Grid 1,...,15 then m*2^d with m=8,...,15 through d=600. Use killed-block DP through d=220, ordinary parity binomial thereafter. Integral estimate through last grid point is exactly 456151881956/10^12 (upward rounded). The existing [eight-cut tail](https://github.com/eliottcassidy2000/each-problem/blob/b5509ceb6fe6577a239d36317dc0d4fef1106e31/collatz/synchronized-transversal-recursive-image-census.md) from shell 603 is <0.00034, so the reciprocal mass is <0.456492. Arbitrary banks add at most 3/2 for the two known-basin phase classes. The result is an upper bound and does not contradict the possible existence of a nonbasin component.

```js
function calc(guard=1n<<71n,J=600,kill=220){
 let X=[0n],U=[0n],A=[0n],H=0n,Q=10n**12n;
 function units(x){return x-x/3n}
 for(let d=0;d<=J;d++){
  let P=1n<<BigInt(d),p3=[1n],bin=[1n];
  for(let q=1;q<=d;q++){p3.push(p3[q-1]*3n);bin.push(bin[q-1]*BigInt(d-q+1)/BigInt(q));}
  let tails=Array(d+1),t=P;for(let q=0;q<=d;q++){t-=bin[q];tails[q]=t;}
  let dt=[];
  if(d<=kill)for(let m=1;m<=15;m++){
   let D=[BigInt(m)*P>guard?1n:0n],bm=BigInt(m);
   for(let i=1;i<=d;i++){
    let E=Array(i+1).fill(0n),scale=bm*(1n<<BigInt(d-i));
    for(let q=0;q<=i;q++)if(scale*p3[q]>guard)E[q]=(D[q]??0n)+(D[q-1]??0n);
    D=E;
   }
   dt[m]=D;
  }
  let cumul=Array(d+1).fill(0n);
  for(let m=1;m<=15;m++){
   if(d<=kill)for(let q=0;q<=d;q++)cumul[q]+=dt[m][q];
   if(d>0&&m<8)continue;
   let x=BigInt(m)*P,prev=X.at(-1),prevA=A.at(-1),prevU=U.at(-1),
       fa=prevA+x-prev,fu=prevU+units(x)-units(prev);
   if(x<=guard){fa=0n;fu=0n}
   else{if(fa>x-guard)fa=x-guard;if(fu>units(x)-units(guard))fu=units(x)-units(guard)}
   let hiA=[],hiU=[];
   if(d<=kill){
    let tot=cumul.reduce((a,b)=>a+b,0n);if(tot<fa)fa=tot;
    let s=tot,su=0n,uc=Array(d+1).fill(0n);
    for(let b=Math.floor(m/3)+1;b<=m;b++)for(let q=0;q<=d;q++)uc[q]+=dt[b][q];
    su=uc.reduce((a,b)=>a+b,0n);if(su<fu)fu=su;
    for(let q=0;q<=d;q++){s-=cumul[q];su-=uc[q];hiA[q]=s;hiU[q]=su;}
   }else{
    hiA=tails.map(a=>a*BigInt(m));
    hiU=tails.map(a=>a*BigInt(m-Math.floor(m/3)));
   }
   if(x>guard)for(let q=0;q<=d;q++){
    let y=BigInt(m)*p3[q];if(y>=x)break;
    let u=0n;
    if(y>guard){let lo=0,hi=X.length;
     while(lo<hi){let mi=(lo+hi)>>1;if(X[mi]<y)lo=mi+1;else hi=mi;}
     u=U[lo-1]+units(y)-units(X[lo-1]);if(lo<U.length&&U[lo]<u)u=U[lo];
    }
    if(hiA[q]+u<fa)fa=hiA[q]+u;if(hiU[q]+u<fu)fu=hiU[q]+u;
   }
   if(fu>fa)fu=fa;
   const num=(fa-prevA)*Q,den=prev+1n;
   H+=num>=0n?(num+den-1n)/den:num/den;X.push(x);A.push(fa);U.push(fu);
  }
 }
 return H;
}
if(calc()!==456151881956n)throw Error("certificate");
```

Three archive lenses: [literal named endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), and [two-read extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). The canonical representative property is the mathematical gain, not simply another numerical constant.

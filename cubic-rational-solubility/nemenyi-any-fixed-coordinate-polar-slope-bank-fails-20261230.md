# Every coefficient-independent finite rank-two coordinate-polar bank can fail

**Theorem.** Given any finite list of rational coordinate-pair slices x_i=t x_j in P³ (i≠j, including t=0 and infinity), there is a smooth diagonal cubic surface with a specified Q-point in the four-coordinate torus, such that *every* listed slice is locally insoluble over Q and remains insoluble over every number field of degree prime to three. Thus augmenting the canonical rank-one axes with an arbitrarily large but coefficient-independent finite list of rank-two coordinate directions cannot give a complete decision test. This does not rule out a coefficient-dependent primitive recursive bank.

## Construction

Write the finite marks as x_i=(a/b)x_j with coprime integers a,b and b≠0 (infinity is the reversed zero slice). Choose nonzero integers w_0,...,w_3 so no marked ratio equals w_i/w_j; for example w_i=B^i for a sufficiently large integer B. We want F(w)=0. Write the coefficients F=Σ (c_i/w_i³)x_i³ and impose Σ c_i=0.

For each mark independently choose a distinct prime p not dividing 3 b ∏w_i or the nonzero integer (a w_j)^3-(b w_i)^3. Let {k,l} be the other two coordinates. Prescribe mod p³:
    c_i=1, c_j=−1−p−p², c_k=p, c_l=p².
The four residues sum to zero exactly, so CRT on c_0,c_1,c_2 followed by c_3=−c_0−c_1−c_2 realizes all four simultaneously. Choose the first three positive to guarantee all four nonzero; scaling by common denominators gives integral nonzero coefficients, hence smoothness in characteristic zero.

On the marked slice, substitute x_i=a u, x_j=b u. The new coefficient of u³ reduces modulo p to a³/w_i³−b³/w_j³, nonzero by choice of p. The other two coefficients have valuations 1 and 2; clearing denominators adds a uniform integer and hence does not affect distinctness modulo 3. For any nonzero p-adic triple the valuations of its nonzero terms are pairwise distinct modulo 3, so the smallest occurs only once. The terms cannot sum to zero. For a number field K/Q with 3∤[K:Q], at least one extension of p has local degree prime to three (sum of local degrees). Its ramification index is prime to three. The three valuations become e times their old residues mod3, still distinct, and hence the same local obstruction holds over K. Yet F(w)=Σ c_i=0.

The axis bank corresponds to four zero marks. For comparison, a small independent axis counterexample is (3,−9,2,4), whose sum is zero, with p=2 valuation pattern (0,0,1,2) and p=3 pattern (1,2,0,0). The general construction is stronger: any predeclared finite bank of moving coordinate-pair slopes is defeated by a suitable soluble diagonal surface. Even exact genus-one arithmetic applied to those slices cannot restore completeness.

## Exact replay

All six unordered pairs with slopes −1,0,1,2,1/2, plus four named zero axes, give 34 marks. The following standalone JS checks the supplied point and all 34 valuation obstructions; maximum selected prime 179, unnormalized coefficient digit lengths 212,209,206,204.

```js

const abs=x=>x<0n?-x:x, mod=(x,m)=>(x%m+m)%m;
const gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const inv=(a,m)=>{let [r,s,u,v]=[mod(a,m),m,1n,0n];while(s){let q=r/s;[r,s]=[s,r-q*s];[u,v]=[v,u-q*v]}if(r!==1n)throw Error("inverse");return mod(u,m)};
const prime=p=>{if(p<2n)return false;for(let d=2n;d*d<=p;d++)if(p%d===0n)return false;return true};
const w=[1n,10n,100n,1000n], bank=[];
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let [a,b] of [[-1n,1n],[0n,1n],[1n,1n],[2n,1n],[1n,2n]])bank.push({i,j,a,b});
for(let i=0;i<4;i++)bank.push({i,j:(i+1)%4,a:0n,b:1n});
let B=[0n,0n,0n],M=1n,p=3n;
for(let mark of bank){
 const {i,j,a,b}=mark, [k,l]=[0,1,2,3].filter(x=>x!==i&&x!==j);
 const delta=(a*w[j])**3n-(b*w[i])**3n;
 if(!delta)throw Error("witness on slice");
 do{p++}while(!prime(p)||w.reduce((z,x)=>z*x,1n)*b*delta%p===0n);
 mark.p=p; const q=p**3n,r=Array(4);r[i]=1n;r[k]=p;r[l]=p*p;r[j]=-1n-p-p*p;
 for(let h=0;h<3;h++)B[h]+=M*mod((r[h]-B[h])*inv(M,q),q);
 M*=q;
}
B=B.map(x=>x+M);B.push(-B.reduce((a,b)=>a+b,0n));
let D=w.reduce((a,b)=>a*b**3n,1n), A=B.map((b,i)=>b*D/w[i]**3n);
if(A.reduce((z,x,i)=>z+x*w[i]**3n,0n)!==0n)throw Error("witness");
const vp=(n,p)=>{if(n===0n)throw Error("zero");let v=0;while(n%p===0n){n/=p;v++}return v};
for(const {i,j,a,b,p} of bank){const [k,l]=[0,1,2,3].filter(x=>x!==i&&x!==j);
const vl=[vp(A[i]*a**3n+A[j]*b**3n,p),vp(A[k],p),vp(A[l],p)];
if(new Set(vl.map(v=>v%3)).size!==3)throw Error("valuation seam");}
console.log({marks:bank.length,lastPrime:String(p),coefficientDigits:A.map(x=>abs(x).toString().length),verified:true});

```

The marked-prime separation relates structurally to the archived [all-order three-prime trace obstruction](https://github.com/eliottcassidy2000/math/commit/120a5b03c6ab17899c5f4570480c7dbee087970c), [literal slope packing for three Collatz fault banks](https://github.com/eliottcassidy2000/math/commit/bcaec5a39970a2b7a4e812ec4c4c19757edd9003), and [zero guard versus actual chart height](https://github.com/eliottcassidy2000/math/commit/0769659f5987280b1aaa49ac789049d992c6ebda). The geometric seed obstruction is independent of the [bounded CM polar-slice positive gate](https://github.com/eliottcassidy2000/each-problem/commit/3722327bdd3ded3bb02b20431aa2dcbf4eb506b0). Scope: fixed coefficient-independent slopes only; no barrier to an adaptive PR search, and no disproof of the primitive recursive cubic algorithm.

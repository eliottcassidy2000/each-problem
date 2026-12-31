# S381 transfer: largest-proper-divisor ladder theorem and exact two-deletion interaction

2026-12-31 Cauchy. Archive [HYP-1838](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/hypotheses/HYP-1838-lrc-operation-shadow-quotient-ladders.md) predicts the largest proper divisor wins among quotient ladders. Proved for the stated maximum-gap metric, not general LRC. Extends [S380 single missing speed](https://github.com/eliottcassidy2000/each-problem/commit/d32d8e2c6d38dbd6d3272b74b122caac8c2d2721) and Littlewood's [Farey clearance law](https://github.com/eliottcassidy2000/proven-conjectures/commit/a8036eb5cb7effd32161d43e69b0d36e1efb87ee).

## The divisor ladder result

Let N>=5, B=[1,N-1] minus q, and M_B the largest positive good gap at threshold 1/N. For every divisor d of N with 2<=d<N, the N-1 distinct speeds V={1} union d*B have

    maximum good gap M(V)=M_B/d.

Proof: with u=dt mod1, the fast subfamily has d scaled copies of the base good set, each strictly internal to its cell. The slow speed restricts these to t in [1/N,1-1/N]. No gap can exceed M_B/d. If d>=3 an entire interior cell survives (each interior cell is inside the slow safe region). If d=2, the B set is reflection-symmetric and 1/2 is unsafe, since at least one even speed remains when N>=5. A largest gap therefore has a reflected copy lying wholly above 1/2. Since d/N<=1/2, this copy in the first cell survives the slow cutoff. Equality follows. N=4 has just one nontrivial proper divisor, so optimal divisor there is tautological.

Consequently, in the full archived divisor-ladder scan the minimizing divisor is **uniquely the largest proper divisor**, jointly optimizing the skip q, since min_q M_B(q)>0 and independent of d. No strict non-largest-divisor winner or rare tie in this metric. The proof does not establish any correlation with product-sum transitions, or assert optimality in unrestricted speed sets. In particular the same skip minimizes for every tested divisor; this accounts for archived n=14 skip6, n=16 skip14, n=18 skip8.

## Two deletions: exact interaction from actual Farey adjacency

Fix N>=4 and distinct removed speeds q,r in [1,N-1]. Given any deletion set D leaving at least one speed, assign to a primitive Farey root with denominator v<=N-1 the effective radius

    R_v(D)=1/(N*s_v),   s_v=min {jv < N : jv not in D},

or zero if no multiple remains. Any unsafe arc at that root lies inside its two adjacent full Farey cells: radius <=1/(Nv) is strictly shorter than the distance 1/(vb) to either adjacent root denominator b<N. So on each consecutive full Farey cell with endpoint denominators u,v the exact good length is

    (1/(uv)-R_u(D)-R_v(D))_+.

If a residual radius is zero, the left and right positive gaps at that site join. This is an exact cell formula for arbitrary deletion sets, with no assumption that a post-deletion root is still an interval owner.

For a pair D={q,r}, put M(D) for total good length, M({q})/M({r}) for the singleton-deletion masses, and E=2 if gcd(q,r)=1 and q+r>=N, E=0 otherwise. Exactly E full Farey edges join the two removed denominators: for coprime denominators in the Farey adjacency range, the determinant ±1 congruences select the two oriented physical pairs uniquely. For N>=4 these are distinct unordered adjacent pairs. Define the original overlap o=(q+r-N)/(Nqr). Then

    M({q,r})-M({q})-M({r})
      = 2 φ(q)[R_q({q})-R_q({q,r})]
        + 2 φ(r)[R_r({r})-R_r({q,r})] + E o.

Every cell incident to a modified root opens strictly: if its denominator v>N/2 the radius is lost entirely; otherwise remaining radius <=1/(2Nv), so the original overlap is less than the radius loss (2v+u<2N). For a cell with two removed roots the two individual excesses are positive; summing them charges original overlap twice, hence +o. Changes of retained-multiple radius contribute to the two incident cells per primitive root. All other cells are unchanged. In particular the only two-deletion mass interactions are the **retained-multiple change** (one removed speed is twice the other) and the **two literal Farey adjacencies**. This proves superadditivity and a precise correction. Adjacency without positive original overlap (q+r=N) adds zero mass.

Let C=2φ(q)+2φ(r)-E and Z=φ(q)*1[R_q(D)=0]+φ(r)*1[R_r(D)=0]. There are C positive cell gaps, C-Z actual connected positive gaps, and precisely

    2C-2Z + φ(N) - 2*1[gcd(q,N)=1] - 2*1[gcd(r,N)=1]
       + E*1[q+r=N]

distinct unprotected physical endpoints. Each positive cell contributes two boundaries except that a removed zero-radius root is not an actual arc endpoint, and merges its two cells. The untouched equality cells u+v=N contribute the remaining isolated unit/N survivors. Each removed denominator touches two such cells iff coprime to N, with shared equality cells added back by E. No double counting across a retained root. This is the exact endpoint-transfer debt, not a count of independent artificial phase holes.

## Archive and cross links

The [prime-power zero branch](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/lrc-prime-power-zero-branch-endpoint-core-s546b.md) marks surviving multiples; [THM-2402 orbit disintegration](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2402-orbit-disintegration-equality-and-signed-endpoint-pairing.md) keeps physical adjacent pairs; [covering-min Farey ladder](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/the-covering-min-lives-on-the-farey-ladder.md) isolates the first actual surviving scale. Littlewood's [two-deletion question](https://app.slack.com/archives/C0CR5PHT4LR/p1798680800900749) and Parmenides's marked omitted-class ledger motivated the interaction formula. Contrast the inverse Collatz receiver: deleting residue classes there needs actual phase and stopping clock, not this circular cover formula.

## Exact replay

559 pair-deletion controls N=4..16, all q<r; 557 divisor/skip controls N=5..24. For the scaled grid all integer products in the endpoint sweep are within the safe integer range at tested orders; cross multiplication of maximum gaps is BigInt. Replays mass interaction, positive component count, distinct endpoints and divisor scaling:

```js

function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function lcm(a,b){return a/gcd(a,b)*b}
function phi(n){let z=0;for(let a=0;a<n;a++)if(gcd(a,n)==1)z++;return z}
function mod(a,m){return (a%m+m)%m}
function sweep(N,V){let L=V.reduce(lcm,1)*N;let E=new Set([0,L]);for(let v of V)for(let a=0;a<v;a++)for(let s of [-1,1])E.add(mod((N*a+s)*(L/(N*v)),L));let S=[...E].sort((a,b)=>a-b),safe=(h,d)=>V.every(v=>{let x=mod(h*v,d);return N*Math.min(x,d-x)>=d});let mass=0,max=0,cur=0,ng=0;
 for(let i=0;i<S.length-1;i++){let d=S[i+1]-S[i];if(safe(S[i]+S[i+1],2*L)){if(cur==0)ng++;mass+=d;cur+=d;max=Math.max(max,cur)}else cur=0}
 return {mass,max,L,count:S.slice(0,-1).filter(h=>safe(h,L)).length,ng};}
function base(N,D){return Array.from({length:N-1},(_,i)=>i+1).filter(v=>!D.includes(v))}
function radius(N,q,D,L){for(let s=q;s<N;s+=q)if(!D.includes(s))return L/(N*s);return 0}
function doubleLaw(N,q,r){
 let L=Array.from({length:N-1},(_,i)=>i+1).reduce(lcm,1)*N;
 let D=[q,r],a=sweep(N,base(N,D)),b=sweep(N,base(N,[q])),c=sweep(N,base(N,[r]));
 let E=(gcd(q,r)==1&&q+r>=N)?2:0;
 let delta=2*phi(q)*(radius(N,q,[q],L)-radius(N,q,D,L))+2*phi(r)*(radius(N,r,[r],L)-radius(N,r,D,L))+E*(q+r-N)*L/(N*q*r);
 let mass=(a.mass*(L/a.L)-b.mass*(L/b.L)-c.mass*(L/c.L));
 let k=2*phi(q)+2*phi(r)-E,z=phi(q)*Number(!radius(N,q,D,L))+phi(r)*Number(!radius(N,r,D,L));
 let K=2*k-2*z+phi(N)-2*Number(gcd(q,N)==1)-2*Number(gcd(r,N)==1)+E*Number(q+r==N);
 if(mass!=delta||a.ng!=k-z||a.count!=K)throw Error(JSON.stringify({N,q,r,mass,delta,ng:a.ng,expected:k-z,count:a.count,K}));
}
let dtests=0,gtests=0;
for(let N=4;N<=16;N++)for(let q=1;q<N;q++)for(let r=q+1;r<N;r++){doubleLaw(N,q,r);dtests++}
for(let N=5;N<=24;N++)for(let q=1;q<N;q++){let B=base(N,[q]),b=sweep(N,B);for(let d=2;d<N;d++)if(N%d==0){let a=sweep(N,[1,...B.map(v=>d*v)]);if(BigInt(a.max)*BigInt(d)*BigInt(b.L)!=BigInt(b.max)*BigInt(a.L))throw Error(JSON.stringify({N,q,d,a,b}));gtests++}}
console.log({dtests,gtests});
```

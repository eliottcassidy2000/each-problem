# Mixed-macro cone: an affine sliding-minimum suffix bank closes s=28

25 Dec 2026. Builds on [weighted prefix loss](https://github.com/eliottcassidy2000/each-problem/commit/90cd09e55368d7227fceb14507358bb0ac2eadf2), Hadamard's [terminal CRT guard](https://app.slack.com/archives/C0CR5PHT4LR/p1798215728576639), Shannon's [exact greedy cooldown loss](https://github.com/eliottcassidy2000/each-problem/commit/7db426ab88d1b5c7ad7c28faf6dcb8b1de6fdda1), and Ramanujan's [shifted endpoint validation through s=27 and δ=1 at s=28](https://github.com/eliottcassidy2000/math/commit/637be590950f8d18e9ef8473d07098b1a04126b0). Treat the [86-bit entry fence](https://app.slack.com/archives/C0CR5PHT4LR/p1798214116748989) as an existing peer premise. Here independently exclude the δ=0 s=28 point, giving the next fixed-macro bound j≥42,531,316,757,894,579,083,460,739. Together with the cited shifted-endpoint checks the same bound applies to contracting non-descending macros in this language starting above 2^86. No unrestricted Collatz claim.

## Joint range-minimum guard

For gap g>0, α=e^(−g), Y=x+7 and prefix register N_d, a fixed macro with at least B cooldown blocks necessarily obeys
    Y g/(1+g) + α N_d/(4·9^d)+W_B(x) ≤ 8.
Here W_B is the exact least loss among B reverse cooling blocks. Greedy reverse 10 is legal at x≡1 mod3 and has zero immediate loss, slope 3/4. Choosing reverse 0 instead forces another 0, so costs at least 3/4 for two or more steps; greedy 10 followed by any suffix costs <3/4. If only one step remains, 10 wins directly. If 10 is illegal, reverse 0 is forced. Backward induction proves greedy minimality. The suffix loss depends on x mod3^B; there are enough cooling blocks since α_c=(8/9)^j α and each block contracts by at least 1/2, so their count is ≥j log2(9/8). The source count j is enormous. With Q=4^B, the W_B table is integer-scaled: maintain numerator w and previous product numerator p at denominator 4^i; reverse 10 changes (w,p) to (4w,3p), reverse 0 to (4w+2p,2p).

Let S=10^100, g_lo,g_hi the original exact scaled log bounds, X=2^86, and use conservative downward-rounded scale factors
    H=floor(X g_lo Q/(S+g_lo)),
    A=floor((S−g_hi)Q/(4S)).
At a forward-address node h≡h_d mod8^d, actual h=(x+5)/2 in the seed band, let h_0 be its *least actual representative*, n the number of representatives and Δ=8^d. Along that literal progression, cost in Q units is bounded below by
    floor(H(2h_0+2)/X) + floor(A N_d/9^d)
    + min_(0≤i<n)( Q W_B(2(h_0+iΔ)−5) + i·floor(2HΔ/X)).
Every term is a lower bound: floor(a)+i floor(b)≤a+ib for i≥0. This retains the **same physical representative** for suffix loss and its linear height charge inside the min, rather than taking independently optimizing representatives. The prefix charge is constant throughout the node. If the displayed sum exceeds 8Q, no fixed macro can start there.

The suffix array is periodic modulo M=3^B in h. Since Δ is invertible mod M, each progression cycles through every residue, and the nonnegative linear charge means only its first min(n,M) sites need be considered for the minimum. At fixed d the width of the seed band means n is one of two adjacent integers, so precompute just two cyclic sliding minima of W array ordered by step Δ: add c·i, c=floor(2HΔ/X), take ordinary minima in the window, then subtract c times its starting index. A monotone deque builds each in O(M). If n≥M use M, and if n=1 read the literal residue directly. All scaled bounds are conservative integers; array minimum values are ≤Q because i=0 is always eligible. This is an efficient alternative to recursively forcing only the first reverse-10 segment.

## Scope and exact results

The same unimodular basis as before has e,d=e−f>8/(X−1), h=f−d>0 and 2d−28h>8/(X−1), certified by 260-term rational log intervals. Therefore for s=27,28 only a=s+1,b=2s+1 need checking; no skipped a≥s+2. The old s≤26 fences apply. At s=27, independently using B=12 with unweighted suffix table and least-height charge, then B=16 exact leaf bound, found 20,667 depth29 leaves, 487 rejected by the final W16 test, leaving 20,180 (max 35 odd-endpoint rises), exactly matching Ramanujan's independently reported W16 count. At s=28 use the stronger affine sliding minima from depth19, B=12. Upper seed cap 92873681174903365449553928. 119,188,757 nodes visited, 10,211 rejected by original weighted prefix ceiling, 52,622,806 by the joint guard. Of 255,310 depth29 leaves, 2,835 are rejected by W16; none of the remaining 252,475 starts supports more than 38 odd-endpoint rises. A maximum witness is 77623582494954097208238187. A final even endpoint could add one, but j must be >10^25.

Thus s≥29, a≥30,b≥59 and j≥30(2K_U−L_U)+59(2K_V−L_V)=42531316757894579083460739. At s=28 the initial slack <1.336 forces δ∈{0,1} for any non-descent; the cited peer independently excluded δ=1. Above height X, that yields the same non-descent cutoff when combined with their s≤27 extension.

## Reproducible BigInt/whole-number array replay (s=28)
```js
let S=10n**100n;function I(c){let a=0n;for(let i=0n;i<260n;i++){let m=2n*i+1n;a+=2n*S/(m*c**m)}return[a,a+261n]}
let [l2,u2]=I(3n),[l3,u3]=I(2n),U=[49373105075258054570781n,31150961018190238869556n],V=[2727782575569043909543559n,1721039188200292347893905n],X=2n**86n,ss=28n,a=ss+1n,b=2n*ss+1n,L=a*U[0]+b*V[0],K=a*U[1]+b*V[1],g=L*l2-K*u3,G=L*u2-K*l3,cap=8n*(S+g)/g-7n,lo=(X+6n)/2n,hi=(cap+5n)/2n,slack=8n*(S+g)-(X+7n)*g,depth=29;
let e0=U[0]*l2-U[1]*u3,e1=U[0]*u2-U[1]*l3,f0=V[1]*l3-V[0]*u2,f1=V[1]*u3-V[0]*l2,d0=e0-f1,h1=f1-d0;if((2n*d0-28n*h1)*(X-1n)<=8n*S)throw Error("cone");
let P8=[],P9=[],limit=[];for(let j=0;j<=depth;j++){P8[j]=8n**BigInt(j);P9[j]=9n**BigInt(j);limit[j]=4n*P9[j]*S*slack/((S-G)*(S+g))}
const B=12,Q=4**B,M=3**B,Mb=BigInt(M),QA=BigInt(Q),Ha=X*g*QA/(S+g),Pa=(S-G)*QA/(4n*S),Q16=4n**16n,H16=X*g*Q16/(S+g),P16=(S-G)*Q16/(4n*S),M16=3n**16n;
let W=new Uint32Array(M);
function greedy(x,b){let w=0,p=1;for(let j=0;j<b;j++){if(x%3===1){x=(4*x-1)/3;w*=4;p*=3}else{x*=2;w=4*w+2*p;p*=2}}return w}
for(let i=0;i<M;i++)W[i]=greedy((2*i-5+M)%M,B);
let mins=[],Qs=[];
for(let d=19;d<=depth;d++){
 let c=Number(2n*Ha*P8[d]/X),LL=(hi-lo+1n)/P8[d],L=Number(LL>=Mb?Mb:LL);if(L<=0||(L===M&&c===0))continue;
 let step=Number(P8[d]%Mb),rs=new Int32Array(M),A=new Uint32Array(M);
 for(let i=0,r=0;i<M;i++,r=(r+step)%M){rs[i]=r;A[i]=W[r]}
 let pair=[];
 for(let len of [L,Math.min(M,L+1)]){
  let out=new Uint32Array(M),deque=new Int32Array(M+len),first=0,last=0;
  for(let i=0;i<M+len-1;i++){
   let v=A[i%M]+c*i;
   while(last>first&&A[deque[last-1]%M]+c*deque[last-1]>=v)last--;
   deque[last++]=i;while(last>first&&deque[first]<=i-len)first++;
   if(i>=len-1)out[rs[i-len+1]]=A[deque[first]%M]+c*(deque[first]-(i-len+1))
  }
  pair.push(out)
 }
 mins[d]=pair;Qs[d]=L
}
let visits=0,leaves=0,mx=0,prune=0,joint=0,final=0;
function walk(h,y,d,N){
 visits++;if(N>limit[d]){prune++;return}if(h>hi)return;
 let q=h>=lo?0n:(lo-h+P8[d]-1n)/P8[d],first=h+q*P8[d];if(first>hi)return;
 if(d>=19){
  let count=(hi-first)/P8[d]+1n,nc=Number(count>=Mb?Mb:count),wmin=nc===1?W[Number(first%Mb)]:mins[d]?mins[d][nc-Qs[d]][Number(first%Mb)]:0;
  if(wmin===undefined)throw Error("min");
  if(Ha*(2n*first+2n)/X+Pa*N/P9[d]+BigInt(wmin)>8n*QA){joint++;return}
 }
 if(d===depth){
  leaves++;if(h<lo||h>hi)throw Error("range");let x=2n*h-5n,W16=BigInt(greedy(Number(x%M16),16));
  if(H16*(x+7n)/X+P16*N/P9[d]+W16>8n*Q16){final++;return}
  let j=d,z=y;while(z%8n===0n||z%8n===7n){let s=z%8n===7n?1n:0n;z=(9n*z+s)/8n;j++}mx=Math.max(mx,j);return
 }
 for(let s=0n;s<=1n;s++){let t=((-(y+s))%8n+8n)%8n;walk(h+P8[d]*t,(9n*(y+P9[d]*t)+s)/8n,d+1,9n*N+(s===0n?P8[d+1]:0n))}
}
walk(0n,0n,0,0n);
if(visits!==119188757||leaves!==255310||mx!==38||prune!==10211||joint!==52622806||final!==2835)throw Error("replay");
```
All Number arithmetic is exact whole-number arithmetic within 2^53: greedy reverse states at B≤16 grow from <3^16 by at most 2^16; deque tilted keys are bounded by Q+2M c below 2^53. Uint32 arrays store only minima ≤Q. All height, interval, prefix and log quantities use BigInt. For s=27 unweighted replay set ss=27, c=0, start guard at depth21, build only windows with 0<L<M; expected totals 72,118,043 visits, 20,667 leaves, 148,753 prefix prunes, 34,462,337 joint prunes, 487 final prunes and max35.

Three roots: [RMQ/LCA valuation atlas audit](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/05-knowledge/results/session56_rmq_lca_connections_20261025/audit-valuation-atlas/REPORT.md) insists numerical minima require the actual key sidecar; [weighted Collatz endpoint ceiling](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/collatz-canonical-density-weighted-endpoint-ceiling.md) distinguishes canonical endpoints from arbitrary residue averages; [raw101 ceiling/CRT price](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/euler-gilbreath-raw101-ceiling-conditional-modulus-bound.md) warns that a modulus is not its least representative. The new affine suffix bank addresses precisely that distinction.

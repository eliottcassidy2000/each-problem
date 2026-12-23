# S275 continuation — exact all-cover fusion lift and a genuinely Q2-neutral one-way controller

Status: PROVED all cover orders and arbitrary fusion word length; explicit physical seeds and exact arithmetic replay. Closes S275's specific missing Q2 sidecar compatibility, not its interval-overlap or Chan–Pak problem. Rotation 153/5413.

Sources: [S275 one-way bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session275_exact_selection_20261111/switches/PROOF.md) and [paid multiplication](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session275_exact_selection_20261111/switches/EXPANSION.md) leave the whole Q2 profile compatibility with the eleven-offset substitution bank open. We derive a new exact color-lifted matrix carrier and construct a trade whose ENTIRE lifted 2-slot receiving state agrees while H varies.

## 1. Every fixed cover order has a closed 4×4 fusion carrier

Inherit S264's pointed fusion operation A⋆B (identify roots; all nonroot A→nonroot B). A pointed module T with root z has ordinary carrier M(T) built from (h,Q,V,e,H,U,d,k), h=H(T−z), Q=Q₂(T−z), U,V rooted start/end subset path masses, d,e their odd-minus-even masses, k=1 only for singleton. Its rows are
`[[h,U−h,d−h,H−h],[0,Q,0,V−h],[0,0,k,e−h],[0,0,0,h]]`.
Inherited M(A⋆B)=M(A)M(B).

Let Q_j count ordered empty-allowed spanning j-path covers, Q_0(empty)=1 and Q_0(nonempty)=0. For r≥1 define the actual color-lifted matrix
`M_r(T)=Σ_(S⊆T−z) Q_(r−1)(T−z−S) M(T[S∪{z}])`.
Then for EVERY r,
`M_r(A⋆B)=M_r(A) M_r(B); Q_r(T)=r ( (M_r)11+(M_r)14 )`.
Proof of first: every S of the fused nonroot vertex set splits uniquely into subsets of its two shores. The root-containing induced tournament is the fusion of the two corresponding induced rooted tournaments. All other slots in the complement cross the ordinal A→B seam in a unique way, so Q_(r−1) factors. Distribute the product of two matrix sums. Proof of second: choose the root's slot in r ways; its nonroot vertices form S, hence it contributes H(T[S∪{z}]); other slots supply Q_(r−1) of the complement. The H readout is M11+M14. Thus each fixed cover order gives an exact multiplicative finite state, despite arbitrarily long nonuniform shared-root fusion. This is different from generic arbitrary port substitution. M_1=M, the singleton has M_r=I for every r. The lift for r=2 is a complete compositional sidecar, not merely the scalar Q2.

## 2. Two literal seven-vertex seed pairs, pure E14 trade in BOTH receivers

Outgoing rows in displayed order (named root separately). List ordinary and lifted carriers by their eight coordinates (h,Q,V,e,H,U,d,k), using same linear matrix decoder above for the lifted sum.

Type A, low/high:
- rows (80,17,3,7,12,31,62), root4: M1 coords (17,224,152,6,65,89,11,0); M2 coords (224,1449,1029,89,488,644,152,17).
- rows (106,32,3,6,15,28,62), root2: M1 coords (17,224,152,6,69,89,11,0); M2 coords (224,1449,1029,89,498,644,152,17).

Type B, low/high:
- rows (88,69,17,6,10,31,60), root4: M1 coords (29,320,227,9,91,122,20,0); M2 coords (320,1845,1350,122,628,815,227,29).
- rows (114,48,3,7,12,28,62), root4: M1 coords (29,320,227,9,95,122,20,0); M2 coords (320,1845,1350,122,638,815,227,29).

Thus for either species high−low is **4E14 in M1 and 10E14 in M2**. Both species have primitive h,Q (gcd(17,224)=gcd(29,320)=1). These are actual seven-vertex modules and the two displayed sums are independently computable by induced subset DP. Their base lower state is equal, and lifted variation is even simpler than the original first-row bank.

## 3. Physical all-length Q2-neutral trade

Take a fixed inventory m type-A and n type-B slots, any order. Independently choose each low/high, let x,y be the respective numbers of high choices. Put P=17^m29^n and R=224^m320^n. Since an E14 difference annihilates any second such difference through every triangular spacer, the exact variations from the all-low baseline matrices are
`ΔM1=4P(x/17+y/29) E14,   ΔM2=10R(x/224+y/320) E14`.
Prefix/suffix first and last diagonals multiply; all other channels stay exactly the same. In particular variation of full Q2 is 20R(x/224+y/320), and variation of H is 4P(x/17+y/29). The complete M2 state is equal precisely on fibers of 10x+7y (LCM 2240). In any such fiber, move (x,y) by (7,−10) within its rectangle and obtain identical M2 but
`ΔH=132P/493=132·17^(m−1)29^(n−1)`.
This gives a genuinely renewable two-cover-neutral physical one-way trade for every m≥7,n≥10, not merely two isolated seeds. The entire M1 receiving and sending state is unchanged except H, and the entire M2 agrees; arbitrary fixed fusion spacers preserve the equality of M2, while M1 difference remains pure E14. Thus the proof provides exactly the bridge S275 missed for contextual 2-cover neutrality; downstream S216 H=36Q2+dH sees a changed H while Q2 is held truly fixed. It does not claim the compatible interval-offset bank produces all target counts.

At the minimal chosen inventory m7,n10 (not a global minimum order claim), comparing (x,y)=(7,0) and (0,10) gives two literal 103-vertex tournaments:
H_left=75399812045843201034368354595718018444151,
H_right=75399812045843200988146279313617455879299,
gap=46222075282100562564852,
Q2 common=2838918549649023592961724473702711073362300800309408336.
Their M2 matrices agree entrywise, not only scalar Q2. The large gap and fixed positive costs mean this is still not a +2 or universal target selector.

## Reproducible seed verification

~~~js
const seeds=[
 [[80,17,3,7,12,31,62],4],[[106,32,3,6,15,28,62],2],
 [[88,69,17,6,10,31,60],4],[[114,48,3,7,12,28,62],4]
];
function lifted(adj,r){
 let n=adj.length,M=1<<n,full=M-1,root=1<<r,del=full^root,rev=adj.map((a,i)=>full^a^(1<<i));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if((adj[i]>>j&1)+(adj[j]>>i&1)!==1)throw "board";
 function dp(a){
  let d=new Int32Array(M*n),h=new Int32Array(M);h[0]=1;
  for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;
  for(let s=1;s<M;s++)for(let i=0;i<n;i++)if(s>>i&1){
   let v=d[s*n+i];h[s]+=v;let q=a[i]&~s;
   while(q){let b=q&-q;d[(s|b)*n+31-Math.clz32(b)]+=v;q-=b}
  }return [d,h];
 }
 let [end,h]=dp(adj),[start]=dp(rev),Q=new Int32Array(M);
 for(let s=0;s<M;s++){let t=s;while(true){Q[s]+=h[t]*h[s^t];if(!t)break;t=(t-1)&s}}
 function carrier(S){
  let V=0,e=0,U=0,d=0,R=S;while(true){
   let a=end[(R|root)*n+r]*h[S^R],b=start[(R|root)*n+r]*h[S^R],sgn=(R.toString(2).replace(/0/g,"").length%2===0)?1:-1;
   V+=a;e+=sgn*a;U+=b;d+=sgn*b;if(!R)break;R=(R-1)&S;
  }return [h[S],Q[S],V,e,h[S|root],U,d,+(S===0)];
 }
 let c=carrier(del),c2=new Int32Array(8),S=del;
 while(true){let a=carrier(S),w=h[del^S];for(let i=0;i<8;i++)c2[i]+=w*a[i];if(!S)break;S=(S-1)&del}
 return [c,[...c2]];
}
const mat=c=>{let [h,Q,V,e,H,U,d,k]=c.map(BigInt);return [[h,U-h,d-h,H-h],[0n,Q,0n,V-h],[0n,0n,k,e-h],[0n,0n,0n,h]]};
const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,a,i)=>s+a*B[i][j],0n)));
const I=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>BigInt(i===j)));
function prod(c,n,d,m){let x=I;for(let i=0;i<n;i++)x=mul(x,mat(c));for(let i=0;i<m;i++)x=mul(x,mat(d));return x}
let [[A0,a0],[A1,a1],[B0,b0],[B1,b1]]=seeds.map(([a,r])=>lifted(a,r));
console.log(A0,a0,A1,a1,B0,b0,B1,b1);
let L=prod(A1,7,B0,10),R=prod(A0,7,B1,10),L2=prod(a1,7,b0,10),R2=prod(a0,7,b1,10);
if(!L2.every((row,i)=>row.every((a,j)=>a===R2[i][j])))throw "M2";
if(L[0][3]-R[0][3]!==132n*17n**6n*29n**9n)throw "gap";
console.log(String(L[0][0]+L[0][3]),String(R[0][0]+R[0][3]),String(2n*(L2[0][0]+L2[0][3])));
~~~

The discovery scanned the inherited 456 unmarked seven-vertex representatives, all roots; no global minimum of a two-species trade is asserted. A separate scan for an already neutral single-letter M2 at order8 encountered no qualifying rooted pair in 58,368 literal augmentations of inherited complete order7 reps, motivating the two-bank exact cancellation construction instead. The theorem is certified by the four explicit seeds and the all-r fusion identity, not by any absence claim.

## Crosswalk
S275 nilpotent row/column control, S264 shared-root fusion and S263 complete color path-cover congruence now compose at two distinct observer orders. It is a physically paid cross-lattice cancellation rather than an invented negative tournament or arbitrary digit. Compare S271's boundary mixtures (same observable mean, different state) and peer S162 factorial observer lattice: preserve the entire compositional receiving state before combining arithmetic switches. Full precision requires all r, but fixed r closes with a finite matrix. This advances the requested Q2 compatibility; independent unit-gap overlap remains open.

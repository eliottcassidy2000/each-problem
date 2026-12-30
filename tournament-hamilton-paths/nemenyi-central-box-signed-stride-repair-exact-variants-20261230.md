# Signed stride repairs of a complete central box: exact minimum radius and two/three-variant cutoff

Dec 30 2026. Extends Weil's [complete box hole law](https://github.com/eliottcassidy2000/each-problem/commit/f83e06156effcf05f09c3bce79ee6c5435b16494) and the pinned [central fusion proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session282_chanpak_20261112/central/PROOF.md). All statements are arithmetic conditional on independent physical banks carrying the named deletion counts, continuing interface and available signed shift variants. They do not assert those variants exist in tournaments, and specifically do not solve unrestricted Chan–Pak.

Let h_j>1 pairwise coprime, D=product h_j, w_j=D/h_j, and A=sum_j w_j[0,m_j], where every m_j>=h_j-1. S=sum w_j m_j. Fix i and suppose a separate physical bank can add offsets w_i t with integer t from a signed set T. Aim to cover the OLD hull [0,S], not the enlarged hull; the latter always has its own lower semigroup gaps.

## All fibers of the stride w_i are intervals

For residue r mod w_i, every j != i has a unique canonical digit r_j in [0,h_j-1], determined by CRT. Set a_r=sum_{j!=i} w_j r_j, q_j=floor((m_j-r_j)/h_j). Then
 A intersect (r+w_i Z) = a_r+w_i[0,L_r-1],
 L_r=m_i+1+h_i sum_{j!=i} q_j.
Indeed the other digits have independent carry sums 0..sum q_j and each contributes D=w_i h_i per carry. Since m_i+1>=h_i, the consecutive intervals overlap or touch. This is a different fiber from the earlier modulus D: it consumes the i-th digit interval to join the carries in the other slots.

In coordinates relative to a_r the desired old hull on this residue reads
 [-l_r,L_r-1+u_r], l_r=floor(a_r/w_i), u_r=floor((S-r)/w_i) - (a_r-r)/w_i -(L_r-1).
Both are nonnegative. Reflection A=S-A swaps the lower and upper deficiencies. Since all residues are present,
  max l_r=max u_r=k_i=floor(sum_{j!=i} w_j(h_j-1)/w_i)
                 =(number_of_banks-1)h_i-ceil(h_i sum_{j!=i}1/h_j).
The maximizing canonical digits are r_j=h_j-1. Thus the exact minimum symmetric signed radius for T=[-k,k] is k_i, regardless of further enlargement of the complete digits. Necessity follows from the earliest point of the most deficient residue: no shift >-k_i reaches it. Sufficiency holds because each residue interval extends to both required endpoints.

## Exact count of sparse signed variants in aligned boxes

Assume for all j!=i, m_j+1 is a multiple of h_j. Then q_j is constant as r_j varies, so every L_r=L. The same translated local interval union U_T=union_{t∈T}[t,t+L-1] serves every named residue, and each target interval contains [0,L-1]. Therefore covering the old hull is equivalent EXACTLY to
  [-k_i,L-1+k_i] ⊆ U_T.
Each shift supplies only L sites; the necessary number of distinct signed variants is ceil((L+2k_i)/L)=1+ceil(2k_i/L). It is sufficient: put shifts in increasing order from -k_i to +k_i, with each step at most L (when k_i=0 one shift suffices). The minimum maximum absolute offset is still k_i. If symmetry and a zero offset are required, the minimum odd cardinality is 1+2ceil(k_i/L), by taking at least ceil(k_i/L) positive shifts to span k_i without gaps and reflecting. The unsigned exterior holes are not removed from the enlarged hull: the claim is the exact old-hull rescue.

For unaligned boxes the exact fiber intervals above still apply, and 1+ceil(2k_i/min L_r) is a sufficient bound. In particular two shifts ±k_i work iff min L_r>=2k_i when k_i>0: any covering pair has extremes <=-k_i, >=k_i; on a shortest original interval each shifted interval covers at most max(L_r-k_i,0) of its original sites. If L_r<2k_i the two cannot cover even that original interval. For complete two-bank boxes, k_i<h_i<=min L_r, so three shifts {-k_i,0,k_i} ALWAYS suffice (conditional on that independent physical signed bank).

### The 15/169 central example

Choose i with h_i=15, w_i=169. Then k_i=floor(15*168/169)=14. When the hypothetical complete other bank m_j=168 and m_i=14, L=15, so exactly three variants suffice and are necessary: offsets -2366,0,+2366. If m_i is enlarged to 27, L=28, then exactly two variants suffice: -2366,+2366 (a third necessary only if zero is insisted upon). Choosing the opposite stride 15 gives k=157, much larger. The original actual incomplete m=(1,1) bank does not meet the full-residue hypothesis. These are explicit new target budgets for a physical cancellation construction, not permission to assume the receiver can be changed.

## General contiguous unit correction

For any finite independent box sum of sorted positive strides u_1<...<u_s with multiplicities m_j>=1, the largest difference between successive distinct outputs is exactly max(u_1, max_{j>1}(u_j-sum_{k<j} m_k u_k)). Induction on the union of translated previous boxes gives the upper bound. The gap before the first nonzero u_1, and any positive gap between the previous span and the next stride, cannot be healed by subsequent larger strides, giving sharpness. For complete pairwise coprime deletion-digit boxes, choose smallest w_j and note its width m_j w_j>=D-w_j>=w_k (since h_j>=2 and w_k<=D/2). Thus max gap is w_min, and a contiguous unit-offset correction of width w_min-1 fills the entire enlarged hull. Any normalized auxiliary support yielding full enlarged hull contains its first w_min consecutive sites, so at least w_min alternatives are necessary; equality uniquely gives that unit interval. Signed shifts on a coarse stride instead repair the OLD hull with three or even two variants.

## Replay

369 cases on three pairwise-coprime odd h's between 3 and 15, complete digit widths from h-1 through h+1, checked every w_i fiber was contiguous and the maximum lower/upper deficit matched k_i exactly. The proof, not the finite count, handles arbitrary orders. JS:
```js
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
function support(H,m){let D=H.reduce((s,x)=>s*x,1),W=H.map(x=>D/x);let A=new Set([0]);for(let i=0;i<H.length;i++){let B=new Set;for(let a of A)for(let d=0;d<=m[i];d++)B.add(a+W[i]*d);A=B}return [A,W,D]}
let cases=0;
for(let a=3;a<=11;a+=2)for(let b=a+2;b<=15;b+=2)if(gcd(a,b)==1)for(let c=3;c<=11;c+=2)if(gcd(a,c)==1&&gcd(b,c)==1)for(let t=0;t<3;t++){let H=[a,b,c],m=H.map((h,i)=>h-1+(t+i)%3);const[A,W,D]=support(H,m),S=m.reduce((s,v,i)=>s+v*W[i],0);
for(let i=0;i<H.length;i++){const wi=W[i],P=new Map;for(let z of A){let r=z%wi,k=(z-r)/wi;let a=P.get(r)??[];a.push(k);P.set(r,a)}let actual=0;for(let r=0;r<wi;r++){let ar=P.get(r).sort((a,b)=>a-b);if(ar.some((x,j)=>j>0&&x!==ar[j-1]+1))throw Error("hole");actual=Math.max(actual,ar[0],Math.floor((S-r)/wi)-ar.at(-1));}let expected=Math.floor(H.reduce((s,h,j)=>s+(i===j?0:W[j]*(h-1)),0)/wi);if(expected!==actual)throw Error("budget");cases++}}
if(cases!==369)throw Error("census");
```

Three old bridges: [faithful Fermat prime ownership](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5103-faithful-fermat-path-count-arithmetic-and-sharp-coprime-bank-cost.md), [signed receiver compression](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session282_chanpak_20261112/compression/PROOF.md), [fixed-short supply](https://github.com/eliottcassidy2000/math/blob/d04e2df7303383763f10870c42d265967b770203/05-knowledge/results/chanpak_vitali_short_fiber_capacity_20261209.md). The exact inequality is a finite one-dimensional covering-radius law retaining the baseline, akin to [physical modulus-three representatives](https://github.com/eliottcassidy2000/each-problem/commit/dfeeace866e79477bcd21890b3a62b5e5e1540be), not a proof that an arithmetic repair has a physical tournament realization.

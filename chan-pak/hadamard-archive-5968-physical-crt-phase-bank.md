# S5968 — physical 3×5 phase bank and fixed-order modular saturation

[Source: cross-order Vitali band](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_vitali_cross_order_band_20261209/README.md). The missing physical ingredient was a pair of coprime matched banks with more than two points. The following gives a complete residue rectangle, not just coprime weights, and combines it with the [S5966 mixed-modulus controller](../chan-pak/hadamard-archive-5966-linear-mixed-modulus-prefix-controller.md). It gives all odd residues at each sufficiently large **specified order**. It does not give exact prescribed integers.

## 1. Literal complete residue banks

Use the source's lexicographic reversed-arc mask on the deletion, and apex out-mask. For the left bank deletion order six, the pairs (2,27), (11,27), (5,19) give H=41,45,49 and identical (K,Q,E)=(3,69,3). All are strong.

For the second bank put the four-vertex deletion of mask 4 (H=5) between l and 7−l singleton vertices, all in increasing ordered join. The seven singleton contacts use mask 53, from leftmost bit zero; core contacts use mask u. These five boards have order 12.

| l | u | H |
|---:|---:|---:|
|0|13|1601|
|1|2|1625|
|2|13|1577|
|3|2|1673|
|5|2|1869|

Every board is strong, with common (K,Q,E)=(5,2739,5). Independent subset DP checks all eight boards. A search over singleton flanks, through seven slots, found the full five-phase bank at seven (8,960 tested settings across all depths, using the fixed core and excluding impossible outer contacts; maximum distinct phases at each depth 1,2,2,3,4,4,4,5). No claim of global minimality.

The left H values exhaust odd residues mod 6; the right H values exhaust odd residues mod 10. Converse the second bank and identify the two apices, putting the exclusive left vertices before the exclusive right vertices. The source's [ordered-apex law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_cube_two_ended_seam_20261209/README.md) gives

H = 5 H_i + 3 H_j − 15 + 66·2734.

Thus the 15 order-18 boards have counts
185365,185385,185405,185437,185457,185477,185509,185529,185549,185653,185673,185693,186241,186261,186281.
Their odd residues mod 30 are all different. Each board is strong because both sides reach the shared vertex and are reached from it. More generally CRT says independent matched banks for coprime K1,K2 give all odd residues mod 2K1K2 iff their own H values exhaust odd residues mod 2K1 and 2K2. Necessity follows by reducing the weighted sum modulo each K; sufficiency is CRT. The weights are actual counts, not artificial intervals.

## 2. Fixed-order all-modulus extension

Apply a common string w of k right-attachment digits to the first bank, always with first and last bit 1. Write A for its binary integer, and C for the pair tariff from S5966: C(2t)=C(t), C(2t+1)=C(t)+t+[t odd]. The source recurrence yields exactly

Q'=2^k·69−3A, E'=3,
H_i'=H_i+69A−3C(A)−3.

Indeed the digit at a prefix t contributes d(2^j Q−Kt−K[t odd]), except the first digit sees the original E=K, which costs the extra 3. Last bit 1 ensures all new singleton vertices can reach the original strong core through the last vertex and are reached from it. Joining with the unchanged converse bank now gives

H_ij(w)=5 H_i +3 H_j−30 +345 A−15 C(A)+(69·2^k−3A−3)2734.

For arbitrary modulus m0 take M=lcm(m0,60)=2^r m with r≥2 and m odd. Let W be the uniform width of the controller in S5966. For every k≥W+2 choose a fixed prefix of width k−W−1 beginning in 1. For a desired even D mod M, append its controller suffix, producing t≡0 mod M and C(t)≡D. Append one terminal 1: A=2t+1≡1 mod M, C(A)≡D. The length is k independent of D. Consequently the H values modulo M are the 15 different phase representatives
5 H_i+3 H_j−30+345+(69·2^k−6)2734
shifted by −15D. Choose i,j to match the target odd residue mod 30, then solve for even D mod M. Since M is a multiple of 30, this is possible for every odd target. This proves modular saturation at every order n≥20+W, not merely along an unbounded order subsequence. One length variable and a selected finite bank suffice; no need to vary a second flank to fix mod 5. No claim that W is optimal, nor that the least representative lies in any desired height window (the essential Chan–Pak step).

Small exact replay: enumerate all words of length k with both ends 1 and the 15 seed pairs, k=2..12. For modulus 120 the numbers of odd residues reached are 15,30,42,51,60,60,60,60,60,60,60. Thus k=6 (order 24) already saturates this modulus in this family; 30,705 direct formula checks.

## 3. Exact alignment refinement of the Vitali test

For half-offset sets A⊂[0,U], B⊂[0,V] with coprime positive weights a,b, fix target t. Choose x0 in [0,b−1] with ax0≡t mod b and y0=(t−ax0)/b. The actual simultaneous representations are indexed by integers j in

[max(0,ceil((y0−V)/a)), min(floor((U−x0)/b),floor(y0/a))].

Let J be this interval and convert missing x or y sites on these two named progressions to their j-indices. Coverage is exactly J minus the union of these missing-index sets being nonempty. Against arbitrary D total deletions, a point is universally covered iff |J|≥D+1; every candidate uses a distinct x and distinct y, so eliminating them all needs exactly |J| deletions. This sharpens the uniform source guard to phase-by-phase exact test. Splitting defects by residue and retaining coincidences instead of adding them corresponds to the previous archive's signed microcell (Euclid/Klein's double-period compiler), S5965 voltage polynomial rather than its evaluations, and S5967's marked activation split. Complete residues do not make a full interval: the above physical 15 counts span 916 with large holes. The remaining route is access to physical in-phase quotient intervals, not another modular sieve.

## Replay

The following JS implements independent DP of the literal eight witnesses and the small modular test. Mask 4 on the four-core reverses (0,3).

```js
function board(n,m,u){
 let o=Array(n+1).fill(0);for(let i=0,k=0;i<n;i++)for(let j=i+1;j<n;j++,k++)if(m>>k&1)o[j]|=1<<i;else o[i]|=1<<j;
 for(let i=0;i<n;i++)if(u>>i&1)o[n]|=1<<i;else o[i]|=1<<n;return o;
}
function flank(l,u){
 let n=11,o=Array(n+1).fill(0);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(i===l&&j===l+3)o[j]|=1<<i;else o[i]|=1<<j;
 for(let i=0;i<n;i++){let b=i<l?53>>i&1:i<l+4?u>>(i-l)&1:53>>(i-4)&1;if(b)o[n]|=1<<i;else o[i]|=1<<n}return o;
}
function profile(o){
 let n=o.length,F=(1<<n)-1,D=F>>1,a=n-1,N=F+1,c=new Float64Array(N),e=new Float64Array(N*n),z=new Float64Array(N*n);c[0]=1;
 for(let i=0;i<n;i++)e[(1<<i)*n+i]=z[(1<<i)*n+i]=1;
 for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(s>>i&1){let t=s^(1<<i);for(let j=0;j<n;j++)if(t>>j&1){if(o[j]>>i&1)e[s*n+i]+=e[t*n+j];if(o[i]>>j&1)z[s*n+i]+=z[t*n+j]}c[s]+=e[s*n+i]}
 let Q=0;for(let s=D;;s=(s-1)&D){Q+=c[D^s]*z[(s|1<<a)*n+a];if(!s)break}
 for(let i=0;i<n;i++){let s=1<<i,t;do{t=s;for(let j=0;j<n;j++)if(s>>j&1)s|=o[j]}while(s!==t);if(s!==F)throw Error("not strong")}
 return [c[F],c[D],Q,e[F*n+a]];
}
let L=[2,11,5].map((m,i)=>profile(board(6,m,[27,27,19][i])));
let R=[[0,13],[1,2],[2,13],[3,2],[5,2]].map(([l,u])=>profile(flank(l,u)));
console.log(L,R);
for(let k=2;k<=12;k++){let S=new Set();for(let t=0;t<2**(k-2);t++){
 let w="1"+(k===2?"":t.toString(2).padStart(k-2,"0"))+"1",A=0,C=0;
 for(let c of w){let d=+c;C+=d*(A+A%2);A=2*A+d}
 for(let [h] of L)for(let [j] of R){let H=5*h+3*j-30+345*A-15*C+(69*2**k-3*A-3)*2734;S.add(H%120)}
 }console.log(k,S.size)}
```

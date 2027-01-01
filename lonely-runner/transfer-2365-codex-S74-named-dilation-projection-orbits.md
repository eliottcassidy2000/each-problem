# Transfer 2365 — exact named phase-dilation projection and all-height width-15 seed orbits

Historical [Codex June21 S74](https://github.com/eliottcassidy2000/math/commit/874c6213bfb18f1f536b83a63ec1ad17e4227891), actual [HYP-2770 affine gap-word obligation](https://github.com/eliottcassidy2000/math/blob/874c6213bfb18f1f536b83a63ec1ad17e4227891/05-knowledge/hypotheses/HYP-2770-lrc14-affine-cjj-gapword-relation-quotient.md). The archived 528 full-residue k8 seeds all share affine residue data, yet their physical sector laws differ. The following exact resampling projection explains a new all-height family extending the finite seed result, without assuming arbitrary wide clocks have a product law.

## 1. Exact dilation on individually named coordinates
Fix p≥2 and distinct nonnegative integer clocks E, anchored at 0. For x uniform on [0,1), let the named coordinate of clock c be Y_c(x)=floor(p{cx}). For positive c in E, let D be any common denominator of the other coordinates' walls, for example p times lcm of the other positive clocks (empty lcm=1). Multiply c by an integer m≥1 satisfying
```
(m−1)c ≡ 0 mod D.
```
Denote by P the joint named law before multiplication and by U_i the stochastic operation replacing just coordinate i by an independent uniform p-sector label while retaining the full joint distribution of the others. Then the joint law after this multiplication is exactly
```
P' = (1/m)P + (1−1/m) U_i P.
```
Proof: on a cell [a/D,b/D] the other coordinates are constant. The original c phase starts at ca/D mod 1 and sweeps c(b−a)/D turns; the multiplied phase starts at the same residue and has this length plus the integer (m−1)c(b−a)/D. Each full turn contributes uniform sectors; the remaining original arc has exactly the original conditional law. Divide by the multiplied arc length, then average cells. This is a literal operation on the joint named law, not a decorrelation estimate, and does not require asymptotic averaging. It incorporates the independent-coordinate contraction mechanism suggested in the recent physical-sector discussion and was independently audited.

The U_i are commuting idempotent projections. Consequently any finite sequence of admissible multiplications has law
```
Π_i [a_i I+(1−a_i)U_i] P,
a_i = product of 1/m over multiplications of coordinate i.
```
Expansion is a convex combination of the 2^k laws obtained by choosing a retained subset of the k positive clocks and independently uniform-resampling the other labels. The admissibility congruence must be checked against the **current** other clocks at each step; the algebra of the resulting projections commutes even if the physical admissibility tests are order dependent. To preserve literal residues modulo p, impose additionally m≡1 mod p. Arbitrarily large admissible m always exist, hence all projection vertices are physically approximable along such multiplications. If m>1, (m−1)c≥D puts the new positive clock beyond all the other positive clocks (D≥p·maxother). This preserves distinctness. Common dilation of the entire row by any positive integer also preserves the original named law exactly (Haar reparameterization); arbitrary translations are not used as a symmetry here.

## 2. Full width-15 seed-orbit theorem at p=7
Let initial seed E have 8..12 sites including 0, contained in [0,15]. Every row obtained by any finite sequence of these individually admissible multiplications, even without imposing residue preservation, satisfies the following upper bounds on physical full sector cover:
```
k=8: 481/1470
k=9: 2447/5880
k=10: 8899/17640
k=11: 3419/5880
k=12: 11381/17640.
```
For k=8 equality occurs exactly on the AP and its common dilation orbit within this family: no effective individual multiplication of a seed can give equality. More precisely without common dilation the only equal seeds are {0,...,7} and 2{0,...,7}. For k9..12 these maxima are all strictly below the archived cap_k. This is an all-height theorem for the specified **congruence-controlled orbits of bounded seeds**, not for arbitrary rows.

Proof: it suffices to evaluate every projection vertex. For retained anchored set B and r resampled positive coordinates, if T is the number of empty inner sectors of the original B then the conditional probability of all these colors getting hit is
```
g_r(T)=7^(−r) Σ_{j=0}^T (−1)^j binom(T,j)(7−j)^r.
```
So the exact vertex mass is Σ_t p_t(B)g_r(t). This is a one-variable depth law, not an assumption that different retained labels are independent.

On the common exact grid D0=7·lcm(1,...,15)=2522520 there are 504 slow cells; store every retained-subset histogram using the OR of its retained labels. One can compute all 2^15 masks per cell using the lowest-bit recurrence. For k=n+1, n=7,...,11, the retained subset can be ANY subset of 1..15 of size≤n: since n≤15, it can always be extended to a seed. Hence it suffices to check Σ_{n=7}^{11}Σ_{j=0}^n binom(15,j)=130046 distinct (retained subset, random count) states, not to enumerate all entire dilation histories. Each integral is a fraction with numerator Σ_t tick_count(B,t) Σ_j(−1)^j binom(t,j)(7−j)^r and denominator D0·7^r.

The exact per-k maximum over vertices by resampling count r is:
| k | r=0 maximum | maximum among r≥1 | retained seed attaining r=0 |
|---:|---:|---:|---|
| 8 | 481/1470 | 289/1470 | 0,1,2,3,4,5,6,7 |
| 9 | 2447/5880 | 621/1715 | 0,1,2,3,4,5,6,7,8 |
| 10 | 8899/17640 | 1229/2744 | 0,1,2,3,4,5,6,7,8,9 |
| 11 | 3419/5880 | 65599/123480 | 0,1,2,3,4,5,6,7,8,9,10 |
| 12 | 11381/17640 | 14873/24696 | 0,1,2,3,4,5,6,7,8,9,10,12 |

The full r tables (from r=0 to n) are:
- k=8: 481/1470, 289/1470, 863/10290, 123/2401, 572/16807, 3180/117649, 2880/117649, 2880/117649.
- k=9: 2447/5880, 621/1715, 1268/5145, 1973/14406, 9757/100842, 8520/117649, 7260/117649, 47520/823543, 47520/823543.
- k=10: 8899/17640, 1229/2744, 14368/36015, 21409/72030, 1879/9604, 17845/117649, 14500/117649, 90600/823543, 86400/823543, 86400/823543.
- k=11: 3419/5880, 65599/123480, 46167/96040, 36752/84035, 87932/252105, 121367/470596, 150511/705894, 21576/117649, 973440/5764801, 6581520/40353607, 6581520/40353607.
- k=12: 11381/17640, 14873/24696, 68977/123480, 69177/134456, 841762/1764735, 1414969/3529470, 151359/470596, 229469/823543, 1437396/5764801, 9462780/40353607, 9218880/40353607, 9218880/40353607.

Primary checks also explicitly enumerated all 6,435 initial k8 seeds ×128 projection vertices (823,680 comparisons). Only the two unprojected APs equal the maximum; all projections with even a single random coordinate are strictly smaller. Independently, all 528 original full-residue seeds ×128 vertices (67,584 comparisons) were separately replayed, agreeing with the exact maxima; all ten unprojected/single-resampled maxima for k8..12 independently reproduced by an exact wall-cell sweep. Thus whenever at least one multiplier is effective the convex mixture has positive weight on a strictly submaximal projected vertex, proving the equality claim.

## 3. Exact infinite residue-blind trajectories, including a nonmonotone lift
The archived residue-only quotient fails not just on a finite set. Keep the seed 0,1,...,7 and multiply only clock 7 by m≡1 mod420 (D=420 sufficient). The physical full cover is exactly
```
p0=(289+192/m)/1470.
```
All literal residue counts are unchanged (so all affine residue profiles are unchanged), but the AP maximum decreases towards 289/1470. By multiplying each positive coordinate successively with arbitrarily large admissible residue-preserving multipliers, the same residue data can approach the seven uniform draws' p0=2880/117649. These limiting laws are distinct despite identical affine residue information.

Importantly, admissible individual multiplication is NOT an extremal monotonicity operation for each seed. The full-residue seed (0,1,2,3,4,5,6,9) has p0=79/420; projecting clock 9 gives 289/1470, exceeding the seed by 5/588. Therefore multiplying 9 by any m>1 with m≡1 mod140 (D=420, (m−1)9 divisible by D, residue preserved) *increases* the physical cover by (1−1/m)·5/588. It stays below the global bound. This is a literal infinite family showing why a contraction of every noncanonical gap-word cannot be inferred. It also shows exactly which mark is lost when normalizing by residue profile alone.

## 4. Exact bounded replay
The following is the direct broad-bank version; the fixed-width integers and tick masses are represented exactly using JS safe integers, with BigInt cross-product comparisons. All numerators and denominators are at most D0·7^11<2^53; the inclusion-exclusion coefficients here likewise fit. It computes the 130,046 states, per-r maxima and exact caps. The independent audit used a separate exact sweep for the 67,584 original-seed vertices and the additional r0/r1 maxima.

```js
function scan(){
function pop(x){let a=0;for(;x;x&=x-1)a++;return a}function* comb(n,k,B=[],i=1){if(!k){yield B;return}for(let j=i;j<=n-k+1;j++)yield*comb(n,k-1,[...B,j],j+1)}function bin(n,k){if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a}const D=2522520;let cuts=new Set([0,D]);for(let a=1;a<=15;a++)for(let j=0;j<=7*a;j++)cuts.add(D*j/(7*a));let U=[...cuts].sort((a,b)=>a-b),H=new Int32Array(32768*7),M=new Uint8Array(32768),pc=Array.from({length:32768},(_,i)=>pop(i));for(let i=1;i<U.length;i++){let a=U[i-1],b=U[i],u=a+b,bit=Array.from({length:15},(_,j)=>1<<(Math.floor(7*(j+1)*u/(2*D))%7));M[0]=1;for(let s=1;s<32768;s++){let l=s&-s;M[s]=M[s^l]|bit[31-Math.clz32(l)]}for(let s=0;s<32768;s++)H[7*s+7-pop(M[s])]+=b-a}function g(r,t){let s=0;for(let j=0;j<=t;j++)s+=(j%2?-1:1)*bin(t,j)*(7-j)**r;return s}let G=Array.from({length:12},(_,r)=>Array.from({length:7},(_,t)=>g(r,t))),R=[],checks=0,caps=[[481,1470],[1979,4004],[55,91],[66,91],[6,7]];for(let n=7;n<=11;n++){let by=Array.from({length:n+1},()=>null),N=0;for(let s=0;s<32768;s++){if(pc[s]>n)continue;let r=n-pc[s],num=0;for(let t=0;t<7;t++)num+=H[7*s+t]*G[r][t];let den=D*7**r;let C={K:Array.from({length:15},(_,j)=>j+1).filter(e=>s&(1<<(e-1))),r,num,den};if(by[r]===null||BigInt(num)*BigInt(by[r].den)>BigInt(by[r].num)*BigInt(den))by[r]=C;checks++;N++}R.push({n,N,by})}return{R,checks}
}
const z=scan();if(z.checks!==130046)throw Error("state count");
const caps=[[481,1470],[1979,4004],[55,91],[66,91],[6,7]];
for(const x of z.R)for(const v of x.by){
 const [n,d]=caps[x.n-7];
 if(BigInt(v.num)*BigInt(d)>BigInt(n)*BigInt(v.den))throw Error("cap");
}
```

This all-height result complements the separate all-ratio width-14 two-far theorem [2363](https://github.com/eliottcassidy2000/each-problem/commit/afbe04db29b777c0d8c76e78069b8dbc4af17437). Neither controls every possible sequence of arbitrary synchronized clocks. In particular no unrestricted LRC(14), universal consequent-extremality, or tournament-H result follows from these exact dilation orbits.

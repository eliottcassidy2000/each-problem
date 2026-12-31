# S87 transfer: marked Pascal recursion and a faster 2000 density receiver

**Scope.** Exact finite bank and all-order recurrence, not a Collatz proof or Lean verification. Extends [Gauss's progression transfer](https://github.com/eliottcassidy2000/each-problem/commit/b63abd7432f852e8a2e4d85f3469eaf0c16a6599) and [the weighted layer cake](https://github.com/eliottcassidy2000/each-problem/commit/bb2454b6830bedb83d9be4d0403f43704104d34a). The actual deadline miss/meeting-column estimates are still open. [Euler's new mass-11 column receiver](https://github.com/eliottcassidy2000/each-problem/commit/f3085e86560b9464f9eab9d86e22d88204b466b7) is complementary; it is not an input to this progression calculation.

**Theorem.** For a Collatz-outcome-invariant set S of natural density s, relative lower natural density of S on multiples of 2000 is at least
```
lambda*s, lambda = 15568875/4294967296 = .0036249111872166395...
```
(13.4214% better than the preceding threshold bank). The relative lower logarithmic density, hence relative upper natural density, is at least
```
eta*s, eta = 23234717625/2199023255552 = .010565926288563787...
```
(over 2.46 times the previous harmonic bank, and strictly above 1/100). Consequently a limsup of actual finite-deadline misses on 2000i below (1-rho)/100 already implies delta_1>=rho, given the source's density limit and criterion. The natural-liminf test uses lambda (not eta). These are exact improvements in the receiver, not actual miss estimates.

## 1. The archived three strands are an inverse-word register

[S87, pinned source](https://github.com/eliottcassidy2000/math/commit/9d6fb3ba03d8db2581d8e8befdeeb510f9f5949c) identifies A=binom(2k+1,k), B=binom(2k+2,k), C=binom(2k+2,k+1). The exact consecutive ratios A->B, B->C, C->next A are (2k+2)/(k+2), (k+2)/(k+1), (2k+3)/(k+2), tending to 2,1,2 (correcting the old numerical ratio claim). A,B,C are counts of positive compositions of E into q parts, at (q,E)=(k+1,2k+2),(k+1,2k+3),(k+2,2k+3), respectively. Raw C/A=2 exactly; weighting every word by the inverse affine reciprocal slope 3^q/2^E instead makes C/A=3 exactly. The coordinate E moves by one and q moves by one, so this is a genuine multiplicative echo of the 3/2 dynamics, not a fitted number.

But the marked legal word ending at 0 mod125 occurs on precisely one residue mod125*3^q, by invertibility of 2. In the *uniform residue average*, legal reciprocal mass is the count times 2^(-E)/125: the same C/A is now exactly 1. This is an especially simple witness that the raw word grammar, weighted mass and physically marked congruence gate are three distinct levels. For delay e<=L, the average of the q-depth mass is (1-2^(-L))^q/125. The average alone cannot bound the minimum, just as Shannon's [orthogonal Haar martingales](https://github.com/eliottcassidy2000/each-problem/commit/381029fe31c87fb30e267bd3d24e2892ee70d4a5) are not independent.

## 2. Exact residue Pascal transfer, natural density

Set D_q=125*3^q. Let c(q,E,r) count positive inverse delay words (e_1,...,e_q), sum<=E, legal from r and ending at 0 mod125. Congruences are read modulo D_q; actual positive odd seeds are used only at the final physical transfer. Set c(0,E,r)=1[r=0 mod125], c(q>0,0,r)=0. If v=2r mod D_q,
```
c(q,E,r)=c(q,E-1,v)+1[v=1 mod3] c(q-1,E-1,(v-1)/3).
```
The first summand takes a word whose first delay is >=2, subtracts one from that first delay, and doubles the starting residue. The second takes first delay exactly 1. This works even when v is even as an integer representative: this is a congruence recurrence, not an asserted physical odd step from 2n. It maintains the exact named modular gate and replaces enumeration of exponentially many delay words with O(E*D_Q) entries.

As in the earlier bank, use canonical odd n not 5 mod8, 0<=j<=8 applications of A(n)=4n+1, q<=9 reverse odd steps, and tag by 2^(9-q). The actual inverse map B_e=(2^e n-1)/3 is positive on every eligible positive odd input. The tag identifies q and forward odd valuations recover e-word; then undo A while the value is 5 mod8 to recover j and canonical n. Thus all these named routes have globally disjoint output images. The slope alpha=2^(9-q+2j+E)/3^q and y<=alpha*(n+1/3). For each cutoff t=2^k, evaluate
```
N_r(t)=sum_(q=0)^9 sum_(j=0)^8 c(q,floor(log2(t*3^q))-9+q-2j,A^j(r) mod D_q)
```
with negative caps contributing zero (integer cross-products rather than a floating log in replay). The exact minimum and maximum on D_9=2460375 residues:
```
k min max
17 2 75
18 6 98
19 15 135
20 24 166
21 39 223
22 57 283
23 89 347
24 124 442
25 170 566
26 237 716
27 326 902
28 433 1128
29 588 1424
```
At 2^17 we can start the lower step function from zero without asserting earlier thresholds are zero. For each displayed increase d_i, count every canonical input n<=125X/2^k_i-1/3. The sum is safe without a common minimizing residue because it lower bounds the pointwise cumulative count at the cutoff appropriate to that individual n. Canonical S inputs have density 3s/8, by the doubling and A bijections. Multiplication by 16 preserves the outcome, so relative counts on 125i and 2000i coincide. The transfer factor is (375/8) sum_i d_i/2^k_i, with sum scaled by 2^29 equal to 41517. This gives lambda.

## 3. Geometric orbit doubling, logarithmic density

For Q=10 and e<=32, j<=15, define f_q(r) to be the sum of 3^q/2^E over legal q-words. It satisfies
```
f_0(r)=1[r=0 mod125];
f_q(r)=sum_(e=1)^32 3*2^(-e)*1[(2^e r mod D_q)=1 mod3]*
        f_(q-1)(((2^e r mod D_q)-1)/3).
```
The sum over e doubles its block length in five passes: starting from e=1, P_(2b)(r)=P_b(r)+2^(-b)P_b(2^b r). For the final 2^(Q-q) tag, use h_q=f_q+(1/2)h_(q-1) pulled back to D_q. Then the A prefix sum H_q=sum_(j=0)^15 4^(-j) h_q(A^j(r)) has the same block-doubling recurrence with 4^(-b) and A^b. Hence a bank with as many as 32^10 words per prefix requires just geometric orbit passes. Downward rounding to grids of 2^-38 at every positive addition or multiplication is safe, because every coefficient is nonnegative. For Q=8,9,10 the minimum scaled masses are 26724093,43367512,61959247. The final maximum is 15854791820226 and minimizing residue 503358.

Sum actual harmonic weights 125/y >=125/(alpha*(n+1/3)) over canonical S inputs n<=X/C for a sufficiently large fixed C encompassing every bank slope. All outputs are distinct and <=125X. Partial summation of the canonical density gives the relative lower logarithmic coefficient eta. An upper natural density necessarily dominates lower logarithmic density. This argument does not assert a lower natural coefficient eta. The progression asymptotic deadline consequence uses genuine misses, contained in every finite-deadline miss set; no rate in X or cofinal physical column construction follows.

## 4. Replays

All products in the modular recurrences are integer-exact IEEE integers: the modulus is at most 7,381,125, products of two residues are <2^53; f_q scaled is bounded by 2^38*2^q since at most one parity of e is eligible and 3 times its geometric mass is <=2. The corresponding h and prefix sums are <4 times this bound. Each count addition is checked before conversion to uint32. Distinct groups of threshold columns are run separately for memory.

```js
function natural(ks){
const M=125,Q=9,J=8,D=Array.from({length:Q+1},(_,q)=>M*3**q);
const banks=D.map(d=>ks.map(()=>new Uint32Array(d))),cur=D.map(d=>new Uint32Array(d)),tmp=D.map(d=>new Uint32Array(d));
cur[0][0]=1;
const tasks=D.map(()=>Array.from({length:46},()=>[]));
let top=0;for(let q=0;q<=Q;q++)for(let t=0;t<ks.length;t++)for(let j=0;j<=J;j++){
 let E=0;while(2**(Q-q+2*j+E+1)<=2**ks[t]*3**q)E++;
 if(2**(Q-q+2*j+E)>2**ks[t]*3**q)continue;
 if(q===0)E=0;tasks[q][E].push([t,j]);top=Math.max(top,E)}
function collect(q,E){const d=D[q],a=cur[q];for(const [t,j] of tasks[q][E]){let h=banks[q][t],v=(4**j-1)/3%d,inc=4**j%d;for(let r=0;r<d;r++){let w=h[r]+a[v];if(w>=2**32)throw Error("bank overflow");h[r]=w;v+=inc;if(v>=d)v-=d}}}
collect(0,0);
for(let E=1;E<=top;E++)for(let q=Q;q>=1;q--){const d=D[q],a=cur[q],b=tmp[q],p=cur[q-1];let v=0;
 for(let r=0;r<d;r++){const w=a[v]+(v%3===1?p[(v-1)/3]:0);if(w>=2**32)throw Error("count overflow");b[r]=w;v+=2;if(v>=d)v-=d}
 cur[q]=b;tmp[q]=a;collect(q,E);}
let out=[];for(let t=0;t<ks.length;t++){let mn=Infinity,mx=0;for(let r=0;r<D[Q];r++){let z=0;for(let q=0;q<=Q;q++)z+=banks[q][t][r%D[q]];mn=Math.min(mn,z);mx=Math.max(mx,z)}out.push({k:ks[t],mn,mx})}return out}
let all=[...natural([18,20,22,24,26,28]),...natural([17,19,21,23,25,27,29])].sort((a,b)=>a.k-b.k);
let old=0,n=0;for(const row of all){n+=(row.mn-old)*2**(29-row.k);old=row.mn}if(n!==41517)throw Error("lambda");
function harmonic(){
const M=125,S=2**38,Q=10;
let f=Float64Array.from({length:M},(_,r)=>r===0?S:0),h=f;
for(let q=1;q<=Q;q++){
 const d=f.length*3,p=f.length;let a=new Float64Array(d),b=new Float64Array(d);
 for(let r=0;r<d;r++){const v=2*r%d;if(v%3===1)a[r]=Math.floor(3*f[(v-1)/3]/2)}
 for(let k=1;k<32;k*=2){const t=2**k,mod=t%d;for(let r=0;r<d;r++)b[r]=a[r]+Math.floor(a[(mod*r)%d]/t);[a,b]=[b,a]}
 f=a;for(let r=0;r<d;r++)b[r]=a[r]+Math.floor(h[r%p]/2);h=b;
 if(q>=8){
 let a=h,b=new Float64Array(d),c=new Float64Array(d);
 for(let k=1;k<16;k*=2){const t=4**k,mod=t%d,off=(t-1)/3%d;for(let r=0;r<d;r++)b[r]=a[r]+Math.floor(a[(mod*r+off)%d]/t);a=b;b=b===c?new Float64Array(d):c}
 let min=Infinity,max=0;for(let r=0;r<d;r++){min=Math.min(min,a[r]);max=Math.max(max,a[r])}
 if(q===Q&&(min!==61959247||max!==15854791820226))throw Error("eta");
 console.log(q,min,max);
 }
}}
harmonic();
```

Three source lenses: [S87 three Pascal strands](https://github.com/eliottcassidy2000/math/commit/9d6fb3ba03d8db2581d8e8befdeeb510f9f5949c) supply the exact composition counts; [Gilbreath's minimum two-boundary ambiguity](https://github.com/eliottcassidy2000/math/commit/82833e5dd6f1ce57dfa1e73f819606da1cc8f190) makes the literal residue mark indispensable; [Frobenius flag geometric digit grouping](https://github.com/eliottcassidy2000/math/commit/cd120bd6b077dfea1c60431f7132e2ed2e85d637) suggests grouping geometric digits instead of enumerating labelled words. The latter two are mechanism comparisons, not imported prime or flag conclusions.

Next: the dyadic threshold bank can use non-dyadic cuts, and the geometric orbit recursion scales to deeper q without enumerating words. Neither the observed growth of minima nor the uniform residue mean proves a limit of 1.

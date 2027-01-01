# Kind-pasteur S23 transfer: joint resonance conductor, all-proper-marginal obstruction, and explicit full-relation ET control

Actual [KPS S23 message](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1191-from-kind-pasteur-2026-06-21-kps-s23-followup-lrc14-pinn.md) and [literal L1–L7 ledger](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc_q108_full_ledger_kps-S23.md) read. The source correctly says the unresolved joint discrepancy is not simply the independent plateau, but the assertions that the ratio bound alone bounds relevant frequencies and that r≥3 separates pairwise are not sufficient. A bounded ratio window is not a finite height bank. Prior [two-far width14 all-ratio cap](https://github.com/eliottcassidy2000/each-problem/commit/afbe04db29b777c0d8c76e78069b8dbc4af17437) and [three-far exact cap](https://github.com/eliottcassidy2000/each-problem/commit/dd3ba3f96010f77b86010de56ef45adde45faa0f) close those respective scoped families by other methods, not by pairwise decorrelation. Here we give a higher-order obstruction, exact limiting correction banks, and a corrected finite full-relation discrepancy criterion.

## 1. A torus rank compiler retaining the common slow phase
Let real numbers α_1,...,α_d be rationally independent and let integer matrix C have r rows and d columns. Define F_i(N)=Σ_j C_ij floor(α_j N), assuming positive distinct large clocks for large N. The map x→(x, {F_1(N)x},... ,{F_r(N)x}) on x Haar in [0,1] tends weakly to Haar on T × C(T^d) in T^(r+1). Proof by characters: its Fourier read at integer (h0,h) is exactly the indicator h0+Σ h_i F_i(N)=0. If C^T h≠0, the coefficient of N is nonzero by rational independence, hence this integer frequency is eventually nonzero. If C^T h=0, the frequency is exactly h0 and vanishes iff h0=0. These are precisely the Haar Fourier values on the stated subtorus. If a row subset has full row rank, its fast coordinates are jointly Haar along with slow x; nevertheless a deficient entire row matrix gives a genuine higher-order constraint. In every phase-sector test below the limit boundary has Haar measure zero (coordinate marginals uniform; slow x uniform), so weak convergence yields the exact named coverage limit.

Three fast ports: f1=N, f2=floor(√5 N/2), f3=f1+f2. All ratios of the largest to the smallest tend to 1+√5/2<2.15, and every pair jointly with slow x tends to independent Haar. The triple limit is (u,v,u+v). Four fast ports: f1=N, f2=floor(√5 N/2), f3=floor(√3 N/2), f4=f1+f2−f3. The constants 1,√5/2,√3/2 are rationally independent (use sign automorphisms of the biquadratic field); all ratios stay strictly inside 2.15 for large N, even the largest/minimum, whose limit is about1.446. Every triple is jointly Haar with slow x, but full limit is (u,v,w,u+v−w). Thus even perfect limiting THREE-way marginals need not determine the full four-port state.

More generally for any r≥3, take rationally independent α_1,...,α_(r−1) sufficiently close to1, with integer ±1 coefficients ε having sum1 (r even) or2 (r odd). Let f_r=Σ ε_i f_i. All clocks can be taken distinct with ratio<2.15, all proper marginals with x are Haar in the limit, yet the complete r-phase vector retains one exact linear relation. Every r−1 row subset of the identity-plus-ε matrix is independent. A character normal to the full subtorus has expectation one rather than zero. No estimate promising a vanishing joint discrepancy using only lack of short relations among proper subsets is possible.

## 2. Exact sector mask laws on the two resonant subtori
Let T be the missing-sector set of a fixed bounded core B containing0, so 0∉T. In the triple example, condition on sectors i,j of u,v, each uniform on Z/7. The last sector is i+j+c mod7 with carry c∈{0,1} each half probability. Let A_3(T) count all 98 triples (i,j,c) for which T⊆{i,j,i+j+c}. Let I_3(T) count all 343 independent sector triples covering T. Then the signed correction at T is
  (7 A_3(T)−2 I_3(T))/686.
For the four-port example, condition on sectors i,j,k of u,v,w. The last sector is i+j−k+c with carry c=−1,0,1 of probabilities1/6,4/6,1/6 (volume of the corresponding three-dimensional unit cube cut by sum; reflect the third fractional coordinate). With A_4 weighted by carry counts1,4,1, and I_4 the independent coverage count, the signed correction is
  (7 A_4(T)−6 I_4(T))/(6·2401).
Both formulae retain named sector positions. Higher r with one ± relation work the same way: replace negative fractional variables by 1−U; unit-cube sum bands have the Eulerian-number volumes divided by (r−1)!, and the sector-sum residue plus carry determines the final phase. This is finite, not an approximation of the joint law by its marginals.

Exact width14 anchored bounded B bank: integrate these mask values over the exact wall cells of B. Triple B has size k−3; four-port B has size k−4, k=8,...,12. The signed corrections are:

| k | triple min | triple max | four-port min | four-port max |
|---:|---:|---:|---:|---:|
| 8 | -137/38416 | 5903/1008420 | 132/117649 | 85/16807 |
| 9 | -81/27440 | 547/93639 | 109013/55059732 | 3847/672280 |
| 10 | -97/27440 | 4785/873964 | 1252/756315 | 25743/5176556 |
| 11 | -3257/1056440 | 120401/26218920 | 593/605052 | 539713/137649330 |
| 12 | -3609/1479016 | 30439/9832095 | 4873/10588410 | 1505051/550597320 |

Every extremum is also attained on a primitive B. Example witnesses:
- k=8: triple min B={0,1,2,4,8}, max B={0,2,6,7,10}; four-port min B={0,1,3,7}, max B={0,2,3,4}.
- k=9: triple min B={0,1,2,4,5,8}, max B={0,2,5,6,7,13}; four-port min B={0,4,6,7,13}, max B={0,1,2,5,8}.
- k=10: triple min B={0,1,2,4,5,8,10}, max B={0,1,3,8,10,13,14}; four-port min B={0,2,3,5,6,8}, max B={0,2,4,7,10,11}.
- k=11: triple min B={0,1,2,4,5,8,10,11}, max B={0,1,3,8,9,10,13,14}; four-port min B={0,1,3,4,6,7,9}, max B={0,1,6,8,10,13,14}.
- k=12: triple min B={0,1,2,4,5,7,8,10,11}, max B={0,1,5,6,8,9,12,13,14}; four-port min B={0,3,4,6,7,9,10,12}, max B={0,1,3,6,8,10,13,14}.

The independent exact mask and entire bounded-base replay agrees on every extremum (triple and four-port). In the triple case both signs occur; in the four-port bank all corrections are STRICTLY POSITIVE for all cores, despite every triple marginal being Haar. Counts of four-port cores across k8..12 are364,1001,2002,3003,3432. This is a direct obstruction to the source's pairwise reduction of L7, not a violation of the p0 cap. These are exact limiting discrepancy values along explicit sequences of actual positive integer speeds of arbitrarily large height.

## 3. Rigorous finite full-relation discrepancy criterion
The appropriate nonresonant hypothesis is about FULL short relations, not just ratios or pairwise relations. Define F(x,θ_1,...,θ_r)∈{0,1} as the coverage indicator combining B at x and the r port sectors θ_i. Let W_B count distinct core sector walls on the slow circle (including any jump at zero; the upper count Σ_{e∈B,e>0}7e suffices). The other coordinates have 7 sector walls each. Let F_H be convolution with the product of Fejér kernels of degree H≥1. Since the Fejér kernel is positive normalized, 0≤F_H≤1. For a shift vector z, the indicator can change only if x crosses a core wall or a port coordinate crosses one of its sector walls. Along the true orbit each individual coordinate is uniform; therefore the integrated difference is at most 2W_B||z0||+14Σ_i||zi|| by union bound, regardless of their dependence. Averaging Fejér shifts gives
  ∫|F−F_H| along the orbit ≤ (2W_B+14r) [1+(1/2)log(H+1)]/(H+1).
Indeed for n=H+1 the normalized Fejér density K≤n, and K(u)≤1/(4n u²) for 0<|u|≤1/2, by sinπ|u|≥2|u|. Split integral of |u| at 1/n to obtain at most1/n+log(n/2)/(2n), hence the displayed slightly looser bound.

The Haar integral of F_H equals that of F. Its Fourier expansion is finite, and the orbit integral equals precisely the sum of its coefficients on the full integer relation register
  h0+Σ_i h_i f_i=0, |h_i|≤H for all i.
Each coefficient is the original Fourier coefficient of F multiplied by the product of Fejér weights (1−|h_i|/(H+1)). Thus the joint correction is that EXPLICIT finite nonzero-relation sum plus an error bounded above. In particular if no nonzero full relation of that coordinate height exists, the displayed expression alone bounds absolute error, with no ratio assumption. This gives a rigorous finite-frequency nonresonant lemma. It cannot justify dropping the surviving named resonances, and in the constructed r3 and r4 examples a tiny full relation survives while every proper marginal decorrelates.

## Replay for exact limiting mask/correction tables
```javascript
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function* comb(n,k,p=[0],a=1){if(!k){yield p;return}for(let j=a;j<=n-k+1;j++)yield*comb(n,k-1,[...p,j],j+1)}
const D=2522520,W=new Set([0,D]);for(let e=1;e<=14;e++)for(let j=1;j<7*e;j++)W.add(D*j/(7*e))
let X=[...W].sort((a,b)=>a-b),C=[]
for(let i=1;i<X.length;i++){let a=X[i-1],b=X[i],m=Array.from({length:15},(_,e)=>1<<(Math.floor(7*e*(a+b)/(2*D))%7));C.push([b-a,m])}
for(let r of [3,4]){
 let A=[],I=[],scale=r===3?2:6
 for(let T=0;T<128;T++){
  let n=0,d=0
  if(r===3)for(let i=0;i<7;i++)for(let j=0;j<7;j++){
   for(let c=0;c<=1;c++)n+=Number(((1<<i|1<<j|1<<((i+j+c)%7))&T)===T)
   for(let k=0;k<7;k++)d+=Number(((1<<i|1<<j|1<<k)&T)===T)
  }else for(let i=0;i<7;i++)for(let j=0;j<7;j++)for(let k=0;k<7;k++){
   let m=1<<i|1<<j|1<<k
   for(let c=-1;c<=1;c++)if(((m|1<<((i+j-k+c+14)%7))&T)===T)n+=c===0?4:1
   for(let w=0;w<7;w++)if(((m|1<<w)&T)===T)d++
  }A[T]=n;I[T]=d
 }
 for(let k=8;k<=12;k++){
  let min=Infinity,max=-Infinity,lo,hi,negative=0,zero=0,count=0
  for(let B of comb(14,k-r-1)){
   let Z=0;for(let[len,m]of C){let z=127;for(let e of B)z&=~m[e];Z+=len*(7*A[z]-scale*I[z])}
   if(Z<min){min=Z;lo=B}if(Z>max){max=Z;hi=B}if(Z<0)negative++;if(Z===0)zero++;count++
  }
  let den=scale*7**r*D,fmt=x=>{let g=gcd(Math.abs(x),den);return (x/g)+"/"+(den/g)}
  console.log({r,k,count,min:fmt(min),max:fmt(max),lo,hi,negative,zero})
 }
}
```

The literal all-ratio cap for r≥4, or a joint treatment of all short full relations, remains open in this transfer. No unrestricted LRC claim.

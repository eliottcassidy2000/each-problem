# S295: complete 99-state uniform continuation algebra modulo nine

Source [S295 continuation equivalence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session295_construction_atlas_20261113/bridges.md), which classifies five states mod3. Its arithmetic lane already contains the general finite valuation envelope independently rederived in our preceding S294 pass; that result is credited to S295, not claimed new here.

Let Q(t) be the integral odd-cycle packing polynomial, equivalently ordered path slots allowing empties. Let D_k=(k−1)! Δ^k Q(0); the inherited uniform-context congruence says equality mod9 iff D_1,D_2,D_3 agree, since higher factorial products vanish mod9. These three coordinates determine and are determined by (a,b,c)=(Q(1),Q(2),Q(3)) mod9 by unitriangular inversion (factor2 on D3 is invertible mod9).

**Theorem.** Exactly 99 uniform-continuation states are realized mod9, all by tournaments of order <=9. Their evaluation triples are precisely:
- even parity possibility: b≡a mod3, c=0;
- odd parity possibility: b≡−a mod3, c in {0,3,6}.
There are 27 even possibilities, 81 odd possibilities, overlap9: a,b divisible3 and c=0.

Necessity: Q has integer coefficients, zero constant for nonempty tournament, exponents all of parity n. Thus Q(2)≡Q(−1)=±Q(1) mod3. On even n, Q(3) divisible9; odd n, divisible3. This gives the stated complete upper bound, not an assumption of formal realization.

Sufficiency: the explicit finite witnesses below exhibit all 99 triples (independently computed by subset Hamilton DP, followed by ordered empty-slot convolution). The proof does not require random sampling to be complete: it only requires the explicit rows, each independently verifiable. Witness counts by order 1..9 are 1,1,2,3,8,14,44,5,21 (not claimed minimal by order). Every row is a literal outgoing bit-mask list, labels 0..n−1.

```json
[[[1,2,3],[0]],[[1,4,0],[0,1]],[[1,8,0],[0,1,3]],[[3,3,6],[4,1,2]],[[1,7,0],[0,1,3,7]],[[3,6,0],[4,1,2,7]],[[5,5,0],[8,1,3,6]],[[1,5,0],[0,1,3,7,15]],[[3,3,0],[4,1,2,7,15]],[[5,1,0],[8,1,3,6,15]],[[0,3,6],[16,1,3,7,14]],[[2,1,6],[24,1,3,6,14]],[[6,0,0],[16,9,3,5,14]],[[4,5,3],[18,8,3,5,14]],[[6,3,3],[24,17,3,6,12]],[[6,3,0],[24,25,11,48,4,23]],[[2,2,0],[54,0,50,7,42,10]],[[5,8,0],[50,36,9,51,38,4]],[[5,2,0],[32,61,33,53,5,16]],[[2,5,0],[4,9,50,21,3,27]],[[1,1,0],[52,21,8,51,36,6]],[[7,7,0],[20,1,42,19,6,27]],[[0,0,0],[12,45,16,36,43,5]],[[8,8,0],[30,52,8,18,4,29]],[[4,1,0],[56,17,59,34,8,18]],[[7,1,0],[40,5,25,50,35,6]],[[0,6,0],[44,53,40,34,45,0]],[[6,6,0],[0,25,19,37,41,7]],[[4,4,0],[22,52,24,51,32,5]],[[4,2,0],[104,101,73,98,111,68,0]],[[6,0,3],[112,105,51,5,74,24,44]],[[2,4,6],[92,93,56,48,32,3,60]],[[0,6,3],[54,40,122,33,10,80,27]],[[8,4,3],[48,57,107,17,100,8,43]],[[0,3,0],[112,49,107,19,36,8,58]],[[1,8,6],[26,64,11,66,110,15,37]],[[1,8,3],[54,120,90,1,104,76,9]],[[7,5,0],[112,125,25,113,64,20,36]],[[4,8,3],[68,77,16,69,75,31,36]],[[0,6,6],[94,60,72,64,76,93,2]],[[6,6,3],[20,25,2,117,36,71,23]],[[2,1,0],[86,88,18,69,8,95,20]],[[6,3,6],[70,36,32,87,71,25,38]],[[3,3,3],[118,56,82,37,8,20,58]],[[1,2,6],[64,37,65,55,103,5,42]],[[8,7,0],[8,57,43,48,37,1,63]],[[7,2,3],[26,52,105,18,4,89,27]],[[6,0,6],[50,84,49,39,104,2,45]],[[5,4,0],[36,9,58,1,43,74,31]],[[4,2,6],[30,40,122,16,2,25,59]],[[0,0,3],[62,40,18,84,2,28,55]],[[5,7,6],[20,53,104,99,108,1,35]],[[4,8,0],[120,81,67,54,68,22,40]],[[7,8,3],[44,17,34,102,77,82,7]],[[8,1,6],[10,12,105,16,39,75,27]],[[2,7,3],[40,121,75,48,69,20,41]],[[4,5,6],[4,81,98,87,69,91,1]],[[2,7,6],[10,80,11,82,101,15,37]],[[2,4,0],[6,4,24,3,11,31,63]],[[5,1,3],[56,61,81,20,64,28,43]],[[1,2,0],[94,28,24,16,0,95,30]],[[5,7,0],[86,68,104,115,70,83,0]],[[7,8,6],[40,121,59,64,105,8,37]],[[5,4,3],[34,4,57,19,99,74,15]],[[3,0,6],[38,20,24,3,73,30,47]],[[3,6,6],[82,28,57,113,96,3,38]],[[7,2,0],[98,80,3,119,37,70,20]],[[8,7,3],[112,53,73,83,100,12,34]],[[3,0,0],[96,85,33,7,77,26,44]],[[7,5,6],[70,52,56,51,97,65,14]],[[8,4,0],[48,29,41,81,100,10,39]],[[1,5,3],[34,88,43,81,5,26,53]],[[0,0,6],[8,85,65,118,37,7,49]],[[4,7,0],[178,40,171,113,166,64,23,106]],[[8,2,0],[198,164,24,3,235,141,174,12]],[[7,4,0],[180,177,106,227,12,16,51,116]],[[2,8,0],[36,137,42,241,71,18,167,53]],[[8,5,0],[98,32,75,51,71,212,10,95]],[[8,1,3],[278,488,290,85,262,409,181,29,200]],[[4,5,0],[474,344,107,208,420,203,144,6,236]],[[4,8,6],[230,416,226,7,271,24,314,120,173]],[[5,1,6],[366,460,312,208,259,410,180,277,72]],[[8,4,6],[344,357,449,22,454,285,168,43,200]],[[3,0,3],[352,253,457,49,453,340,392,41,138]],[[0,3,3],[458,188,177,388,41,329,414,304,22]],[[8,7,6],[258,108,393,33,367,325,141,315,74]],[[2,7,0],[92,325,368,390,106,203,264,343,49]],[[5,4,6],[106,60,233,304,357,256,170,315,71]],[[8,1,0],[256,493,393,33,335,469,269,345,8]],[[5,7,3],[474,4,473,50,450,87,394,42,170]],[[7,2,6],[150,36,48,231,42,449,151,278,95]],[[4,2,3],[174,116,104,274,357,8,169,318,103]],[[1,5,6],[504,481,475,210,482,268,32,96,200]],[[2,4,3],[344,233,139,32,174,197,156,265,126]],[[2,1,3],[468,273,90,179,32,7,314,374,60]],[[7,5,3],[502,268,304,69,170,266,310,366,24]],[[6,6,6],[78,244,168,386,45,137,316,337,55]],[[7,8,0],[464,437,33,135,268,281,318,116,140]],[[3,6,3],[420,201,50,389,299,138,61,340,102]]]
```

Verifier (W is the decoded array above):
```js
function profile(a){
 const n=a.length,N=1<<n,dp=Array.from({length:N},()=>Array(n).fill(0)),H=Array(N).fill(0); H[0]=1;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)
  if(((a[i]>>j&1)+(a[j]>>i&1))!==1||a[i]>>i&1)throw 'not tournament';
 for(let S=1;S<N;S++){
  for(let i=0;i<n;i++)if(S>>i&1){let U=S^(1<<i);if(!U)dp[S][i]=1;else for(let j=0;j<n;j++)if((U>>j&1)&&(a[j]>>i&1))dp[S][i]=(dp[S][i]+dp[U][j])%9;}
  H[S]=dp[S].reduce((a,b)=>(a+b)%9,0);
 }
 function conv(f,g){let z=Array(N).fill(0);for(let S=0;S<N;S++){let U=S;for(;;){z[S]=(z[S]+f[U]*g[S^U])%9;if(!U)break;U=(U-1)&S;}}return z}
 let H2=conv(H,H),H3=conv(H2,H);return [H[N-1],H2[N-1],H3[N-1]];
}
let states=new Set();
for(const [q,a] of W){if(profile(a).join()!=q.join())throw 'bad profile';states.add(q.join());}
if(states.size!==99)throw 'coverage';
```

**Ordinal algebra:** multiply coordinates componentwise mod9, since full Q multiplies by ordinal join. Every product of two nonempty modules has c=0 (each c divisible3). The 45 states with c=0 form a closed subsemigroup: 36 unit pairs (a,b both 3-adic units) form a local group C6×C6 with identity (1,1,0); the nine pairs a,b both divisible3 form an ideal whose pairwise products are all zero. The other 54 states retain a single-use third-coordinate digit lost after any nonempty ordinal multiplication. All states with a divisible3 (27 in total) annihilate one another in two such steps, though they need not annihilate arbitrary units. Uniform substitution at arbitrary quotient nodes is still well-defined by the inherited congruence; this is the EXACT ordinal multiplication structure, not an explicit full table of arbitrary cyclic contexts. In particular mod9 retains far more than the five-state mod3 bank, even though a single odd digit vanishes under repeated multiplication.

Three historical bridges: S294 weighted evaluation observer, S291 exact modular read budget, S293 context ideal and hidden factorial tariff. Littlewood's S225 exact dyadic memory clocks similarly distinguish scalar and marked states: here the lost coordinate is explicitly a one-step nilpotent leg. No attached selective operation is implied to respect this quotient; S295's own order-two hostile already disproves that. Chan–Pak remains open.

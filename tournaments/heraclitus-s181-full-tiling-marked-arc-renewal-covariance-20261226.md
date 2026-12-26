# S181 full-tiling marked arc renewal law and bulk covariance

Historical actual source math@bebb8572d03be3a68678209c6b6fe6b7cde8f200, 04-computation/Gn_tiling_truths_s181.py (323 lines) and its enumerated output (784 lines). Correct the archive's reversed comment: its function tournament_from_tiling gives nonconsecutive arcs backward at bits=0, and forward at all-ones. Thus bits=0 is the full class, not transitive, while its complement is transitive. The literal H sequence 1,1,3,5,9,17,31,... is Tribonacci, not the initial exponential fit. H/|Aut| is the marked tiling count by free action on Hamilton paths. These basic facts and named first moments were already proved in [transfer 299](https://github.com/eliottcassidy2000/each-problem/commit/1f75368aeb3dba2dc6e02ba89fae4798ac1bbf10) and [Gauss transfer 316](https://github.com/eliottcassidy2000/each-problem/commit/5531dfaa2b05234284ee9bc2db1bbdf38de1f661). New here is the exact multi-arc renewal law and stationary covariance.

In the full-tiling tournament F_n every Hamilton order is a composition of n into descending consecutive ascending runs, with no consecutive singleton parts. Mark each boundary between runs with 1 on the n+1 gaps indexed 0,...,n, including compulsory endpoints 0,n. Legality means no three consecutive 1 bits. The ascending arc between vertices j−1 and j is used iff gap j is ZERO. There are n−1 actual arc gaps 1,..,n−1.

Let automaton states 0,1,2 mean the current suffix of consecutive ones has that length, and set
    A=[[1,1,0],[1,0,1],[1,0,0]],
    Z=column(1,1,1)*row(1,0,0),
    U=A-Z.
Here Z appends zero, U appends one, and row-vector propagation starts e_1 (already at compulsory boundary0). The exact total is e_1 A^(n−1) U 1. For distinct marked gaps 1<=j1<...<jk<=n−1, the number of Hamilton paths using ALL corresponding ascending arcs is
    (e_1 A^(j1−1) 1) *
      Π_(s=1)^(k−1) (e_0 A^(j_(s+1)−j_s−1) 1) *
      (e_0 A^(n−1−j_k) U 1).
This follows by replacing A by Z at the marked gaps and using the literal rank-one Z=1 e_0. Any mixed bank of stipulations "arc used" and "arc not used" is obtained by placing Z or U respectively at those named gaps. Thus the full joint moment, not merely edge marginals, can be read in a fixed three-state automaton.

## Bulk limiting law
Let tau>1 be the positive Tribonacci root. A has appropriate positive right vector r=(1,tau^-1+tau^-2,tau^-1) and left vector l=(1,tau^-1,tau^-2). The stationary Markov matrix P_ij=A_ij r_j/(tau r_i) is the uniform-word bulk limit of this primitive automaton. A used ascending arc is state0; its stationary probability is
    pi0=1/(1+tau^-2+2tau^-3).
For two named ascending gaps at positive separation d, both tending away from the endpoints,
    Pr(both used) → pi0 (A^d)_00/tau^d,
    Cov → pi0[(A^d)_00/tau^d−pi0].
For any fixed list of successive positive separations d_1,...,d_(k−1), the joint bulk probability is exactly pi0 Π_s ((A^(d_s))_00/tau^(d_s)). This is the renewal structure because the actual zero event resets the entire automaton state. It is not mutual independence at nearby gaps.

The integer sequence c_d=(A^d)_00 has initial values 1,1,2 and generating function 1/(1-z-z²-z³). Its dominant coefficient is pi0, equivalently 1/(tau^-1+2tau^-2+3tau^-3) from the partial-fraction simple pole. The two complex conjugate roots alpha,alpha-bar of x³−x²−x−1 have |alpha|=tau^-1/2 because the total root product is 1. Thus
    Cov(d)=2 pi0 Re(beta (alpha/tau)^d)
for a nonzero fixed complex beta from the other simple poles (the generating numerator is 1, so neither residue vanishes). Its absolute value is O(tau^(-3d/2)), with an oscillatory term and no monotonicity assertion. This gives a sharp spectral decay scale of the literal named arc observer, not a statement about arbitrary tournaments.

The bulk renewal also determines number-of-used-arcs fluctuations without treating the adjacent arc bits as iid. A finite exact verification is immediate by enumerating internal boundary words with no 111 and comparing to the displayed rank-one product. The historical geometric complement and converse are separate; this proof uses the named arc condition of the actual full tournament. Next chronological S182; no Chan–Pak implication.

## Independent replay
All 1,022 ascending-arc subset requirements for n=2..10 were checked against literal no-111 boundary words. Replay:
```js
let checks=0;for(let n=2;n<=10;n++){let M=1<<(n-1),cnt=new Int32Array(M);for(let x=0;x<M;x++){let s=1,ok=true;for(let j=0;j<n-1;j++){if(x>>j&1){s++;if(s===3){ok=false;break}}else s=0}if(!ok||s+1===3)continue;let z=(M-1)^x;for(let y=z;;y=(y-1)&z){cnt[y]++;if(!y)break}}for(let req=0;req<M;req++){let v=[0,1,0];for(let j=0;j<n-1;j++){let sum=v[0]+v[1]+v[2];v=req>>j&1?[sum,0,0]:[sum,v[0],v[1]]}if(v[0]+v[1]!==cnt[req])throw Error('mismatch');checks++}}if(checks!==1022)throw Error('count');
```

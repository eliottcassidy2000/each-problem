# Eight-step canonical affine histories and a strict lower bound on the sparse-switch threshold

Extend [exact max-history pressure duality](https://github.com/eliottcassidy2000/each-problem/commit/bc9c85534e0a536843dec04065f0fa8c55980854), Euler's [coincident three-step block](https://app.slack.com/archives/C0CR5PHT4LR/p1798524625122289), and Shannon's [overlapping four-state rewrite bank](https://github.com/eliottcassidy2000/each-problem/commit/3ff25d69d407dff922635d0c722445fab9863321).

**Theorem.** The unique signed physical endpoint-image compression/expansion threshold satisfies **α*>0.01039**. At α=1039/100000 the exact maximum pressure is strictly negative, even allowing adaptive sign choice. This is a sequential density theorem, not convergence of any individual ordinary Collatz trajectory. The known expansion upper fence .0465 is unchanged.

## 1. Legal affine equivalence and canonical lexicographic minimization

A forward signed accelerated unit word of length b has sign letters s_i∈{±1}, gaps k_i≥1, cumulative K, and affine formula (3^b x+C)/2^K with C updated by C←3C+s_i2^(previous K). Fix the preceding sign (charge a dummy first switch; this affects pressure by at most a bounded factor), and the final sign of the block. All histories with the same (K,C,final sign) have exactly the same actual source and terminal endpoint on the legal odd-unit cylinder. Indeed from final oddness and 2^K divisibility, successive prefix integrality follows modulo the cumulative denominator because its 3-power coefficient is invertible. Intermediate oddness follows from each remaining suffix numerator being odd modulo2. Thus every prescribed exponent is exact, not just a lower valuation bound; intermediate outputs are 3-units since s_i is a unit mod3. A positive source gives positive intermediate outputs.

Among these words keep only the one minimizing the internal-plus-incoming sign switch count F, then lexicographically minimizing the entire exponent vector. Tie on the exponent vector and C determines every sign uniquely: the first differing sign gives a term of valuation 1 plus the preceding cumulative exponent, while all later differences have strictly larger valuation. Global maximizing history for exp(−tF)2^−K, t>0, may be chosen lexicographically minimal, since K of a maximizer is bounded. Every disjoint block is its canonical representative conditional on its entering and exiting signs: otherwise a replacement improves weight or reduces global lex order. Fix positive incoming sign by simultaneous sign negation symmetry of the entire word bank.

A second independent restriction prices the seam. A two-step subword
```
(k1,k2;s1,s2)=(3,j;−s,s)
```
can always be replaced by (1,j+2;s,s), j≥1. Both have numerator 5s and total K=j+3. The second sign is unchanged and, irrespective of the preceding sign, the switch cost decreases or is unchanged. The first exponent strictly decreases. Thus no globally canonical history contains this pattern even across disjoint blocks. Mark one bit: whether the immediately preceding gap was 3. If it was, the entering sign must be unchanged. This is why preserving only first and last signs is unnecessarily restrictive in a block collision quotient.

## 2. Exact finite deletion ledger and all-order upper pressure

Use moment p>1, q=2^−p, u=exp(−pt). For b=8 and K≤20 enumerate all sign words and positive compositions of K. There are 32,248,320 words and 2,421,664 different affine classes with last sign retained. Let R[K][i][j][f] count removed words satisfying seam input i, seam output j, and switch count f; i=1 means preceding gap3, j=1 means last gap3. With positive entering sign, i=1 admits only first sign+. A canonical representative is removed if not admitted, not replaced by a different word. The 2-state upper transfer begins with unrestricted exponents but the entering seam restriction, and subtracts exactly the finite deleted bank:
```
a=q/(1−q)
M_ij=(1+u)^(7+[i=0]) * a^7 * (j=1 ? q^3 : a−q^3)
      − Σ_(K=8..20,f=0..8) R[K][i][j][f] q^K u^f.
```
For K>20 we deliberately include all words; this bounds rather than guesses the tail. Every canonical history survives the superset. Two absolute initial signs have identical total bank by negation; no extra factor per block is introduced.

For every fixed signed exponent word of length r there are exactly two endpoint residues modulo 3^(r+1) admitting a 3-unit source: the inverse affine relation fixes one residue modulo 3^r and among three lifts exactly one gives a nonunit source. Therefore Hölder's inequality for the sum over endpoints of the maximum weighted history gives, after harmless leading constants and bounded unfinished block,
```
P(t) ≤ (1−1/p) ln3 + ln ρ(M)/(8p).
```
Here the word bank is a true upper bound on the max, not an alternate lower policy. A fixed dummy sign can only cost one switch, so P is unchanged. This establishes the result for all depths, even when the finite cutoff K≤20 is exceeded by physical words.

## 3. Exact numerical certificate

Use q=1853/5000, u=139/10000, v=(1,247/250) and r0=157166/10000000. The following rational checks are strict:
```
M v < r0 v componentwise.
```
For orientation only, M≈[[.014382529638571,.001350208541846],[.014207717668567,.001334859344124]], and r0=.0157166. Collatz–Wielandt yields ρ(M)<r0. With p=−ln(q)/ln2 and α=1039/100000, the upper bound for p f(α) is
```
(p−1)ln3 + ln(r0)/8 − α ln(u) < −0.00003.
```
For example use p<1.432066, ln3<1.098613, ln(r0)<−4.1530377, ln(u)>−4.275867. These rational log brackets follow from ln x=2Σ_{j=0}^{m−1} z^(2j+1)/(2j+1)+R, z=(x−1)/(x+1), |R|≤2|z|^(2m+1)/((2m+1)(1−z²)), first scaling by an integral power of 2 into [1,2], and using m=20 also for ln2. Substitution gives a strictly negative rational upper expression, with margin ~3.0e−5 before division by p. The concavity/uniqueness theorem then implies α*>.01039.

## 4. Replay code and ledger

All integer keys are exact below 2^53; the packed value stores the switch cost first, then lexicographic base-32 gap vector, then first sign and final gap flag. The source word counts include a fixed incoming + sign, not a new freely counted dummy sign.

```js
const b=8,B=20, SHIFT=2**42;
const R=Array.from({length:B+1},()=>Array.from({length:2},()=>Array.from({length:2},()=>Array(b+1).fill(0))));
let words=0,classes=0;
for(let K=b;K<=B;K++){
 let map=new Map();
 function rec(d,k,c,last,f,lex,first){
   if(d===b){
     let key=2*c+(last===1?1:0),last3=(lex%32===3)?1:0;
     let val=f*SHIFT+lex*4+first*2+last3;
     let prev=map.get(key);if(prev===undefined||val<prev)map.set(key,val);
     R[K][0][last3][f]++;if(first===0)R[K][1][last3][f]++;words++;return
   }
   for(let i=1;i<=K-k-(b-d-1);i++){
     if(d===b-1&&i!==K-k)continue;
     for(let s of [1,-1])rec(d+1,k+i,3*c+s*2**k,s,f+(s!==last?1:0),32*lex+i,d===0?+(s!==1):first);
   }
 }
 rec(0,0,0,1,0,0,0);
 for(let v of map.values()){
   let f=Math.floor(v/SHIFT),code=v%4,last3=code%2,first=Math.floor(code/2);
   R[K][0][last3][f]--;if(!first)R[K][1][last3][f]--;
 }
 classes+=map.size;
}
if(words!==32248320||classes!==2421664)throw Error([words,classes]);
console.log(JSON.stringify(R.slice(8)));
```

Exact R from K=8 through20, with axis order [K−8][input][output][f]:
```json
[[[[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0]],[[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0]]],[[[0,0,27,112,210,224,140,48,7],[0,0,0,0,0,0,0,0,0]],[[0,0,26,85,125,99,41,7,0],[0,0,0,0,0,0,0,0,0]]],[[[0,28,310,1013,1663,1579,882,270,35],[0,0,0,0,0,0,0,0,0]],[[0,28,272,718,921,642,234,35,0],[0,0,0,0,0,0,0,0,0]]],[[[0,155,1502,4454,6682,5854,3061,892,112],[0,6,47,161,270,263,153,49,7]],[[0,150,1272,3023,3519,2262,777,112,0],[0,5,40,114,152,110,42,7,0]]],[[[0,540,4923,13718,19457,16345,8338,2403,302],[0,49,377,1091,1613,1424,755,223,28]],[[0,510,4069,9051,9979,6199,2097,302,0],[0,47,320,736,853,556,194,28,0]]],[[[0,1541,13078,34619,47314,38951,19689,5650,707],[0,182,1435,3909,5457,4570,2328,670,84]],[[0,1443,10638,22418,23961,14681,4934,706,0],[0,174,1187,2564,2794,1731,584,84,0]]],[[[0,3743,29962,76558,102275,83365,41964,12021,1504],[0,564,4133,10549,14187,11610,5852,1677,210]],[[0,3482,24091,48996,51479,31331,10498,1502,0],[0,529,3344,6787,7164,4367,1465,210,0]]],[[[0,8132,61696,153888,203076,164789,82831,23719,2968],[0,1401,9784,24082,31646,25646,12883,3688,461]],[[0,7505,49104,97771,101942,61884,20720,2966,0],[0,1295,7822,15325,15885,9626,3222,460,0]]],[[[0,16042,116953,287855,377869,306113,153783,44025,5507],[0,3037,20346,48939,63592,51362,25778,7378,923]],[[0,14697,92393,182172,189514,114940,38466,5503,0],[0,2778,16096,30947,31853,19271,6445,922,0]]],[[[0,29165,207520,508624,667304,540474,271441,77693,9718],[0,5939,38518,91348,118283,95443,47894,13707,1715]],[[0,26595,163203,321440,334654,202929,67892,9712,0],[0,5392,30211,57561,59216,35814,11976,1714,0]]],[[[0,49784,349173,857435,1128094,914302,459144,131407,16437],[0,10562,67548,159695,207025,167084,83840,23993,3001]],[[0,45279,273936,542016,565888,343289,114841,16429,0],[0,9559,52656,100496,103658,62697,20965,2999,0]]],[[[0,80738,562229,1388972,1837023,1491063,748864,214320,26807],[0,17381,111270,264733,344758,278511,139757,39992,5002]],[[0,73398,440729,879259,921947,559861,187312,26795,0],[0,15713,86490,166680,172686,104515,34949,4999,0]]],[[[0,125548,872124,2173965,2895472,2355502,1183427,338689,42362],[0,26904,174232,419628,550552,445562,223614,63989,8004]],[[0,114259,684035,1379315,1454217,884542,296020,42344,0],[0,24369,135426,264728,275907,167210,55921,8000,0]]]]
```

For rational evaluation, construct each matrix entry by rational operations on q,u,a and this table; compare the two positive-vector inequalities by cross-multiplication (no square-root computation necessary).

Archive connections: [affine first-extinction recursion](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/affine_tree_recurrences_20261028/check_recurrences.py) gives compositional signatures; [THM-3972 graph collision normalization](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/01-canon/theorems/THM-3972-simple-collision-affine-p-graph-blowup-normalization.md) is a geometrically different case where collisions must be normalized rather than merely counted; the [named affine carry-port decoder](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/04-computation/experiments/collatz_carry_interfaces_20261004.py) retains exact endpoint classes. Here the novelty is the canonical block quotient with one actual cross-seam flag and a finite-deletion, infinite-tail-safe pressure upper bound. Next: exploit the entire canonical overlapping language without exponential enumeration; no claim of equality with the true pressure.

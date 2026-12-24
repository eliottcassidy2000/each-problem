# S245: Exact gap histogram and Cantor limit of the primitive physical cube
2026-12-24. All orders in the specified physical cube, not general Hamilton count coverage.
Source [S245](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S245.md), [THM-5117](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5117-physical-cut-switches-reversal-cancellation-and-primitive-sparse-cubes.md).

The physical 7k+1-vertex construction has 2^k counts with signed coefficients -2·37^(k−1), 37^(k−i)b_(i−1) (2≤i≤k), where b_1=124, h_1=13, b_(j+1)=704b_j+14492h_j, h_(j+1)=37h_j. Its gcd is 2 but minimum spacing is 50·37^(k−2). We keep the exact ordering, not just that minimum.

## Complete nearest-neighbor histogram
Translate the bottom of the count set to zero and complement the first bit. The positive weights are w_1=74·37^(k−2), w_i=37^(k−i)b_(i−1) for i≥2. Set S_j=Σ_{i≤j}w_i and S_0=0. Then there are exactly 2^(k−i) consecutive gaps of length
    g_i = w_i−S_(i−1)  (1≤i≤k).
Thus the minimum has multiplicity 2^(k−2) and value 50·37^(k−2), while 2^(k−1) gaps have length 74·37^(k−2). For i≥3 gaps are strictly increasing and exceed both initial ones. The multiset includes exactly 2^k−1 consecutive gaps.

Proof: w_2/w_1=124/74 and w_(i+1)/w_i>704/37>19 for i≥2. Consequently w_2>w_1, w_3>w_1+w_2, and induction gives superincreasing weights. Each new weight concatenates two translated copies of the previous ordered set, with one inter-copy gap w_i−S_(i−1). Earlier multiplicities double. For i≥3, g_i>w_(i−1) because w_i>19w_(i−1) and S_(i−1)<3w_(i−1). This also implies monotonicity of the later gaps.

The exact spectrum of normalized gaps furnishes a stronger obstruction than gcd or mere minimum: the large gaps survive on the scale of the entire cube.

## Limiting support and measure
Put r=37/704. Normalize the translated count sets by w_k (for k≥2). The limiting compact set is K={Σ_{d≥0}ε_d r^d: ε_d∈{0,1}}. The uniform empirical measures converge to the fair Bernoulli digit distribution on K. Both Hausdorff and coupling/Wasserstein-1 errors are O(k r^(k−2)).

Indeed b_j = B·704^(j−1)−C·37^(j−1), where C=14492·13/(704−37) and B=124+C. For i≥2, w_i/w_k = r^(k−i)(B−C r^(i−2))/(B−C r^(k−2)). Each differs from r^(k−i) by O(r^(k−2)), uniformly in i. Also w_1/w_k=O(r^(k−2)). Couple the last k−1 digits to the first k−1 digits of the infinite binary expansion, ignore the first bit and the remaining infinite tail. The claimed uniform error follows and implies both assertions. The two maps x↦rx and x↦1+rx have disjoint images since r<1/2. At depth m the 2^m cylinders have diameter r^m/(1−r), and the gaps between adjacent cylinders are at least (1−2r)r^(m−1)/(1−r). Covering gives dimension ≤log 2/log(704/37), and the fair measure gives the reverse bound: any interval at scale r^m meets O(1) such cylinders, each of mass 2^(−m). Thus the Hausdorff and box dimensions are exactly log 2/log(704/37). In particular the greatest gap as a fraction of full span tends to 1−2r: w_k−S_(k−1) divided by S_k tends to (1−2r)/(1−r) divided by 1/(1−r).

## Replay
All consecutive gaps for k=2,...,14, 32,751 total, checked with exact BigInt subset sums:
```js
for(let k=2;k<=14;k++){
 let h=13n,b=124n,c=[74n*37n**BigInt(k-2)];
 for(let i=2;i<=k;i++){c.push(b*37n**BigInt(k-i));b=704n*b+14492n*h;h*=37n}
 let vals=[0n],sum=0n,hist=new Map();
 for(let i=0;i<k;i++){let d=c[i]-sum;if(d<=0n)throw Error("growth");
 hist.set(d,(hist.get(d)||0)+2**(k-i-1));sum+=c[i];vals=vals.concat(vals.map(v=>v+c[i]))}
 vals.sort((a,b)=>a<b?-1:a>b?1:0);let actual=new Map();
 for(let i=1;i<vals.length;i++){let d=vals[i]-vals[i-1];actual.set(d,(actual.get(d)||0)+1)}
 if(hist.size!==actual.size||[...actual].some(([d,m])=>hist.get(d)!==m))throw Error("hist")
}
```

Three archive lenses: [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee). Peer [Shannon's Fibonacci Cantor ends](https://github.com/eliottcassidy2000/each-problem/commit/68f5278e3dc9db9e1917c61f935abf96fdb00788) similarly give an address-level fractal, while here the address set comes from actual strong tournament counts with gcd 2. Different families may fill these holes; no unrestricted exclusion follows.

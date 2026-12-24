# S338: the entire first strong terrace misses almost every prime and 7-prime target

Archive index 5396. The [research board](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session338_coverage_20261114/BOARD.md) asks for prime and 7p coverage by interacting interval corridors. We use the four-state all-order [terrace compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session337_rooted_line_surfaces_20261114/TERRACE.md), not a bounded search. The scope is this minimum-triangle terrace, not all tournaments.

**Theorem.** The number of distinct prime or 7p (p prime) ordinary Hamiltonian counts at most X attained anywhere on the first strong terrace is O(X^(199/200)). In particular it cannot cover either prime lane; almost every prime target and almost every 7p target are missed by this terrace. The proof actually bounds the number of eligible normalized gap words by that power, so repetitions only improve the bound.

## 1. Factorization at every positive-positive seam

For normalized gap word (r_1,...,r_k), first and last positive, use states (E,A,O,V), terminal H=E+A+2V. The positive gap r sends the state to (H,2^r(E+A+O+V),0,0). Hence immediately after a positive gap one has O=V=0, and if the next gap is also positive the next state is exactly (H,2^r H,0,0), i.e. the new block begins with the original initial vector scaled by the entire preceding count. The count factors at each such seam.

Each block begins and ends positive and has no adjacent positive gaps. Every block count is an odd integer >1. A block of just one positive gap has count 1+2^r, which is never 7. For two or more positive gaps its first gap contributes at least 3 and the next positive gap after q>=1 zeros multiplies its count by at least 5 (proved below). Thus no block has H=7. A prime count has exactly one block. A 7p count cannot split into two or more blocks because one necessarily has H=7. So both target lanes require one of the same restricted words:
    r_0, 0^q1, r_1, ..., 0^qj, r_j
with all r_i>=1 and q_i>=1. Small n=3,4 exceptions do not affect the theorem.

## 2. A contractive Dirichlet menu

Let a positive gap have just been processed, with O=V=0 and current H=E+A. Let Z(E,A,O,V)=(E+A+2V,A,E+V,O). For q>=0 define e_q=Z^q(1,0,0,0), a_q=Z^q(0,1,0,0). For any state v put C(v)=E+A+2V, D(v)=E+A+O+V. Both C(e_q),D(e_q) are <= the corresponding a_q values for every q: at q=0,1,2 this is a direct check; all four sequences satisfy the tribonacci recurrence from q=3. This last assertion follows by absorbing A/2 into O,V exactly as in the [zero corridor proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session337_rooted_line_surfaces_20261114/ZERO_CORRIDOR.md). Thus after q zeros and a positive r the new H obeys
    H_new >= H · L(q,r),   L(q,r)=C(e_q)+2^r D(e_q).
In particular L(1,1)=5 and all L(q,r)>=5. The initial gap gives H=1+2^r0. Consequently
    H(word)^(-s) <= (1+2^r0)^(-s) product_i L(q_i,r_i)^(-s).
The first sum over r0 converges for any s>0. If the continuation bank has sum <1, the total Dirichlet series over all one-block words converges by a geometric series. Then the number with H<=X is <= X^s times that constant.

## 3. Explicit rational certificate at s=199/200

Take s=199/200. Sum the 16×18 bank q<=16,r<=18 with each term rounded UP to the next millionth. The exact sum of these 288 ceiling numerators is 992288. No floating fractional powers are used: for x=L(q,r) take the least integer m with
    m^200 x^199 >= 10^1200.
Then m/10^6 >= x^(-199/200). For all q>16, D(e_q) is nondecreasing and D(e_(q+2))>=2D(e_q), while D(e_16)=16377>=2^13. Also 2^(-s)<51/100 exactly (integer power comparison). Use u=51/100. The total tail q>16, all r>=1, is bounded by 2 u^14/(1−u)^2 < 671/10^6. The tail q<=16,r>18 is <=16 u^19/(1−u)<91/10^6. Therefore the entire continuation sum is <(992288+671+91)/10^6=0.99305<1. This proves the fixed power saving.

Exact replay pseudocode:
```js
let e=[1n,0n,0n,0n], a=[0n,1n,0n,0n], sum=0n;
let Z=([E,A,O,V])=>[E+A+2n*V,A,E+V,O];
let C=v=>v[0]+v[1]+2n*v[3], D=v=>v.reduce((a,b)=>a+b,0n);
let d=1000000n, target=d**200n;
for(let q=1;q<=16;q++){
 e=Z(e); a=Z(a);
 if(C(e)>C(a)||D(e)>D(a))throw Error("order");
 for(let r=1;r<=18;r++){
  let x=C(e)+(1n<<BigInt(r))*D(e), u=x**199n, l=0n,h=d;
  while(l+1n<h){let m=(l+h)/2n;if(m**200n*u>=target)h=m;else l=m;}
  sum+=h;
 }
}
if(sum!==992288n||D(e)!==16377n)throw Error("certificate");
if(51n**200n*2n**199n<=100n**200n)throw Error("ratio");
if(1000000n*2n*51n**14n>=671n*100n**12n*49n**2n)throw Error("q tail");
if(1000000n*16n*51n**19n>=91n*100n**18n*49n)throw Error("r tail");
```

The prime number theorem makes X^(.995)=o(X/log X), proving the claim about both prime lanes. This is a structural limitation of the terrace that survives arbitrary zero corridors, unlike a finite catalogue of missing targets. It does not constrain deeper score levels or the full Chan–Pak conjecture. In particular the board's other research lanes remain necessary.

Three archive lenses: [interacting interval corridor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session337_rooted_line_surfaces_20261114/ZERO_CORRIDOR.md), [rooted fixed-depth obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session337_rooted_line_surfaces_20261114/exact/FIXED_DEPTH_OBSTRUCTION.md), [target-lane research board](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session338_coverage_20261114/BOARD.md). Compare [Shannon's second packing-base classification](https://github.com/eliottcassidy2000/each-problem/commit/fa93bd3aabf420ad9e1f6060c47fe27f4825342b), where the multiplicity of the second disjoint-cycle load gives a separate exact obstruction. Here two consecutive positive gaps force a multiplicative seam, and the remaining language has a genuinely subcritical counting menu.

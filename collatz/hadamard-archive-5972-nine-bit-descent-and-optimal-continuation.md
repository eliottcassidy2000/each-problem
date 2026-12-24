# S5972 — nine-bit Collatz descent certificate and optimal sparse continuation register

[Source: eventual-zero binary addresses](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_eventual_zero_binary_address_20261209/README.md). Its entire weight≤8 tree closes at depth 552. Extend the physical tree by one full Hamming layer, not by a finite height restriction.

## 1. Exact theorem for every positive integer of binary weight at most nine

The sharp maximum coefficient stopping time is now **634 shortcut steps**, attained at the least witness with bits
```
{0,1,2,6,39,47,98,339,440}.
```
At that witness the first crossing is after precisely 400 odd steps and has slope 3^400/2^634≈0.9896568543. The first actual descent is at 634 as well. For every positive seed n>1 of weight≤9 the first coefficient crossing is a strict actual first descent (no earlier descent is possible while slope≥1 and intercept≥0). This proves a uniform first-descent theorem on an unbounded-height infinite set; it does not prove every consequent orbit consists of this weight class.

The depth-first exhaustive BigInt search kept the exact source's four-coordinate state (j,a,x,P,w), a the canonical prefix, x=T^j(a), P=3^o, w=weight. For each permitted next bit b, form a'=a+b 2^j, y=x+bP, x'=T(y), P'=P·3^(y mod2), w'=w+b. Stop the branch whenever P'<2^(j+1). At a cut with a'>1 require x'<a'. Since any higher lift changes x'−a' by the negative integer P'−2^(j+1) times the lift parameter, every such cylinder certifies actual descent. At the only cuts a'=0,1 the equality at the canonical representative becomes strict for any nonzero lift; seed1 itself is excluded from strict descent.

Exact counts:
- 258,919,549 live states including the root.
- 12,331,488 coefficient-cut leaves, including 11,713,071 with weight nine.
- Peak simultaneous live width 2,128,438.
- No live state at depth 634 or later, no failed descent check.
- Per weight leaf counts (0..9): 1,1,1,2,5,103,1786,31207,585311,11713071.
- Per weight maxima: 1,2,4,7,59,137,214,365,552,634. The first nine agree with the archived independently supplied breadth-first replay.

The latter maximum is **sharp** because the recorded witness realizes it. All seed cylinders with greater high bits were already discharged, which is the key distinction from testing an interval of integers.

## 2. Exact two-probe receiver at every finite horizon

For a live prefix at fixed j, any future input suffix z (integer encoding the next L bits) starts at x+Pz at time j. Its next L parities are the ordinary parity-code permutation of (x+Pz) mod 2^L. Thus two states are equivalent for ALL next-L parity continuations iff
```
x≡x' mod2^L, P≡P' mod2^L.
```
Necessity requires only the all-zero suffix and the suffix z=1, both of weight at most one; by parity-code bijectivity the first recovers x, the second x+P. Sufficiency follows for all z. For infinite future parity equivalence the corresponding exact integer pair (x,P) is necessary and sufficient. This is an actual two-leg reconstruction, not just an analogy to tournament rows.

For L≥3, P ranges over the formal subgroup <3> modulo 2^L, exactly residues 1 or 3 mod8, of size 2^(L−2). This follows from v2(3^(2k)−1)=3+v2(k); odd powers lie in the independent mod8 class3. There are 2^(2L−2) formal continuation states. Therefore any binary read must use at least 2L−2 answers in the worst case. The bound is ATTAINED by retaining all L parities from suffix 0 and only parity positions 1,3,4,…,L−1 from suffix 1 (zero-based). Position0 is determined by x parity and P being odd. Position1 reads y mod4 once position0 is known, and hence P mod4. This uniquely determines P mod8 within {1,3}; now the first three parities of y=x+P are determined, including omitted position2. All remaining parities are read. Exactly L+(L−2) bits decode the complete pair. For L=3,4,…,10, independent formal-state replay checks all 349,520 possible signatures, with no collision at each depth.

This is sharp for the formal state family, not a claim that every pair occurs at one prescribed physical tree level. To preserve coefficient *thresholds* rather than just parity, retain the exact exponent o in addition, because a residue of P alone does not determine its comparison against 2^j. At equal depth, weight, image x and exponent o, canonical prefixes may be merged if we retain multiplicity and the minimum a: all future suffixes have identical carry/threshold dynamics and add the same high bits; the minimum representative is the hardest actual-descent test. This is an exact optional DAG compression and addresses the source's need to combine failing information quotients rather than dropping the lost bit.

## 3. Next layer: a sharper lower witness, not an upper bound

Enumerating each possible new bit below position634 on the nine-bit maximum gives a ten-bit seed of stopping time761 (add 625). A bounded three-round beam of high-bit changes around the best ten such extensions (27,888 distinct tested seeds) improves the lower witness to **818**:
```
{0,1,2,6,39,47,98,339,530,592}.
```
Independent one-step replay gives both actual and coefficient first descent at 818 with 516 odd steps. This is only a lower bound for the weight-ten maximum; that layer is not exhausted. For efficient future leaf work after weight exhaustion, skip maximal initial odd run via r=v2(x+1), x'=(3^r(x+1)>>r)−1, j'=j+r, o'=o+r. No coefficient crossing occurs in this odd run. Then skip the maximal even run of length e=v2(x) up to the first crossing offset bit_length(3^o)−j (if not greater than e). Otherwise finish the run and repeat. This is an exact terminal decoder with no guessed cutoff; it was used for the bounded witness search.

## 4. Replays

Run the following integer DFS (258 million live states; depth-first keeps only O(depth) nested states and counters, versus peak 2.1 million breadth-first). The maximum guard 3000 is not taken as a proof; it throws on any survivor at that depth.

```js
const cap=9,MAX=3000,bit=Array.from({length:MAX+1},(_,i)=>1n<<BigInt(i));
const best=Array(cap+1).fill(0),smallest=Array(cap+1).fill(null),width=Array(MAX+1).fill(0),leaves=Array(cap+1).fill(0);
let nodes=0;
function dfs(j,n,x,P,w){
 width[j]++;nodes++;if(j>=MAX)throw Error("unsettled survivor");
 let den=bit[j+1];
 for(let b=0;b<=1&&w+b<=cap;b++){
  let a=b?n+bit[j]:n,y=b?x+P:x,odd=y&1n,Q=odd?3n*P:P,z=odd?(3n*y+1n)>>1n:y>>1n,W=w+b;
  if(Q>den)dfs(j+1,a,z,Q,W);else{
   leaves[W]++;if(a>1n&&z>=a)throw Error("not descended");
   if(a===0n&&(j!==0||z!==0n)||a===1n&&(j!==1||z!==1n))throw Error("exception");
   if(j+1>best[W]||j+1===best[W]&&(smallest[W]===null||a<smallest[W])){best[W]=j+1;smallest[W]=a}
  }
 }
}
dfs(0,0n,0n,1n,0);
const bits=n=>{let a=[],i=0;while(n>0n){if(n&1n)a.push(i);i++;n>>=1n}return a};
console.log({nodes,leaves,peak:Math.max(...width),best,witnessBits:smallest.map(bits)});
```

And independent two-probe signature replay:
```js
let total=0;
for(let L=3;L<=10;L++){let N=2**L,mask=N-1,par=Array(N);
 for(let x=0;x<N;x++){let y=x,w=0;for(let j=0;j<L;j++){let b=y&1;w|=b<<j;y=b?(3*y+1)/2:y/2}par[x]=w}
 let used=new Set();for(let x=0;x<N;x++)for(let p=1;p<N;p+=2)if(p%8===1||p%8===3){
  let W=par[(x+p)&mask],partial=(W>>1&1)|((W>>3)<<1),key=(par[x]<<(L-2))|partial;
  if(used.has(key))throw Error("collision");used.add(key)}
 if(used.size!==2**(2*L-2))throw Error("size");total+=used.size
}
console.log(total);
```

Historical roots: S5970 irrational shell survivor count gives full scalar phase but not surviving sparse addresses; S5971 every-depth 3-adic inverse isometry is the complementary direction; S5965 full Frobenius polynomial prevents evaluating away exactly the continuation part. Heraclitus's two weighted inertia reads and Euclid's cubic observation budget are complementary examples of sharp formal information costs. The exact nine-layer result extends a genuinely infinite family; no general sparse-weight induction, Terras conjecture, or Collatz proof is claimed.

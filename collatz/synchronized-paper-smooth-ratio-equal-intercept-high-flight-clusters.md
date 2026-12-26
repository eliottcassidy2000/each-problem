# Supplied synchronized-pairs paper: exact smooth-ratio affine coalescence exceptions

Continues the [signed first-hit area certificate](https://github.com/eliottcassidy2000/each-problem/commit/4358d5efe00f9d64c45bebdcb3b49e57ebe9b722), and the [high-flight asynchronous log-ray bound](https://github.com/eliottcassidy2000/math/commit/e6c7a1d60a7c0f813170814d8c6f054807004841). The latter necessarily excludes exact 2/3-unit ratios from its nonzero logarithmic form. Here we construct literal positive high-altitude families in one exceptional class, synchronous but with unequal odd counts. These are ordinary coalescences, **not** synchronized pairs as defined in the supplied paper (that definition includes equal counts).

For a shortcut parity word w of length n, set k=#odds and ρ=Σ_{i: w_i=1} 3^(#odds after i)2^i. On the unique residue x≡−ρ·3^(−k) mod2^n,
`
T^n x=(3^k x+ρ)/2^n.
`
The parity-word residue correspondence is bijective by the standard affine induction.

## Exact smooth coalescence rule

For two words w,v of common length n, with k_w−k_v=j>0, set y=3^j x. Their affine slopes on x then agree. An actual pair on this exact ratio has equal terminal iff ρ_w=ρ_v. When that equality holds, both markings are simultaneously realizable on the entire residue x≡−ρ_w 3^(−k_w) mod2^n, because 3^j x≡−ρ_v3^(−k_v). Every sufficiently large positive residue representative is a literal pair at any desired high altitude on both premeeting legs: each finite prefix is a positive affine slope times x plus a nonnegative constant, so its height tends to infinity with x.

An earlier synchronous equality that holds identically on the residue ray would require both count difference j and equal prefix ρ. Any other earlier equality is at most one x, as two distinct affine functions can meet at only one point (parallel unequal functions never meet). Likewise each leg's internal repetitions on the finite window can occur for at most finitely many x: slopes of two different times cannot coincide by unique factorization of powers of 2 and3. Thus whenever no earlier identical prefix equality exists, all sufficiently large representatives first meet exactly at n, and each premeeting leg is distinct. Prepending identical even words and scaling both roots by the corresponding power of two gives arbitrarily late synchronous joins while maintaining the exact 3^j root ratio.

This shows the exceptional smooth-ratio case cannot be removed from a high-flight exclusion theorem simply by demanding arbitrarily large heights or distinct prefixes. It does not contradict equal-count high-flight quotas in [X,2X], since distinct members of a 3-power ray have ratios at least 3.

## Exact least-length finite frontiers

Exhaustively enumerate all words through length18 using the recurrence ρ→3ρ+2^i at an odd position i, otherwise unchanged. At fixed (ρ,k,n) the word is unique (by parity residue bijection). Group by ρ and compare counts. For j=1,…,7 the least lengths of smooth equal-rho collision are as follows (word bits are temporal left to right):

|j|least n|ρ|smaller-root word|larger-root word|x residue mod 2^n|
|---:|---:|---:|---|---|---:|
|1|5|19|11100|10001|23|
|2|9|259|100101100|100000001|237|
|3|9|259|111100100|100000001|79|
|4|14|8207|11001011100100|11000000000001|3315|
|5|14|8225|11111110000100|10010000000001|2431|
|6|17|90157|11011111011010000|11000000000001001|93211|
|7|17|71689|11111011011010000|10000000000100001|40351|

Minimality precludes any earlier identical affine prefix equality and therefore supplies first common terminals for sufficiently large representatives. Each listed family has a literal large integer check using the same exact shortcut map. E.g. j=1, x=23 mod32 gives the first pair 23,69→20 at time5; large x on this ray gives an arbitrarily high first join via words 11100 and 10001.

## Six-root batch at time 18

The first six-count collision occurs at n=18 and ρ=132041, with counts 10,9,8,7,6,5 and masks 39327,39385,53447,53457,131215,131241 (bit i is position i). For x≡63455 mod262144, all six roots x,3x,…,3^5x reach the same terminal at time18. The complete affine cluster is unbounded in scale. On x=262144063455 the terminal is 59049014294. Direct actual root list:
`
262144063455
786432190365
2359296571095
7077889713285
21233669139855
63701007419565
`
Distinct occupied position counts at clocks 0..18 are 6,6,6,6,6,5,4,3,3,3,3,3,3,3,3,2,2,2,1. These are nested early submerges (not all pairwise first meetings at n). The census shows at most five distinct counts per intercept through n=17.

The six-way example is a concrete marked-coalescence tree not detected by unmarked endpoint equality. Every equal-time same-ratio pair in this cluster has different cumulative odd counts, so the paper's permanent synchronization equivalence still does not place any two in the same class.

## Replay

All 2^n masks for each n=1..18; exact intercept grouping and first witnesses, followed by direct BigInt high-ray checks for gaps1..7. All rho values and masks here fit exact JavaScript integers.
```js
let first={},maxima=[];for(let n=1;n<=18;n++){let map=new Map;for(let w=0;w<1<<n;w++){let rho=0,k=0;for(let i=0;i<n;i++)if(w>>i&1){rho=3*rho+(1<<i);k++}let a=map.get(rho);if(!a){a=new Map;map.set(rho,a)}if(a.has(k))throw 'distinct words with same count and rho';for(let [j,v]of a){let d=Math.abs(j-k);if(!first[d])first[d]={n,rho,hi:k>j?w:v,lo:k>j?v:w,khi:Math.max(j,k),klo:Math.min(j,k)}}a.set(k,w)}let b=[...map].reduce((m,a)=>a[1].size>m[1].size?a:m,[0,new Map]);maxima.push([n,b[0],[...b[1]]]);}
const T=x=>x%2n?(3n*x+1n)/2n:x/2n;for(let v=1;v<=7;v++){let a=first[v],N=1n<<BigInt(a.n),r=0n;while((3n**BigInt(a.khi)*r+BigInt(a.rho))%N)r++;let x=r+N*1000000000n,y=x*3n**BigInt(v),P=0,Q=0;for(let j=0;j<a.n;j++){if(x%2n)P|=1<<j;if(y%2n)Q|=1<<j;x=T(x);y=T(y);if(x===y&&j+1<a.n)throw 'early'}if(x!==y||P!==a.hi||Q!==a.lo)throw 'ray'}
console.log(first,maxima);
```

No claim for every j or for all rational rays. The paper's large-deadline upper bound for synchronized (equal-count) pairs is still open. This isolates a genuine exceptional line for the related broader coalescence problem.

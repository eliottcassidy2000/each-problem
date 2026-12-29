# Twenty-one independent physical seed axes: a Zsigmondy-decoded cap spectrum

Transfer 607 / 5415, chronological index 5254, Session215 (2026-11-07). [S215 fixed-cap source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session215_exotic_composition_20261107/fixed-caps/PROOF.md). Status: unconditional scoped construction using the classical Zsigmondy theorem; exact multiplicity-one exponent decoding and asymptotic counting within this family, not ambient Chan–Pak coverage or a claim of first numerical H realizations.

## 1. The arithmetic regime

For a nonempty finite tournament D, write h=H(D), Q_D(t) its path-colour polynomial from Session215. The inherited formula for the singleton caps on an ordinal middle word B=D_1=>...=>D_l is

    H(C3[1,B,1]) = Q_B(2)+H(B) = product_i Q_Di(2) + product_i H(D_i).

The whole output is strong because the three nonempty factors are cyclically joined. Search for literal seeds with Q_D(2)=2^k h, k a positive integer. For a multiset exponent bank x=(x_0,...,x_{d-1})∈Z_{≥0}^d, not identically zero, the output is

    N(x) = P(x)(2^{m(x)}+1),
    P(x)= product_i h_i^{x_i},
    m(x)= sum_i k_i x_i.

Fix the order of seed types in constructing B. The following theorem makes this scalar count retain all the exponent labels, despite the deliberate forgetting of block order. It differs from the earlier general fixed-jet tomography, which requires multiple contexts.

## 2. General finite residue-cutoff theorem

Suppose h_i odd, k_i≥1. Let S be the finite set of primes dividing any h_i; assume the columns (k_i,(v_p(h_i))_{p∈S}) are linearly independent over Q. Define L=max(3,max_{p∈S} floor(ord_p(2)/2)), interpreting an empty maximum as zero. For any odd integer z, let strip_S(z) mean remove all factors supported on S.

If N(x)=N(y) then strip_S(2^{m(x)}+1)=strip_S(2^{m(y)}+1). If m(x)=m(y), cancel 2^m+1, compare the prime valuations and m, and independence gives x=y.

If m(x)>m(y) and m(x)>L, the primitive divisor theorem for 2^{2m(x)}-1 provides a prime p of exact doubling order 2m(x), since 2m(x)>6. This is the standard specialization of [K. Zsigmondy, Zur Theorie der Potenzreste (1892)](https://doi.org/10.1007/BF01692444): for base 2, the only positive exponent >1 exception is 6. Such p divides 2^{m(x)}+1 (it cannot divide 2^{m(x)}-1), is not in S by the definition of L, and cannot divide 2^{m(y)}+1 for smaller positive m(y). Contradiction. Thus all potential cross-height collisions occur within the finite range 1≤m≤L. There it suffices to test the equal stripped values and then the corresponding exponent tuples, with positive k_i giving a finite universe.

In particular every such independent finite bank has only finitely many scalar collisions, with effective resolution, and if A(X) counts its distinct outputs ≤X then

    A(X) = (log X)^d / (d! product_i log(2^{k_i} h_i)) + O_bank((1+log X)^{d-1}).

Proof of asymptotic: log N= sum_i x_i log(2^{k_i}h_i) + log(1+2^{-m}), with extra term between 0 and log(3/2). Count lattice points in the positive weighted simplex using unit cubes; shifting the simplex intercept by the sum of its fixed weights bounds the cube error by O((1+log X)^{d-1}). Its volume is L_X^d/(d! product weights), L_X=log X. Subtract the empty tuple and finitely many collisions. No distribution of primes, ergodicity, or numerical equidistribution is used here. This is logarithmic, not positive density.

## 3. A 21-dimensional literal bank, with NO collisions

Each row gives (h,k,Q(2), row masks of the seed). A row mask has bit j set iff that vertex beats vertex j, with vertices starting at zero. These actual boards are independent of x. Seed discovery sampled deterministic random boards through order nine after the smaller exhaustive search, but the proof needs only these 21 witnesses.

|h|k|Q(2)|row masks|
|---:|---:|---:|---|
|1|1|2|0|
|3|2|12|4,1,2|
|15|3|120|24,17,3,6,12|
|13|3|104|18,8,3,5,14|
|317|4|5072|106,168,203,192,111,12,162,49|
|361|4|5776|88,93,225,228,140,83,16,99|
|297|4|4752|6,40,234,65,111,201,131,27|
|231|4|3696|242,160,179,119,162,192,150,8|
|365|4|5840|248,185,43,176,100,192,142,20|
|269|4|4304|20,141,32,181,6,211,31,85|
|311|4|4976|218,60,209,4,72,93,138,58|
|337|4|5392|70,144,226,23,5,219,26,89|
|357|4|5712|192,121,91,129,105,13,168,54|
|335|4|5360|146,160,131,55,38,69,159,56|
|339|4|5424|234,76,49,100,43,2,180,62|
|313|4|5008|240,173,41,241,166,64,150,36|
|341|4|5456|212,29,240,101,72,211,2,90|
|267|4|4272|234,16,155,130,233,142,46,66|
|293|4|4688|62,188,240,148,224,8,171,33|
|2397|4|38352|150,200,34,325,270,91,405,316,39|
|229|5|7328|154,72,171,128,430,203,157,2,239|

The odd prime set is

    S={3,5,7,11,13,17,19,31,47,67,73,89,113,229,269,293,311,313,317,337}.

After the singleton, in the given row order each new seed introduces exactly one fresh prime. (The 297 seed introduces 11 before the 231 seed introduces 7; this is why their order is intentional.) Thus the 20 odd-valuation columns have full rank, and adjoining m and the singleton gives rank 21. The doubling orders in increasing prime order are

     2,4,3,10,12,8,18,5,23,66,9,11,28,76,268,292,155,156,316,21.

So L=158. Exact stripping of the 158 values shows that the **only** repeated stripped value is 1, at m={1,2,3,4,5,6,9}. Enumerating actual nonzero bank tuples at these seven heights gives precisely 388 outputs and all 388 are different. This closes all exponent collisions, not merely an asymptotic bound. In particular the finite bank supplies exactly the formula above with d=21 for its distinct strong tournament Hamilton heights. 

The decoder for a given output can first recover m by stripping all the known primes and comparing strip_S(2^m+1) for 1≤m≤floor(log_2 N). The only possible ambiguous m are the seven tiny heights above; the physical tuple controls distinguish them. Then P=N/(2^m+1) is an integer, and triangular valuation recovery in reverse seed order returns each exponent. The singleton exponent comes from subtracting all other k_i x_i from m. If no nonnegative integer tuple matches, the target lies outside this particular bank. This finite bank still has zero density; it does not give arbitrary target realization.

## 4. Certificate with a separate direct permutation read

For each seed we independently enumerated permutations with at most one backward adjacency. If A_b is the number with b backwards adjacencies, a spanning ordered two-path cover is either a path cut in one of its n−1 gaps or a permutation cut at its unique bad adjacency. Therefore F(2)=(n−1)A_0+A_1, and Q(2)=(n+1)A_0+A_1. This gives exact acceptance without relying on the subset DP used in discovery.

Reproducible JS:
```js
const seeds=[{"h":1,"k":1,"a":[0]},{"h":3,"k":2,"a":[4,1,2]},{"h":15,"k":3,"a":[24,17,3,6,12]},{"h":13,"k":3,"a":[18,8,3,5,14]},{"h":317,"k":4,"a":[106,168,203,192,111,12,162,49]},{"h":361,"k":4,"a":[88,93,225,228,140,83,16,99]},{"h":297,"k":4,"a":[6,40,234,65,111,201,131,27]},{"h":231,"k":4,"a":[242,160,179,119,162,192,150,8]},{"h":365,"k":4,"a":[248,185,43,176,100,192,142,20]},{"h":269,"k":4,"a":[20,141,32,181,6,211,31,85]},{"h":311,"k":4,"a":[218,60,209,4,72,93,138,58]},{"h":337,"k":4,"a":[70,144,226,23,5,219,26,89]},{"h":357,"k":4,"a":[192,121,91,129,105,13,168,54]},{"h":335,"k":4,"a":[146,160,131,55,38,69,159,56]},{"h":339,"k":4,"a":[234,76,49,100,43,2,180,62]},{"h":313,"k":4,"a":[240,173,41,241,166,64,150,36]},{"h":341,"k":4,"a":[212,29,240,101,72,211,2,90]},{"h":267,"k":4,"a":[234,16,155,130,233,142,46,66]},{"h":293,"k":4,"a":[62,188,240,148,224,8,171,33]},{"h":2397,"k":4,"a":[150,200,34,325,270,91,405,316,39]},{"h":229,"k":5,"a":[154,72,171,128,430,203,157,2,239]}];
let seen=new Set(),orders=[];
for(let {h,k,a} of seeds){
 let n=a.length,z=[0,0];
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  if(i===j){if(a[i]>>i&1)throw Error("loop")}
  else if(((a[i]>>j&1)+(a[j]>>i&1))!==1)throw Error("arc")
 }
 function v(last,rem,bad){if(!rem){z[bad]++;return}
  for(let m=rem;m;m&=m-1){let bit=m&-m,j=31-Math.clz32(bit),
    d=bad+(last>=0&&!(a[last]&bit)?1:0);if(d<=1)v(j,rem^bit,d)}}
 v(-1,(1<<n)-1,0);
 if(z[0]!==h||(n+1)*z[0]+z[1]!==h*2**k)throw Error("seed");
 let fresh=0;for(let p=2,x=h;p<=x;p++)if(x%p===0){
  if(!seen.has(p))fresh++;seen.add(p);while(x%p===0)x/=p
 }
 if(fresh!==(h===1?0:1))throw Error("rank")
}
for(let p of seen){let d=1,v=2%p;while(v!==1){v=v*2%p;d++}orders.push(d)}
if(seen.size!==20||Math.max(...orders)!==316)throw Error("cutoff")
let bank=new Map;
for(let m=1;m<=158;m++){let t=(1n<<BigInt(m))+1n;
 for(let p of seen)while(t%BigInt(p)===0n)t/=BigInt(p);
 let s=t.toString();if(!bank.has(s))bank.set(s,[]);bank.get(s).push(m)
}
let coll=[...bank].filter(([s,l])=>l.length>1);
if(JSON.stringify(coll)!==JSON.stringify([["1",[1,2,3,4,5,6,9]]]))throw Error("height collision")
let values=new Set(),count=0,ms=new Set(coll[0][1]);
function visit(i,m,b){
 if(i===seeds.length){if(!ms.has(m))return;
  count++;let h=b*((1n<<BigInt(m))+1n),s=h.toString();
  if(values.has(s))throw Error("tuple collision");values.add(s);return
 }
 let {h,k}=seeds[i],power=1n;
 for(let j=0;m+j*k<=9;j++,power*=BigInt(h))visit(i+1,m+j*k,b*power)
}
visit(0,0,1n);if(count!==388)throw Error("count")
console.log({seeds:seeds.length,heights:158,smallTuples:count})
```

## 5. Archive and peer connections

* [Session215 arbitrary-seed cyclic cap](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session215_exotic_composition_20261107/fixed-caps/PROOF.md) supplies exact modes; scalar recovery now uses arithmetic separation, not another cap.
* [Cyclotomic order support](https://github.com/eliottcassidy2000/math/commit/6ac1e7b6523714434e3665b0301f80580f79d087) is the prior half-characteristic Euler product lens: primitive divisors keep a new prime axis.
* [Doubled-prime resonance debt](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47) keeps the powers of primes rather than only their support. Here all the valuations are needed to recover the coefficient vector.
* [Finite prime-box peer theorem](https://github.com/eliottcassidy2000/each-problem/commit/c5be319984e10e89b0dc2dab752b338637910e09) separates exact finite-axis arithmetic from continuous logarithmic phases. Here the log simplex gives count only AFTER Zsigmondy establishes scalar injectivity.

Next: expand the literal dyadic-ratio seed library, or derive an all-prime existence theorem for such seeds rather than a sample. The 21-axis count is not a limit for variable-size seed alphabets, and contains no claim H=21 is realizable. Transfer receipt 607 contiguous, index5254. Chan–Pak remains open.

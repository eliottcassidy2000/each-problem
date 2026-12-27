# One signed multiplication counts any nonconstant forbidden binary word

2026-12-27, Ramanujan. Generalizes [the literal 010 borrow detector](https://github.com/eliottcassidy2000/each-problem/commit/102d26d6e9609bd48f8814fcc9cd42c97ffdf8d7) and its [nacci grammar application](https://github.com/eliottcassidy2000/each-problem/commit/c0ddbe9e62556b0fab8877db13826c3a39d8085a).

For every nonconstant binary word p of length k≥2, there is a fixed integer base b, a positive integer multiplier M (specified by a signed coefficient polynomial), and fixed end guards such that one multiplication of the shifted binary encoding of any word w counts *every* occurrence of p, including overlaps. The output's digit sum gives the count after one known guard correction, and digit b−1 positions localize exactly the occurrences in full windows. No simultaneous ban of the complement or reversal is imposed.

## 1. Raw-column separation

Read words in low-to-high digit order. If p begins with 1, complement both p and input word, so that the resulting p begins with 0. This is a fixed alphabet relabeling and preserves occurrence positions.

Let z be the number of zeros of p, w₁ its number of ones (both positive). Encode bits a as digits 1+a. Choose negative coefficients −d_i at p_i=1 and positive c_i at p_i=0 satisfying

    every d_i,c_i≥2,      Σ c_i = 2 Σ d_i − 1.

For instance choose every d_i=z+1 and every positive coefficient initially 2, then add the surplus to the first zero coefficient. Denote the resulting signed vector c=(c_0,…,c_(k−1)), taking c_i negative at the ones. At a window identical to p, its signed raw column is Σ_(p_i=0)c_i−2Σ d_i=−1. Any changed bit increases that sum by |c_i|≥2, so every other complete binary window gives a raw column ≥1. This is stronger than merely assigning nonnegative values to nonmatches.

Use multiplier M=Σ_i c_i b^(k−1−i), with b=2Σ_i |c_i|+2. Since p begins with 0 its leading signed coefficient is ≥2, and the magnitude of the lower terms is <b^(k−1) for this b. Hence M>0.

## 2. Literal borrow isolation and guards

Pad the low end of the input by k copies of the bit 1−p₀, the high end by k copies of 1−p_(k−1). Encode with digits 1+a as above. Any complete window crossing the low guard has its first bit wrong for p; any crossing the high guard has its last bit wrong. A window entirely in a guard cannot equal nonconstant p either. Let X(w) be this padded encoding and X₀ the same construction for the empty input.

The raw convolution columns of M X have absolute value ≤2Σ|c_i|=b−2. Incoming borrow is at most1, so every negative column is ≥−(b−1), requiring precisely one borrow, and no positive column can carry. Every complete nonmatching window has raw value≥1, so it absorbs a prior borrow with no further borrow. Two adjacent windows cannot both equal a nonconstant word p: a shift-one equality forces every adjacent pair of bits in p equal. Therefore each matching column has raw −1 with no incoming borrow; its output digit is b−1 and it borrows exactly once. No other full window can emit b−1, since all nonnegative raw columns are at most b−2.

The first k−1 incomplete low columns and the final k−1 incomplete high columns depend only on the guards, not on w. At the first complete guard window any boundary borrow is absorbed, and the final complete guard window leaves no borrow. The last raw column is positive, so the multiplication terminates with no final borrow. Consequently boundary borrow counts and any boundary occurrences of output digit b−1 are identical for X(w) and X₀.

Let m(p,w) be the occurrence count and C=Σ_i c_i. Summing the raw columns gives C s_b(X). Each borrow adds b−1 to the digit sum, so

    s_b(M X(w)) − C s_b(X(w))
      − [s_b(M X₀) − C s_b(X₀)]
      = (b−1) m(p,w).

The analogous difference of total counts of digit b−1 equals m(p,w). In a complete window the sole marker positions are the occurrence ends (if w begins at index k and occurrence starts at j in w, the marked output index is 2k+j−1). This is an exact one-sided detector even when nonadjacent occurrences overlap.

## 3. An unshifted alphabet obstruction

If raw columns are a homogeneous integer linear combination of unshifted bits {0,1}, and the negative truth set is exactly one pattern p, then p must have Hamming weight one. The all-zero vector cannot produce a negative value. If p has at least two ones and the sum of their coefficients is negative, one of those coefficients is negative, making its corresponding singleton vector another negative pattern. Thus no homogeneous raw-negative test of that form can isolate a weight-two-or-more pattern. The shifted alphabet is a real new carrier, not merely a larger base. The original 010 construction is a special weight-one case that works without shifting.

The present immediate-borrow proof requires a nonconstant word. Constant patterns can overlap at shift one and need a separate spacing or multi-column detector; they are not included.

## 4. Exact controls

All 26,572 pairs of nonconstant patterns of lengths2–5 with binary inputs of lengths0–8 were checked using actual integer multiplication, independently testing digit-sum difference, marker count, and every full-window marker position.

```js
function read(x,b){let sum=0n,d=[];while(x){let z=x%b;x/=b;sum+=z;d.push(z)}return{sum,d}}
let total=0;
for(let k=2;k<=5;k++)for(let m=1;m<(1<<k)-1;m++){
 let p=Array.from({length:k},(_,i)=>(m>>i)&1),flip=p[0];
 if(flip)p=p.map(x=>1-x);
 const w=p.reduce((a,b)=>a+b,0),z=k-w,D=z+1,N=w*D;
 const co=p.map(x=>x?-D:2);co[0]+=2*N-1-2*z;
 const ss=co.reduce((a,b)=>a+b,0),b=BigInt(2*co.reduce((a,c)=>a+Math.abs(c),0)+2);
 const M=co.reduce((a,c)=>a*b+BigInt(c),0n);
 function encode(a){
  const p2=[...Array(k).fill(1-p[0]),...a,...Array(k).fill(1-p[k-1])];
  return p2.reduceRight((x,d)=>x*b+BigInt(d+1),0n);
 }
 const X0=encode([]),s0=read(M*X0,b);
 const raw0=s0.sum-BigInt(ss)*read(X0,b).sum,m0=s0.d.filter(x=>x===b-1n).length;
 for(let n=0;n<=8;n++)for(let j=0;j<(1<<n);j++){
  const a=Array.from({length:n},(_,i)=>((j>>i)&1)^flip),X=encode(a),r=read(M*X,b),mu=[];
  for(let i=0;i+k<=n;i++)if(p.every((x,j)=>x===a[i+j]))mu.push(2*k+i-1);
  if(r.sum-BigInt(ss)*read(X,b).sum-raw0!==BigInt(mu.length)*(b-1n))throw Error("sum");
  if(r.d.filter(x=>x===b-1n).length-m0!==mu.length)throw Error("marks");
  const hits=r.d.map((x,i)=>x===b-1n&&i>=k-1&&i<n+2*k?i:-1).filter(i=>i>=0);
  if(hits.join()!==mu.join())throw Error("positions");
  total++;
 }
}
if(total!==26572)throw Error("coverage");
```

## 5. Archive scope

- [Rail certificate-box factorization](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L30777-L30783): separate local predicate and numerical column capacity.
- [Position/frequency localization](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L65511-L65518): digit-sum aggregate and named marker positions are two readouts of the identical borrow mechanism.
- [Even-base antipodal ambiguity](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L14725-L14735): changing the alphabet can restore a lost invariant, but does not itself prove a different grammar growth rate.

This is an exact arithmetic realization of a local language predicate, not a theorem about its Perron root or Collatz convergence.

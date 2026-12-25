# Polynomial-time enumeration of all integer rank-rotation receipts at a fixed period

2026-12-25. Extends [the single global congruence and Smith ladder](https://github.com/eliottcassidy2000/each-problem/commit/1df85d5da737f56faf466c7fd72efadbf8b48346) and the peer's two-sided burst-code separation. As in those notes this concerns the conditional normalized rank-rotation model for positive cycles of small relative peak, not general Collatz convergence.

Fix k,r with 1≤r<k and gcd(k,r)=1, and start the rank permutation at rank zero. The wrap word b_i is uniquely determined by this rotation, with r wraps. The two local physical intercepts may be expressed as 3−q_(i+1), where q is the upper-lift bit, after factoring β_i in
`d_i v_(i+1)=a_i v_i+β_i(3−q_(i+1))`
with (d,a,β)=(8,9,2) off wrap, (4,3,1) on wrap. These are necessary model equations; all endpoint residue and block-validity checks are retained separately.

## Exact integer decoder, without enumerating bit words

Define E=3k−r, A=2k−r, D=2^E−3^A. When D≤0 no positive receipt is possible because all intercepts are positive. Otherwise put
`W_i=β_i Π_(j<i)d_j Π_(j>i)a_j,quad S=Σ_i W_i.`
The global receipt is D M=3S−Σ_i W_i q_(i+1). Every candidate integer M lies in the interval [ceil(2S/D), floor(3S/D)]. **Enumerate its integers, not the 2^k words.**

For each integer M compute B=3S−DM. The coefficient valuations v₂(W_i)=Σ_(j≤i)log₂d_j−2 are strictly increasing. Decode greedily from the first term onwards: if B is not divisible by 2^v₂(W_i), reject; otherwise bit q_(i+1) is the parity of B/2^v₂(W_i), because W_i divided by that power is odd and every later term is even. Subtract q W_i. At the last term accept iff the remainder is zero. This is exact and has no backtracking. The previous one-congruence theorem then reconstructs every v_i as an integer and verifies return. Conversely every integer receipt in the model passes this search. Reject any result violating the sorted half-open strip, M normalization, residue/lift and actual shortcut conditions. A primitive cycle within this model cannot be missed. No claim for cycles outside the model.

## Complexity

The balanced mechanical wrap word means every consecutive l-step string has number of wraps floor(rl/k) or ceil(rl/k). Since 3^A/2^E<1, any consecutive subproduct of a_i/d_i is bounded by 3/2. Indeed a_i/d_i=9/8 off wrap, 3/4 on wrap; the ratio to the full per-step geometric mean differs by a factor at most 3/2. Since β_i/d_i=1/4, W_i/2^E≤3/8. Thus S≤(3/8)k2^E and the number of candidate integers M is at most
`1+(3/8)k/(1−3^A/2^E).`
The latter denominator is 1−exp(−Λ) for Λ=E ln2−A ln3>0. For Λ≥1 this is bounded below by a constant. If 0<Λ<1, the independently checked effective two-log estimate with exponent 4.27 from the earlier [Padé-cycle certificate](https://github.com/eliottcassidy2000/each-problem/commit/01851119c5611073ddea0bbe809e5f7bf5f938fb) gives Λ>2^−52 A^−4.27 once A≥2. Therefore the number of integers to test is O(k^5.27) with an explicit (large) constant. Each integer and coefficient uses O(k) bits; computing the coefficients, greedy word, reconstructed heights and physical checks takes polynomial time in k. Summing over at most k rotation steps r preserves polynomial complexity. The exponent can also be improved for large k by applying the sharper checked large-order measure.

This is stronger algorithmically than a polynomial-size separated code: it explicitly lists every integral receipt in time polynomial in the *length parameter k* (not its binary encoding). It is not an effective finite upper bound on the unbounded possible period. The constants make literal enumeration at very large k impractical; the benefit is a new finite proof-search model and absence of exponential branching.

## Exact finite replay

For comparison, brute force bit words at k≤10 and all rotation steps. Test the integer receipts against the valuation decoder; no physical filter is needed for equality of the two arithmetic lists.

```js
function gcd(a,b){while(b){let t=a%b;a=b;b=t}return a}
function weights(k,r){let a=[],d=[],b=[];for(let i=0,j=0;i<k;i++){let wrap=j+r>=k;a.push(wrap?3n:9n);d.push(wrap?4n:8n);b.push(wrap?1n:2n);j=(j+r)%k}
let P=[1n],Q=Array(k+1).fill(1n);for(let i=0;i<k;i++)P.push(P[i]*d[i]);for(let i=k-1;i>=0;i--)Q[i]=a[i]*Q[i+1];return {D:P[k]-Q[0],W:b.map((x,i)=>x*P[i]*Q[i+1])}}
function v2(x){let v=1n;while(!(x&1n)){x>>=1n;v*=2n}return v}
function decode(B,W){for(let w of W){let f=v2(w);if(B%f)return false;if((B/f)&1n)B-=w}return B===0n}
let trials=0;for(let k=2;k<=10;k++)for(let r=1;r<k;r++)if(gcd(k,r)===1){let {D,W}=weights(k,r);if(D<=0)continue;let S=W.reduce((x,y)=>x+y,0n),expected=new Set();
for(let w=0;w<1<<k;w++){let n=3n*S-W.reduce((x,y,i)=>x+((w>>i&1)?y:0n),0n);if(n%D===0n)expected.add(String(n/D))}
let got=new Set();for(let M=(2n*S+D-1n)/D;M<=3n*S/D;M++)if(decode(3n*S-D*M,W))got.add(String(M));if(got.size!==expected.size||[...got].some(x=>!expected.has(x)))throw Error("mismatch");trials++}
console.log(trials,"coprime arithmetic banks");
```

A remaining infinite proof would need to use the decoded words' arithmetic restrictions uniformly across all k, rather than iterate this finite test without a stopping theorem.

# S199 — exact logarithmic census of signed rational source fibres

2026-12-23 | Littlewood chronological archive pass64

The active [S199 guide](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S199.md) routes the previous signed response theorem [S198 rational response coverage](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/rational-response-coverage/PROOF.md), and [balanced source normal form](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/balanced-source-normal-form/PROOF.md). Instead of promoting its signed universality to positive spectrum coverage, quantify the exact price in physical height. The S198 extension's radix reversal and the signed clock combine.

Let a,b coprime positive, a even, b odd, b/2<a<b. For actual strong unit-interface one-apex sources let U≥3 odd and D=g(U), with f(t)=g(t+1) as previously, so t=U−1 is even. For an odd fixed target r define

    N_r(X)=#{odd U in [3,X]: aU−b g(U)=r}.

**Theorem.** The single signed-response fibre has the sharp asymptotic

    N_r(X) ∼ (2/b) log X,

where log is natural. The leading constant is independent of numerator a, target r and period length. This is a count of distinct integer source addresses U (hence distinct actual profiles with these U), not arbitrary source graphs or distinct positive H values. An inverse enumerates only O_(a,b,r)(log X) canonical prefixes, rather than scanning all X addresses. The result remains confined to this literal unit-interface family.

## 1. Every solution has an almost-complete periodic suffix

Choose k≥1 with B=2^k≡1 mod b, A=a(B−1)/b. S198 proves A is even and B/2≤A<B−1. Its period word W in O/Z uses the bits of A from low to high (O=0, Z=1 in that source notation) and reduces the signed response by the positive even integer K=aR−bC of the source proof. In the binary address t=U−1, O appends 1, Z appends 0, so the actual suffix integer w is the k-bit reversal of the bitwise complement of A; it starts in bit1 and ends in bit0. Put

    S(t)=a(t+1)−b f(t),  S(Bt+w)=S(t)−K.

This holds on every t≥0, including the singleton t=0 (the period begins with the valid O and resets the endpoint before any Z). Strip maximal full w-blocks from t, leaving a unique canonical prefix p (possibly empty), j≥0:

    t=p B^j + w(B^j−1)/(B−1),  S(t)=S(p)−Kj.

For fixed r there is consequently at most one j for each canonical p, namely (S(p)−r)/K if a nonnegative integer. The finite j=0 boundary must itself have t even≥2; all j≥1 outputs do automatically.

S198's radix identity gives for s=bit_length(t), v its s-bit complemented radical inverse,

    S(t)=t(a−bv)+O_(a,b)(s+1).

If S(t)=r, then |v−a/b|≤(|a−r|+b(s+1))/t. Since b is odd and the slope is reduced, the distance from a/b to any dyadic boundary of level ell is at least 1/(b2^ell). Therefore the low address bits, when read reversed and complemented, agree with the binary slope for at least s−O_(a,b,r)(log(s+1)) bits (choose ell with the preceding error strictly below 1/(b2^ell)). Full blocks of those digits are exactly w. Thus after removing them the canonical integer p is O_(a,b,r)(s+1). This gives the stated logarithmic prefix-search upper bound and an explicit word reconstruction; it does not force graph size logarithmic in r when r varies.

An alternative useful bound for the asymptotic argument: if p has ≥k bits and does not end w, its radical-inverse v is outside [A/B,(A+1)/B). Since a/b=A/(B−1), this interval contains the slope strictly. Thus |a−bv|≥ min(a,b−a)/B. In particular for all sufficiently large canonical prefixes, S(p)>0 forces v<A/B, and then S(p)≥ (a/B)p−O(log p). The other shore gives large negative S(p), and cannot have j≥0 for fixed r. Prefixes with <k bits and exceptions of bounded size contribute only O(1).

## 2. Middle-block mixing at every fixed *even* modulus

This extends the earlier S198 extension's odd-only height-mixing statement. For any even M, states (t mod M, f mod M odd) have both append maps t→2t+bit, with f unchanged on bit1 and incremented by t+(t mod2) on bit0. The state graph (equiprobable bits) is strongly connected. From any starting t residue append a fixed-width suffix of length l with 2^l≥M to make the new t=0 mod M. The joint modular compiler in S198 then has a loop at t=0 whose f increment Δ satisfies gcd(Δ,M)=2. Repeat it as necessary to adjust the odd f residue, then append a fixed-width chosen suffix to end at any desired t residue, accounting for its known f increment. This works from every starting state and does not rely on an inverse of2 modulo M. The append0 self-loop at t=0 makes the finite chain aperiodic.

Every target state has exactly two equally weighted predecessors: its t parity determines the last appended bit, the linear congruence for the previous t has exactly two solutions, and each determines precisely one preceding odd f. Thus stationary distribution is uniform on M×(M/2) states and the chain mixes exponentially for fixed M. Conditional on an eventual prescribed suffix, from stationarity f remains uniform over odd residues and independent of t (the update is an addition depending only on t). The odd part of t remains uniform; its dyadic part may be pinned.

In particular for M=K, conditional on any fixed suffix, S=a(t+1)−bf is uniform among the K/2 odd residue classes: the 2-primary part follows because b odd and f uniform odd; the odd part follows because t,f are independent uniform and gcd(a,b)=1. CRT of the independent coordinates gives the combined assertion. It is an assertion about signed *addresses*, not uniform values after forgetting their multiplicity.

## 3. Canonical-prefix density

Let P_r(Y) count canonical p≥0 with 0<S(p)≤Y and S(p)≡r mod K. The slope separation in §1 implies p=O_(a,b)(Y+1), and up to finitely many exceptions one needs v<A/B. Choose s such that 2^s=Theta(Y), large enough to contain all such p and guarantee Y/2^s≤a/B. The high and low thirds of an s-bit address determine u=p/2^s and v up to O(2^(−s/3)); a long middle block makes the residue distribution uniform conditional on both edge blocks by §2. Leading-zero padding does not change f because the added zero bits have zero prefix; it alters only the distant v tail by O(2^−bit_length(p)). The identity S=a(p+1)−bf(p)=p(a−bv)+O(s) remains valid with s-bit padded reversal, as already proved in S198 extension. The low-block test v<A/B is exactly finite dyadic because A/B has k digits. For large s the bounded short-prefix exceptions do not affect the asymptotic.

The independent rectangle geometry gives, for fixed residue r, a factor 2/K times the physical address mass

    Y ∫_0^(A/B) dv/(a−bv)
      = (Y/b) log(a/(a−bA/B)) = (Y/b) log B.

As in S198 extension, rounding high/low grids and the O(s) height error cost o(Y) with a power saving, and the finite-state mixing incurs only an exponentially small-in-s fraction; all constants depend on a,b. Therefore

    P_r(Y) = (2 log B)/(Kb) · Y + o(Y).

This directly proves abundant positive compatible prefixes rather than using existence of arbitrary gigantic modular seeds.

## 4. Translate back to the actual exponential height

Given canonical prefix p with S(p)≥r and congruence r modK, set j=(S(p)−r)/K. The address U=p B^j+w(B^j−1)/(B−1)+1 satisfies

    log_B U = j + O(log(p+2)).

The error is bounded in absolute value by a constant times log(p+2), including p=0. It is never below j−O(1). Thus U≤X implies S(p)≤K log_B X+O_(a,b,r)(1); canonical positive prefixes with this bound have p=O(log X). Conversely S(p)≤K log_B X−O_(a,b,r)(log log X) ensures U≤X, with an appropriate positive constant in the subtraction. Only finitely many p with S(p)≤0 or excluded j=0 contribute. Sandwich the count between P_r at these two cutoffs, whose relative difference tends to zero. Substitution gives

    N_r(X) ∼ (2 log B)/(Kb) · K log_B X = (2/b) log X.

The numerator and period dependence cancel exactly. The proof describes the entire fixed signed fibre, including why the low bits lock to a periodic clock and how the high prefix resource grows only logarithmically. It underscores the remaining universal positive readout problem: exact signed cancellation is possible, but a fixed offset consumes a thin source set and cannot independently choose its positive parent height.

## 5. Reproducibility and archives

The first checker strips every maximal periodic suffix on the small |r|≤9 subfamily through t<2^19 for slopes2/3,4/5,6/7,4/7,8/9 (213 matching addresses total), checks the exact decrement and the logarithmic prefix bound. The second uses the canonical inverse and integer bit-length cutoff (so it does not construct exponentially large U). At log2 X=10000 the first slope r=1 has about 4615 addresses compared with asymptotic4620.981; slopes4/5 and6/7 approximate 2772.589 and1980.421. These are finite controls, not the asymptotic proof.

The exact period-removal mechanism in S180 odd-conductor clocks, S195 binary stationary inverse and S198 radical-reversal density gives the archive crosswalk; S192 rare valleys keep the height sidecar rather than claiming modular sufficiency. Peer KPS S20's injective dyadic cone counts log^6 distinct addresses, a different exponent; S78's joint one-apex residue and KPS S19 height mixer meet the finite even-state reset used here. S6011's rare physical collision and S438's extreme score-fibre collision are separate quotient examples. No general positive Hamilton spectrum induction follows.

```js
const assert=(x,m)=>{if(!x)throw Error(m)}
function g(t){if(t===0)return 1;let x=Math.floor(t/2);return t%2?g(x):g(x)+x+x%2}
function clock(a,b){let B=2,k=1;while(B%b!==1){B*=2;k++}let A=a*(B-1)/b,W=0;for(let i=0;i<k;i++)W=2*W+(1-((A>>i)&1));let S=t=>a*(t+1)-b*g(t),K=S(0)-S(W);return {B,k,W,K,S}}
for(let [a,b] of [[2,3],[4,5],[6,7],[4,7],[8,9]]){let {B,k,W,K,S}=clock(a,b),N=2**19,hist={},maxprefix=0,tests=0;for(let t=2;t<N;t+=2){let r=S(t);if(Math.abs(r)>9)continue;let p=t,j=0;while(p>0&&p%B===W){p=Math.floor(p/B);j++}assert(S(p)-K*j===r,"clock");let bits=Math.floor(Math.log2(t))+1;assert(p<=2*B*(Math.abs(a-r)+b*(bits+1)+1),"prefix");hist[r]=(hist[r]||0)+1;maxprefix=Math.max(maxprefix,p);tests++}console.log({a,b,k,K,hist,maxprefix,tests})}
```
```js
const assert=(x,m)=>{if(!x)throw Error(m)}
function g(t){if(t===0)return 1;let x=Math.floor(t/2);return t%2?g(x):g(x)+x+x%2}
function clock(a,b){let B=2,k=1;while(B%b!==1){B*=2;k++}let A=a*(B-1)/b,W=0;for(let i=0;i<k;i++)W=2*W+(1-((A>>i)&1));let S=t=>a*(t+1)-b*g(t),K=S(0)-S(W);return {B,k,W,K,S}}
for(let [a,b] of [[2,3],[4,5],[6,7],[4,7],[8,9]]){let {B,k,W,K,S}=clock(a,b);let counts=[];for(let s of [20,100,1000,10000]){let r=1,L=0;for(let p=0;p<=2*B*(Math.abs(a-r)+b*(s+1)+1);p++){if(p>0&&p%B===W)continue;let j=(S(p)-r)/K;if(j<0||!Number.isInteger(j))continue;if(j===0){if(p<2||p%2||p+1>2**Math.min(s,52))continue;}else if(k*j+(p?Math.floor(Math.log2(p))+1:0)>s)continue;L++}counts.push([s,L,2*s*Math.log(2)/b])}console.log({a,b,k,K,counts})}
```

# Complete one-pivot factor fork and the sparse near-square slope language

Source: [S5913 moving repunit pivot](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/repunit_pivot_crossing_64_20261208/README.md); preceding S5912 digit clock is conceptually a different inverse address (see rotation ledger). The [apex polynomial](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/cullen_woodall_carmichael_spokes_20261208/README.md) and [Moore two-coordinate transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_50_two_dimensional_transport_20261208/README.md) make explicit the two independent path choices and the named separator. Here is the entire family, not only the repunits.

Let B,X,A be a transitive spine in that order, X a block of t≥1 clones. The one external apex z has arbitrary beats in B and A, and either loses to all X (e=0) or beats all X (e=1). Write u for its B-beat word with the last B site least significant, v for its A-beat word with the first A site least significant, a=|A|. Set α=2^a−e−v, β=u+e. Restrict to α,β>0. Define
Q(m)=Σ_{i<j, bits i,j of m both 1} (2^(j−i−1)+[j=i+1]).
Then exactly
```
H_e(t)=αβ·2^t+C_e
C_0=α−((α−1) mod 2)−Q(α−1)−Q(β)
C_1=β−((β−1) mod 2)−Q(α)−Q(β−1).
```
Every positive pair α,β admits both physical readings: choose a,b such that 2^a>α and 2^b>β and set u=β−e,v=2^a−e−α. All leading padding leaves C unchanged.

Proof: the pivot is the sole possible interruption between visits to X. For two visits, the A subset between first visit and z is either empty (e=0) or has last vertex losing to z; the weighted count is α. The B subset after z is either empty (e=1) or has first vertex beaten by z; the weighted count is β. Thus the two-visit count is αβ(2^t−2). Binary subset ranking in each shore gives a canonical marked rectangle [α]×[β] for either orientation, independent of t. Contract X to a single vertex. In the inherited apex polynomial, B contributions total 2^(a+1)u and A contributions are V=Σ_{j<a−1, v_j=1}2^(a−1−j). Internal interaction terms are Q(u),Q(v), and cross interaction is 2uv. The X term is e(2^a−u−v−l−r), where l=u mod2,r=v mod2. Therefore H_e(1)=1+2^(a+1)u+V−Q(u)−Q(v)−2uv+e(2^a−u−v−l−r). Subtract 2αβ. The A-only apex count is 1+V−Q(v), also 1+w−(w mod2)−Q(w) by reversing all arrows and spine order, with w=2^a−1−v=α+e−1. Substitution gives C_e exactly. No path can visit X three times, so the formula is complete.

## Sharp odd-slope two-sign fork

For α,β odd, Q(m)−Q(m−1)=(m−1)/2+[m≡3 mod4] when m is odd. Hence C_1−C_0=(3/2)(β−α)+[β≡3 mod4]−[α≡3 mod4]. A +2 correction keeping the two **named** factors is possible exactly when β=α+2 and α≡3 mod4. A −2 version is its converse. This is the exact near-square slope M=(α+1)^2−1. If M is an odd prime, there are only the two intercepts 1−Q(M), M−Q(M−1) across *all* such one-pivot charts; the named two-factor +2 fork cannot occur for prime slope.

For an actual recursive old rail H_0(t)=1+M2^t, its two physical binary children require C_0=1 (then C_1=3). The following complete classification extends the repunit packet:
```
α+1=2^j d, j≥2,
d ∈ {1,3} ∪ {3+2^L : L≥3},
β=α+2.
```
In particular new nonrepunit slopes include 143=11·13, 575=23·25, 1935=43·45 and 5775=75·77.

Proof: write α=4h+3. The lower intercept reduces exactly to
f(h)=h+1−(h mod2)−Q(h)−Q(h+1).
Using Q(2k)=Q(k), Q(2k+1)=Q(k)+k+(k mod2), obtain f(2k+1)=f(k), f(2k)=1+k−(k mod2)−2Q(k). Strip trailing ones until h becomes 2k. We require k−(k mod2)=2Q(k). For every m≥1, Q(m)≤m−1: the contributions from each high bit i≥1 sum at most 2^i, and the lowest bit contributes nothing. If k is positive even, write k=2^r m with m odd; Q(k)=Q(m)<m≤k/2, impossible. If k odd, Q(k)=(k−1)/2+[k≡3 mod4]+Q((k−1)/2), so equality requires k=1 or k=1+2^ell with ell≥2. Include k=0. Reinsert r trailing ones: α+1=2^(r+2)(2k+1). This is precisely the displayed language.

The structural reason for the repeated branch is carry at the low bit, not a guessed coincidence of the numbers 63 and 64. A length-j all-ones suffix may be extended at no intercept cost; the remaining high word has at most one nontrivial spare digit in its odd part. Kaczynski S159's equal-terminal-height strong square-sum coding suggests retaining the actual factor rectangle while varying only this pivot; Littlewood S235's integer path-profile observer similarly demands an exact integral image rather than scalar matching. The three historical roots are S5913's 7×9 panel, the Cullen–Woodall mixed interaction w(1)=w(2), and the Moore two-coordinate distinction between addressing and transport. This does not solve the positive-child continuation or unrestricted Chan–Pak.

## Replay
```js
function Q(m){const b=[];for(let i=0;m;i++,m>>=1)if(m&1)b.push(i);let q=0;for(let i=0;i<b.length;i++)for(let j=i+1;j<b.length;j++){let d=b[j]-b[i];q+=2**(d-1)+(d===1)}return q}
function C(a,b,e){return e?b-((b-1)&1)-Q(a)-Q(b-1):a-((a-1)&1)-Q(a-1)-Q(b)}
function ham(adj){let n=adj.length,N=1<<n,dp=new Float64Array(N*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(dp[s*n+i])for(let x=adj[i]&~s;x;x&=x-1){let j=31-Math.clz32(x&-x);dp[(s|1<<j)*n+j]+=dp[s*n+i]}let z=0;for(let i=0;i<n;i++)z+=dp[(N-1)*n+i];return z}
let count=0;
for(let a=1;a<=4;a++)for(let b=1;b<=4;b++)for(let e=0;e<2;e++)for(let u=0;u<2**b;u++)for(let v=0;v<2**a;v++){
 let al=2**a-e-v,be=u+e;if(!al||!be)continue;
 for(let t=1;t<=3;t++){let s=a+b+t,z=s,adj=Array(s+1).fill(0);
 for(let i=0;i<s;i++){for(let j=i+1;j<s;j++)adj[i]|=1<<j;
 let beat=i<b?u>>>(b-1-i)&1:i<b+t?e:v>>>(i-b-t)&1;
 if(beat)adj[z]|=1<<i;else adj[i]|=1<<z}
 if(ham(adj)!==al*be*2**t+C(al,be,e))throw Error('count');count++}}
console.log(count); // 4680
for(let a=3;a<2**18;a+=4){let d=a+1;while(d%2===0)d/=2;
 let pred=d===1||d===3||(d>=11&&((d-3)&(d-4))===0);
 if((C(a,a+2,0)===1)!==pred||C(a,a+2,1)-C(a,a+2,0)!==2)throw Error('language')}
```

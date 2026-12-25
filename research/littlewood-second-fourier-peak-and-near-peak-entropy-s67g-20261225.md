# S67g transfer: exact second Fourier peak and near-peak entropy in all odd circulants

Source [Opus March 13 S67g](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9), index 221/raw 222, pass 485. The archived 0.811 dominant share is a sharp *upper limit*, not a universal spectral mass. Its near-equality states have a precise counting law, and the second maximum has an unexpected composite-order transition. These are spectral facts, not a claim that H follows the same ordering.

## One marked mode at every odd order

For n odd, m=(n−1)/2, let s_j in {−1,+1} select the skew step ±j. The skew-adjacency imaginary eigenvalue at index k is
```
a_k = 2 Σ_(j=1..m) s_j sin(2πkj/n).
```
Set ell=n/gcd(n,k), q=n/ell and z=(q−1)/2. The absolute weights comprise q copies of sin(πt/ell), t=1,...,(ell−1)/2, and z zero weights. Proof: map each antipodal nonzero pair onto an antipodal residue pair in Z/ell; nonzero pairs have q lifts, zero has (q−1)/2. Multiplication by 2 permutes antipodal pairs, so the sine magnitudes are exactly the stated list. Thus
```
M_ell=max |a_k| = q cot(π/(2ell)).
```
The trigonometric sum is obtained by summing a finite geometric progression. Equality fixes every nonzero sign to match or oppose its sine, and leaves the z zero signs free: exactly 2^(z+1) maximizers. The function cot(π/(2ell))/ell strictly increases in ell, since t cot(t) strictly decreases on (0,π/2). The global peak is therefore M_n, attainable only at a generator. At a generator the aligned step word is a dilate of the interval {1,...,m} (k=1 aligns all positive j); its global converse gives the other phase. In the pair-reduced spectrum Σ a_k²=n(n−1)/2 by the Frobenius norm of the skew matrix. Thus the sharp maximal fraction is 2 cot²(π/(2n))/(n(n−1))→8/π². Flat Paley modes attain 1/m instead. The archived prime 13 orbit count is also corrected: 64 sign choices and six multiplier orbits, not eighty.

## Exact second maximum, excluding *every interval class*

For all odd n≥7 the maximum of max_k |a_k| among noninterval circulant tournaments is
```
3 cot(3π/(2n))                  if 3 divides n;
cot(π/(2n)) − 4 sin(π/n)        otherwise.
```
Indeed a generator mode that is not extremal loses at least 4 sin(π/n), because at least one nonzero sign disagrees. Flipping the unique least sine weight gives equality. At k=1 this means flipping step m and yields {1,...,m−1,m+1}; its difference set contains ±1,...,±m (m≥3), whereas the interval misses exactly one pair, so none of these words is a dilated interval. For nonunit modes the best order is n/q for the smallest prime divisor q. Their maximizers cannot be intervals: an interval has single geometric sum at a nonunit k, with absolute skew eigenvalue at most cot(π/(2ell)), strictly smaller than q times that value.

Let u=cot(t), t=π/(2n). For q=3 compare M_n−3cot(3t)=8u/(3u²−1) with 4sin(2t)=8u/(u²+1); the former is strictly smaller for u>1. For q≥5 use monotonicity of q cot(qt) and compare the q=5 gap
```
M_n−5cot(5t) = 8u(5u²−3)/(5u⁴−10u²+1).
```
It exceeds 8u/(u²+1), since the difference after positive cross-multiplication is 12u²−4>0. All relevant q t≤π/6 so denominators are positive. Thus a divisor 3, and only such a divisor, changes the second mechanism: it makes a repeated shorter sine word better than a one-sign repair of the full interval.

Exact number of second-peak skew words for n≥9 is 2φ(n/3) when 3|n, φ(n) otherwise. The former counts four phases per ±mode of order n/3, the latter two per ±generator mode with the least-weight sign reversed. These events are disjoint: for n≥11 the second peak is at least M_n−4sin(π/n)>n/2 (use cos t≥1−t²/2, sin t≤t, and 2/π−17π/(4n²)>1/2), and two such peaks would exceed the total n(n−1)/2 squared mass. At n=9 the exact second peak 3√3>n/2 gives the same argument. At n=7 the only two noninterval words are the two Paley patterns, so there are two second words (all their three modes tie). This is a full spectral-radius second theorem within cyclic tournaments, distinct from the peer's [second determinant minimum](https://github.com/eliottcassidy2000/each-problem/commit/d167242e079d82b9de1132c72a989673a569ea01).

## The true near-peak uncertainty law

Measure the Hamming distance h to the closer of the two aligned sign patterns, ignoring the z free bits. The exact sharp amplitude loss at distance h is four times the sum of the h smallest nonzero weights (q copies of each sine); reversing those h coordinates attains it whenever h≤q(ell−1)/4. In particular for generator k and h=o(n), the sharp loss is (2π/n)h(h+1)(1+O(h²/n²)). This supplies the correct scale-sensitive stability rather than a claim of conserved frequency and spatial entropy.

A stronger counting result includes all allowed near-peak deviations. Let L<M_ell be the amplitude-loss budget and T=ell L/(4π). Then the exact number N is 2^(z+1) times the number of subsets of q named copies of weights w_t=(ell/π)sin(πt/ell), with sum at most T. The independent copies are physical, not interchangeable. As ell→∞ with T/q→∞ and T/(q ell²)→0, allowing q to vary,
```
log N = (z+1)log2 + (π/√3 + o(1)) sqrt(q T).
```
For prime n equivalently this excess entropy is asymptotic to sqrt(π n L/12) in the regime nL→∞ and L/n→0. If one takes a union over all named generators, the factor is at most φ(n)/2, so the same leading entropy holds whenever sqrt(nL)≫log n.

Proof: let a thermal parameter beta→0 with beta ell→∞. The subset partition function is Z=∏_t(1+exp(−beta w_t))^q. Rescale v=beta t; w_t/t→1 uniformly over bounded v, and w_t≥2t/π gives an integrable tail. Riemann sums give
```
log Z ∼ q π²/(12 beta),
mean weight ∼ q π²/(12 beta²),
variance = O(q beta^(-3)).
```
The integral of log(1+e^(-v)) and of v/(1+e^v) both equal π²/12 by expanding the alternating exponential series. Take beta=π sqrt(q/(12T)) to obtain the Chernoff upper bound N/2^(z+1)≤exp(beta T) Z. For the lower bound take beta a factor 1+ε larger, making the mean strictly below T by a fixed fraction and its relative standard deviation O(sqrt(beta/q))→0. Chebyshev supplies probability tending to 1 in a thin fixed relative band about that mean. Each state's tilted mass is exp(−beta w)/Z, so the actual count of that band is at least its probability times Z exp(beta*lower band endpoint). Let ε tend to zero after taking the asymptotic limit to obtain the same constant. This is the distinct-partition entropy of physically small sine costs, not a linear correlation or a Hecke theorem.

## Replay and scope

Exact formulas proved above; the following floating sine evaluation checks all 11 named-frequency census orders 3..23, and global second-radius counts at every odd order 7..29. These are numerical consistency checks with tolerance, not the proof.
```js
function test(n){let m=(n-1)/2,c=0;for(let k=1;k<=m;k++){let ell=n/gcd(n,k),q=n/ell,free=(q-1)/2,M=q/Math.tan(Math.PI/(2*ell)),w=Array.from({length:m},(_,i)=>{let r=2*k*(i+1)%n;let j=r/ q;return r===0?0:Math.sin(Math.PI*Math.min(j,ell-j)/ell)}); // weights equal abs sin(2π k i/n)
 let count=0, best=0, by=new Map(),sorted=w.filter(x=>x>1e-12).sort((a,b)=>a-b),prefix=[0];for(let x of sorted)prefix.push(prefix.at(-1)+x);
 for(let mask=0;mask<2**m;mask++){let sum=0,h=0;for(let i=0;i<m;i++){if(!w[i])continue;let s=Math.sin(2*Math.PI*k*(i+1)/n),bit=mask>>i&1?1:-1;sum+=2*bit*s;if(bit*s<0)h++}let loss=M-Math.abs(sum),dist=Math.min(h,sorted.length-h);if(loss+1e-8<4*prefix[dist])throw Error([n,k,mask,loss,dist]);if(Math.abs(loss)<1e-8)count++;let z=by.get(dist)??Infinity;by.set(dist,Math.min(z,loss));best=Math.max(best,Math.abs(sum));c++}
 if(count!==2**(free+1)||Math.abs(best-M)>1e-8||[...by].some(([d,l])=>Math.abs(l-4*prefix[d])>1e-8))throw Error([n,k,count,best,M]);
}return c}
function gcd(a,b){return b?gcd(b,a%b):a}
console.log([3,5,7,9,11,13,15,17,19,21,23].map(test))
function gcd(a,b){return b?gcd(b,a%b):a}
function phi(n){return Array.from({length:n-1},(_,i)=>i+1).filter(x=>gcd(x,n)===1).length}
for(let n=7;n<=29;n+=2){let m=(n-1)/2,M=1/Math.tan(Math.PI/(2*n)),next=-1,count=0,ni=0,g=Array.from({length:m},(_,k)=>Array.from({length:m},(_,i)=>2*Math.sin(2*Math.PI*(k+1)*(i+1)/n)));for(let mask=0;mask<2**m;mask++){let r=0;for(let k=0;k<m;k++){let v=0;for(let i=0;i<m;i++)v+=(mask>>i&1?1:-1)*g[k][i];r=Math.max(r,Math.abs(v))}if(Math.abs(r-M)<1e-8){ni++;continue}if(r>next+1e-8){next=r;count=1}else if(Math.abs(r-next)<1e-8)count++}
 let expect=n%3===0?3/Math.tan(3*Math.PI/(2*n)):M-4*Math.sin(Math.PI/n),C=n===7?2:n%3===0?2*phi(n/3):phi(n);if(Math.abs(next-expect)>1e-8||C!==count||ni!==phi(n))throw Error([n,ni,next,count,expect,C]);console.log([n,ni,count,next])}
```

Three archive lenses: [quantum no-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9) is now separated from what the actual peak observes; [scale separation](https://github.com/eliottcassidy2000/math/commit/bc42b87032d3c2fd294c6e473a99bbf5e986c075) lets the small sine costs be treated at their own scale; [variance level decomposition](https://github.com/eliottcassidy2000/math/commit/678c69a0fd4d578c281b40bad9d11e99eec1c855) motivates the concentration step rather than an entropy fit. Euler's interval-with-symmetric-fibers construction has exactly the type of nonunit outer frequency measured here. The [exact cyclotomic factor laws](https://github.com/eliottcassidy2000/each-problem/commit/91c08ebcc77ec4e22dbd88fdf82c2f0dd5890cda) do not imply an L-function functional equation or any Riemann-hypothesis analogue; the interval product ∏Q=1 comes from the denominators, while ∏(Q−1)=(−1)^m R_n(−1), including zero at 3|n. And writing amplification H/F makes F times amplification exactly H by definition, not an independent uncertainty law.

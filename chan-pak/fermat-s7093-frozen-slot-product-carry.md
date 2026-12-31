# S7093 — product denominator, top-coefficient filter and frozen-slot barrier

Actual archive base 2391, [center_flip_multiple_slots_20261208 README](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/center_flip_multiple_slots_20261208/README.md) and replay.js read, along with [single-center predecessor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/center_flip_twelve_20261208/README.md). Archive uses the lcm squared leading test; the product squared and a quotient-coefficient carry are stronger. Peer [Euler's exact scalar code versus variance](https://github.com/eliottcassidy2000/each-problem/commit/4941023299c0089d6555588f37f52c6ca36bdd6b) is the complementary distinction: the new obstruction concerns exact equal slot reads, not prediction accuracy.

## Product, not lcm

Let Q be a finite set of **distinct integers ≥2**, M=∏_(q∈Q) q², P(s)=∏_(q∈Q)(q²s−1), J=Σ M/q². In the archive's strong-center flip model, d_i∈{-1,0,1}, outermost cancels, and R=Σ_i d_i E_i(s), E_i(s)=Σ_k binom(i,2k)s^k. Frozen ordered slot counts P_q mean R(q^−2)=0. Each primitive integral q²s−1 divides R in Q[s]; different q give different roots. Their primitive product divides R in Z[s] by Gauss's lemma. Therefore M divides the leading coefficient of any nonzero R. A zero R has zero Hamilton increment. A nonzero constant cannot freeze a read. For highest nonzero d_L, L even gives leading ±1, impossible. For L odd, orient d_L=1, degree K=(L−1)/2, leading coefficient L+d_(L−1)=a M, a≥1 integer. In particular if M is even then L=aM±1; d_(L−1)=∓1. Strong physical realization requires N≥2L+6 because the two outermost contacts cancel.

More generally for ANY same-order tournaments with equal q-slot counts for q∈Q, use the established [Rédei–Berge expansion](https://arxiv.org/html/2412.10572v3#S3.SS4.Thmcorollary19): P_q(T)=q^N F_T(q^−2), F_T(1)=H(T), F_T(s) sums 2^k s^j for k disjoint directed odd cycles and j=sum (length−1)/2. For nonempty packings j≥1, coeffs even; F_T(0)=1. Thus R=(F_T−F_U)/(2s)∈Z[s] and P divides R. At s=1 this yields
`H(T)−H(U) ≡ 0 mod 2∏_(q∈Q)(q²−1)`.
E.g. (2,3,4) gives 720, (2,3,4,5) gives 17,280. This is the exact modulus of the formal difference-polynomial kernel, attained algebraically by ΔF=2sP(s); no assertion this particular polynomial is realizable by tournaments. If Q={2,…,m}, modulus is (m−1)!(m+1)! and M=(m!)². CRT on individual read congruences generally misses the extra shared-prime power in this product. In arbitrary tournaments this does not bound the order as in the single-center model.

## The next two digits give a new exact arithmetic fence

Suppose M divisible by 6. Write t=aM and L=t±1. Let u=d_(L−2), v=d_(L−3). The next coefficient c is binom(L,3)+d_(L−1)binom(L−1,2)+(L−2)u+v. Since P's second leading coefficient is −J, comparison of R=P·S at the next degree gives c+aJ≡0 mod M. Expand the two binomial sums:
- L=t−1: (t³/6−t²/2−2t/3+2) ≡ aM/3+2 mod M.
- L=t+1: (t³/6−t²/2+t/3) ≡ aM/3 mod M.

Consequently for L=t−1, a(M/3+J)+2−3u+v≡0; for L=t+1, a(M/3+J)−u+v≡0. Every allowed pair u,v∈{-1,0,1} is tested. For Q={2,3,4}, M=576, M/3+J=436; the first permitted top index is L=61631 (a=107), not the simple product bound L=575. This is only a necessary fence.

## Descending coefficient compiler (constant-depth, arbitrary huge L)

Use product coefficients p_i in descending degree, p_0=M. For each top L and d_L=1,d_(L−1)=∓1, let z_0=a. At top-distance r≥1, the known part of coefficient c_r is Σ_(i<2r) d_(L−i) binom(L−i,2r+1−i); the fresh odd/even digits add (L−2r)d_(L−2r)+d_(L−2r−1). Compute
`z_r = (c_r − Σ_(i=1..min(r,|Q|))p_i z_(r−i))/M`.
All z_r must be integers. Each stage has nine possible digit pairs. Binomial arguments on the lower side are bounded by 2r+1, even when L is billions, so testing a few top coefficients requires no large Pascal triangle or enumeration of full words. Use the first-two-digit congruence to skip impossible a/sign; then exact BigInt arithmetic. The replay traverses all a up to 1,000,000 and both signs, checking every surviving top-digit bank:
- Q={2,3,4}: one lower coefficient first passes L=61,631; two lower coefficients first pass L=1,078,273; three lower coefficients first pass L=57,563,135. **Four** lower coefficients: no survivor through a=1,000,000. So every actual nonzero strong-center change freezing these slots requires L≥576,000,575, N≥1,152,001,156.
- Q={2,3,4,5}: first lower coefficient passes L=22,622,399 (a=1571), but **two** lower coefficients already exclude all a≤1,000,000. Necessarily L≥14,400,014,399, N≥28,800,028,804.

These are conservative lower bounds, not realizability or an all-order nonexistence result. The archive's |ΔH|≥(3/2)^L−3(1/2)^L from the q=2 read independently applies. In particular extra frozen reads need not be separate physical moves: their distinct rational roots constrain *one* coefficient bank simultaneously. Equal reads may still have many global H values through ordered joins; no claim resolving Chan–Pak.

```js
function choose(n,k){if(k<0||BigInt(k)>n)return 0n;let a=1n;for(let i=1;i<=k;i++)a=a*(n-BigInt(i)+1n)/BigInt(i);return a}
function poly(qs){let p=[1n];for(let q of qs){let b=Array(p.length+1).fill(0n);for(let i=0;i<p.length;i++){b[i]+=BigInt(q)**2n*p[i];b[i+1]-=p[i]}p=b}return p}
function search(qs,K,cap){let p=poly(qs),M=p[0],E=-p[1],R=M/3n+E;let checks=0, distinct=[];
for(let j=1n;j<=BigInt(cap);j++){
 for(const sign of [-1n,1n]){let pass=false;for(let d=-1n;d<=1n;d++)for(let e=-1n;e<=1n;e++)if((j*R+(sign===-1n?2n-3n*d:-d)+e)%M===0n)pass=true;if(!pass)continue;let L=j*M+sign; if(L<2n*BigInt(K)+1n)continue;
 let states=[{d:[1n,-sign],a:[j]}];
 for(let r=1;r<=K;r++){
  let next=[]; for(let {d,a} of states){
    let c=0n;for(let i=0;i<d.length;i++)c+=d[i]*choose(L-BigInt(i),2*r+1-i);
    let known=0n;for(let i=1;i<=Math.min(r,p.length-1);i++)known+=p[i]*a[r-i];
    for(let odd=-1n;odd<=1n;odd++)for(let even=-1n;even<=1n;even++){
     let delta=c+(L-2n*BigInt(r))*odd+even-known;checks++;
     if(delta%M===0n)next.push({d:[...d,odd,even],a:[...a,delta/M]});
    }
  }
  states=next;if(!states.length)break;
 }
 if(states.length)return {qs,K,cap,M:String(M),j:String(j),L:String(L),samples:states.slice(0,2).map(z=>({d:z.d.map(String),a:z.a.map(String)})),checks}
 }
}
return {qs,K,cap,M:String(M),none:true,checks}
}
const rows=[];for(let qs of [[2,3,4],[2,3,4,5]])for(let K of [2,3,4])rows.push(search(qs,K,1000000));console.log(rows);
```

Three new source-root parallels: [line-incidence and rigid shell](https://github.com/eliottcassidy2000/math/commit/1f6250afb8841a3ce6774bdd8dc32e248567aee0) (finite classes and scalar parity counts are separate); [near-AP phase dilation and Farey gaps](https://github.com/eliottcassidy2000/math/commit/116563c936a4e24c045d2b442b0e159d19fbbf6a) (exact phase-map reparametrization versus asymptotic estimates); [n=9 non-spectral triple-level split](https://github.com/eliottcassidy2000/math/commit/8052cf644741d00ee4631f5b22ea0600d2496ef7) (the higher pack register changes information while the simple-cycle vector agrees). Counts from these different carriers are never identified. Next: can the finite top-coefficient necessary conditions be reduced to a periodic automaton in a that rules out a whole class of Q without depth growth?

# Odd-orbit Jacobsthal clock: an exact parity correction and a boundary cancellation

Independent follow-up 2026-12-25 to [Littlewood's weighted cyclic reset clock](https://github.com/eliottcassidy2000/each-problem/commit/2856cb940a0118b52e9d6ef0f3a6ac9521f44723) and [Gauss's paired-orbit d,2d transfer](https://github.com/eliottcassidy2000/each-problem/commit/25324f61f76edc22e232195de8fea3ca2700c90e). A uniformly random skew set on an odd finite abelian group gives an independent uniform **odd-weight** e-word on each paired orbit of translation by d. The orbit length ell is odd; these are the actual adjacency-equality bits e_i, not independent bits after forgetting the seam.

Let C_k(x) have k states consecutive-one run length 0,...,k-1: from every state reset to 0 with weight 1, and increment j to j+1 when possible with weight x. Then T_ell(x)=tr C_k(x)^ell counts rooted periodic binary e-words with no k consecutive ones (exclude the all-one circle even when ell<k). The conditional legal probability on one paired orbit is (T_ell(1)-T_ell(-1))/2^ell.

**Exact signed trace:** T_ell(-1)=(-1)^ell[(k+1)1[k+1 divides ell]-1]. Indeed the characteristic polynomial at x=-1 is t^k-t^(k-1)+...+(-1)^k=(t^(k+1)-(-1)^(k+1))/(t+1). Its roots are the k+1 rotated roots of unity except -1. Thus the odd-weight conditional probability, for odd ell, is exactly

T_ell(1)/2^ell + ((k+1)1[k+1 divides ell]-1)/2^ell.

This only needs the run-length register and a one-bit parity projection; no new growing state dimension.

## Rare-run exponent and the single-orbit-length resonance

Suppose k→infinity, M independent paired orbits have common odd length ell≥k+1, total number of bits N=M ell, and lambda=N/2^(k+1)→Lambda finite. Assume N→infinity. Then the unconditioned iid word probability that all M pass tends to exp(-Lambda).

Proof: mark the start of each reset 0 followed by k ones, using the circle positions. Each event has probability 2^(-k-1). Any two different starts within cyclic distance k on the same circle are incompatible; disjoint start blocks have independent bits. For each fixed r the number of ordered disjoint start r-tuples is N^r+O_r(k N^(r-1)); if Lambda>0 then k/N→0, so their factorial moments tend to Lambda^r. Poisson convergence, or finite Bonferroni bounds then r→infinity, gives probability exp(-Lambda) of no such start. The omitted all-one circles have probability ≤M 2^-ell ≤Lambda/ell (up to bounded lambda), tending to zero. Lambda=0 follows from union bound directly.

**If ell≥k+2, odd conditioning preserves exp(-Lambda), uniformly.** The product probability error is at most M·2^-ell·| (k+1)1[k+1 divides ell]-1|. Off divisibility this is lambda·2^(k+1-ell)/ell, O(lambda/k). On divisibility, ell≥2(k+1), so the error is ≤lambda·k/ell·2^(-k-1). This includes arbitrarily many independent circles, not just a fixed number.

**At ell=k+1 odd, the exponent disappears.** The only illegal words are the all-one word and the ell words with exactly one zero. Those latter words have EVEN weight, since k is even. The sole illegal odd-weight word is all ones. Hence the conditional pass probability on M circles is (1-2^(1-ell))^M. The exact scaling -log P~2M/2^ell=2lambda/ell tends to zero. Meanwhile the unconditioned probability tends to exp(-Lambda). This is an actual exceptional seam, even though all lower single-orbit factorial moments of weight match the ordinary binomial until ell. Below ell≤k, only all ones is illegal under periodic interpretation; use the exact signed formula rather than extrapolating the rare-run law.

A full skew group's **central** inversion orbit is an open reflected chart, with independent h-1 equality bits and forced seam, not another independent odd-weight circular word. The statements above concern the paired orbits only. The central word is not silently counted as another circle. On an open independent bit line the same reset-start factorial moment proof applies after removing its endpoints, but the exact boundary convention must be specified before combining it with the paired circles.

## Replay

2400 exact signed trace comparisons and 136 complete odd-word bank replays, including ell<k, all passed:

```javascript
console.log((()=>{
function trace(k,n,x){let s=0n;for(let i=0;i<k;i++){let v=Array(k).fill(0n);v[i]=1n;for(let z=0;z<n;z++){let w=Array(k).fill(0n);for(let j=0;j<k;j++){w[0]+=v[j];if(j+1<k)w[j+1]+=BigInt(x)*v[j]}v=w}s+=v[i]}return s}
let checks=0, brute=0;for(let k=1;k<=30;k++)for(let n=1;n<=80;n++){let expected=BigInt((n%2?-1:1)*((n%(k+1)===0?k+1:0)-1));if(trace(k,n,-1)!==expected)throw Error([k,n]);checks++}
for(let n=1;n<=15;n+=2)for(let k=1;k<=17;k++){let count=0n;for(let w=0;w<2**n;w++){let ones=0;for(let j=0;j<n;j++)ones+=w>>j&1;if(ones%2===0||ones===n)continue;let good=true,r=0;for(let j=0;j<n+k-1;j++){r=(w>>(j%n)&1)?r+1:0;if(r>=k){good=false;break}}if(good)count++}if(2n*count!==trace(k,n,1)-trace(k,n,-1))throw Error([k,n]);brute++}
return {checks,brute}
})());
```

Three archive lenses: [weighted Jacobsthal path-versus-cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13) retains the reset origin; [Lucas integer-root tuning](https://github.com/eliottcassidy2000/math/blob/b331e5372e2e1d206edc3e8412142d760aa58346/05-knowledge/results/lucas_jacobsthal_bridge.out) distinguishes a special exact root from a spectral approximation; [Gauss Ducci conjugate fence](https://github.com/eliottcassidy2000/math/blob/b331e5372e2e1d206edc3e8412142d760aa58346/research/gauss-cycle-129-ducci-sharp-height-unit-lattice-conjugates.md) motivates using all nontrivial roots rather than just Perron growth. The [actual paired orbit law](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a) explains why a parity-blind bank misses this boundary. For a Collatz bounded-run filter, the exact lesson is to verify independent orbit parity and circular versus open boundaries first; real Collatz parity histories need not have this distribution. No convergence or Chan–Pak coverage claimed.

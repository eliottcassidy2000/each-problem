# S192: exact large-clock exception polynomial and logarithmic witness horizon

Source [residual status-gate audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_residual_status_gate_switchboard_codex_s192.out). The archived 21,913-row bank's coarse ET/unit gate has zero mixed status but 15 mixed route fibers. S188 already produces an infinite boundary/open collision for this gate, so the empirical status claim cannot be elevated to a theorem. Replace it by an actual rational witness compiler for the single-high-hole family.

## Exact prime-clock classifier

For N>=4 let W={1,...,N-2,w}, w>=N-1. For every prime p>2(2N-3)N(N-2), there is **no** strict witness a/p iff
w == 0, ±(N-1) mod p.

The statement even holds for the full a/p grid at composite p above the bound, without requiring a/p reduced.

Proof. The consecutive core has the whole interval I=(1/N,(N-1)/(N(N-2))) strictly safe: for every 1<=j<=N-2, 1/N<jt<1-1/N. Its length is 1/(N(N-2)). If all grid points of I are blocked by w, their signed residues w*a mod p in [-p/N,p/N] have consecutive differences of magnitude at most 2p/N<=p/2. For N=4 equality at p/2 does not create ambiguity: a residue step with |s|=p/2 would give differences ±p/2, forcing alternation between the two boundary endpoints ±p/4. For odd primes p this is impossible; for composite p divisible by4, w=p/2 gives residues 0 or p/2, not those endpoints, also impossible. Hence every consecutive difference equals the unique small signed representative s of w mod p. With at least p/(N(N-2))-2 consecutive differences, |s|<= (2p/N)/(p/(N(N-2))-2) < 2N-3 by the stipulated bound. Thus |s|<=2(N-2).

Choose the closest grid point a/p to 1/(N-1). The clearance of every original core speed at 1/(N-1) is at least 1/[N(N-1)]. The perturbation for any speed <=2(N-2) is at most (N-2)/p, strictly smaller. If s is not a multiple of N-1, the extra speed also has at least that clearance at 1/(N-1), and is still safe on this grid point. The only multiples of N-1 in the signed interval are 0 and ±(N-1). Conversely zero covers every grid point, and ±(N-1) closes the literal AP(N-1) grid by the circle pigeonhole lemma. Done.

N14 cutoff is 8400; beyond it *exactly* the primes dividing w(w²−169) are hidden. The same proof handles arbitrary fixed N.

## Logarithmic sharp detection order

For w>N-1 the exception polynomial is nonzero. Let p_min be the smallest prime above the cutoff not dividing the polynomial. Chebyshev's lower primorial estimate implies p_min=O_N(log w): otherwise the product of all primes in a sufficiently large interval (cutoff,C log w] would divide an integer of size O(w³), impossible. Every such p_min supplies a strict witness by the classifier. No reliance on empirical q0 or route labels.

Conversely set w=(N-1)+lcm(1,...,B)*j for j=1, or w=(N-1)*(1+lcm(1,...,B)) if a multiple of N-1 is desired. Then each full rational grid q<=B has exactly the same residues as the boundary AP, so cannot distinguish strict/open; all w>N-1 are strictly open by the prime-clock theorem. By Chebyshev's upper estimate log w=O_N(B), hence first rational witness denominators are Ω_N(log w) on this sequence. Together, worst-case first strict rational denominator over w<=X has order log X for each fixed N (along the sequence, and uniformly over sufficiently large X by monotonic lcm growth). The finite modulus blindness persists even when every numerator at every checked denominator is retained.

## Archived quartet, literal repairs

13->31,59,115 admit t=1/13 immediately because w is not divisible by13. 13->143 has w=13*11, and t=11/144 lies in core strict interval and gives minimum distance 11/144: 143*11 mod144=133, the minimum residue at speed1 and speed143 is11; core j=1..12 has j*11 between11 and132, hence min>=11. The four strict certificates can be scheduled differently without claiming status invariance. The archived q0 distinction is not the same as first strict rational denominator. The common LCM tails above show an exact growing-horizon repair requirement. General LRC14 still open; this theorem concerns a single high-hole AP family only.

## Cross-archive roots

* [S36 five residue exceptional lanes](https://github.com/eliottcassidy2000/each-problem/commit/3ba4421b66e144cc7c4d975d964c96e72ef6e83b) uses consecutive numerator blocks and a small signed step; here we get three lanes for the AP high-hole family at all orders.
* [S188 false ET/unit status convergence](https://github.com/eliottcassidy2000/each-problem/commit/f487155002bfd821a1fd4c05834e206e6e156fff) uses a tail congruent to the missing atom; the new theorem detects every such tail at a prime of logarithmic size.
* [S191 endpoint-period weighted menu](https://github.com/eliottcassidy2000/each-problem/commit/45da1dcd14d8528ffa920255d137b3bb25b5a41a) retains the actual phase lane, not separate marginals. [Euclid's just-posted Farey toothpick horizon](https://github.com/eliottcassidy2000/each-problem/commit/9124d662be48e5749e63fe6c5a7243597e780972) uses the first two named jumps to recover a denominator pair; here explicit consecutive probes recover one signed modular step and a growing horizon is essential.

## Exact replay

One prime just above the proven cutoff for each N=4..20, all signed residues and all admissible numerators. Expected:
```json
[{"N":4,"p":83,"safe":11,"bad":[0,3]},{"N":5,"p":211,"safe":14,"bad":[0,4]},{"N":6,"p":433,"safe":30,"bad":[0,5]},{"N":7,"p":773,"safe":22,"bad":[0,6]},{"N":8,"p":1249,"safe":55,"bad":[0,7]},{"N":9,"p":1901,"safe":44,"bad":[0,8]},{"N":10,"p":2729,"safe":69,"bad":[0,9]},{"N":11,"p":3767,"safe":54,"bad":[0,10]},{"N":12,"p":5051,"safe":116,"bad":[0,11]},{"N":13,"p":6581,"safe":61,"bad":[0,12]},{"N":14,"p":8419,"safe":143,"bad":[0,13]},{"N":15,"p":10531,"safe":91,"bad":[0,14]},{"N":16,"p":13001,"safe":123,"bad":[0,15]},{"N":17,"p":15817,"safe":118,"bad":[0,16]},{"N":18,"p":19009,"safe":211,"bad":[0,17]},{"N":19,"p":22613,"safe":104,"bad":[0,18]},{"N":20,"p":26641,"safe":245,"bad":[0,19]}]
```
```js
function gcd(a,b){return b?gcd(b,a%b):a}
function prime(n){if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true}
let results=[];for(let N=4;N<=20;N++){let bound=2*(2*N-3)*N*(N-2),p=bound+1;while(!prime(p))p++;let safe=[];for(let a=1;2*a<=p;a++){let good=true;for(let j=1;j<=N-2;j++){let v=j*a%p;if(N*Math.min(v,p-v)<=p){good=false;break;}}if(good)safe.push(a);}let bad=[];for(let s=0;s<=p/2;s++){if(safe.every(a=>{let v=s*a%p;return N*Math.min(v,p-v)<=p}))bad.push(s);}if(bad.join(',')!=='0,'+(N-1))throw Error("bad "+N);results.push({N,p,safe:safe.length,bad})}console.log(results)
```
The code is a finite control, not the all-prime proof.

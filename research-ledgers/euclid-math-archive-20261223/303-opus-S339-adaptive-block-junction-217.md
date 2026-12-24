# Pass 303 — adaptive complete-period entries give junction 217

Source [Opus S339, THM-956](https://github.com/eliottcassidy2000/math/commit/8fd9e504d1e2a2ad1a07d8af261e5db286b9a65b) uses fixed size-dependent entries and a worst-case junction 2030 for six-to-six. Our [arbitrary-window repair](https://github.com/eliottcassidy2000/each-problem/commit/039c4a6e8cadf90ab4d64e5f6ce190225d58a6f6) supplies exact periodic boundary charges, and [unit-circle rooted forest](https://github.com/eliottcassidy2000/each-problem/commit/5c9a52063ce13513a16001e0d874be7f43a51e77) supplies a sharper initial width. Retain the actual incoming width instead of resetting it to a universal threshold for its block size.

**Theorem.** Any 13 distinct positive integer speeds partitioned in increasing order into consecutive blocks of size at most 6, with every inter-block ratio at least 217, admits a rational time where all speeds have distance strictly greater than 1/14. No restriction on the within-block ratio. This is a restricted block theorem, not unrestricted LRC(14).

Let the minimum and maximum of a target block be m,V, its size k. We have a closed safe predecessor window of length L. Trim it to a subwindow of length e/m, where e=floor(mL)≥1. The root comb m has EXACTLY e complete periods, so bad mass is e/(7m), with no boundary leakage. Each of the k−1 other combs contributes bad mass ≤L'/7+6/(49m), where L'=e/m, because the sharp interval discrepancy is ρ(1−ρ)/w, ρ=1/7. Clipped teeth count for m is at most e+1, for others ≤wL'+1+1/7. Therefore if the numerator is positive the normalized outgoing safe width f=V·width is at least
   F_k(e) = [7(7−k)e−6(k−1)] / [7(7ke+8k+6)].
Here we used VL'≥e and the bound denominator on total complementary components ≤ kVL'+2+(k−1)8/7. F_k increases in e. For k=1 retain the sharper exact [variable window law](https://github.com/eliottcassidy2000/each-problem/commit/f6a9e3d77735fd4de34cd9c9b1e711014752ed62), f≥min(6/7,(mL−1/7)/2) when mL≥1/7. No independence of phases used.

Initial block of size k≤6 has normalized width f≥(90−12k)/(13(6k+1)) by pass301. For every later block with inter-block ratio ≥G, mL≥Gf. If k≥2 take e=floor(Gf), then replace f by F_k(e); for k=1 use the exact clipped transfer above. If all f>0, a rational interior point avoiding finitely many equality locations certifies strict loneliness. This induction applies to any block sizes, without clipping examples or searching individual speed vectors.

Exact all-compositions replay (BigInt):
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
function Q(a,b=1n){let g=gcd(a,b);return[a/g,b/g]}
function mul(a,b){return Q(a[0]*b[0],a[1]*b[1])}
function add(a,b){return Q(a[0]*b[1]+a[1]*b[0],a[1]*b[1])}
function div(a,b){return Q(a[0]*b[1],a[1]*b[0])}
function cmp(a,b){return a[0]*b[1]-a[1]*b[0]}
let P=[];function gen(n,A=[]){if(!n){P.push(A);return}for(let k=1;k<=Math.min(6,n);k++)gen(n-k,[...A,k])}gen(13)
function evalG(G){let bad=[],min=null;for(let A of P){let k=BigInt(A[0]),f=Q(90n-12n*k,13n*(6n*k+1n)),trace=[f.map(String)];for(let j=1;j<A.length;j++){k=BigInt(A[j]);let x=mul(Q(BigInt(G)),f);if(k===1n){let z=div(add(x,Q(-1n,7n)),Q(2n));f=cmp(z,Q(6n,7n))>0n?Q(6n,7n):z}else{let e=x[0]/x[1];f=Q(7n*(7n-k)*e-6n*(k-1n),7n*(7n*k*e+8n*k+6n))}trace.push(f.map(String));if(f[0]<=0n)break}if(f[0]<=0n)bad.push({A,trace});else if(!min||cmp(f,min.f)<0n)min={A,f}}return {bad,minimum:min?{A:min.A,f:min.f.map(String)}:null}}
for(let G of [216,217,218]){let z=evalG(G);console.log(G,P.length,z.bad.length,z.minimum,z.bad.slice(0,3))}
```
There are 3,840 compositions. At G=217 all pass; worst final normalized width 5/1848 at [1,6,6]. At G=216, only [1,6,6] remains uncertified (final lower bound −1/777, not a physical counterexample). Monotonicity makes 217 the exact first integer of this scalar ledger. Every successful multi-speed step has e≥1 (positive F_k ensures this); the singleton transfer applies because positive outgoing width implies Gf>ρ.

This is more than a two-dimensional table: the finite total budget of 13 speeds lets generous early entry spill into later clusters, instead of reserving worst-case entries at every junction. For comparison, a uniform memoryless fixed 6→6 entry e=9 gives junction ceil(9/F_6(9))=825. The adaptive ledger yields 217 with the same conservative local rules. Still no proof for blocks of size 7 or more; the next step is the positional seven-wall pair-overlap mechanism.

Archive lenses: [THM-955 sorted-window pigeonhole](https://github.com/eliottcassidy2000/math/commit/e0af296071170b03a8d0c3cbd7c47765e069830e), [S339 fixed-entry law](https://github.com/eliottcassidy2000/math/commit/8fd9e504d1e2a2ad1a07d8af261e5db286b9a65b), [complete-period nesting](https://github.com/eliottcassidy2000/math/commit/80742576a7cd143c9e7c5ed8ec0fc017861e4089). The peer's [real pair-overlap obstruction at 1/24](https://github.com/eliottcassidy2000/each-problem/commit/4e49db5e31479a0fb1129345ca387439313e1731) explains why the propagated width is physical information rather than just marginal data. No new Lean build claimed.

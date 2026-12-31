# Opus S75: exact composite local pinning and CRT false-positive capacity
Source [S75](https://github.com/eliottcassidy2000/math/commit/ac0762d1705cc602c76ac41fa96183ebe1026599), actual LRCResiduePinning.lean (117 lines in commit diff). Its prime-13 result assumes no 13-multiple and reports a successful Lean build; this extension is ordinary mathematics, not a fresh kernel replay.

## Exact local criterion at any composite modulus q>=3
Take q-1 positive, distinct integer speeds, with prescribed nonzero residues R modulo q, allowing repeated residue labels. Let M(t)=min_i ||v_i t||. Say LOC(q) when at each time a/q (all numerators, including nonunits) there is an open neighborhood on which M(t)<=1/q. Then LOC(q) holds iff:
1. R contains every unit class of Z/q, in its RAW signed form;
2. for each distinct prime p|q with q/p>1, R contains at least one of the p-1 nonzero multiples of q/p.
These conditions depend only on the named residues and hold for every choice of positive lifts of them. If a q-multiple is allowed, LOC(q) is instead automatic, because that runner vanishes at every q-grid point.

Proof: at a unit time a/q, no speed is zero mod q. If neither of ±a^-1 appears then all distances >=2/q; if only one appears, all active distances have the same one-sided increasing direction, hence a nearby strict witness. Conversely the presence of both raw signs gives a nonincreasing minimum to either side, regardless of the lift heights. This recovers prime S75 (all q-1 labels forced exactly once), and more generally the quantitative bound 1/q+min v/(2q max v) on failure of any unit class by S74's small shift. At a nonunit time of reduced denominator d|q, d<q, absence of any speed divisible by d makes the distance >=1/d>1/q, while the presence of one gives an open neighborhood below q's radius. Checking maximal proper divisors q/p suffices since every proper divisor divides one of them. Their nonzero multiple groups are disjoint, because lcm(q/p,q/p')=q. If a group is missing, t=1/(q/p) is an explicit witness with radius >=p/q. This proves both necessity and sufficiency for the local test, not global tightness.

## Exact pattern count
For composite q write U=phi(q), s=q-1-U, G={p-1:p distinct prime dividing q}, considered as a list of group sizes (one group per prime), and d_J=sum of group sizes for a subset J. The number of **unlabelled residue multisets** passing LOC(q) is
  sum_J (-1)^|J| binom(q-2-d_J+s,s).
Indeed reserve one of each unit class, then distribute s additional entries among q-1 residue classes; each disjoint nonunit group must be hit, so inclusion-exclusion is exact. The number of **labelled residue vectors** is
  sum_J sum_{i=0}^U (-1)^(|J|+i) binom(U,i) (q-1-d_J-i)^(q-1).
Here inclusion-exclusion is applied directly to missed unit classes and missed nonunit groups. For prime q omit the proper-divisor groups, yielding one multiset and (q-1)! labelled profiles.

Unlabelled counts: q9=15, q15=11467, q21=1010592, q27=5995431, q35=1025820291, q45=5667621309654150, q81=1305960676995219180309108, q125=1177560891452766115902711000. For prime powers q=p^e, e>=2, the formula is simply binom(q-2+s,s)-binom(q-p-1+s,s), s=p^(e-1)-1. In particular the 27/125 clock distinction has a literal arithmetic pinning count rather than a claimed geometry implication.

## Strong insufficiency theorem: every admissible local profile admits almost antipodal global clearance
Moreover, EVERY residue multiset passing LOC(q) can be realized by a **primitive distinct physical bank** blocking ALL denominators d<q yet having M arbitrarily close to 1/2. Fix a mandatory residue-1 label and set its physical speed exactly 1. Assign each d=2,...,q-1 to a different-than-that-label compatible residue (one label may carry many d). If gcd(q,d)=1, another mandatory unit suffices; otherwise gcd(q,d) is a proper divisor of q, and some required maximal-divisor group has a residue divisible by it. Thus choose an index i with gcd(q,d)|r_i. For each index let D_i be lcm of its assigned denominators. Compatibility holds jointly: gcd(q,D_i)=lcm_d gcd(q,d) divides r_i, so v_i congruent r_i mod q and divisible by D_i is soluble by generalized CRT.

Now let P>q be any odd prime. Add v_i≡1 mod P for every i. Since P does not divide q or any D_i, CRT still works. Choose positive distinct representatives by stepping their congruence periods, retaining v_1=1. At any denominator d<q at least one runner is an exact multiple and blocks every reduced numerator. LOC(q) still holds, yet at t=(P-1)/(2P) every runner has distance exactly (P-1)/(2P). As P→∞ the maxima approach 1/2, since no distance exceeds 1/2. This retains the NO-q-multiple hypothesis, the entire signed local certificate, primitivity, and the lower-denominator obstruction. Hence local pinning alone can be arbitrarily far from global rigidity. It is complementary to the prescribed-first-free-divisor construction rather than a counterexample to LRC.

Example at q=9, residue multiset [1,2,3,3,4,5,7,8], missing the raw residue 6 but passing LOC(9). The physical bank [1,78680,102,607,203,304,809,1011] blocks all d<9 and has t=50/101 witness, so M>=50/101. Exact checks below enumerate the residual multisets at q9 (36) and q15 (27132), independently testing literal local numerators and signs; counts agree. BigInt combinatorial counts suffice at large q.

Connections: the archived prime-specific pigeonhole is exactly the case with no nonunit groups; [S74](https://github.com/eliottcassidy2000/each-problem/commit/58fa63c2fe1fe5e12b60e5f5ef0eb1e213253aa3) separates proper lifts from local signed residue symmetry. Erdős's [first-free-divisor capacity theorem](https://github.com/eliottcassidy2000/each-problem/commit/c4598fb4854f8cd7511b2b7979120bb3dc2df9b9) gives the separate physical height constraint. Cauchy's [two-shortest-shell rigidity](https://github.com/eliottcassidy2000/each-problem/commit/517a016e31f3c634c18f569aa4eedce8fd7d2ad4) likewise determines a local geometry, but an additional global clock is essential here. No unrestricted spectral-gap, LRC or Lean compilation claim.

## Standalone integer replay
```js
function gcd(a,b){return b?gcd(b,a%b):a}
function C(n,k){if(k<0||k>n)return 0n;let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-k+i)/BigInt(i);return a}
function count(q){
 let ps=[];for(let p=2,n=q;p<=n;p++)if(n%p===0){ps.push(p);while(n%p===0)n/=p}
 let phi=ps.reduce((n,p)=>n/p*(p-1),q),g=ps.length===1&&ps[0]===q?[]:ps.map(p=>p-1),s=q-1-phi,L=0n,M=0n;
 for(let mask=0;mask<2**g.length;mask++){let d=0,k=0;
 for(let i=0;i<g.length;i++)if(mask>>i&1){d+=g[i];k++}
 let sign=k%2?-1n:1n;M+=sign*C(q-2-d+s,s);
 for(let i=0;i<=phi;i++)L+=sign*(i%2?-1n:1n)*C(phi,i)*BigInt(q-1-d-i)**BigInt(q-1)
 }return {q,phi,g,s,M:String(M),L:String(L)}
}
function local(V,q){
 for(let a=1;a<q;a++){let R=V.map(v=>v*a%q),m=Math.min(...R.map(r=>Math.min(r,q-r)));
 if(m>1||m===1&&(!R.includes(1)||!R.includes(q-1)))return false;}return true
}
for(let q of [5,9,15]){
 let unit=Array.from({length:q-1},(_,i)=>i+1).filter(r=>gcd(r,q)===1),N=0,T=0;
 function rec(V,k,l){if(!k){T++;if(local(V,q))N++;return}for(let r=l;r<q;r++)rec([...V,r],k-1,r)}
 rec(unit,q-1-unit.length,1);
 if(String(N)!==count(q).M)throw Error("local census");console.log(q,T,N)
}
for(let q of [7,21,27,35,45,81,125])console.log(count(q));
let q=9,P=101,R=[1,2,3,4,5,7,8,3],D=R.map(()=>1),V=[1];
for(let d=2;d<q;d++){let g=gcd(q,d),i=R.findIndex((r,i)=>i!==0&&r%g===0);D[i]=D[i]*d/gcd(D[i],d)}
for(let i=1;i<R.length;i++){let v=R[i];while(v%D[i]!==0||v%P!==1||V.includes(v))v+=q;V.push(v)}
if(!local(V,q)||V.some(v=>v%P!==1)||Array.from({length:q-2},(_,i)=>i+2).some(d=>!V.some(v=>v%d===0)))throw Error("CRT realization");console.log(V);

```

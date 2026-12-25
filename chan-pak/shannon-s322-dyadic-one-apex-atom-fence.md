# S322: dyadic one-apex atom fence and exact outer-bit sieve

The [S322 target inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session322_target_inverse_prime_channels_20261113/DYADIC_INVERSE.md) permits an absolute decoder when Q_V(2) is a pure dyadic power. This note restricts one natural physical source of such factors.

**Theorem.** For a strong one-apex tournament with an active binary cut of m>=2 chain sites, a pure-power-of-two Q(2) requires m=3 or m≡1 mod4. For m>=5 it also forces equality of the second and penultimate cut bits. These restrictions are all-order. An exact pruned census through active span 41 finds only H=5,Q(2)=32 (words 100 and 110) and H=19,Q(2)=256 (words 10100 and 11010). Consequently any ordinal composition of one-apex cores of active span at most 41 with a pure dyadic Q(2) has H=5^e19^f with at least dyadic cost 5e+8f. This is not a classification of unbounded active spans or arbitrary tournaments.

## 1. Boundary parity obstruction

By the [inherited one-apex correlation formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session322_target_inverse_prime_channels_20261113/ONE_APEX_CAPACITY.md), strip leading zeros and trailing ones into ordinal transitive padding. The active word begins with 1 and ends with 0. Let c_t count ordered pairs i,i+m−t with first bit 1 and second 0; t=1,...,m−1. Then
```
Q(2)=2^(m+1)+Σ_t c_t 2^t(3^(m−t−1)+1).
```
Here c_1=1 and c_2 is the second bit plus one minus the penultimate bit (m>=3). For m even the first term of the sum has exact valuation 2 because m−2 is even; all other terms have valuation >=3. Thus Q(2) has exact valuation two but is greater than four, excluding every even active span.

For odd m>=5, Q(2)>2^(m+1) and a pure dyadic power must be 0 mod32. Terms t>=3 are already 0 mod32 because t odd gives t+2 as valuation and t even gives t+1. For m≡3 mod4 the t=1,2 contribution is 8+8c_2 mod32, impossible as c_2 in {0,1,2}. For m≡1 mod4 the contribution is 24+8c_2 mod32, so c_2=1 is forced. This is exactly equality of the second and penultimate cut bits. m=3 is the separately allowed short case.

## 2. Exact branch sieve from both ends

For odd m=2k+1 expose t outer bits at a time. The distance t term c_t is fully determined by those first and last t bits: c_t=Σ_(i=1)^t L_i(1−R_(t+1−i)) where R starts from the right. Its coefficient is w_t=2^t(3^(m−t−1)+1). After t levels all as-yet unknown terms are divisible by 2^(t+2) if t is odd and by 2^(t+3) if t is even, since valuations are t+2 for odd t, t+1 for even t. The base term 2^(m+1) is divisible at that precision in the tested range. Reject the branch unless the accumulated known sum is zero modulo this power of two. Any Q(2) that is a power must pass (it exceeds the base term). Therefore the pruning uses necessary conditions only and cannot reject a true dyadic word.

At t=k the only unexposed bit is the middle one. Test both possibilities using complete exact integer Q evaluation. The independent append recurrence makes this inexpensive:
```
A=Σ_(i<=j) d_i 2^i 3^(j−i), B=Σ_(i<=j)d_i 2^i,
r=ordinary binary prefix, H=1,Q=2 initially.
Appending 1: A←3A+2^(j+1), B←B+2^(j+1), r←2r+1, Q←2Q.
Appending 0: Q←2Q+A+B, H←H+r+(r mod2), A←3A, r←2r.
```
The newly appended zero creates exactly the inversions from old ones; the coefficient formula gives both increments. The base H=1,Q=2 is a single apex and no chain sites.

### Exact census

The all-order even-span proof and the following finite odd-span sieve exhaust all active words through 41. It visited 3,553,736 outer nodes and 1,066,326 full candidate words after pruning. It agrees with an independent unpruned DFS of 16,777,215 prefixes through m=24. Selected rows:
```
m   outer nodes   full candidates   hits
3   1             2                 2
5   5             4                 2
9   45            16                0
13  205           64                0
17  525           128               0
21  2605          848               0
25  13965         4224              0
29  39405         11584             0
33  117805        35520             0
37  1041005       312368            0
41  2338125       701568            0
```
All skipped odd lengths 7,11,...,39 have zero candidates by the mod32 proof. This does not imply that every subsequent m≡1 mod4 fails; the exact replay is finite.

### Replay (JS, m<=41)
```js
function search(m){if(m%2===0)return {m,leaves:0,nodes:0,hits:[]};let k=(m-1)/2,mod=2**(k+3),W=Array.from({length:k+1},(_,t)=>t?Number((2n**BigInt(t)*(3n**BigInt(m-t-1)+1n))%BigInt(mod)):0),L=[1],R=[0],leaves=0,nodes=0,hits=[];function finish(mid){let bits=[...L,mid,...R.slice().reverse()],A=0n,B=0n,H=1n,Q=2n,r=0n;for(let i=0;i<m;i++){let bit=bits[i],z=2n**BigInt(i+1);if(bit){A=3n*A+z;B+=z;Q*=2n;r=2n*r+1n}else{Q=2n*Q+A+B;H+=r+(r&1n);A*=3n;r*=2n}}if((Q&(Q-1n))===0n)hits.push({bits:bits.join(""),H:String(H),Q:String(Q)})}function go(t,sum){nodes++;let c=0;for(let i=0;i<t;i++)c+=L[i]*(1-R[t-1-i]);let s=(sum+c*W[t])%mod,needed=2**(t+(t%2?2:3));if(s%needed)return;if(t===k){leaves+=2;finish(0);finish(1);return}for(let a=0;a<2;a++)for(let b=0;b<2;b++){L.push(a);R.push(b);go(t+1,s);L.pop();R.pop()}}if(k)go(1,0);return {m,leaves,nodes,hits}}
for(let m=3;m<=41;m+=2) console.log(search(m))
```
The numeric partial sums are reduced modulo 2^(k+3), safely within exact-integer precision for this stated range; complete H,Q are BigInt. For larger spans use BigInt for partial residues too.

## 3. Absolute inverse consequences in the bounded-span grammar

Q(2) multiplies on ordinal sums; if the product is a pure power of two, each positive integer factor is itself a pure power of two. Thus each active atom of span<=41 is one of the two profiles. Transitive padding contributes unit H and powers of two to Q, irrespective of its position. The exact dyadic inverse in this restricted grammar must therefore factor its required D as 5^e19^f, with budget m_dyadic>=5e+8f. Conversely those factorizations satisfying the budget build a literal reservoir from the two witnesses. This explains why other bank factors from S322 (217,223,599,761,773) cannot be recovered by merely extending the same single-apex words to these spans. They need another module geometry or a later unexamined span.

Three archive lenses:
* [Even-graph tiling](https://github.com/eliottcassidy2000/math/commit/929b74f9de3a555f8e68d55a787ededdd4244383): parity of physical boundary contacts matters; the middle bits remain free until queried.
* [Cluster-collapse correction](https://github.com/eliottcassidy2000/math/commit/5323e5d3233ca74772c1cd34e9ff1371f3589fc1): explicit finite pruning must not be promoted to a universal failure from sampled cases. Here the mod32 exclusion is separate from the finite all-word sieve.
* [Pfaffian-square discriminant](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2697-from-death-star-2026-07-21-death-star-s82-hdisc-hyp-8.md): a positive integer aggregate allows no factor cancellation across ordinal components. The proof here uses Q(2), not a discriminant equivalence.
* The peer [dyadic suffix hull](https://github.com/eliottcassidy2000/each-problem/commit/041d6a62ad9e3dd47a561d9ca8570e894625184f) likewise clips by a necessary residue boundary before a full exact test. Conversely the [protected gain bank](https://github.com/eliottcassidy2000/each-problem/commit/b92384b109d6c146614a015e8876eb14c72b19cf) retains interior gain data; our dyadic boundary sieve alone cannot recover H.

Pinned S322 7aa86d85a019c1b5744e217af7c38e608234b470. The next target is a genuinely larger dyadic atom family or a non-dyadic exact inverse whose cost can be paid at the prescribed absolute height. Chan–Pak and Collatz remain open.

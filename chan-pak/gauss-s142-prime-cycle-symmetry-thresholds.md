# S142 — sharp prime-cycle symmetry thresholds and a Fermat stabilizer dictionary

**Proved with complete finite circulant and pointed-quotient tables.** Extension of [S142 minimal-gap proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session142_tournament_odd_spectrum_20261102/minimal_gap/PROOF.md), which treated q=7, and its [path-cover amplification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session142_tournament_odd_spectrum_20261102/path_cover_amplification/PROOF.md). Here q is a specified odd prime automorphism order and p ranges over primes. The question is the FIRST actual H=qp with an automorphism of order q, not just any symmetry or the first H divisible by q.

|q|least prime p|H=qp|strong-core size|threshold core isomorphism classes|
|---:|---:|---:|---:|---:|
|7|593|4151|10|2, converse pair|
|11|327737|3605107|14|2, converse pair|
|13|283369|3683797|13|1, self-converse|
|17|49555361281|842441141777|20|2, converse pair|
|19|61192193791|1162651682029|19|1, self-converse|

All threshold witnesses have Aut=C_q including arbitrary singleton SCC padding. The first q=7 value is inherited; exact threshold-class count is added here. The 11/13 and 17/19 alternation is a finite phenomenon, not a universal alternating law. The full Chan–Pak conjecture remains open.

## 1. All-order source reduction

The free action on Hamiltonian words implies |Aut(T)| divides H(T). SCC decomposition is an ordered product. An order-q automorphism acts within the strong components; a q-orbit induces a circulant on Z/q (differences in a mask D choosing one of each ± pair). In all five cases its count exceeds q². Thus its component has count qp: the only other possible nontrivial factorization would give a component of count q containing the q-orbit, contradicting induced monotonicity and the lower bound. This also excludes the p=q case. Remaining SCCs are singletons.

If there are two q-orbits, the disjoint path-product merge in S142 gives H≥m_q², where m_q is the minimum pure q-circulant H. The five exhibited threshold values lie strictly below m_q². Thus there is exactly one nontrivial q-orbit M at or below each threshold, and every exterior vertex is fixed. M is a homogeneous module. Contract it to a mark in a strong quotient Q. Write h=H(M), B=2p_2(M)=Σ_{nonempty proper A} H(M[A])H(M[A^c]). By the S142 run kernel H(Q[M])=Σ k!W_k(Q)p_k(M). Q order1 gives h; order2 impossible; order3 gives 3h+B. Q order4 gives 5h+2B or 5h+3B from the exact marked table. No k≥3 occurs because each internal return needs two distinct exterior vertices.

If |Q|≥5, the cited Busch floor gives H(Q)≥9, and the S142 marked strong-four lemma supplies a pointed induced strong four-subquotient. Inserting the other exterior vertices in every separated twin-mark path preserves its subsequence and gives W2(Q)≥2. Thus H(Q[M])≥9h+2B, even for a varying quotient. This is an actual marked-path injection, not a formal positivity assumption. Also credit the concurrent [Neményi second active module threshold](https://github.com/eliottcassidy2000/each-problem/commit/06fa8b5c5967c37f91a704b6c69a1a397394ba5e).

## 2. Why triangle quotients cannot enter the lane

The inherited [S137 mod3 path-cover fact](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session137_overnight_proof_frontiers_20261102/width/PROOF.md) has a direct alternate involution proof. In the algebra x_i²=0 put P(x)=Σ_{S}H(T[S]) x_S with H(empty)=1. Then P(x)P(-x)=1: on a pair of ordered paths with disjoint supports covering a nonempty subset, move the head of whichever path dominates the other head to the start of the other path; if one path is empty, move the nonempty head to the empty path. This is valid and involutive because the moved head dominates the remaining head of its old path, or that path is empty. The cardinality sign changes, so the sum cancels.

Expanding the reciprocal gives Σ_{k≥1}(-1)^k k!p_k(T)=(-1)^nH(T). Mod3 at odd n gives B=2p2(T)≡0 mod3. Thus every triangle context 3h+B has a factor3. For q≥5 it cannot have H=qp with p prime except p=3, but 3h+B>3q in all these cases. This explains the entire triangle-lane omission; the congruence is inherited, not rebranded as new.

## 3. Complete cyclic table with normalized endpoint recurrence

For a subset S containing 0 let f(S) count paths ending at 0. Removing the last vertex and rotating its predecessor j to 0 gives f(S)=Σ_{j∈S−{0},j→0} f((S−{0})−j). Process in increasing subset cardinality. Then H(S)=Σ_{j∈S} f(S−j), H(M)=q f(F_q). Proper nonempty subsets have free translation orbits of size q; B=q times the sum of H(A)H(A^c) over a representative bank.

Multiplicative orbit representatives cover all raw step masks. All arithmetic is checked for exact safe integers; q=7,11,13 were independently compared against full endpoint subset DP over every raw mask.

|q|raw masks|multiplier classes|m_q|min 3h+B|min 5h+2B|min 9h+2B|
|---:|---:|---:|---:|---:|---:|---:|
|7|8|2|175|2163|4151|4851|
|11|32|4|92411|1848759|3605107|3974751|
|13|64|6|3669497|87654177|171638857|186316845|
|17|256|16|13478929757|427097337957|840715746157|894631465185|
|19|512|30|1162651682029|41420083353513|81677515024997|86328121753113|

For q13 and q19 the first pure prime quotient lies below both the triangle minimum and m_q². For q7,11,17 there is no pure prime quotient, and triangles are excluded. At q7/11 the minimum four-context count is itself q times prime; at q17 the first such prime lies slightly above minimum, but below the certified five-quotient floor and the two-orbit floor. Trial division suffices for all prime tests. Every threshold uses one multiplier class, witnessed as follows:

|q|step mask (bit d means x→x+d)|h|B|
|---:|---:|---:|---:|
|7|112|175|1638|
|11|962|92411|1571526|
|13|6020|3683797|76822590|
|17|24086|13519308361|387422299986|
|19|130054|1162651682029|37932128307426|

At q7,11,17 substitute into strong quotient arc code17, mark0 (lexicographic pairs, least-significant bit first; 1 means lower→higher); at q13/19 the orbit itself is the witness.

Each threshold core has fewer than p vertices, so an order-p element cannot act nontrivially and |Aut|=q. The unique q-orbit is intrinsic under isomorphism. The marked quotient table has 12 W2=2 labelled boards fixing mark0; the four-vertex strong tournament has trivial Aut (its H=5 and order4). Thus 12/3!=2 distinct marked types. Converse exchanges them: the anti-isomorphism of the strong four squares to identity, cannot fix two vertices, and consequently has no fixed vertex at even order. A circulant is self-converse via x↦−x, so the two threshold cores form exactly one converse pair. The pure q13 and q19 witnesses have a single self-converse core. Singleton padding preserves these statements about the core and group.

## 4. Exact finite replay

```js

function mulmask(m,a,q){let r=0;for(let j=1;j<q;j++)if(m>>j&1)r|=1<<((j*a)%q);return r}
function circulant(q){let seen=new Set,out=[],N=1<<q,F=N-1,R=1<<(q-1),K=(q-1)/2,rows=[];
function rot(m,j){return ((m>>>j)|(m<<(q-j)))&F}

let pop=new Uint8Array(N),buckets=Array.from({length:q+1},()=>[]);
for(let m=1;m<N;m++){pop[m]=pop[m&(m-1)]+1;if(m&1)buckets[pop[m]].push(m)}
let reps=[];for(let m=1;m<F;m++){let yes=true;for(let k=1;k<q;k++)if(rot(m,k)<m){yes=false;break}if(yes)reps.push(m)}
for(let code=0;code<1<<K;code++){let step=0;for(let d=1;d<=K;d++)step|=1<<((code>>(d-1)&1)?d:q-d);if(seen.has(step))continue;let orbit=new Set;for(let a=1;a<q;a++)orbit.add(mulmask(step,a,q));for(let v of orbit)seen.add(v);let pred=0;for(let j=1;j<q;j++)if(step>>(q-j)&1)pred|=1<<j;
let dp=new Float64Array(R);dp[0]=1;
for(let k=2;k<=q;k++)for(let m of buckets[k]){let t=0,a=(m-1)&pred;while(a){let z=a&-a,j=31-Math.clz32(z);a-=z;t+=dp[rot(m-1,j)>>1]}if(!Number.isSafeInteger(t))throw Error("unsafe dp");dp[m>>1]=t}
function H(m){let t=0,a=m;while(a){let z=a&-a,j=31-Math.clz32(z);a-=z;t+=dp[rot(m,j)>>1]}if(!Number.isSafeInteger(t))throw Error("unsafe H");return t}
let h=q*dp[F>>1],p2=0;for(let m of reps){let v=H(m)*H(F-m);if(!Number.isSafeInteger(v)||!Number.isSafeInteger(p2+v))throw Error("unsafe P2");p2+=v}p2*=q;if(!Number.isSafeInteger(p2)||!Number.isSafeInteger(h))throw Error("unsafe end");out.push({code,step,orbit:orbit.size,H:h,P2:p2});}
return {q,orbits:out.length,seen:seen.size,reps:reps.length,out}}

function prime(x){if(!Number.isSafeInteger(x)||x<2||x%2===0)return x===2;for(let i=3;i*i<=x;i+=2)if(x%i===0)return false;return true;}
const expected={7:593,11:327737,13:283369,17:49555361281,19:61192193791};
for(let q of [7,11,13,17,19]){
 let a=circulant(q),all=a.out,m0=Math.min(...all.map(x=>x.H)),m3=Math.min(...all.map(x=>3*x.H+x.P2)),m5=Math.min(...all.map(x=>9*x.H+2*x.P2));
 let C=[];for(let x of all){if(x.P2%3||x.H%q||x.P2%q)throw Error("congruence");for(let [s,w] of [[1,0],[5,2],[5,3]]){let h=s*x.H+w*x.P2;if(!Number.isSafeInteger(h)||h%q)throw Error("count");if(prime(h/q))C.push({h,p:h/q,s,w,step:x.step})}}
 C.sort((a,b)=>a.h-b.h);let b=C[0];
 if(b.p!==expected[q]||BigInt(b.h)>=BigInt(m0)**2n||(b.s===1?b.h>=m3:b.h>=m5))throw Error("threshold");
 let same=C.filter(c=>c.h===b.h);if(same.length!==1)throw Error("witness type");
 console.log({q,orbits:a.orbits,raw:a.seen,reps:a.reps,m0,m3,m5,b,same});
}
```

The pointed four table independently iterates 64 orientations, keeps 24 strong boards, enumerates Hamilton paths on four names and on five names including a second mark copy (retain only permutations with original mark before copy; collapse copy to mark). There are 12 W2=2 and 12 W2=3, all H=5. The former codes are 17,18,19,20,21,22,41,42,43,44,45,46. This is also the archived S142 independently checked table.

## 5. Fermat-prime stabilizer equivalence, all prime orders

Let q=2K+1 be prime, q−1=2^s m with m odd. Multiplication by an element of order d fixes a step mask iff its choice is a union of the multiplier orbits. If d is even, a power is −1, contradicting exactly one of ± in a mask. If d is odd, its d-orbits are paired by negation, giving exactly 2^(K/d) fixed choices. Burnside gives
```
A_circ(q) = (1/(q−1)) Σ_{d|m} φ(d) 2^(K/d).
```
Multiplier orbits are exactly isomorphism classes: any isomorphism transports translations into a Sylow q-subgroup of the target's automorphism group; q² does not divide q!, so Sylow conjugacy lets us adjust the isomorphism by a target automorphism to normalize translations. It is then affine. This proves exactness without claiming that arbitrary equal H values are isomorphic.

For each odd d|m the count of labelled masks with exact multiplicative stabilizer d is Σ_{d|e|m} μ(e/d)2^(K/e); multiply by d/(q−1) for the class count. The classical Burnside prime-degree theorem ([Müller, direct proof](https://arxiv.org/abs/math/0310200), [Burnside–Schur affine formulation](https://arxiv.org/abs/math/0310373)) implies a transitive group of prime degree which is not 2-transitive is a subgroup of the affine group. Tournament automorphisms are not 2-transitive because they preserve arc direction. Hence Aut size is qd.

**Exact Fermat equivalence:** for an odd prime q, every q-circulant tournament has Aut=C_q iff q−1 is a power of two, iff q is a Fermat prime. If m>1, its odd-order subgroup fixes masks and gives larger groups. If m=1, every multiplier orbit has full size q−1, giving 2^((q−1)/2)/(q−1) classes. Primality of 2^t+1 forces t to be a power of two. For non-Fermat primes the maximal multiplier stabilizer has 2^(2^(s−1)) masks and 2^(2^(s−1)−s) classes. This establishes a structural distinction holding at every Fermat prime, NOT the assertion that only five exist.

Roots: S132 anti-involution overlay, S139 whole-profile tensor, S137 modular contexts, S134 marked root/hub order. [Kaczynski S187 named SCC reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/e30aded5ddc2247d51caf275dbc218329133a072) warns that scalar equality is not physical isomorphism; here the unique q-orbit and marked quotient supply that missing proof. [Hadamard S5938 prime-order period bank](https://github.com/eliottcassidy2000/each-problem/commit/0bf0dd2ae1e98537c70d8018eba4de9db11176df) has a different retained stabilizer. No universal prime/7p realization claim.

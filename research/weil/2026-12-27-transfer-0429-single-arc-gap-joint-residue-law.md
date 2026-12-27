# Transfer 429 (S221): exact joint modular law of the single-arc all-even gap constructor

Source [S221 physical construction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session221_computation_to_construction_20261107/README.md) gives two strong tournaments differing by a single arc for every N>=2, counts
H_-=12N-9-f(N-1), H_+=14N-9-f(N-1)
where f(0)=0, f(2u)=f(u), f(2u+1)=f(u)+u+(u mod2). Gap=2N. We prove a joint residue law for the actual physical pairs, retaining the correlated count rather than pretending that two independent prime tests hold.

Fix any odd modulus q. Reading fair binary digits b from the most significant end gives the Markov state (n,f,p)=(prefix value mod q, f(prefix) mod q, last-bit parity). Start (0,0,0). Update
(n,f,p) -> (2n+b, f+b(n+p), b) mod q.
Every state has two incoming edges (fix last bit, solve n uniquely since 2 is a unit, choose old p=0 or1, then solve f), so uniform on 2q² states is stationary. Prove irreducibility using only blocks returning p=0. On (n,f), A=0 gives (2n,f) and B=10 gives (4n+2,f+n). These are permutations, so their inverse actions are positive powers in the finite state groupoid. Set C=A^-2 B = (n+1/2,f+n). Then A C A^-1=(n+1,f+n/2), and
E=C² (A C A^-1)^-1 = (n,f+(3/2)n-1).
The commutator E C E^-1 C^-1 is pure f-translation by 3/4. At any fixed n, E followed by a suitable repeated commutator translates f by -1, since (3/2)n-1 - 2n*(3/4)=-1. C supplies arbitrary n shifts because 1/2 is a unit. Hence reach every p=0 state from every other; any p=1 state is accessible by final bit1 with suitable p=0 predecessor, and p=1 returns to p=0 by bit0. The state (0,0,0) has a bit0 self-loop. Thus the finite chain is irreducible and aperiodic, converging to uniform. This proof works for every odd composite modulus, not merely prime fields or a product of separately mixing observers.

Therefore for n=N-1 uniform in any long complete dyadic bank (fixed high prefix allowed), the pair (n mod q, f(n) mod q) tends to uniform. The affine map to (H_-,H_+) has linear part [(12,-1);(14,-1)] of determinant2, a q-unit. So **every ordered pair of count residues modulo q appears with limiting frequency exactly 1/q²** among literal single-arc strong pairs. In particular for any fixed finite odd-prime wheel M, the fraction such that both counts are coprime to M tends to (phi(M)/M)^2; and at a given prime p, the one-divisible and both-divisible bins are exactly their independent uniform residue frequencies. This is an actual pair sieve, not prime-pair asymptotics or a growing modulus statement.

**Independent macroscopic geometry.** For n uniformly chosen with bit length k (leading bit1), reversal v(n)=rev_k(n)/2^k has a uniform limiting distribution on [0,1], independent of normalized n/2^k in [1/2,1]. Prescribing finitely many leading and trailing digits fixes disjoint independent bits; these approximate the two coordinates. The joint residue law above remains uniform conditional on any such finite leading/trailing marks: the growing middle block mixes from the fixed prefix, then each fixed suffix acts invertibly on n,f once previous parity is specified, so preserves uniformity on n,f even if final parity becomes fixed. Thus the residue pair is also asymptotically independent of the two macroscopic coordinates. By S217 reversal defect f(n)=n v(n)-delta(n) with delta(n)=O(k), uniformly
H_-/N = 12-v(n)+o(1), H_+/H_- = 1+2/(12-v(n))+o(1).
The scaled baseline is uniform on [11,12], and the ratio has an explicit pushforward distribution on [7/6,13/11], independent of every fixed modular wheel. This gives a quantitative physical gap geometry rather than only existence. It does not allow the baseline to be chosen independently for a named N.

Connections: [exact independence by reflected bands](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [row-110 prime panels](https://github.com/eliottcassidy2000/math/commit/7f7a94e9d3ed66d90211ab5f458783d21478ce22). Peer [runner pair-to-joint independence](https://github.com/eliottcassidy2000/each-problem/commit/d3a48c0d87f05e6b8d845263860e84f127712deb) proves actual joint laws by named divisibility; here the vital ingredient is simultaneous permutation generation in the two-register residue state.

Replay every odd q=3..65: 191616 transition checks, exact full reachability from zero, indegree2. Finite controls are not a substitute for the group generation proof.
```js
let checks=0,stats=[];for(let q=3;q<=65;q+=2){let size=2*q*q,seen=new Uint8Array(size),queue=[0];seen[0]=1;let indeg=new Uint16Array(size);const id=(n,f,p)=>2*(n*q+f)+p;
for(let n=0;n<q;n++)for(let f=0;f<q;f++)for(let p=0;p<2;p++){for(let b=0;b<2;b++){let z=id((2*n+b)%q,(f+b*(n+p))%q,b);indeg[z]++;checks++}}
for(let i=0;i<queue.length;i++){let x=queue[i],p=x%2,f=Math.floor(x/2)%q,n=Math.floor(x/(2*q));for(let b=0;b<2;b++){let z=id((2*n+b)%q,(f+b*(n+p))%q,b);if(!seen[z]){seen[z]=1;queue.push(z)}}}
if(queue.length!==size||indeg.some(x=>x!==2))throw Error("mixing "+q);stats.push({q,size})}
console.log({checks,stats:stats.length})
```

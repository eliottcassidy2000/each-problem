# Rotation 256 — Opus S4 even–odd split: optimal integral polynomial span and one-vertex physical decoder

Historical [even–odd split lemma](https://github.com/eliottcassidy2000/math/blob/741d9f9418ab473a0b457d138025551392be7195/03-artifacts/drafts/even-odd-split-lemma.md) asks for all-order alternating sum cancellation. Previous rotation245 established the reciprocal path resolvent. We use it to give a short algebraic proof and determine how much information the full marked position polynomial retains, including an exact physical repair of its Hamilton-value ambiguity.

Let U be the m outside vertices; retain the archive's convention Δ(S,R)=L_j(S)R_i(R)−L_i(S)R_j(R), so D(z)=Σ_{S⊆U} z^{|S|} Δ(S,U\S), D(1)=H(T')−H(T). For every m>=1:

1. D(-1)=0, without an exhaustive census.
2. The integral span of actual D(z) is EXACTLY (1+z) Z[z]_{≤m-1}; every feasible root multiplicity 1..m occurs.
3. On a marked transitive outside board with i beating all outside vertices, write q_x=1[x→j] in the outside order 1..m. The **entire** polynomial is
D_q(z)=q_1+z Σ_{x=1}^{m} q_x(1+z)^{x-1}
= q_m(1+z)^m+Σ_{x=1}^{m-1}(q_x−q_{x+1})(1+z)^x.
It recovers all bits. At z=1 exactly two preimages for each interior even value 2,4,...,2^m−2, and unique endpoints 0,2^m. At z=2 it is injective. More importantly, adding ONE physical outside vertex BEFORE all old outside vertices, beaten by i and j, makes a single ordinary Hamilton *flip difference* recover all old bits:
D_(0,q)(1)=2 Σ_{x=1}^m q_x 2^{x-1}.
No invented fugacity is necessary.

## Universal cancellation by squarefree paths

Let X=diag(x) with x_v²=0, A the outside adjacency, P=(I−XA)^−1 X, Q=P(-X); entries are the multivariate named path starts/ends. Off-diagonal A+A^T=J, where J=11^T (diagonal defect killed by repeated x). The [reciprocal path identity](https://github.com/eliottcassidy2000/each-problem/commit/5cf97b816294e4083f5f78108e0beab7553418c1) is Q+P^T+QJP^T=0. In detail, transform P by -X, multiply both inverses, and use X(A+A^T−J)X=0. Put M=1+1^T P1. Sandwich reciprocally by 1 gives (1+1^T Q1)M=1, so M has well-defined inverse. For arbitrary column q of incoming-to-port incidences, 1^T Qq=−q^T P1/M. Hence

L_q(-X)=1+1^T Qq=[1+(1−q)^T P1]/M=R_q(X)/M.

The coefficient of prod x in L_j(-X)R_i(X)−L_i(-X)R_j(X) is D(-1); the entire difference vanishes by commutativity. This is a direct proof for arbitrary off-diagonal complementary weights as well as tournaments; it does not make the additional (distinct) identification of odd-subset sum with cycle packing by itself.

## Exact physical span and inverse

In the transitive outside order, each subset has just one path. With i beating all outside vertices p=0; for nonempty S its end is max S, so Δ(S,R)=q_maxS, regardless of R. For S empty, Δ=q_1. Thus collecting subsets by largest label yields the formula in point 3. Summation by parts gives its expansion in powers t=1+z: coefficients ±1 are changes in consecutive q, and last coefficient q_m. Recover q backwards by cumulative sums. For a prefix of r ones followed by m−r zeros, D=(1+z)^r, an actual tournament for every 1<=r<=m. These m polynomials are an integral basis of the full ideal (1+z) Z[z]_{≤m-1}, since the change from monomials in z to t is unimodular. Therefore no higher universal factor or additional rational linear constraint exists on the full marked polynomial.

At z=1, D/2=q_1+q_2+Σ_{x>=3}q_x 2^{x-2} for m>=2. The suffix is even, and q_1+q_2 is 0,1,2. Consequently odd interior values have two first-pair choices; even interior values have one tied pair from each adjacent suffix. Endpoints unique (m=1 has only endpoints). At z=2, the first weight is 3; subsequent weights 2·3^{x-1} are superincreasing (each exceeds the sum of all its predecessors). For the physically padded vector, q'_1=0 and each old q_x is now index x+1; the displayed ordinary binary expansion follows. Thus one extra outside vertex suffices, while the unpadded single scalar flip read has genuine collisions for m>=2. This is not a claim that every imaginable one-scalar query on unpadded full tournament must fail.

**Replay:** 8,190 actual q patterns through m12; exact coefficients via literal subset counting, verified universal root in this family, all two-preimage fibers and both decoding schemes.
```js
function explicit(q){let m=q.length,N=1<<m,a=Array(m+1).fill(0n);for(let S=0;S<N;S++){let k=0,last=-1,first=-1;for(let v=0;v<m;v++)if(S>>v&1){last=v;k++}else if(first<0)first=v;let delta=S===0?q[0]:q[last];a[k]+=BigInt(delta);}return a;}function evalP(a,z){return a.reduceRight((s,c)=>s*BigInt(z)+c,0n);}let cases=0;for(let m=1;m<=12;m++){let hist=new Map(),z2=new Set(),pad=new Set();for(let b=0;b<1<<m;b++){let q=Array.from({length:m},(_,i)=>b>>i&1),a=explicit(q),delta=evalP(a,1),key=String(delta);hist.set(key,(hist.get(key)||0)+1);if(evalP(a,-1)!==0n)throw Error("root");z2.add(String(evalP(a,2)));let h=evalP(explicit([0,...q]),1);if(h!==2n*BigInt(b))throw Error("physical");pad.add(String(h));cases++;}if(z2.size!==1<<m||pad.size!==1<<m||hist.size!==2**(m-1)+1)throw Error("cardinality");for(let [key,k] of hist)if(k!==((key==="0"||key===String(2**m))?1:2))throw Error("fiber");}return cases;
```

Archive roots S4 even–odd split, [S245 matrix Claim B](https://github.com/eliottcassidy2000/each-problem/commit/5cf97b816294e4083f5f78108e0beab7553418c1), [S252 reference Eulerian mean](https://github.com/eliottcassidy2000/each-problem/commit/4d3a0ffffc0ead0c6812f6d38cd79395866c7084). Peer [Klein's binary curl inverse](https://github.com/eliottcassidy2000/each-problem/commit/d7ee9bc7768d22738b08c6f5220f504d93812731) similarly shows that one marked observation can restore an otherwise ambiguous board; [Parmenides's adaptive flip inverse](https://github.com/eliottcassidy2000/each-problem/commit/e94b230027de12046b2b3523d445ea2bcd5e4c55) relates the same issue to named endpoint probes. Here the decoded data are a specific transitive marked chart, not arbitrary tournaments. No Chan–Pak proof.

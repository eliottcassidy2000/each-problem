# S94 transfer: exact cyclotomic field-degree census at every odd prime-power tournament order

**Proved.** [KPS March 14 S94 source](https://github.com/eliottcassidy2000/math/commit/1dfa66a0533baa5ee21e750c55d035e2e9dfaca9), chronological index 262, pass 526. The archived cubic wall is false. More is true: all permissible Galois degrees occur, and there is a formula for the exact number of labelled cyclic direction sets realizing each degree.

Let n=p^a for p odd prime, a>=1; G=(Z/n)^*, of order phi=(p-1)p^(a-1). A circulant tournament is a set S with one of each pair x,-x of nonzero residues. Write zeta=exp(2πi/n), and λ=Σ_(s in S) zeta^s, the adjacency eigenvalue at primitive frequency 1. Its possible degrees over Q are **exactly the divisors d of phi for which v_2(d)=v_2(p-1)**. For each such degree there are actual direction sets at order n. The corresponding squared skew eigenvalue (1+2λ)^2 has degree exactly d/2. 

For every odd h=q p^j dividing phi, with q|p-1 odd and 0<=j<=a-1, let F(h) count the labelled S for which the subgroup H of G of order h fixes λ. Define f_v=(p-1)p^(a-2-v) for 0<=v<=a-2. Then the full formula is
```
F(q p^j) = 2^((p-1)/(2q))
           * product_(0<=v<j) 2^(f_v/2)
           * product_(j<=v<=a-2) (2^q + 2^p - 2)^(f_v/(2q)).
```
The first product ranges only over v<=a-2. The number of S of degree d=phi/h is
`E(h)=sum_(h|k|oddpart(phi)) mu(k/h) F(k)`.
This is a count of direction sets on a named cyclic group, not an unlabelled tournament isomorphism census. For prime n, it specializes to F(q)=2^((p-1)/(2q)), the ordinary multiplier orbit count.

## Primitive eigenvalue equality keeps the partial fibers but forgets uniform fibers

Since λ+conj(λ)=-1 and λ is an algebraic integer, λ cannot be real (otherwise λ=-1/2). Thus -1 is not in its Galois stabilizer, which has odd order since G is cyclic. This proves necessity of the degree condition.

Let A(x)=1[x in S]. For any multiplier g, λ_g=λ iff the polynomial Σ_x (A(g^-1 x)-A(x)) X^x is divisible in Q[X] by Phi_(p^a)(X)=Σ_(t=0)^(p-1) X^(t p^(a-1)). Its degree is <p^a, so the quotient has degree <p^(a-1). Equivalently the coefficient differences are constant in each additive fiber modulo P=p^(a-1). This condition is also sufficient.

In the zero fiber the constant is zero because A(0)=0. On every nonzero fiber, two masks can differ by a constant iff they are equal, or one is identically one and the other identically zero. Thus the observer retains the exact partial pattern (a nonempty proper subset of the fiber) but collapses the two uniform masks. This is crucial: the Galois stabilizer is not generally the literal multiplier stabilizer of S.

## Count the H-fixed primitive reads

The zero fiber consists of the subgroup P Z/n, and H acts on its nonzero points through the order-q subgroup of F_p^*. Its orbits occur in distinct opposite pairs (H is odd); the orientation choices contribute 2^((p-1)/(2q)).

For nonzero fibers, classify by the valuation v of their residue modulo P. There are f_v fibers of valuation v; each contains p distinct residues of that same valuation. If v<j, the p-Sylow part of H contains a multiplier acting as a p-cycle *inside each such fiber*: after dividing the residues by p^v, it reduces to a generator of the kernel of units mod p^(a-v) -> units mod p^(a-v-1). Invariance of the primitive read forces any partial mask to be invariant literally under this p-cycle, impossible. Thus all these fibers are uniform. They may be chosen independently in negative pairs, because their read is zero; this contributes 2^(f_v/2).

If v>=j, the p-part acts trivially on this valuation shell. The q-part acts freely on the fibers; each orbit comprises q fibers, paired with a separate negative orbit. If all fibers are uniform, there are 2^q independent masks on one orbit. Otherwise a partial subset on a representative fiber has 2^p-2 choices and is transported uniquely throughout the orbit, with the opposite orbit determined by complementation. All combinations are valid by the equality criterion above. There are f_v/(2q) pairs of orbits. Multiplying gives F(qp^j). Möbius inversion on the divisors of oddpart(phi) provides E(h), since a direction set fixed by H has stabilizer of order a multiple of h.

## Every degree occurs, not just an upper counting bound

Fix h=q p^j. If j=a-1, make every nonzero fiber uniform; on the zero fiber choose the first half of the cyclic quotient F_p^*/K, where K has order q. This quotient interval has trivial rotational stabilizer, so the spectral stabilizer is precisely the preimage H.

If j<a-1, consider the valuation j shell, identified with units modulo p^(a-j) by dividing by p^j. Choose the first half of the cyclic quotient of that unit group by its subgroup K of order q. Negation is the halfway shift, so this gives a legal skew direction set on the shell. All additive fibers in that shell are partial: in the quotient they consist of p points spaced by one p-th of its cyclic length, and a half-interval contains either (p-1)/2 or (p+1)/2 of them. Consequently invariance of the primitive read on this shell forces literal invariance of the half-interval, hence the multiplier projects to K. The preimage has order exactly qp^j. Complete all shells v<j by arbitrary uniform fiber choices, and v>j (including zero) with any K-invariant negative-orbit choice; the p-part of H acts trivially there. These completions preserve H in the spectral read. Hence the actual stabilizer is H, proving E(h)>0.

For μ=1+2λ, every automorphism fixing μ² sends μ to μ or -μ. The first group is H, and the second is (-1)H by complex conjugation. Therefore [Q(μ²):Q]=d/2 exactly, not just at most d/2.

## An explicit conductor distribution and the cubic-wall refutation

For 0<=j<=a-1, primitive λ lies in Q(zeta_(p^(a-j))) exactly when the order-p^j subgroup fixes it. Set q=1 to simplify the count:
`F(p^j)=2^((p^(a-1)+(p-1)p^(a-1-j)-1)/2)`.
Thus with uniformly random directions, the probability of dropping at least j conductor levels is
`2^(-(p-1)(p^(a-1)-p^(a-1-j))/2)`.
Differences of consecutive such values give the *exact conductor histogram*. This is distinct from the full degree distribution, which also depends on the tame odd divisor q.

For a direct counterexample to S94 at order 5 (and unbounded degrees at every odd order), take the interval direction set {1,...,(n-1)/2}. Put w=zeta^((n+1)/2). Summing the geometric progression gives
`λ = (w²-w)/(1-w²) = -w/(1+w)`,
so w=-λ/(1+λ), hence Q(λ)=Q(zeta_n) for every odd n>=3. The primitive eigenvalue at 5 has degree 4, and on an odd prime order p it has degree p-1. This identity is not restricted to prime powers. At p=5 the adjacency characteristic polynomial's nonprincipal degree-four factor is the rational transform of Phi_5; the field identity suffices without approximate roots.

The Paley eigenvalue (-1+sqrt(-p))/2 at primes p=3 mod4 generates the *quadratic* field Q(sqrt(-p)), rather than the larger field Q(i,sqrt(p)). The source's asserted universal max_H/mean_H limit e is also not supported by its finite ratio examples; [the previously audited cycle/path relation](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6) distinguishes regular quasirandom e from the different extremal ratio cosh(1)/cos(1).

## Replay

Enumerate 13,182 direction sets over orders 3,5,7,9,11,13,17,19,25,27. Test primitive equality by the exact additive-fiber difference criterion for every unit multiplier. Counts agree with every subgroup formula. Particularly:
- n=3: 2 → 2
- n=5: 4 → 4
- n=7: 2 → 2, 6 → 6
- n=11: 2 → 2, 10 → 30
- n=13: 4 → 4, 12 → 60
- n=17: 16 → 256
- n=19: 2 → 2, 6 → 6, 18 → 504
- n=9: 2 → 4, 6 → 12
- n=27: 2 → 32, 6 → 96, 18 → 8064
- n=25: 4 → 16, 20 → 4080
(Here d → count, not count of individual Fourier modes.) 
```js
function gcd(a,b){return b?gcd(b,a%b):a}
function vp(x,p){let v=0;while(x%p===0){x/=p;v++}return v}
function fixed(p,a,h){let j=vp(h,p),q=h/p**j,ans=2n**BigInt((p-1)/(2*q));for(let v=0;v<=a-2;v++){let f=(p-1)*p**(a-2-v);if(j>v)ans*=2n**BigInt(f/2);else ans*=(2n**BigInt(q)+2n**BigInt(p)-2n)**BigInt(f/(2*q));}return ans}
function stab(S,p,a){let n=p**a,P=n/p,count=0;for(let g=1;g<n;g++)if(g%p){let D=new Int8Array(n);for(let x=0;x<n;x++)D[g*x%n]=S[x];let ok=true;for(let x=P;x<n;x++)if(D[x]-S[x]!==D[x%P]-S[x%P]){ok=false;break}if(ok)count++;}return count}
let out=[],checks=0;
for(let [p,a] of [[3,1],[5,1],[7,1],[11,1],[13,1],[17,1],[19,1],[3,2],[3,3],[5,2]]){let n=p**a,phi=(p-1)*p**(a-1),M=(n-1)/2,counts={};for(let mask=0;mask<2**M;mask++){let S=new Int8Array(n);for(let x=1;x<=M;x++){S[x]=(mask>>(x-1))&1;S[n-x]=1-S[x]}let h=stab(S,p,a);counts[h]=(counts[h]||0)+1;checks++}
let hs=[];for(let h=1;h<=phi;h+=2)if(phi%h===0)hs.push(h);for(let h of hs){let x=hs.filter(d=>d%h===0).reduce((s,d)=>s+BigInt(counts[d]||0),0n);if(x!==fixed(p,a,h))throw Error([p,a,h,x.toString(),fixed(p,a,h).toString()]);if(!counts[h])throw Error("missing");}out.push({n,degreeCounts:Object.fromEntries(Object.entries(counts).map(([h,c])=>[phi/Number(h),c]))})}
console.log({checks,out});
```

## Archive lenses

- [Fermat square tiling CRT](https://github.com/eliottcassidy2000/math/blob/f6c151f185598a39494c179360d9236d6a5c457f/05-knowledge/results/fermat_square_tiling_crt_20261208/README.md) separates multiplier symmetry from polygon constructibility; here the rational field degree exactly prices the spectral rather than physical stabilizer.
- [Prime-power metric shell graph](https://github.com/eliottcassidy2000/math/blob/f6c151f185598a39494c179360d9236d6a5c457f/research/circulant-prime-power-metric-fibers-parity-shell-graph.md) retains named valuation shells when lifting sign choices. Here partial versus uniform additive fibers determine the extra spectral stabilizer.
- [Circulant product recovery](https://github.com/eliottcassidy2000/math/blob/f6c151f185598a39494c179360d9236d6a5c457f/05-knowledge/results/circulant_tiling_product_recovery_20261202/README.md) separates a complete direction chart from its averaged autocorrelation. Prime Galois equality is rigid, while at prime powers uniform fibers supply independent invisible choices.
- [Cauchy's inert Lucas layers](https://github.com/eliottcassidy2000/each-problem/commit/3958d0ba3ae434a65e2b65d5634e8ad4d3f1f9cd) separate valuation layers from a quadratic character. This census likewise needs full valuation labels and distinguishes the tame and wild stabilizer, but asserts no Fermat-prime cutoff or general factoring method.

Next test: at squarefree composite orders, the cyclotomic relation kernel is a sum of several competing fiber systems. Does every subgroup excluding complex conjugation arise as a spectral stabilizer there? The prime-power proof uses the single-fiber polynomial relation essentially.

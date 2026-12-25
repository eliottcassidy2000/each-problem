# Exact anchored section filtration at arbitrary prime-power depth

2026-12-25; chronological transfer 304. [Pinned degree-16, prime-square source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_stable_phase_degree16_prime_square/README.md) proves a section-independent count for period p² modulo p². This extends it to arbitrary p^r-period words and arbitrary coefficient exponent e, not just diagonal r=e. It is a literal finite-difference theorem, not a pi approximation or arbitrary Fourier-table claim.

Let p prime, r,e>=1. Fix ANY section A→F_p in Z/p^e with 0 chosen for residue zero (A is one representative of each residue). Let f:Z/p^r→A, f(0)=0. Let Δ=U−1, where U is cyclic shift. Count functions satisfying Δ^K f=0, K>=1 (Newton degree <=K−1).

Put phi_t=p^(t−1)(p−1), T_t=p^(t−1)+(e−1)phi_t for t>=1. Let t be the largest integer 1<=t<=r with K>=T_t; if none exists set t=0.

**Exact count:**

- t=0: only zero.
- t>=1: p^(min(p^t,K−(e−1)phi_t)−1).

All admissible functions necessarily have period dividing p^t. For e=1, this reduces directly to the single Jordan block law p^(min(p^r,K)−1); for e>1 the new thresholds define a nested filtration. In particular the least K annihilating every word in the full section bank is p^r+(e−1)phi_r. The formula includes p=2 and non-balanced, nonlinear choices of the section.

## Proof by a weighted integer reduction, not integral character diagonalization

For e=1, over F_p the operator Δ on a period-N=p^r word is one nilpotent Jordan block of length N, since U is a cyclic shift; its kernel dimension is min(N,K). The anchor removes one dimension because constants lie in every nonzero kernel. This agrees with the threshold formula: when t<r, K<p^t by failure of the next threshold, so min(p^t,K)=K. For e>=2 proceed as follows.

In the ring Z/p^e[z]/((1+z)^N−1), z^N=−Σ_(1<=j<N) binom(N,j) z^j. Give a monomial p^v z^j weight v·phi+j, phi=N−N/p. By binom(N,j)=N/j·binom(N−1,j−1) and Lucas, the latter factor is a unit mod p, so v_p(binomial)=r−v_p(j). Each substitution has weight >=N and equality exactly j=N/p: for valuation 1 the smallest j is N/p, and for valuation >=2 even 2phi+j>N (p>=2). Degree-reducing substitution therefore never lowers monomial weight, and the unique weight-preserving branch reduces exponent by phi and increases p-valuation by one.

Take K>=T_r=(e−1)phi+N/p. In the final basis 1,z,...,z^(N−1), any term of valuation <=e−2 has weight <=(e−2)phi+N−1=T_r−1; such terms are impossible. Terms of valuation >=e vanish. If K−(e−1)phi<N, the unique weight-preserving path applies exactly e−1 substitutions at j=N/p (before its last step the exponent is >=N) and ends with exponent K−(e−1)phi. Its coefficient has exact valuation e−1. All other survivors have strictly greater exponent. Hence

    Δ^K = p^(e−1) Δ^(K−(e−1)phi) V(Δ)   mod p^e,

where V has nonzero constant mod p; when the exponent is >=N the whole operator vanishes. Reduction mod p makes V invertible since Δ is nilpotent. So Δ^K f=0 iff Δ^(K−(e−1)phi) bar(f)=0 over F_p for K>=T_r, giving the count after anchoring.

If K<T_r, then Δ^(T_r) f must vanish. Applying the formula at K=T_r forces Δ^(N/p) bar(f)=0, i.e. U^(N/p) bar(f)=bar(f) by the Frobenius binomial identity. Since A is a section, the lifted word itself has period dividing N/p. Repeat on the smaller cyclic word until the threshold T_t is attained or the word is constant. This proves all cases for e>=2, including sharp final cutoff. Note T_1=1+(e−1)(p−1), not p^e; the visible section drastically reduces hidden lift states.

For p=3,r=2,e=4, the nonzero least-degree histogram sits at degrees 7,8 with 2,6 words, then degrees 21..26 with 18,54,162,486,1458,4374. The gap is a predictable ramified threshold, not a missing spectral fit.

## Independent exact replay

56 parameter/section panels (320808 anchored words, 756 cumulative degree comparisons). Chosen sections include both ordinary least residues and nontrivial p-adic lifts. All repeated cyclic differences agree with the formula.

```js
console.log((()=>{
function pow(p,e){return p**e}
function count(p,r,e,k){if(k<1)return 1;let t=r;while(t>0&&k<p**(t-1)*(1+(e-1)*(p-1)))t--;if(t===0)return 1;let N=p**t,ph=N/p*(p-1);return p**(Math.min(N,k-(e-1)*ph)-1)}
function replay(p,r,e,section){let N=p**r,q=p**e,limit=N+(e-1)*(N-N/p),W=p**(N-1),hist=Array(limit+1).fill(0);for(let w=0;w<W;w++){let a=[0],x=w;for(let i=1;i<N;i++){a.push(section[x%p]);x=Math.floor(x/p)}for(let k=0;k<=limit;k++){if(a.every(y=>y===0)){hist[k]++;break}a=a.map((y,j)=>(a[(j+1)%N]-y+q)%q)}}let c=0;for(let k=0;k<=limit;k++){c+=hist[k];if(c!==count(p,r,e,k))throw Error(JSON.stringify({p,r,e,section,k,c,expected:count(p,r,e,k)}))}return {p,r,e,words:W,threshold:limit,hist}}
let runs=[];for(let [p,r] of [[2,1],[2,2],[2,3],[2,4],[3,1],[3,2],[5,1]])for(let e=1;e<=4;e++){let q=p**e,sec1=Array.from({length:p},(_,i)=>i),sec2=Array.from({length:p},(_,i)=>i===0?0:(i+p*((p**(e-1)-1+i*i)%p**(e-1)))%q);for(let sec of [sec1,sec2])runs.push(replay(p,r,e,sec));}
return {cases:runs.length,words:runs.reduce((s,x)=>s+x.words,0),degrees:runs.reduce((s,x)=>s+x.threshold+1,0),p3r2e4:runs.find(x=>x.p===3&&x.r===2&&x.e===4)}
})());
```

## Degree-17 protected prime update (necessary histogram only)

The source's protected-primary screen at degree 16 covers p<450. Under its stated prime guardian and Weil cutoff p<2(d−1)^2, degree 17 allows p<512. Exact orbit replay for 95 primes excluding 2,5, including the 487-square lift, gives 259134 nonzero residue tests. Still only q=9,11,101 have any nonzero stable residues. For q101 retain A={0,1,9,10,11,90,91,92,100}; at d=17 powers k=0,...,5 sum to zero mod101 by degree k·17<=85<100. The degree-two Lagrange-null basis gives n_a=(u+v a+w a²)/P'(a) mod101. Enumerating all 101³ vectors with least nonnegative entries of total 101 and maximal entry <=17 leaves exactly two:

    [13,8,12,7,17,17,7,12,8]
    [13,7,17,8,12,12,8,17,7].

These are necessary fiber histograms, not constructed polynomials. The original 101 exclusion through degree16 remains intact; degree17 is genuinely undecided by this moment relaxation.

```js
console.log((()=>{
function prime(p){for(let i=2;i*i<=p;i++)if(p%i===0)return false;return p>=2}
function pow(a,k,m){let x=1n;for(;k;k>>=1n,a=a*a%m)if(k&1n)x=x*a%m;return x}
let res=[],count=0,primes=0;for(let p=3;p<=512;p++)if(p!==5&&prime(p)){let P=BigInt(p),k=BigInt(p-1),w=1,Q=P*P;while(pow(10n,k,Q)===1n){w++;Q*=P}let q=p**w;if(q>1e7)throw Error(q);let seen=new Uint8Array(q),A=[];for(let x=1;x<q;x++)if(!seen[x]){let orbit=[],y=x,good=true;do{seen[y]=1;orbit.push(y);if(25*Math.min(y,q-y)>3*q)good=false;y=y*10%q}while(y!==x);if(good)A.push(...orbit);count+=orbit.length}if(A.length)res.push({p,w,q,A:A.sort((a,b)=>a-b) });primes++}
return {res,count,primes}
})());
const A=[0,1,9,10,11,90,91,92,100],w=[25,96,24,96,24,24,96,24,96],p=101;
let H=[];
for(let u=0;u<p;u++)for(let v=0;v<p;v++)for(let z=0;z<p;z++){
 let n=A.map((a,i)=>w[i]*(u+v*a+z*a*a)%p);
 if(n.reduce((a,b)=>a+b,0)===101&&Math.max(...n)<=17)H.push({u,v,z,n});
}
console.log(H);
```

Three independently sampled archive lenses:
- [March S91n A000568 odd-part Burnside filter](https://github.com/eliottcassidy2000/math/commit/5e8fdfd5363869bba6567c09b2caa0463335fa72): exact orbit restrictions remove invalid states before counting, rather than treating them as a small residual.
- [June S92 perturbed sheet discrepancy](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49803-L49821): a bounded quotient handles smaller periods; here the actual section forces smaller period whenever the high threshold fails.
- [July S179 additive-energy predictor](https://github.com/eliottcassidy2000/math/commit/7c06fd1a1144e4a7684dc929c61b3e7eb4dfcb31): empirical scalar predictor is not a universal proof; the two residual histograms illustrate why matching moments may be only necessary.

Peer parallel: [Cauchy's valuation-stratified Paley prime-power Smith law](https://github.com/eliottcassidy2000/each-problem/commit/e8d4ae5abaaed8e5824e7b3f0515a49785d8bc87) keeps the named depth rather than mixing ramified characters. Our weighted polynomial reduction is an exact model for the ramified shift, not a proof that a Collatz table or Chan–Pak module supplies this section, nor that two different prime conductors are independent.

# Weighted Jacobsthal towers as marked cyclic-run clocks (transfer 489)

Source: [Opus 2026-03-13 S67k](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13), pinned manifest index 225. The archive's recurrence taxonomy joins Hamilton path counts to the odd-cycle conflict graph and weighted k-Jacobsthal recurrences. The present transfer isolates the **literal cyclic trace** of the weighted recurrence, not an assertion that every such automaton is a tournament conflict graph. The archived Pfaffian square identity is intact; the mod-8 fact does not entail positivity of its gap. The inequality H≥|Pf| is not proved here.

## All integer characteristic roots

For integers a≥1,k≥2 let
`P(t)=t^k−Σ_{i=1}^k a^(i−1)t^(k−i)`.
It has exactly one positive root R, simple by strict monotonicity of Σ a^(i−1)/R^i. It is the spectral radius by the triangle inequality (equality of consecutive powers forces phase zero). Also
`(t−a)P(t)=t^(k+1)−(a+1)t^k+a^k`.
Every rational root is integral, nonzero; for an integer root r this gives (a/r)^k=a+1−r ∈ Z, so b=a/r ∈ Z. Substituting into the original equation gives precisely
`r=1+b+⋯+b^(k−1), a=b r`.
Conversely these equations imply P(r)=0, including b=1 where a=r=k. Positive integer roots are thus exactly the geometrically spaced parameter values a=b+b²+⋯+b^k, b≥1. Negative roots use b≤−2 and even k (the sum is negative); there is no negative rational root for odd k. The special archived a=2 tower has an integer positive root only at k=2. The stronger archival wording that x=2 is the unique positive integral *fugacity* giving an integral Fibonacci root is false: at k=2 every a=b(b+1) has positive root b+1 (e.g. a=6 gives 3). This distinction is important when x=2 is specifically the Hamilton evaluation.

## An exact subdominant-root fence

Put x=a/t. Then Q(x)=x+x²+⋯+x^k−a, and (x−1)Q=x^(k+1)−(a+1)x+a. For a>k all roots have |x|>1 by the triangle inequality; for a=k only x=1 can lie on the closed unit disk. For k>a, on |x|=r just less than 1, (a+1)r>r^(k+1)+a because the derivative of the difference at 1 is a−k<0. Rouché gives one zero inside, hence exactly one root x of Q in |x|<1; any unit-circle equality requires all x^i=1, which cannot have sum a when k>a. Thus R>a and every other characteristic root satisfies |t|<a. For k≤a, R≤a and every other root is strictly smaller. In the reciprocal polynomial with a prime and a≥k this also proves irreducibility after discarding the x−1 factor when a=k: every remaining root has |x|>1, so each nonconstant monic integral factor has constant modulus strictly greater than 1, and their product is prime. No irreducibility claim for general k>a.

## Marked words, trace and sharp first overlap correction

Use k states 0,…,k−1 giving the number of consecutive growth symbols since a reset. From every state one reset goes to 0; from j<k−1 there are a distinguishable growth edges to j+1. Let C be this transfer matrix. Its characteristic polynomial is P by the companion recurrence. A closed walk of length n, with a named time origin, is in bijection with a length-n circular word over one reset and a growth colors with no cyclic run of k growth symbols. A reset must occur, and determines every state. This also applies when n<k: interpreting words periodically excludes the all-growth word. The trace T_n counts words, not unrooted necklaces.

By formal determinant,
`det(I−zC)=(1−(a+1)z+a^k z^(k+1))/(1−az)`.
Taking −z d/dz log and expanding the numerator gives the exact all-order signed correction, for n≥1:
```
T_n=(a+1)^n−a^n + Σ_{j=1}^{⌊n/(k+1)⌋}
  (−1)^j [n/(n−kj)] binom(n−kj,j) a^(kj)(a+1)^(n−(k+1)j).
```
The first difference from the unconstrained, nonconstant circle count is at n=k+1, a subtraction of (k+1)a^k. At a=2,k=2 this reduces to 2^n+(−1)^n (for a literal graph cycle take n≥3). Thus the path-to-cycle Jacobsthal bridge has an exact higher-run analogue. The j-th coefficient counts j nonoverlapping marked blocks of length k+1 (reset followed by k growth slots), with free colors elsewhere. Marking the j blocks rather than permitting all repeated occurrences is essential, just as literal directed cycles and trace walks were separated earlier.

## Rare-run scaling with a growing depth

Fix a, let k→∞ and put q=a/(a+1), λ=n q^k/(a+1). If λ→L finite then
`T_n/(a+1)^n→exp(−L)`.
For L>0, n grows exponentially so k/n→0. The j-th normalized correction converges to (−1)^j L^j/j!, since n/(n−kj) binom(n−kj,j)=n/j binom(n−kj−1,j−1). This coefficient is at most n^j/j!, yielding a summable dominating series when λ bounded. L=0 follows directly by the same bound and q^n→0 if n→∞; when n stays bounded the exact ratio is 1−q^n rather than 1, so **require n→∞** in the stated limit. More generally convergence follows even if λ→0 and n→∞ slower than k. This is a count of finite circular words, not a statement about actual Collatz parity trajectories or prime adjacency.

For fixed a, R=(a+1)−ε with ε=q^k(1−ε/(a+1))^(−k) once k>a. The positive small branch has convergent Lagrange expansion for all sufficiently large k,
`ε=Σ_{j≥1} binom((k+1)j−2,j−1) q^(kj) / [j(a+1)^(j−1)]`.
Indeed the branch inverse of ε(1−ε/(a+1))^k is analytic until its first positive turning point at ε=(a+1)/(k+1), where the parameter value is of order 1/k; q^k is smaller for large k. In particular ε=q^k+(k/(a+1))q^(2k)+O(k²q^(3k)). Even without inversion, the implicit equation and ε=O(q^k) give the same two terms. This gives a precise approach to 3 in the archived a=2 tower, and the rare-run scaling uses the same q^k, with the extra 1/(a+1) reset factor.

## Exact replay

21,280 trace/formula comparisons a=1..16,k=2..20,n=1..70; 585 explicit circular binary masks with multiplicity a^(number of growth slots), a=1..5,k=2..10,n=1..13; 113,300 integer-root tests at a=1..100,k=2..12, nonzero −a−1≤r≤a+1.

```js

function choose(n,r){if(r<0||r>n)return 0n;let v=1n;for(let i=1;i<=r;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
function closed(a,k,n){let A=BigInt(a),s=(A+1n)**BigInt(n)-A**BigInt(n);for(let j=1;j*(k+1)<=n;j++){let m=n-k*j;let c=BigInt(n)*choose(m-1,j-1)/BigInt(j);s+=(j%2?-1n:1n)*c*A**BigInt(k*j)*(A+1n)**BigInt(n-(k+1)*j)}return s}
function trace(a,k,n){let s=0n;for(let i=0;i<k;i++){let v=Array(k).fill(0n);v[i]=1n;for(let t=0;t<n;t++){let w=Array(k).fill(0n);for(let j=0;j<k;j++){w[0]+=v[j];if(j+1<k)w[j+1]+=BigInt(a)*v[j]}v=w} s+=v[i]}return s}
function brute(a,k,n){let s=0n;for(let x=0;x<(1<<n);x++){if(x===(1<<n)-1)continue;let valid=true,r=0;for(let j=0;j<n+k-1;j++){if((x>>(j%n))&1)r++;else r=0;if(r>=k){valid=false;break}}if(valid)s+=BigInt(a)**BigInt(x.toString(2).replace(/0/g,"").length)}return s}
let checks=0,br=0,roots=0;for(let a=1;a<=16;a++)for(let k=2;k<=20;k++)for(let n=1;n<=70;n++){if(closed(a,k,n)!==trace(a,k,n))throw Error([a,k,n]);checks++}
for(let a=1;a<=5;a++)for(let k=2;k<=10;k++)for(let n=1;n<=13;n++){if(closed(a,k,n)!==brute(a,k,n))throw Error([a,k,n]);br++}
for(let a=1;a<=100;a++)for(let k=2;k<=12;k++)for(let r=-a-1;r<=a+1;r++){if(!r)continue;let R=BigInt(r),A=BigInt(a),P=R**BigInt(k);for(let i=1;i<=k;i++)P-=A**BigInt(i-1)*R**BigInt(k-i);let b=a/r,good=Number.isInteger(b)&&Array.from({length:k},(_,i)=>BigInt(b)**BigInt(i)).reduce((s,v)=>s+v,0n)===R;if((P===0n)!==good)throw Error([a,k,r]);roots++}
console.log({checks,br,roots})

```

Archive lenses verified by repository search:
- [Jacobsthal–Fano 21](https://github.com/eliottcassidy2000/math/blob/b331e5372e2e1d206edc3e8412142d760aa58346/05-knowledge/results/jacobsthal_fano_connection.out): the length-four Fano echo belongs to the small unweighted graph-path read, while the trace now keeps the time origin and the marked reset.
- [Lucas–Jacobsthal integer-root tuning](https://github.com/eliottcassidy2000/math/blob/b331e5372e2e1d206edc3e8412142d760aa58346/05-knowledge/results/lucas_jacobsthal_bridge.out): the quadratic a=r(r−1) formula becomes the complete repunit parameter classification above.
- [Gauss Ducci multinacci conjugate fence](https://github.com/eliottcassidy2000/math/blob/b331e5372e2e1d206edc3e8412142d760aa58346/research/gauss-cycle-129-ducci-sharp-height-unit-lattice-conjugates.md): the ordinary Pisot fence uses unit constant; the weighted fence rescales to a, so the same argument does not give a Pisot unit.
- [Peer joint-window direction](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a): one-variable moments miss the first parity constraint. The rigid reset followed by k growths here identifies the actual first obstruction, but the parity-conditioned orbit and cyclic-run languages are different.

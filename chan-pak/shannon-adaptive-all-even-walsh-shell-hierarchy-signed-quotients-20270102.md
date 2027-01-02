# Adaptive Hamilton planting: all even shell tails by signed quotient graphs

2027-01-02. Independent proof and higher-degree extension of [Weil's star likelihood](https://github.com/eliottcassidy2000/each-problem/commit/ee39859df98d01bee1b9486977c8cce384f7cfde) and [Littlewood's sharp colored-path adaptive fourth tail](https://github.com/eliottcassidy2000/each-problem/blob/94ce1eb9c6ebc364652e6cf8d42dfd6cc989ca14/tournaments/adaptive-hamilton-planting-colored-path-tail-and-optimum.md). This is an information theorem, not a Chan–Pak realization result.

## Theorem

On n labeled vertices compare the independent fair-tournament law U and a uniformly chosen planted directed Hamilton path, with likelihood H/(n!/2^(n-1)). An arbitrary randomized adaptive policy may query at most m distinct arcs. Include its independent random seed in the transcript. Write L_(>=2r) for the conditional expectation of the sum of all homogeneous Walsh terms of degree at least 2r of the original likelihood. For each fixed positive integer r,

    ||L_(>=2r)||_2 <= C_r min{ (m/n^2)^r, n^(-r/2) }.

The norm is under U. This holds for every 1<=m<=binom(n,2), uniformly over policies and stopping rules. In particular every fixed higher shell has the hierarchy O_r(n^(-r)) at any fixed linear query budget, not only degree four. This order is attained at linear positive budget by r disjoint linear-sized stars. For r=2 this independently corroborates the peer's sharp O(n^-2) adaptive remainder; the already established one-endpoint quadratic coupling and squared-Bessel comparison then give the optimum 2 phi(1)/n at budget n. We are not claiming the optimal constant for c>1 or a general count realization.

## 1. Literal forest coefficients

At a transcript, let A be the real skew matrix of observed signs, zero on unobserved pairs. Let M be the number of observed edges and s=A1, R=||s||^2. Under U this transcript specifies exactly a cylinder conditional on the random seed; unqueried signs remain fresh even when the choice of queried arcs is adaptive.

Expanding the planted permutation product, a nonempty support must be a vertex-disjoint union of simple paths. Reversal of a component cancels odd lengths. For even lengths 2j the two orientations have the same sign product. Put k=2r' and let lambda be a partition of k into positive even parts. Let G_lambda be the disjoint union of those abstract path components; it has v=k+b<=3k/2 vertices for b components. Let I_lambda(A) be the sum over all INJECTIVE assignments of its vertices into [n] of the signed product of the k oriented path edges. If m_l counts the multiplicity of length l, the degree-k conditional term is exactly

    L_k = 1/(n)_k * sum_lambda I_lambda(A)/prod_l m_l!.

Each literal support has 2^b prod m_l! such assignments, and reversal/compression of the planted permutations supplies coefficient 2^b/(n)_k. This explains the cancellation of 2^b in the formula. The degree-zero term is 1, odd degrees zero.

## 2. Signed quotient bound (deterministic)

Set B=max(1,2M,R). For ANY partition pi of the abstract path vertices, let hom(G_lambda/pi,A) be the unrestricted signed sum on the quotient directed multigraph. A loop makes it zero. Otherwise, sum every degree-one vertex first. Its unique edge contributes +/-s at its neighbor. If there is a connected component consisting of a single edge, its sum is identically zero by skewness (in fact original even paths cannot produce a one-edge component). All remaining vertices have total degree at least two, counting each surviving edge occurrence and each unary signed-score factor from the removed leaves.

Take absolute values now, after leaf cancellation. Give every remaining edge factor and unary factor fractional cover weight 1/2. The weights incident to any remaining vertex sum to at least one. The weighted counting Hölder inequality gives

    |hom(G_lambda/pi,A)| <= (sum |A_ij|^2)^(#edge factors/2)
                            (sum |s_i|^2)^(#unary factors/2)
                         <= B^(k/2).

For completeness, the counting inequality for nonnegative factors f_j indexed by subsets of vertex variables and a fractional cover x_j is
    sum product f_j <= product (sum f_j^(1/x_j))^x_j.
It follows by assigning probability proportional to the left summand, applying the fractional-cover entropy inequality H(all vars)<=sum x_j H(marginal j), and the variational bound H(marginal)+E log(f_j^(1/x_j))<=log sum f_j^(1/x_j). The entropy inequality itself follows from the chain rule in a fixed order and conditioning reduces entropy. Zero sum is a trivial case. Thus loops, multiedges, overlapping vertex identifications and unary factors are all covered.

Möbius inversion of the set-partition lattice imposes distinct vertices:
    I_lambda = sum_pi mu(0,pi) hom(G_lambda/pi,A).
The absolute coefficients sum to v!, since |mu|=product_(blocks C)(|C|-1)! counts permutations with those cycle blocks. Therefore, deterministically for every observed signed graph,

    |I_lambda| <= v! B^(k/2),
    |L_k| <= 2^k floor(3k/2)! B^(k/2)/(n)_k.       (1)

This is a signed physical quotient estimate: no orthogonality of terminal adaptive monomials, no color sampling, and no predeclared hubs. In particular for fixed k it is a pathwise bound in terms of the actual score energy alone.

## 3. Uniform score moments under adaptive sampling

For at most m reveals, initially R_0=0, one reveal adds
    Delta R=2+2 epsilon (s_u-s_v)
with epsilon an independent fair sign given the past, and (s_u-s_v)^2<=2R. Thus for lambda>0
    E[exp(lambda R_next)|past] <= exp(2lambda) exp((lambda+4lambda^2)R).
Pad a stopped policy with zero increments. Starting lambda=1/(16m), iterating the preceding estimate backwards for m steps increases lambda at most twofold: indeed 1/(lambda+4lambda^2)>=1/lambda-4, so every iterate <=1/(12m). The product of the exp(2lambda) factors is bounded by an absolute constant. Hence E exp(R/(16m))=O(1), so ||B||_a<=C a m for a>=1 (m>=1). Substitution into (1) and (n)_k>=(n/e)^k gives

    ||L_k||_2 <= (C k^2 sqrt(m)/n)^k

for every even k<=n-1. For fixed k this is O_k((m/n^2)^(k/2)).

## 4. All shells, not just the first tail

First m<=n. Choose K=ceil(C_r log n/log log n), with C_r sufficiently large. The literal coefficient bound and number of supports among m observed edges give deterministically
    sum_(k>=K)|L_k| <= sum_(k>=K) binom(m,k) 2^(k/2)/(n)_k
                     <= sum_(k>=K)(e sqrt(2))^k/k!
                     =O_r(n^(-2r-2)).
For 2r<=k<K use (1) and the score moments. The first degree contributes O_r(m^r/n^(2r)); the remaining degrees are bounded by the geometric series with ratio base C K^2 sqrt(m)/n. Since the next nonzero degree is 2r+2, its aggregate divided by (sqrt(m)/n)^(2r) is O_r(K^(4r+4) m/n^2)=o(1). This proves the claimed order even for a bounded number of queries.

For m>=n use a separate full-tournament contraction. At unconditioned degree 2j the number of supports with b components is at most (n)_(2j+b) binom(j-1,b-1)/(2^b b!), interpreted as zero if too many vertices. Their squared coefficients are 4^b/(n)_(2j)^2. Since (n)_(2j+b)/(n)_(2j)^2<=e^(2j)n^(b-2j), summing gives full degree energy <=(3e^2/n)^j. Full degree >=2r therefore has norm O_r(n^(-r/2)), inherited by EVERY conditional transcript via Jensen.

To get the other bound for m>=n, use (1) for the finitely many degrees 2r,...,4r. Their sum is O_r((m/n^2)^r) since m/n^2<=1. The full degree>=4r+2 tail contracts to O_r(n^(-r-1/2)), which is smaller than (m/n^2)^r. Combining the two estimates proves the theorem.

Sharpness at linear budget: choose r pairwise vertex-disjoint stars each with d asymptotic to min(c,1)n/(2r), where budget is floor(c n). The exact degree-2r term is (-1)^r prod_i(s_i^2-d)/(n)_(2r); it has variance [2 d(d-1)]^r/(n)_(2r)^2. Distinct Walsh degrees are orthogonal on this fixed graph, so the tail has norm >=constant n^-r. This proves the linear hierarchy is sharp at every fixed r. At r=1 it gives the correct order for inference; the precise optimum additionally uses the peers' quadratic coupling and Brownian allocation argument.

## 5. Exact finite replay of the signed forest coefficient identity

150 partial skew boards, n=3..8, 25 boards each; 825 coefficients compared with literal permutation polynomials. This tests the orientation signs, repeated even component factorials and compression factor, not the asymptotic estimate. Actual replay:

```js
let seed=123456789;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function perms(n,cb){let a=[],used=Array(n).fill(false);function go(){if(a.length===n){cb(a);return}for(let i=0;i<n;i++)if(!used[i]){used[i]=true;a.push(i);go();a.pop();used[i]=false}}go()}
function shapes(k,min=2){if(!k)return [[]];let a=[];for(let j=min;j<=k;j+=2)for(let x of shapes(k-j,j))a.push([j,...x]);return a}
function forest(A,ls){let n=A.length,edges=[],v=0;for(let l of ls){for(let i=0;i<l;i++)edges.push([v+i,v+i+1]);v+=l+1}if(v>n)return 0;let a=[],used=Array(n).fill(false),total=0;function go(){if(a.length===v){let s=1;for(let [i,j] of edges)s*=A[a[i]][a[j]];total+=s;return}for(let i=0;i<n;i++)if(!used[i]){a.push(i);used[i]=true;go();a.pop();used[i]=false}}go();let d=1;for(let i=0;i<ls.length;){let j=i+1;while(j<ls.length&&ls[j]===ls[i])j++;for(let k=2;k<=j-i;k++)d*=k;i=j}if(total%d)throw Error("div");return total/d}
function fact(n){let z=1;for(let i=1;i<=n;i++)z*=i;return z}
let checks=0,boards=0;for(let n=3;n<=8;n++)for(let b=0;b<25;b++){let A=Array.from({length:n},()=>Array(n).fill(0)),E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);for(let h=0;h<Math.min(n+b%3,E.length);h++){let i=rand(E.length),[u,v]=E.splice(i,1)[0];A[u][v]=rand(2)?1:-1;A[v][u]=-A[u][v]}let coeff=Array(n).fill(0);perms(n,a=>{let p=Array(n).fill(0);p[0]=1;for(let i=0;i<n-1;i++)for(let k=i+1;k>=1;k--)p[k]+=p[k-1]*A[a[i]][a[i+1]];for(let k=0;k<n;k++)coeff[k]+=p[k]});for(let k=0;k<n;k++){let t=k%2?0:shapes(k).reduce((z,l)=>z+forest(A,l),0)*fact(n-k);if(t!==coeff[k])throw Error(JSON.stringify({n,k,t,actual:coeff[k]}));checks++}boards++}console.log({boards,checks});
```

## Archive connections

- [Signed fourth-shell Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179) motivated preserving signed sums rather than counting all wedges.
- [Shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) motivates keeping the quotient vertices after collision subtraction; the fractional edge cover prices the actual overlap.
- [Path reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203) supplies the historical cancellation mechanism; the new deterministic quotient estimate works at every even degree.

This holds for uniform signs vs one planted path, not for worst-case tournament Hamilton count estimation or a proof of Chan–Pak.

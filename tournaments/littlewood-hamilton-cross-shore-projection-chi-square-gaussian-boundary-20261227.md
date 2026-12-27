# Hamilton Walsh projection onto one complete bipartite read: exact shells and a finite-shore limit

Transfer 901/5413, manifest index 637, [Kind-Pasteur March 20 S2](https://github.com/eliottcassidy2000/math/commit/a9e63029fcb5059015cd893b6cb13bdc14d8c08a). The session announces THM-259 (maximum Walsh degree). Read [THM-259](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/01-canon/theorems/THM-259-walsh-degree-formula.md) and its THM-076 ancestry, and develop a two-shore partial-observation variant.

Divide n=a+b labeled sites into nonempty A,B. Let x_ij=+1 for A→B, −1 otherwise; all arc orientations originally independent fair signs. Write μ_n=n!/2^(n−1), and F(x)=E[H(T)|cross edges x]/μ_n, averaging over all intra-shore edges. This is a conditional expectation, **not** a restriction obtained by pinning intra-shore edges to one arbitrary board. Its mean is 1.

## 1. Exact degree, support counts, sign, shell mass

The maximum Walsh degree of F is

**2 min(a,b,floor((n−1)/2)).**

Every nonzero degree-2r coefficient is supported by a disjoint union of c even-length paths on K_(a,b), all nontrivial. The exact coefficient is

(-1)^r 2^c/(n)_(2r).

Indeed in the uniform Hamilton permutation expansion, selected edges must form disjoint paths. Contract the 2r selected edges into path blocks. Each even block has two orientations with identical sign; odd blocks cancel by reversal. Each even cross-shore path of length 2l uses exactly l traversals against the A→B reference, so every coefficient in degree 2r has the same sign (-1)^r. Only supports entirely on the observed cross edges survive averaging. Upper bound for degree follows from the degree≤2 condition at each vertex of the smaller shore and the usual degree≤n−1 with even parity. A single alternating path with 2 min(a,b,floor((n−1)/2)) edges attains it.

Write N_(r,c) for the number of these literal supports with 2r edges and c paths. Then

N_(r,c)=binom(r−1,c−1)/(2^c c!) · Σ_(s=0)^c binom(c,s)(a)_(r+s)(b)_(r+c−s),

with falling factorial outside the shore capacity defined to be zero. Choose an ordered composition of r into the c positive path half-lengths, choose s path components having their extra vertex in A, assign distinct named vertices to all path positions, and quotient reversals and component order. This is exact even when components have equal lengths.

Consequently, letting F_(2r) be the normalized shell,

||F_(2r)||₂² = Σ_c N_(r,c) 4^c/(n)_(2r)^2.

The shell l1 norm is obtained by replacing 4^c/(n)_(2r)^2 by 2^c/(n)_(2r); since signs are coherent, the all-positive cross board takes the shell value (-1)^r times that l1 norm. In particular the first shell variance is

v_(a,b)=2ab(n−2)/[n²(n−1)²].

This also gives a finite family of fully named shell sensitivities. For a/n→θ∈(0,1), at every fixed r≥1, n^r ||F_(2r)||₂²→[2θ(1−θ)]^r/r!, because only the c=r disjoint wedge term survives at leading order. For fixed a and b→∞, n^(2r)||F_(2r)||₂²→2^r(a)_r/r!, and shells r>a vanish identically.

## 2. The distribution genuinely changes when one shore is finite

Write R_i=Σ_j x_ij and C_j=Σ_i x_ij. The signed wedge sum yields the first shell explicitly:

F_2=−[Σ_i(R_i²−b)+Σ_j(C_j²−a)]/[n(n−1)].

If a≥1 is fixed and b tends to infinity, the row sums divided by √b converge jointly to a independent standard Gaussians. The column square sum divided by b converges to a by the law of large numbers across independent columns. The higher shells have squared norms O_a(n^−4) in aggregate by the fixed-shore formula. Thus

**n(F−1) converges in distribution to a−χ²_a**, all a fixed.

In particular an apex projection does not have the same Gaussian limit as the full random tournament. Conversely if min(a,b)→∞, the centered F divided by √v_(a,b) converges to a standard Gaussian. Here is a direct cumulant proof: let Q be the sum of x_e x_f over unordered adjacent pairs of distinct cross edges (the line graph of the complete bipartite carrier). There are M=ab physical variables, degree D=n−2 in the line graph, and Var Q=MD/2 by independence of distinct Walsh characters. Every nonzero cumulant term at order k≥3 must have connected support on the variable nodes and every variable occurring an even total number of times; otherwise independence separates or every moment partition vanishes. Thus at most k distinct variables occur, with O_k(M D^(k−1)) assignments. Each contribution is bounded in terms of k alone. Dividing by Var(Q)^(k/2) gives O_k((D/M)^(k/2−1))→0 as both shores grow. Fixed moments therefore approach Gaussian moments, which determine the limit. F_2 is a fixed negative multiple of Q.

To justify discarding *all* higher shells, in the full unprojected Hamilton count the squared degree-2r norm is
1/(n)_(2r) Σ_c (n−2r)_c 2^c binom(r−1,c−1)/c!.
Indeed count ordered even-path components and quotient reversals as above. Since c≤r, the numerator≤n^r·2·3^(r−1) and (n)_(2r)≥(n/e)^(2r), giving a uniform geometric bound (3e²/n)^r. Therefore the squared norm of the higher shells is O(n^−2) after any projection. Its ratio to v_(a,b) is O(1/min(a,b)), so it vanishes in the growing-shore regime. This reproduces the relevant [uniform full-spectrum estimate](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/random_hamilton_full_skewness_sign_reversal_20261225.md), rather than assuming a fixed-shell approximation at all degrees.

## 3. Exact minimum of the observed conditional count

For all cross orientations, F(x)≥2/binom(n,a), with equality **only when all cross arcs point the same way**.

For any internal tournaments, each pair of internal directed Hamilton paths admits a merge preserving the order within each shore: compare the two present heads and output whichever beats the other; that vertex also beats its own successor. This invariant produces a full Hamilton path and distinct input path pairs give distinct merged permutations. Thus H(T)≥H(T[A])H(T[B]); averaging yields μ_a μ_b/μ_n=2/binom(n,a). A uniform cross direction attains equality identically.

For strictness suppose the cross matrix is not constant. Either some row has both signs or some column does. Choose a mixed triple with two vertices of one shore and one of the other, and orient its internal edge to make a directed cycle. Its two cyclic rotations with identical internal-shore order give two distinct merged Hamilton paths on the triple. Adjoin all remaining vertices one at a time, choosing the new vertex to beat all previously introduced vertices of its own shore. In either path insert it just before the first old vertex it beats, which exists because at least one same-shore vertex is present. The predecessor, if any, beats the new vertex by choice of the first beaten site. This insertion puts the new vertex before every old same-shore vertex in each path, so the two full paths preserve the same internal-shore orders and remain distinct. The chosen internal tournaments are transitive, H(T[A])H(T[B])=1, and this realization has strictly more than one path. It has positive probability under independent internal orientations. Strictness thus holds after averaging. This argument is specific to the conditional projection, not a classification of deterministic tournaments attaining the product bound.

## 4. Exact small controls

Directly sum the Hamilton permutation expansion over every cross assignment for each a≤b, a≤3, a+b≤7, then apply an ordinary Walsh transform. 6,094 cross assignments over twelve shore pairs, 36 degree/component bins, all support counts, signs, maximum degrees and exact minimum multiplicity two agree with the formulas. FWT uses values n!F so all operations in these ranges are exact small integers. No large-n simulation used to infer either limit.

```js
function fact(n){let f=1;for(let i=2;i<=n;i++)f*=i;return f}
function fall(n,k){return k>n?0:fact(n)/fact(n-k)}
function choose(n,k){return k<0||k>n?0:fact(n)/(fact(k)*fact(n-k))}
function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(t=>[x,...t])):[[]]}
function count(a,b,r,c){let s=0;for(let i=0;i<=c;i++)s+=choose(c,i)*fall(a,r+i)*fall(b,r+c-i);return choose(r-1,c-1)*s/(2**c*fact(c))}
function bank(a,b){let n=a+b,m=a*b,L=2**m,F=new Float64Array(L),P=perms([...Array(n).keys()]);for(let p of P){let pos=0,neg=0;for(let i=0;i<n-1;i++){let u=p[i],v=p[i+1];if((u<a)===(v<a))continue;if(u<a)pos|=1<<(u*b+v-a);else neg|=1<<(v*b+u-a)}let w=0;for(let x=pos|neg;x;x&=x-1)w++;for(let x=0;x<L;x++)if((x&pos)===pos&&!(x&neg))F[x]+=2**w}
let min=Infinity,minCount=0;for(let f of F){if(f<min){min=f;minCount=1}else if(f===min)minCount++}if(min!==2*fact(a)*fact(b)||minCount!==2)throw Error("min");for(let h=1;h<L;h*=2)for(let i=0;i<L;i+=2*h)for(let j=i;j<i+h;j++){let u=F[j],v=F[j+h];F[j]=u+v;F[j+h]=u-v}
let d=0,counts=new Map;for(let s=1;s<L;s++){let k=0;for(let x=s;x;x&=x-1)k++;let f=F[s]/L;if(!f)continue;if(k%2)throw Error("odd");let r=k/2,c=Math.log2(Math.abs(f)/fact(n-k));if(!Number.isInteger(c)||Math.sign(f)!==(-1)**(r+k))throw Error("coeff"); // x=0 is negative reference, degree even makes correct sign
let key=r+","+c;counts.set(key,(counts.get(key)||0)+1);d=Math.max(d,k)}
let checks=0;for(let r=1;r<=Math.floor((n-1)/2);r++)for(let c=1;c<=r;c++){if((counts.get(r+","+c)||0)!==count(a,b,r,c))throw Error("count");checks++}if(d!==2*Math.min(a,b,Math.floor((n-1)/2)))throw Error("degree");return {a,b,L,checks,d,min}}
let rows=[];for(let a=1;a<=3;a++)for(let b=a;b<=7-a;b++)rows.push(bank(a,b));({rows,states:rows.reduce((s,r)=>s+r.L,0),checks:rows.reduce((s,r)=>s+r.checks,0)})
```

## Source audit and three archive lenses

The source's maximum degree formula is correct. THM-259's claim of "exactly ceil(n/2) distinct absolute amplitudes" is contradicted by its own order-seven list (constant, degree2, two degree4 values, degree6: five rather than four). A highest even degree does not by itself specify the number of surviving monomials. The session also links H=7 to an increment gap; that argument is not transferred here as an all-order classification of every increment. Neither a path-count sum nor the finite probability limits imply the open real-root problem or a number-theoretic conjecture.

- [Two-shore score component classification](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/littlewood-crypto214-tournament-two-shore-score-component-classification.md) retains physical out/in shores; the bipartite projection here keeps exactly the actual cross arcs rather than their margins.
- [Marked run Pfaffian quotient and Mersenne valuation](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/walsh-marked-run-pfaffian-quotient-mersenne-valuation.md) retains separate path components; here the surplus single site per even path selects one shore.
- [Star-code moment blindness](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/ramanujan-tournament-star-code-sharp-Hamilton-moment-blindness.md) exploits the low degree of a single apex bank. The finite-shore χ² law extends that picture into a distributional threshold, and demonstrates concretely why low-rank partial observation does not inherit the whole-board Gaussian law.

The remaining useful problem is the maximum of F or the shell geometry on more than two shores; neither requires assuming that deterministic high Walsh layers are negligible in arbitrary extremal boards.

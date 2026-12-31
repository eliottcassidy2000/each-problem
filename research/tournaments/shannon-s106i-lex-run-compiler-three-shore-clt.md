# S106i — exact lexicographic run compiler and Gaussian fluctuation for the cyclic three-shore family

Read [S106i actual script and output](https://github.com/eliottcassidy2000/math/commit/107b4da447b1ed4c7694c767e5770968d5fe71a0). Its metaphors are inspiration, not proofs. In particular the archived equality H(A lex B)=H(A)H(B)^|A| ignores paths that re-enter a module, and there is no field embedding Q_p -> R for general p (for instance Q_3 contains a square root of −2, by Hensel from 1 mod3, which cannot map to R). The claim of max/mean tending to e is not the unrestricted extremal statement; see [our prior distinction](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc0a80e62a8e6) from the cited Divoux–Wang preprint. We replace the false lex equality by an exact compositional and probabilistic law.

## Exact general run compiler

For an m-vertex tournament B, let R_B(r) count ordered partitions of its vertex set into r nonempty directed paths (paths include their internal vertex order). Equivalently
    R_B(r)=sum ordered nonempty subset partitions (S_1,...,S_r) product H(B[S_i]).
R_B(1)=H(B), R_B(m)=m!, and R_B(r)=0 outside 1,...,m. Such a profile is the nonempty-run version of the archived [two-port internal path partition](https://github.com/eliottcassidy2000/math/commit/8cf69ac9be3d05b4a80f8342a5a5f4ab2df5b2b6).

For any outer tournament A with k vertices write W_A(x_1,...,x_k) for the generating series of nonempty directed walk words on A, weighting every vertex occurrence by its variable. This is rational: if D=diag(x_i) and M is ordinary adjacency, W=1^T D(I−MD)^(-1)1 as a formal power series. In A[B_1,...,B_k], contract each maximal consecutive same-module run of each one of r ordered directed paths. Their compressed skeleton is r nonempty walk words in A. Independently distribute each fiber across its named runs, in order of appearance. The exact formula is
    R_{A[B_i]}(r)= sum_{a_i>=1} [x_1^{a_1}...x_k^{a_k}] W_A(x)^r · product_i R_{B_i}(a_i).
Only a_i<=|B_i| matter. This is a bijection; no edge or walk count is approximated. It repairs both the lex multiplication and the assumption that the scalar H captures all reproductive data.

For the directed triangle C3, W=(x+y+z+xy+yz+zx+3xyz)/(1−xyz).
For equal B the Hamilton count is therefore
    3 sum_{r>=1} [R_B(r)^3+R_B(r+1)R_B(r)^2+R_B(r+1)^2 R_B(r)].
At r=1 the first term is the old contiguous product, but the other terms are strictly positive for |B|>=2. More generally for equal nonempty fiber B of size>=2, the old product equality holds iff A is transitive. A directed path's module labels are monotone when A is transitive. If A has any nontrivial SCC, Camion's classical Hamilton cycle theorem on that SCC lets a path traverse every module there and return to the first module; split that fiber into two nonempty internal directed paths. Other SCCs can be traversed in order using Rédei's theorem. This constructs a genuine extra noncontiguous path outside the old count.

The exact ordered profile recurrence also yields H(C3[C3])=3159 rather than 81. For the 27-vertex third lex power H=417382500592116023859. The automorphism action on ordered nonempty paths is free whenever it acts faithfully on vertices, giving |Aut(B)| divides every R_B(r). For the ternary lex tower the evident iterated wreath subgroup gives 3^((3^t−1)/2) divides all entries at |B|=3^t; H has valuation 1,5,13 at t=1,2,3, respectively. Thus even the extra valuation is not a fixed linear carry inferred from the first two levels.

## Random three shores: mean ratio 2 and smaller Gaussian fluctuation

Let B_1,B_2,B_3 be INDEPENDENT uniform random labeled tournaments on m vertices. Every resulting C3[B_1,B_2,B_3] is strong. Let X_m be its Hamilton count, M_m=(3m)!/2^(3m−1) the mean over uniform 3m-vertex tournaments (not this restricted family).

For one random shore the expectation is
    E R_B(r) = m! binom(m−1,r−1) 2^(−m+r)
             = m! (3/2)^(m−1) p_r,
where p_r=Pr(Bin(m−1,2/3)=r−1), extended by zero. Indeed choose a permutation and r−1 cuts, and require precisely m−r independently oriented edges. Independence across shores and the exact cyclic formula now give
    E X_m = 3 (m!)^3 (3/2)^(3m−3) ∑_r[p_r^3+p_(r+1)p_r²+p_(r+1)² p_r].
All three sums are asymptotic to 1/(2π√3 σ²), σ²=2(m−1)/9, by the binomial local limit theorem (uniform central Gaussian approximation and exponentially small or arbitrarily small Gaussian tails; alternatively Stirling and binomial concentration). Stirling's factorial ratio (m!)³/(3m)! ~ (2πm/√3)3^(−3m). Substituting gives
    E X_m/M_m -> 2.

We can also use the actual Walsh expansion to prove concentration and a CLT rather than infer them from the mean. Let Z_r=R_B(r)/E R_B(r)−1. In the normalized uniform permutation-and-cuts expansion, a set S of j required adjacent unordered pairs contributes its ordinary normalized Hamilton Walsh coefficient, multiplied by the probability that none of these j adjacency slots is cut:
    q_(m,r)(j)=binom(m−1−j,r−1)/binom(m−1,r−1)
              =(m−r)_j/(m−1)_j.
This holds because the cut positions are uniform independently of the permutation. If a forest has zero Hamilton coefficient by even-block cancellation, it remains zero. Thus every Walsh norm of Z_r is at most the corresponding norm of Z_1. The [corrected even-block Walsh tail/CLT](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) gives uniformly in r
    Var Z_r=O(1/m),
    Z_r=q_(m,r)(2) P_B + O_L²(1/m),
where P_B=1−||S_B 1||²/[m(m−1)] is the ordinary degree-two term and sqrt(m/2)P_B converges to a unit normal. The omitted terms have squared sum O(m^(-2)) by that tail theorem.

Normalize the general three-shore run sum by E X_m; it is a deterministic nonnegative weighted average over feasible triples of runs and their start words of products ∏(1+Z_{r_i}(B_i)). The weights are proportional to p_(r1)p_(r2)p_(r3) with run counts differing by at most1. For each such product, independence of shores makes every cross term of two or more Z factors have L² norm O(1/m), uniformly in the chosen run counts. Averaging with Jensen or Minkowski preserves the uniform estimate. Consequently
    X_m/E X_m−1 = q_m (P_B1+P_B2+P_B3)+O_L²(1/m),
where q_m is the weighted marginal average of q_(m,r)(2), common to the three shores by cyclic rotation. The same binomial local limit estimate shows r/m→2/3 in this deterministic weight law, so q_m→1/9. Hence
    X_m/M_m -> 2 in L²,
    Var(X_m)/(E X_m)^2 ~ 2/(27m),
    sqrt(27m/2)(X_m/E X_m−1) => N(0,1).
For total order N=3m that relative variance is 2/(9N), versus 2/N for the fully uniform tournament. This is a random strong nonuniform family, neither an extremal claim nor a uniform law for arbitrary regular shores.

For contrast if the shores are transitive, R_B(r)=r! Stirling2(m,r); their sum has exponential generating function 1/(2−e^z). Given any fixed 2/3<λ<log 2, the positive-coefficient bound gives sum R_B(r)<=m! λ^(−m)/(2−e^λ). The cyclic formula is bounded by 3(sum R)^3, so H/M_m=O(m (2/(3λ))^(3m)) tends exponentially to zero. The inner tournament profile fundamentally changes the normalized behavior even with exactly the same outer C3.

## Independent finite replay

The following checks every triple of small labeled shores by ordinary endpoint subset DP, separately recomputing the ordered run profiles by subset convolution.

```javascript
function build(m,mask){let A=Array.from({length:m},()=>Array(m).fill(0)),b=0;for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){if(mask>>b++&1)A[i][j]=1;else A[j][i]=1}return A}
function counts(A){let n=A.length,M=1<<n,D=Array.from({length:M},()=>Array(n).fill(0));for(let i=0;i<n;i++)D[1<<i][i]=1;for(let s=1;s<M;s++)for(let i=0;i<n;i++)if(D[s][i])for(let j=0;j<n;j++)if(!(s>>j&1)&&A[i][j])D[s|1<<j][j]+=D[s][i];return D.map(a=>a.reduce((s,x)=>s+x,0))}
function R(A){let n=A.length,H=counts(A),M=1<<n,prev=Array(M).fill(0);prev[0]=1;let r=[0];for(let k=1;k<=n;k++){let next=Array(M).fill(0);for(let s=1;s<M;s++)for(let t=s;t;t=(t-1)&s)next[s]+=H[t]*prev[s^t];prev=next;r.push(next[M-1])}return r}
for(let m=1;m<=3;m++){let L=1<<(m*(m-1)/2),bank=[];for(let i=0;i<L;i++){let A=build(m,i);bank.push({A,R:R(A)})}let sum=0,checks=0;
for(let a of bank)for(let b of bank)for(let c of bank){let bs=[a,b,c],N=3*m,A=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>Math.floor(i/m)===Math.floor(j/m)?bs[Math.floor(i/m)].A[i%m][j%m]:+((Math.floor(j/m)-Math.floor(i/m)+3)%3===1)));let actual=counts(A).at(-1),pred=0;for(let i=0;i<3;i++)for(let len=3;len<=3*m;len++){let r=[0,0,0];for(let j=0;j<len;j++)r[(i+j)%3]++;let x=1;for(let j=0;j<3;j++)x*=bs[j].R[r[j]]||0;pred+=x}if(actual!==pred)throw Error("mismatch");sum+=actual;checks++}console.log({m,checks,sum})}
```

Executed: 521 exact checks; sums 3,360,1435968 at m=1,2,3. Third ternary lex power via the rational W recurrence, truncated at each fiber's size, exact BigInt.

Three archive lenses: [S106i anatomy](https://github.com/eliottcassidy2000/math/commit/107b4da447b1ed4c7694c767e5770968d5fe71a0) motivates the composition; [two-port finite run registers](https://github.com/eliottcassidy2000/math/commit/8cf69ac9be3d05b4a80f8342a5a5f4ab2df5b2b6) retain ordered paths as real data; [degree-sensitive moment depth](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) warns that a fixed-level read needs a uniform tail. The peers' [named card overlap law](https://github.com/eliottcassidy2000/each-problem/commit/18e240571bf320c5f0d0c6a315e28f596e56e053) is the close analogy to marking cut slots before Walsh averaging. No unrestricted Hamilton extremum or Chan–Pak coverage.

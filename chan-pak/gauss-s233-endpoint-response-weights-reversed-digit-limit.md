# S233: exact endpoint response weights and mixed-base limit

Status: all-order exact identities and probabilistic limit for this physical selector; finite exact response collision. Source [THM-5001](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5001-every-positive-endpoint-quotient-has-a-small-strong-realizer.md) and [response proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session233_composition_20261109/endpoint/PROOF.md). The archive proves endpoint universality, gives the response subset-sum identity and numerical examples, but not explicit all-order response weights. We close that calculation, not unrestricted Chan–Pak.

Let B have m+2 vertices 0,1,...,m,m+1, transitive except m+1->0; m>=2. Write B_i for ordered spanning two-path covers with distinguished nonempty path starting i, other path possibly empty. Then
 B_0=2^(m+1)-1, B_(m+1)=2^m+1,
 B_i=2^i 3^(m-i)+2^(m-i+1)-[i=1], 1<=i<=m.    (1)

Proof: partition by the distinguished path's used set S. The unused path contributes H(B-S), with H(empty)=1. Any subset without both special endpoints is transitive. With both endpoints and u>=1 middle vertices it has 1+2^u Hamilton paths (unique increasing path or a path using the return edge); with u=0 it has just one. In a subset with both endpoints, an interior start i allows 2^(number of higher interior vertices in S) paths, by reversing the endpoint binary rule from the source. A start at 0 permits exactly one if at least one interior vertex is present, zero otherwise. A start at m+1 permits exactly one.

For interior i let a=i-1, b=m-i. If S includes both special endpoints its total contribution is 2^a 3^b. If S includes only 0 its contribution is zero. If it includes only m+1, S must omit lower interior vertices and may include any higher ones; contribution 2^b. If it includes neither, again all lower vertices are omitted; choosing k higher vertices leaves u=a+b-k interior vertices in the other path. Sum over k gives 2^b+2^a 3^b-[a=0]. Add the cases for (1). For start0 the S without m+1 give 2^m and S with both give 2^m-1; for start m+1 the S without0 must be a singleton (1) and S with both give 2^m. QED.

## Complete response of the selector, with a literal collision

Choose N=sum_i epsilon_i 2^(i-1), 1<=N<=2^m-1. Append x as in THM-5001; its incoming neighbors are precisely the selected interior vertices. The endpoint count is N, root stabilizer trivial, graph strong. By the source's response identity and (1),
 B_x(U_N)=2*3^m+4*2^m-2 - sum_i epsilon_i B_i. (2)
Here sum_{i=1}^m B_i=2*3^m-3. The response parity determines epsilon_1 because B_1 is odd, all later weights even, and the constant is even. But the response isn't an injective encoder. At m=13, N=34 and N=2260 have identical selected response sum 852908, giving B_x=2368504 in both actual strong tournaments on 16 vertices. Literal subset DP gives respective (N,H)=(34,66237) and (2260,755545). In the fixed m bank all subset sums are distinct for m=2..12; at m=13 there are 64 duplicate insertions, with this first collision. This is a finite threshold statement in the fixed m range, not a universal collision criterion across different orders. Neither endpoint nor response alone is the full count.

## Reversed digit scales and asymptotic independence

Let N be uniform on the m-bit cube, temporarily allow N=0; discarding it changes a probability by at most 2^-m. Write X_m=N/2^m and Y_m=B_x/3^m. Equation (2) implies the joint limit
 (X_m,Y_m) -> (U, 2 - sum_{i>=1} E_i (2/3)^i),
where U uniform on [0,1] and E_i independent fair binary bits, independent of U. The second component equals in distribution sum_{i>=1} E_i(2/3)^i by complement symmetry. No regularity assertion about this Bernoulli convolution is needed.

Indeed the secondary response weights sum to O(2^m), so Y_m differs from 2-sum_i epsilon_i (2/3)^i by O((2/3)^m). X_m is determined up to 2^-h by the last h bits (highest significance). The response is determined up to 2(2/3)^(m-h)+O((2/3)^m) by the first m-h bits (lowest endpoint significance). These truncated registers involve disjoint independent bits. Coupling each to its infinite limiting digit series yields a Wasserstein-1 bound O(2^-h+(2/3)^(m-h)); with h nearest m log(3/2)/log3 this decays exponentially at rate exp[-m log2*log(3/2)/log3]. Thus asymptotic independence is a proved scale effect, not an assumed finite independence.

Exact finite checks: E[B_x]=3^m+4*2^m-1/2 (including zero mask). Cov(N,B_x)=-[2(4^m-3^m)+m*2^m-1]/4 because the independent bit variance is 1/4, and sum_i 2^(i-1)B_i is the bracket. After normalization by 2^m3^m this is asymptotically -(2/3)^m/2. The finite response and endpoint thus encode strongly different directional information even though their joint limit factors.

## Replay

Independent subset-path DP on base order 4 through 16 computes every B_i by summing start-count(S,i)*H(complement); 130 base coordinates agree. Enumerate all response subset sums at m=2..18. At m=13 exactly 64 duplicate insertions occur; no collision in 2..12,14..18. For the two named 16-vertex witnesses independently evaluate full subset DP for H and e_x and repeat two-path response DP, giving the literal values above. Counts are integers and below exact Number capacity on these controls.

Minimal reproducible response weights and collision check:
```js
for(let m=2;m<=18;m++){
 const w=Array.from({length:m},(_,j)=>2**(j+1)*3**(m-j-1)+2**(m-j)-(j===0?1:0));
 const seen=new Map();let dup=0,first=null;
 for(let n=0;n<2**m;n++){let s=0;for(let j=0;j<m;j++)if((n>>j)&1)s+=w[j];
 if(seen.has(s)){dup++;first??=[seen.get(s),n,s]}else seen.set(s,n)}
 console.log(m,dup,first)
}
```

Three archive lenses: [fractional-base normalization](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [signed polygonal drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md), [mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179). [Lagrange's short semicomplete apex transfer](https://github.com/eliottcassidy2000/math/commit/80be761ca396ed895ff18141fadae231465a35cb) also needs the literal digit direction and its adjacent correction. The convergence here concerns the uniform family of finite rooted tournaments, not a native Collatz trajectory, arbitrary assignment of two interface coordinates, or Chan–Pak completeness.

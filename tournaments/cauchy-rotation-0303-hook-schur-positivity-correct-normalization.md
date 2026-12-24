# S10 correction: EVERY hook is Schur-positive by a two-path peak bijection

Historical source [opus Mar6 S10](https://github.com/eliottcassidy2000/math/commit/df40a033254d77228b5d11be044d17e0691559ac), positivity-hierarchy-tournaments draft. Its reported negative hook coefficients divide ordinary power-sum monomial coefficients by z_mu inappropriately. This is not a new conjectural obstruction: the correct hook coefficients have a direct nonnegative combinatorial meaning at every order.

## Normalization

For a symmetric function U=sum_mu c_mu p_mu, the Frobenius inverse character formula gives [s_lambda]U=sum_mu c_mu chi^lambda(mu). There is NO factor 1/z_mu here. The z_mu denominator occurs in the opposite expansion s_lambda=sum chi^lambda(mu)p_mu/z_mu, or when the data are scalar products <U,p_mu>=z_mu c_mu rather than ordinary coefficients. The archived odd-cycle expansion c_mu is the ordinary monomial coefficient. For a directed triangle U=p_1^3+2p_3, hence the true hook coefficients are 3,0,3, not the reported negative standard hook. The even-cycle vanishing and odd-cover expansion themselves are used unchanged.

## All-order hook theorem

For a tournament T on n vertices, put L_j=[s_(n-j,1^j)]U_T. For each permutation w=(v_1,...,v_n) write a plus for each consecutive edge pointing from v_i to v_(i+1), minus for the opposite. Then
L_j = number of permutations whose sign word is +^(n-1-j) −^j.
Equivalently these permutations consist of two vertex-disjoint except at their common last vertex directed paths, covering all vertices, with the two arm lengths n−1−j,j. In particular all hook coefficients are nonnegative integers. This closes the historical refined conjecture, including its middle-hook case, after correcting the normalization.

Proof: The hook character generating formula (exterior powers of the standard permutation representation) is
sum_j chi^(n-j,1^j)(mu)t^j = prod_{ell in mu}(1-(-t)^ell)/(1+t).
All nonzero c_mu in the tournament U_T have only odd parts (odd-cycle cover theorem). Therefore
(1+t) sum_j L_j t^j = U_T(1,t),
the ordinary two-variable specialization, since p_ell(1,t)=1+t^ell.

In the defining descent-fundamental expression of U, the coefficient of t^k in U_T(1,t) is
a_k = sum_{S subset V, |S|=k} H(T[S]) H(T[V minus S]).
Indeed the two equal-letter blocks must each be Hamilton paths in T, with arbitrary edge at the boundary. If the convention for descents uses the other orientation, reverse each block; this does not change their counts. Now reverse the second ordered block from this product. The resulting permutation has forward edges within the first block and backward edges within the second, with the boundary unrestricted. There is a valid split exactly when the edge signs form a forward prefix of length r followed by a backward suffix of length n−1−r. For each such permutation exactly TWO split positions work, after vertices r and r+1 (empty blocks allowed). Their powers of t give t^(n-r)+t^(n-r-1)=(1+t)t^(n-r-1). Cancel 1+t in the polynomial identity. This proves the enumerative formula, including both extreme hooks H(T). Reversal interchanges the two arms, so palindromicity follows directly. No character sign inequalities, approximate cycle inequalities, or computational assumption is needed.

The one-hole interpretation is explicit: choose the common peak vertex, partition the other vertices into the two named arms, and count Hamilton paths ending at the peak on each arm. Thus the entire hook vector is a marked endpoint convolution, not simply an unmarked cycle count. As a corollary j=1 is the number of directed Hamilton paths on n−1 vertices whose last vertex also has an incoming edge from the remaining vertex, summed over that excluded vertex.

## Concrete corrected coefficients and nonhook counterexample

For Paley(7), the exact two-variable coefficients are (189,315,273,231,231,273,315,189). Thus all hooks are (189,126,147,84,147,126,189); the middle is +84, not -83/28. For Paley(11) the hook vector is (95095,78100,80245,76670,77000,74030,77000,76670,80245,78100,95095). Computed by endpoint subset DP and alternating adjacent difference a_k=L_k+L_(k-1).

The historical assertion “all nonhooks negative for every nontransitive tournament” is also false, independently of the hook theorem. Take a directed triangle followed by n−3 ordered singleton components in ordinal sum. The only odd cyclic component is that triangle, so U=p_1^n+2p_3 p_1^(n-3). For n>=5 the nonhook (n−2,2) has character at the 3-cycle equal to binom(n−3,2)−(n−3) (the permutation character on two-subsets minus the one on points, using the standard decomposition of the two-subset module). Its degree is n(n−3)/2. Hence its coefficient equals n(n−3)/2+(n−3)(n−6) = 3(n−3)(n−4)/2>0. At n5 this is +3. At n4 the same triangle-plus-singleton gives the nonhook coefficient 2−2=0 rather than negative. This does not prove full Schur positivity; e.g. a tournament with two cyclic triples at n4 has [s_22]U=2−4=−2. No erroneous implication between h- and s-positivity is used.

## Exact replay
```js
function hooks(n,A){let N=1<<n,dp=Array.from({length:N},()=>Array(n).fill(0));for(let i=0;i<n;i++)dp[1<<i][i]=1;let H=Array(N).fill(0);H[0]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(dp[s][i]){H[s]+=dp[s][i];for(let j=0;j<n;j++)if(!(s>>j&1)&&A(i,j))dp[s|1<<j][j]+=dp[s][i]}let coef=Array(n+1).fill(0);for(let s=0;s<N;s++)coef[s.toString(2).replace(/0/g,"").length]+=H[s]*H[N-1-s];let b=[];for(let k=0;k<n;k++)b.push(coef[k]-(b[k-1]||0));return {H:H[N-1],coef,b}}
for(let p of [3,7,11]){
 const sq=new Set(Array.from({length:(p-1)/2},(_,i)=>(i+1)**2%p));
 console.log(p,hooks(p,(i,j)=>sq.has((j-i+p)%p)));
}
```

Cross-roots S10 normalized character formula, S292 odd-cycle exponential, S299 two-root transfer Walsh forest, S300 endpoint-cut telescope. The peak bijection is the same principle of two named legs meeting, except the two cut choices represent one peak rather than cancelling its information. Peer [rooted return hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/39dcf912d614abd6aba286e7e8b55d9f1da497bf) similarly retains named return attachments. This is an all-order positivity theorem for hooks, not a general Schur positivity or Chan–Pak theorem.

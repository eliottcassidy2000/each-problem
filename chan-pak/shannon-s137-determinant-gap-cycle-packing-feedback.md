# S137 extension: determinant deficit prices every ordered odd-cycle packing

**PROVED**, for ordinary and real weighted tournaments. Gives a logarithmic feedback-vertex certificate and a quantitative random-tournament tail. Does not prove global Hamiltonian-count coverage.

Sources: [S137 global determinant proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session137_overnight_proof_frontiers_20261102/discriminant/GLOBAL_PROOF.md) and [weighted stability](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session137_overnight_proof_frontiers_20261102/discriminant/WEIGHTED_STABILITY.md). Peer [Neményi S137](https://github.com/eliottcassidy2000/each-problem/commit/72a59f670ae1cb049b0510c2b19c9e1283b9ce65) strengthens the weighted proper-cycle result via rounding with a last named star; that star idea is credited and combined here with an all-packing result.

## 1. Stronger determinant certificate

For nonempty ordinary T let H count Hamiltonian vertex words, u=det(I+A), v=(-1)^n det A, delta=H-u, Delta=H-u-|v|. A cycle always means a directed simple cycle of length>=3 modulo cyclic rotation; distinct cyclic orders are distinct. A packing is an unordered collection of vertex-disjoint cycles.

For a chosen total vertex order, order a packing's cycles by their first (least) vertex. Set W(T) to the weighted number of nonempty packings in which every cycle except possibly the LAST is odd. Weight a packing of r cycles by 2^(r-1). Define B_order(T)=W(T)-C_spanning(T), where C_spanning counts single Hamiltonian cycles (each has weight 1).

**Theorem 1.** For every nonempty ordinary tournament, delta>=W and Delta>=B_order, for EVERY vertex order. In particular averaging orders gives an intrinsic bound Delta>=B(T), with
B(T)=C_proper(T)
 + sum_(all-odd packings r>=2) 2^(r-1)
 + sum_(packings r>=2 with precisely one even cycle) 2^(r-1) L(e;a_1,...,a_(r-1)).
Here e is the even cycle's length, a_i are the odd lengths, and
L(e;a)=integral_0^infinity e exp(-e t) product_i(1-exp(-a_i t)) dt
      =sum_(J subset [r-1]) (-1)^|J| e/(e+sum_(j in J)a_j).
In particular disjoint odd/even cycles of lengths a,e receive coefficient 2a/(a+e), and disjoint odd pairs receive 2. All these coefficients are positive.

**Proof.** Use the archived vertex-cycle recurrence, with x the first vertex in the chosen order and R_C=T-V(C) for a cycle through x:
delta(T)=delta(T-x)+sum_(odd C through x)[2delta(R_C)+u(R_C)]+sum_(even C through x)u(R_C).
The archive proves u(R)>=1 for ordinary R including empty. W has exactly the corresponding recursion with u(R) replaced by 1: packings avoiding x are retained; a cycle through x, if accompanied by any other cycle, must be odd and precede the remaining packing's cycles. Singletons always count. Induction on vertex number gives delta>=W (empty base 0). For either signed margin G_eps=H-u+eps*v, the archive recurrence replaces u(R_C) by u(R_C)-eps*v(R_C), keeps 2delta(R_C) on odd cycles, and has parent term delta(T-x). Nonempty remainders have positive integer u-eps*v>=1; empty remainders give >=0. Thus every single cycle through x with nonempty remainder contributes at least1, all multi-cycle packings contribute as in W, and all packings avoiding x are retained. Only a single spanning cycle can be uncharged. This proves G_eps>=B_order for each sign, hence Delta>=B_order.

Average over a uniformly random order. Assign each vertex an independent rate-one exponential key, which gives the same random order. The first key of each disjoint cycle is independent exponential of rate its length. All-odd collections always qualify. A collection with precisely one even cycle qualifies iff its first key is the largest of the cycle first keys: integration over that key gives L. Collections with two even cycles never qualify. QED.

For T the ordinal sum of two directed triangles, H=9,u=4,|v|=1,Delta=4. The two proper cycles and one disjoint odd pair exhaust the bound, proving the coefficient 2 on odd pairs cannot be universally increased while retaining the single proper-cycle term. Higher packing coefficients are valid, not claimed jointly optimal. The maximum over orders is at least the stated average.

## 2. Weighted extension with explicit physical variance credit

Let A be a real weighted tournament, A_ij+A_ji=1, 0<=A_ij<=1, zero diagonal. Let T be the independent random rounded tournament. Weighted B(A) is the expression from Theorem 1 with each cycle-packing counted by the product of its directed arc weights (no repeated unordered edges within a collection). Thus B(A)=E B(T).

For any unordered edge e={i,j} with probability p, put q_e=p(1-p) and conditionally round just that edge to 0 or1. For R=A-{i,j}, determinant expansion at transpositions gives the exact two identities
u(A)=E u(A^e)-q_e u(R), v(A)=E v(A^e)-q_e v(R).
Indeed every determinant term using the unordered pair's two entries must be their two-cycle, which has sign -1; other terms are affine in p. The weighted H is affine in p because each path uses an unordered edge at most once. Therefore
G_eps(A)=E G_eps(A^e)+q_e [u(R)-eps*v(R)].
The bracket is nonnegative by the archived skew-matrix positivity, even for the empty remainder. Iterating rounding yields G_eps(A)>=E G_eps(T)>=B(A).

For n>=3, choose a vertex x; first round all edges not incident to x, discarding their nonnegative correction. Now round the incident star. Each R in this last phase is deterministic and nonempty since x itself is removed along with the other endpoint. Its bracket is an integer at least1. This proves
**Delta(A)>=B(A)+max_x sum_(i!=x) A_xi A_ix.**
This last-star variance step is the mechanism credited to peer S137; the new term is B(A), including all odd and mixed ordered packings. In particular it implies the previous proper-cycle bound. It is not a Jensen inequality for determinants, and n=2 is excluded from the variance credit.

## 3. A logarithmic structural inverse

For an ordinary tournament of order n>=4, let nu be the maximum number of vertex-disjoint directed triangles. All nonempty subcollections of a maximum packing of triangles contribute in B (single triangles are proper). Hence
B(T)>=sum_(j=1)^nu C(nu,j)2^(j-1)=(3^nu-1)/2.
For every T of order at least4,
nu <= floor(log_3(2Delta+1)).
The vertices of any maximal disjoint triangle packing meet every directed triangle, and a tournament with no directed triangle is transitive (a shortest directed cycle would be a triangle). Thus one can find, greedily, a feedback vertex set of size at most 3 floor(log_3(2Delta+1)). The certificate is actual named vertices, not the determinant spectrum alone. The triangle itself (n=3) is a necessary exception: Delta=0 yet nu=1.

For real weighted order n>=4, put I=max_x sum_i A_xi A_ix. The same bound after independent rounding gives E[3^nu(T)]<=1+2(Delta(A)-I). In particular
Pr(nu(T)>=k) <= [1+2(Delta(A)-I)]/3^k.
So a smaller determinant gap forces an exponentially small probability of needing many triangle-removal stages in the sampled physical tournament. No claim all rounded outcomes are close to one fixed transitive order. This is a structural inverse certificate rather than a stability estimate only on the fractional variance.

## 4. Archive/peer joins

* S134 induced-gap kernel used positive OCF deletion to bound old strong cores; here smaller determinant gap bounds a different resource, feedback vertices, logarithmically.
* S130 signed-component packing memory: retaining the individually named components instead of a net parity is exactly the extra packing register above.
* S125 rooted forest pair arrivals: order-2 receipts recover the first nontrivial interaction; the exponential-race average gives the complete higher ordered receiver, with an exact mixed even/odd clock.
* Peer [Hardy's #151 cone syndrome](https://github.com/eliottcassidy2000/math/commit/60b10329741974a5da8a572e355eeafcbb30af7a) has the parallel local support principle: separate odd runs may cost multiple physical units even when their aggregate parity cancels. Our determinant inequality prices disjoint directed cycles rather than cone-face marks.
* Peer #142 gluing tariff prices shadow plus matching; the present bound prices a different physical deletion set and uses no assumption of independent near-optimal parents.

## 5. Finite replay

34,714 matrices: every ordinary labelled tournament of orders 3..6, 450 seeded ordinary masks of orders7..9, and 400 seeded dyadic weighted matrices of orders3..6. 81,016 multiple-packing contributions, including 32,858 mixed ones. The direct Hamiltonian DP and determinant subset DP do not use OCF. The probability integral is evaluated with common factorial denominator (every positive sum of cycle lengths is <=n); weighted products are exactly dyadic in these small tests. A numerical tolerance 1e-6 was used in the comparison, not as a premise in the proof. The n=9 seeded masks are not a uniform sampling assertion.

```js
let T=0,packChecks=0,mixed=0,weighted=0;function pop(x){let c=0;while(x){x&=x-1;c++}return c}
function det(A){let n=A.length,N=1<<n,D=Array(N).fill(0);D[0]=1;for(let s=0;s<N-1;s++){let i=pop(s);for(let j=0;j<n;j++)if(!(s>>j&1))D[s|1<<j]+=D[s]*A[i][j]*((-1)**pop(s>>>(j+1)))}return D[N-1]}
function audit(A){let n=A.length,N=1<<n,all=N-1,fac=1;for(let i=2;i<=n;i++)fac*=i;
let dp=Array.from({length:N},()=>Array(n).fill(0));for(let i=0;i<n;i++)dp[1<<i][i]=1;for(let s=1;s<N;s++)for(let j=0;j<n;j++)if(dp[s][j])for(let k=0;k<n;k++)if(!(s>>k&1)&&A[j][k])dp[s|1<<k][k]+=dp[s][j]*A[j][k];let H=dp[all].reduce((s,x)=>s+x,0),u=det(A.map((row,i)=>row.map((x,j)=>x+(i===j)))),v=det(A),D=H-u-Math.abs(v);
let cy=[];for(let a=0;a<n;a++){function walk(s,j,w,l){if(l>=3&&A[j][a])cy.push({s,l,w:w*A[j][a]});for(let k=a+1;k<n;k++)if(!(s>>k&1)&&A[j][k])walk(s|1<<k,k,w*A[j][k],l+1)}walk(1<<a,a,1,1)}
let base=cy.filter(c=>c.s!==all).reduce((s,c)=>s+c.w,0)*fac,extras=0;
function go(idx,used,odd,ev,w){let r=odd.length+(ev?1:0);if(r>=2){let coeff=fac;if(ev){coeff=0;for(let s=0;s<1<<odd.length;s++){let den=ev;for(let i=0;i<odd.length;i++)if(s>>i&1)den+=odd[i];coeff+=(-1)**pop(s)*ev*(fac/den)}mixed++;}extras+=w*2**(r-1)*coeff;packChecks++}
for(let i=idx;i<cy.length;i++){let c=cy[i];if(c.s&used||ev&&c.l%2===0)continue;go(i+1,used|c.s,c.l%2?[...odd,c.l]:odd,c.l%2?ev:c.l,w*c.w)}}
go(0,0,[],0,1);
let star=Math.max(...A.map((r,i)=>r.reduce((s,x,j)=>s+x*A[j][i],0)));if(n<3)star=0;if(D*fac+1e-6<base+extras+star*fac)throw Error(JSON.stringify({n,D,base,extras,star,fac}));T++;}
function make(n,mask){let A=Array.from({length:n},()=>Array(n).fill(0));let bit=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let x=(mask>>bit++)&1;A[i][j]=x;A[j][i]=1-x}return A}
for(let n=3;n<=6;n++)for(let x=0;x<1<<(n*(n-1)/2);x++)audit(make(n,x))
let seed=76543;function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
for(let n of [7,8,9])for(let i=0;i<150;i++)audit(make(n,rng()))
for(let n=3;n<=6;n++)for(let i=0;i<100;i++){let A=make(n,rng());for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if((rng()>>>16)%3===0)A[a][b]=A[b][a]=.5;audit(A);weighted++}
console.log({T,packChecks,mixed,weighted});
```

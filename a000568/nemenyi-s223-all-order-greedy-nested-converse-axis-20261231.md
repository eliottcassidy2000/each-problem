# S223: all-order greedy self-converse axis and positive path-cover transfer

**Theorem.** In the ordinary tournament metagraph, restrict to self-converse (SC) classes. Start at the transitive tournament of order n. Repeatedly take the SC one-arc neighbor with smallest strictly larger Hamilton-path count H, stopping if none exists. This rule is unambiguous at every order. Write C_1 and C_2 for the transitive tournaments of orders 1 and 2, and define W(T) by adjoining a,b with a→T→b and b→a. Set C_(j+2)=W(C_j). The greedy sequence is exactly the central C_j padded symmetrically by transitive singleton SCCs, j of the same parity as n from 1 or 2 to n. In the fixed transitive labeling it reverses successive antipodal edges from the center outwards. It terminates at C_n. This establishes the two interleaved sequences suggested by the [actual S223 code and output](https://github.com/eliottcassidy2000/math/commit/10fc41012fc966d17bdcfd14b3c52c62704971c8), not the global H maximum or arbitrary greedy paths.

## Positive register

Let f_k(T) be the number of unordered covers of all vertices by k nonempty vertex-disjoint directed paths (singletons allowed; f_0(empty)=1, outside range zero). In particular f_1=H. If P(T) adds the same a,b but a→b, then for k≥1,

    f_k(P(T)) = k² f_k + (2k−1) f_(k−1) + f_(k−2)
    f_k(W(T)) = k(k+1) f_(k+1) + (k²+2k) f_k + (2k−1) f_(k−1) + f_(k−2).

For P: attach a to a path start and b to a path end (k² ways); one singleton (2(k−1) ways), both singleton, or the path a,b alone. For W with no b→a the same cases except a,b alone; with b→a, delete that contiguous pair and choose two distinct old paths in order (k(k+1)), one old path with two choices of side (2k), or neither (the pair alone). This proves both recurrences including all endpoint cases. Their difference is 2k f_k+k(k+1)f_(k+1). Both maps are coordinatewise nonnegative; P preserves H on nonempty T but strictly raises f_2 (by at least 3 f_1, since f_2(P)=4f_2+3f_1+f_0). W strictly raises H.

## Adjacent outer-shore flip

For T nonempty, in W(W(T)) call the four added sites a,c,d,b in the original order, with all forward arcs except b→a and d→c. Let V be obtained by reversing a→c. Then for all k,

    f_k(W(W(T))) − f_k(V) = 2k f_k(T)+k(k+1) f_(k+1)(T) ≥ 0.

Here is a finite symbolic proof, not a sign inference from H. Delete the four marked sites from all paths. Each resulting path of T is a named token. The tokens cannot be adjacent in a reconstructed path (it would have been one longer old path). a,c point to every token; every token points to d,b. Let P(z,X) be the inventory of one nonempty reconstructed path, with a squarefree variable for each port and z per token (tokens identical until labeling). Q is its inventory after the reversal. Enumerating directed words of the four named ports, inserting tokens in the eligible gaps, gives the following **complete nonzero differences**; all other port subsets have zero difference:

| port subset | coefficient of P−Q |
|---|---|
| a,c,d | −(2+2z+z²) |
| a,c,b | +(2+2z+z²) |
| a,c,d,b | 2z+z² |

This table is also replayed below by literal paths. Since every difference contains a,c, (P−Q)^2=0 in the squarefree port ring. The triple-mask terms cancel in P^k−Q^k=k(P−Q)Q^(k−1), because the remaining single lower port b or d has identical inventory 1+z and the empty-port inventory is z. Thus the full-port coefficient in (P^k−Q^k)/k! is (2z+z²)z^(k−1)/(k−1)!. Labeling j tokens multiplies by j!, then choosing their old cover multiplies by f_j(T). This is the asserted identity. The reversed lower adjacent flip has the same result by converse.

## No increasing SC flip of a full core

Stronger invariant: any SC one-edge neighbor V of C_n satisfies f_k(V)≤f_k(C_n) for every k. At n≤6 this follows by the exact finite table below (n=1,2 immediate). At n≥7 the outer two sites of C_n have unique outdegrees n−2 and 1. The next pair have unique n−3 and 2, since the interior C_(n−2) has order at least five, and wrapping shifts old degrees by one. A self-converse board necessarily has symmetric score multiplicities s↔n−1−s.

* Reversing the outer wrap edge produces P(C_(n−2)), covered by the first difference formula.
* Flipping an edge from the outer high vertex a to any inside vertex can preserve the degree multiset symmetry only if that vertex has score n−3: the old score n−2 disappears while degree 1 remains uniquely present. The analogous low-shore case follows by converse. The adjacent-outer-shore formula applies.
* If the flip lies entirely inside, the outer pair still has scores n−2 and 1. If one is tied by a changed interior score, symmetry requires both ties, hence exactly the reversal from the unique score-2 vertex to the unique score-(n−3) vertex. Those are the inner wrap's endpoints, so this simply unwraps the inner core, preserving its self-converseness (the actual reflection). Otherwise the two outer scores are unique, forcing any anti-isomorphism to swap their vertices and restrict to an anti-isomorphism of the interior. In either situation the changed interior is SC, hence induction plus the positive W operator proves the claim.

The base finite check uses direct Hamilton-path subset DP followed by partition recursion: pick the smallest vertex of the residual set, sum over path supports containing it, and multiply by the number of covers of the complement. SC was tested by exact score-compatible bijection search, never merely symmetric scores. The full base vectors (k≥1) are C3=(3,3,1), C4=(5,11,6,1), C5=(15,39,33,10,1), C6=(37,139,162,77,15,1). On their respective 3,4,10,7 SC physical flips, all differences were coordinatewise nonnegative. 

## Why the greedy move must wrap the next pair

SCCs of a tournament are linearly ordered, and an anti-isomorphism reverses their order, preserving their sizes. In a transitive board reversing a nonadjacent arc makes a single strong interval of size ≥3, leaving singleton SCCs outside. Self-converseness forces the interval to be centered; adjacent reversals are just transitive relabelings. Its H is 1+2^(j−2) by separating paths using the reversed link from those not using it. The smallest eligible interval is 3 or 4 according to the parity of n.

Now suppose the centered strong core is C_j, j≥3, with equal outer singleton flanks. A flip inside gives no increase by the invariant. A flip in one flank either preserves transitivity there or creates a new strong interval wholly on that flank. The latter cannot be SC: the first and last nontrivial SCC have unequal numbers of singleton SCCs before/after. A flip joining an outside site to the core merges it with the intervening singleton interval: again unequal flank counts prevent SC. Indeed reversing a forward cross-SCC edge joins the two endpoint SCCs and all intervening ones if there is an alternate forward path from tail to head, which holds here except consecutive singleton SCCs. Finally, a flip from one flank to the other forms W(P^r(C_j)) with r≥0 if and only if its endpoints are centered; otherwise the outer singleton counts differ. Its H is 3f_1(P^r(C_j))+2f_2(P^r(C_j)); the first term stays constant, the second strictly increases with r. Thus the unique smallest increasing choice is r=0, the immediate next antipodal pair. At full size the invariant excludes all further increases. This proves the theorem for all n, including the no-choice terminal case.

## Values and exact checks

Odd orders 1,3,5,7,9,11,13,15,17,19:
1, 3, 15, 123, 1479, 23955, 496479, 12725547, 393325815, 14373107907.
Even orders 2,4,6,8,10,12,14,16,18,20:
1, 5, 37, 389, 5557, 103157, 2399173, 67980965, 2296349461, 90882901397.

A separate direct greedy replay tests 1,966 physical flips on 47 padded core boards of orders 3–13, with no disagreement. These finite tests support but do not replace the induction.

```js
function wrap(A){let n=A.length,B=Array.from({length:n+2},()=>new Uint8Array(n+2));for(let i=0;i<n;i++){B[0][i+1]=1;B[i+1][n+1]=1;for(let j=0;j<n;j++)B[i+1][j+1]=A[i][j]}B[n+1][0]=1;return B}
function trans(n){return Array.from({length:n},(_,i)=>Uint8Array.from({length:n},(_,j)=>+(i<j)))}
function pad(A,n){let b=trans(n),s=(n-A.length)/2;for(let i=0;i<A.length;i++)for(let j=0;j<A.length;j++)b[s+i][s+j]=A[i][j];return b}
function H(A){let n=A.length,N=1<<n,D=new Float64Array(N*n),ans=0;for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++){let x=D[s*n+i];if(!x)continue;for(let j=0;j<n;j++)if(!(s>>j&1)&&A[i][j])D[(s|1<<j)*n+j]+=x}for(let i=0;i<n;i++)ans+=D[(N-1)*n+i];return ans}
function sc(A){let n=A.length,s=A.map(r=>r.reduce((a,b)=>a+b,0)),p=Array(n).fill(-1),used=Array(n).fill(false),order=[...Array(n).keys()].sort((i,j)=>s.filter(x=>x==n-1-s[i]).length-s.filter(x=>x==n-1-s[j]).length);function f(k){if(k==n)return true;let i=order[k];for(let j=0;j<n;j++)if(!used[j]&&s[i]+s[j]==n-1){let ok=true;for(let l=0;l<k;l++)if(A[i][order[l]]==A[j][p[order[l]]]){ok=false;break}if(ok){p[i]=j;used[j]=true;if(f(k+1))return true;used[j]=false;p[i]=-1}}return false}return f(0)}
function minNext(A){let n=A.length,h=H(A),next=Infinity,flips=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]^=1;A[j][i]^=1;if(sc(A)){let b=H(A);if(b>h&&b<=next){if(b<next){next=b;flips=[]}flips.push([i,j])}}A[i][j]^=1;A[j][i]^=1}return {h,next:next==Infinity?null:next,flips}}
function bank(max){let a=[];for(let n=3;n<=max;n++){let c=trans(n%2||2);for(let j=c.length;j<=n;j+=2,c=wrap(c)){let r=minNext(pad(c,n));r.want=j<n?H(wrap(c)):null;r.core=j;a.push({n,...r})}}return a}

function F(A){let n=A.length,N=1<<n,D=new Float64Array(N*n),H0=new Float64Array(N);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++){let x=D[s*n+i];H0[s]+=x;if(!x)continue;for(let j=0;j<n;j++)if(!(s>>j&1)&&A[i][j])D[(s|1<<j)*n+j]+=x}let f=Array.from({length:N},()=>Array(n+1).fill(0));f[0][0]=1;for(let s=1;s<N;s++){let l=s&-s;for(let t=s;t;t=(t-1)&s)if(t&l)for(let k=1;k<=n;k++)f[s][k]+=H0[t]*f[s^t][k-1]}return f[N-1]}
function test(){let a=[];for(let n=3;n<=6;n++){let A=trans(n%2||2);while(A.length<n)A=wrap(A);let F0=F(A),r=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]^=1;A[j][i]^=1;if(sc(A)){let G=F(A);r.push({i,j,d:F0.map((x,k)=>x-G[k])})}A[i][j]^=1;A[j][i]^=1}a.push({n,F0,r})}return a}

for(const {n,F0,r} of test()) {
  if(r.some(x=>x.d.some(y=>y<0)))throw Error("base");
  console.log(n,F0,r.length);
}
for(const r of bank(13))if(r.next!==r.want||r.want!==null&&r.flips.length!==1)throw Error("greedy");

// Independent four-port inventory replay: bits a,c,d,b, z-degree t.
function inventory(A){let P=Array.from({length:16},()=>Array(6).fill(0));function f(mask,last,t){if(mask||t)P[mask][t]++;for(let j=0;j<4;j++)if(!(mask>>j&1)&&(last==-1||last==4&&(j>=2)||last<4&&A[last][j]))f(mask|1<<j,j,t);if(t<5&&(last==-1||last<2&&last>=0))f(mask,4,t+1)}f(0,-1,0);return P}
let A=trans(4);A[0][3]=0;A[3][0]=1;A[1][2]=0;A[2][1]=1;let P0=inventory(A);A[0][1]=0;A[1][0]=1;let Q0=inventory(A);for(let m=0;m<16;m++)for(let t=0;t<6;t++){let want=m===7?(-[2,2,1][t]||0):m===11?([2,2,1][t]||0):m===15?([0,2,1][t]||0):0;if(P0[m][t]-Q0[m][t]!==want)throw Error("ports")}
```

## Connections and scope

- [Principal converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c): the actual nested spine is now proven for the specified least-increasing local rule, rather than inferred from an extremal H value.
- [Complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2): the marked disjointness register is the key. Here a cover by two paths controls the first H increment, and all k are required under composition.
- [Exterior-power ladder](https://github.com/eliottcassidy2000/math/commit/91a7b804c5b215f83884921d024b1a82e0b2c342): squarefree port variables retain named collision avoidance. The positive transfer is on path partitions, not on matrix eigenvalues.
- The arbitrary-apex flip obstruction [smallest witness](https://github.com/eliottcassidy2000/each-problem/commit/245fe4e1e949f3d0c6287d15f921bd9a7e0ea728) separates arbitrary surrounding vertices from the full two-shore wrapper. This theorem does not address unrestricted Hamilton count maximization, Chan–Pak, or a general SC graph diameter.

The archived scalar H levels and self-loop interpretation need not remain stable across orders; this proof closes just the precise greedy axis question. No claim of Lean verification.

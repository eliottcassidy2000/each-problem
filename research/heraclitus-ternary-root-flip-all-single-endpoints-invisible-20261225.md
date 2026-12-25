# All named one-endpoint reads can miss a cyclic-tree chirality

2026-12-25. Extends [Parmenides' named-start example](https://github.com/eliottcassidy2000/each-problem/commit/ea6980868fdbc3929215501ab1c3f87f468ed23d) and [the module-run invariant](https://github.com/eliottcassidy2000/each-problem/commit/3c71b6e3fa535d8d911dec6b0c2c7bb01615cc68). This is an exact loss of information on the full board; it does not claim that all individually marked induced-subset counts tie, and makes no Collatz or Chan–Pak proof claim.

## The single-mark invisibility theorem

Let A,B,C be child tournaments with identical counts P_r of ordered covers by r nonempty directed paths for every r. Form the cyclic composition T_+=C3[A,B,C] and T_-=C3[A,C,B]. Keep every vertex name and child fixed.

For every specified vertex v and specified ordered path slot, the number of ordered path covers of the full board in which the slot starts at v is unchanged. The analogous statement for an end mark also holds. In particular the vectors of counts of Hamilton paths starting or ending at *each named vertex* coincide exactly.

Proof: suppose v belongs to A. Decompose each path into maximal runs in the children. Its run labels follow the oriented three-cycle, and adjacent run labels differ. Exchange the abstract labels B,C in every slot, preserving each A-run position and the order of A runs. This sends all allowed run templates for T_+ to all templates for T_−. For any template, the runs of each child are an ordered cover of that child (in path-slot order, then in run order); the A-bank with its marked run endpoint is unchanged. The other child banks have their two required run counts exchanged, so their product P_b P_c is unchanged. Empty slots contribute no runs and cause no difficulty. The argument for v in another child exchanges its two unmarked shores. The same counting works with a marked last run instead of first. No marked child identity is forgotten.

The unordered skeleton theorem gives equal P_r whenever the children are any lifts of the same unordered ternary skeleton. This produces a whole hidden bit at an equal-skeleton node, even using the entire vector of named one-endpoint counts.

## Explicit nonisomorphic, nonconverse pair on 39 vertices

Use Parmenides' notation C=C3[1,1,1], D=C3[1,1,C], I=C3[1,C,D], T=C3[I,1,C]. Its four lifts T_(R,h) flip the outer T node and I node independently. Both have three distinct child sizes; the underlying C and D are self-converse. Their maximal proper modules are the root child modules: any module meeting two children but missing the third is separated by a vertex of the third; a module meeting all three with an omitted vertex is separated by that vertex. Hence the four lifts are pairwise nonisomorphic, and converse complements both flags.

Take A=T_(0,0), B=T_(0,1), C'=T_(1,0). All their unmarked ordered cover counts agree. The two root orientations of C3[A,B,C'] are not isomorphic, since all three named child types are distinct. Nor are they converses, since the multiset of child types is not closed under converse (T_(1,1) is absent). They tie on every unmarked path cover count and every named one-endpoint count just proved.

Two endpoints in different children can recover the hidden bit. Put x at the inner singleton of A and y at the inner singleton of B. Let p_r be A's ordered r-run covers whose first run starts at x, q_r be B's ordered r-run covers whose last run ends at y, and c_r be C''s unmarked count. In the + orientation a Hamilton run word from A to B must have r A runs, r B runs, r−1 C' runs; in the − orientation it has r of each. Therefore the joint endpoint counts are
`Σ_r p_r q_r c_(r−1) = 57413826062375728395784083691608`,
`Σ_r p_r q_r c_r     = 63886564029401273389739266718775`.
The gap is 6472737967025544993955183027167. This is a joint read, not a change to either marginal.

## Exact replay

The 13-vertex child DP counts sequences split into ordered nonempty runs, by used set, last vertex, and number of runs. Each next unused vertex is either attached across a valid arc, or starts a fresh run regardless of arc; the two choices are distinct. The intermediate integer bound 13!·2^12<2^53 makes Float64 counts exact here, and products are evaluated as BigInt. No enumeration of full 39-vertex paths is required.

```js
function board(R,h){let a=[];function C(ch,flip=0){for(let i=0;i<3;i++)for(let u of ch[i])for(let v of ch[(i+(flip?2:1))%3])a[u][v]=1;return ch.flat()}let n=0;function leaf(){let i=n++;a[i]=Array(13).fill(0);return[i]}function c(){return C([leaf(),leaf(),leaf()])}function d(){return C([leaf(),leaf(),c()])}let mark=n,I=C([leaf(),c(),d()],h),outer=n;C([I,leaf(),c()],R);return {a,mark,outer}}
function cover(a,start=-1,end=-1){let n=a.length,M=1<<n,dp=Array.from({length:M},()=>new Float64Array(n*(n+1)));for(let i=0;i<n;i++)if(start<0||i===start)dp[1<<i][i*(n+1)+1]=1;
for(let m=1;m<M;m++)for(let i=0;i<n;i++)if(m>>i&1)for(let j=0;j<n;j++)if(!(m>>j&1)){let x=dp[m],y=dp[m|1<<j],u=i*(n+1),v=j*(n+1);for(let k=1;k<n;k++){let t=x[u+k];if(t){if(a[i][j])y[v+k]+=t;y[v+k+1]+=t}}}
let ans=Array(n+1).fill(0);for(let i=0;i<n;i++)if(end<0||i===end)for(let k=1;k<=n;k++)ans[k]+=dp[M-1][i*(n+1)+k];return ans.map(BigInt)}
let A=board(0,0),B=board(0,1),C=board(1,0);let p=cover(A.a,A.mark),q=cover(B.a,-1,B.mark),c=cover(C.a);let s=0n,t=0n;for(let i=1;i<=13;i++){s+=p[i]*q[i]*c[i-1];t+=p[i]*q[i]*c[i]}if(s!==57413826062375728395784083691608n||t!==63886564029401273389739266718775n)throw Error("marked pair");console.log(s.toString(),t.toString());
```

A further question is how many simultaneous endpoint marks are necessary for arbitrary nested equal-skeleton nodes. This theorem already answers the single-start recovery question negatively, even if *every* named start and end is observed separately.

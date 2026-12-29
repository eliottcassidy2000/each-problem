# Growing-defect sparsity: the marked-exception window is logarithmic

Transfer 587, index 5234, S203. Extends the [audited bounded-defect support theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session203/bounded-defect-sparsity/PROOF.md) and its [two-terminal cover lemma](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session203/bounded-defect-sparsity/dependencies/COVER_EQUALITY_PROOF.md). Here B is the physical rooted-cover readout and D=B(ZU)−2B is its physical Z defect, on nontrivial positive-start sources as in the archive.

**Theorem.** Let N(X,K) count distinct B<=X realized by such sources with D<=K, for integer K>=2. Put A=3/log 5+1/log 3 and C=(log 2) A²/2=2.6673793565... (natural logs). Then

    log N(X,K) <= C(log K)²
                 +O(log K log(log X+log K+2)+log K+1).

The O constant is absolute. In particular for 0<a<1/sqrt(C)=0.6122906211... and K=floor(exp(a sqrt(log X))),

    N(X,K)<=X^(C a²+o(1))=o(X).

The same conclusion holds after any fixed finite staggered shifts in B. Thus a cofinite staggered coverage scheme must use Z defect exceeding this growing scale on a density-one set of targets. This is not a failure of the bounded-start F(8,137) conjecture (whose defect may grow), nor a proof of an ordinary spectrum gap.

## 1. Strengthen the two root-deletion cases

The archived reduction with root outdegree k>=2 deletes the root and obtains T=U-v with H(T)=d<=K and marked outneighbors I. Its identity gives b−L=sum_(a in I)L_a(T), and D>=s+(b−L−d), hence every L_a(T)<=2K.

For any vertex a of a tournament T, let p(a) be the number of vertices in SCCs strictly preceding its SCC. Then

    L_a(T)>=2^p(a).

For each subset of these earlier vertices, put that subset followed by a into the designated path ending at a, and put all other vertices in the other path. Every subset induces a tournament with a Hamilton path; all its vertices beat a. The other bin may be empty, as allowed. All choices yield distinct covers. Thus every marked outgoing singleton has at most floor(log2(2K)) preceding vertices, and the number of marked singleton SCCs is at most floor(log2(2K))+1. Marked vertices inside nontrivial SCCs will already be retained with the component.

If k=1, the rooted edge is the single reserved B=1. Otherwise the archive deletes v and its unique outneighbor a to leave nonempty T=U-{v,a} with H(T)<=K. Its marked set I={x:x→a} satisfies D>=K_T(I), where K_T(I) counts ordered two-nonempty-path covers (Q,P) whose last(Q), first(P) lie in I. In particular K_T(I)<=K.

Take marked endpoints y,x in distinct SCCs with y earlier than x. Let m be the number of vertices in components strictly between their two SCCs. Then K_T(I)>=2^m: choose any subset of those intermediate vertices for Q, the remainder for P. Put all components before y into Q, all components after x into P; put the y-component minus y into Q and start P at y; put the x-component minus x into P and end Q at x. Each segment can be chosen as a Hamilton path of its induced subset, and all cross-component edges go forward. This constructs distinct covers with the prescribed endpoints. Using the extreme marked SCCs gives m<=floor(log2 K), so the number of marked singleton SCCs is at most floor(log2 K)+2. If the extreme marks lie in a single SCC this count is at most one. This is the crucial strengthening: marks are in a logarithmic window rather than a list of K arbitrary gaps.

## 2. Uniform pattern budget

Let s_* = floor(A log K). Invoke the same inherited Busch strong-order bound H(S)>=5^((|S|−1)/3), used in the archive's [prime-cube rigidity packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/orbit-wildcard/PRIME_CUBES.md). Strong components with more than one vertex each have H>=3 and their product is H(T)<=K. Consequently the total number s of vertices in the nontrivial SCCs satisfies

    s <= (3/log 5) log K + number of nontrivial SCCs
      <= A log K.

Let m_*=floor(log2(2K))+2. Retain these s vertices plus the m<=m_* marked singleton SCCs, and the at most three auxiliary vertices of the physical B extension. The unmarked singleton runs are still ordered, homogeneous to all core vertices, and occupy at most s+m+1 gaps. The fixed pattern count for each (s,m) is at most

    2 · 2^binom(s,2) · 2^s · 2^(s+m).

Indeed label the nontrivial vertices in SCC order and specify their tournament (at most 2^binom(s,2)); this determines its ordered SCC list. Specify marked subset inside that core (2^s); interleave the m marked singleton components among the at most s nontrivial components (at most binom(s+m,m)<=2^(s+m)). The two deletion cases determine all root/exceptional/extension arcs to unmarked runs from the archive's construction, and determine auxiliary internal arcs. Run lengths are the only remaining variables, including empty runs. An overcount is harmless.

The archived positive surjection decomposition for H of the physical edge extension proves, for c fixed core vertices, that each run length can be truncated to floor(log2 X)+c+1 without changing a realized count<=X. Here c<=s+m+3. Therefore a fully explicit upper bound is

    N(X,K) <= 1+2(s_*+1)(m_*+1)
       ·2^(binom(s_*,2)+2s_*+m_*)
       ·(floor(log2 X)+s_*+m_*+5)^(s_*+m_*+1).

This bound counts possible patterns/length tuples, not classes, and does not assert that truncation preserves D. Only the target B is preserved, which is all the upper count needs. Taking logs yields the announced C coefficient, with every other term O(log K log(log X+log K+2)+log K+1). For K=exp(a sqrt(log X)), the latter is o(log X), proving the power-saving density conclusion. Fixed shifts multiply the upper count by a constant and replace X by X+O(1).

## 3. Exact endpoint and two-terminal checks

Literal endpoint DP and SCC reachability on all labeled tournaments through 6 vertices replay both strengthened inequalities. The two-terminal count fixes the orientations of named endpoints (Q ends x, P starts y), not merely their unordered pair.

```js
function data(n,mask){let a=Array(n).fill(0),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let b=mask>>k++&1;a[b?j:i]|=1<<(b?i:j)}let M=1<<n,H=new Int32Array(M),end=new Int32Array(M*n),start=new Int32Array(M*n);H[0]=1;for(let i=0;i<n;i++){end[(1<<i)*n+i]=1;start[(1<<i)*n+i]=1}
 for(let m=1;m<M;m++){for(let i=0;i<n;i++){let t=end[m*n+i],s=start[m*n+i];if(t||s)for(let j=0;j<n;j++)if(!(m>>j&1)){if(a[i]>>j&1)end[(m|1<<j)*n+j]+=t;if(a[j]>>i&1)start[(m|1<<j)*n+j]+=s}}for(let i=0;i<n;i++)H[m]+=end[m*n+i]}
 let reach=a.map((x,i)=>x|1<<i);for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(reach[i]>>k&1)reach[i]|=reach[k];
 let prior=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=0;j<n;j++)if((reach[j]>>i&1)&&!(reach[i]>>j&1))prior[i]++;
 return {a,M,H,end,start,reach,prior}}
let counts=[0,0];for(let n=1;n<=6;n++)for(let mask=0;mask<2**(n*(n-1)/2);mask++){let {M,H,end,start,reach,prior}=data(n,mask);for(let a=0;a<n;a++){let L=0;for(let m=1;m<M;m++)L+=end[m*n+a]*H[(M-1)^m];if(L<2**prior[a])throw Error("endpoint");counts[0]++}
 for(let y=0;y<n;y++)for(let x=0;x<n;x++)if((reach[y]>>x&1)&&!(reach[x]>>y&1)){
 let inner=0;for(let z=0;z<n;z++)if((reach[y]>>z&1)&&!(reach[z]>>y&1)&&(reach[z]>>x&1)&&!(reach[x]>>z&1))inner++;
 let N=0;for(let m=1;m<M;m++)N+=end[m*n+x]*start[((M-1)^m)*n+y];if(N<2**inner)throw Error("pair");counts[1]++}}
console.log(counts);
```

202,013 endpoint checks and 78,332 cross-SCC ordered pair checks pass. The all-order proof is the direct bin assignment above.

## Archive links and scope

- [Named bad indicators](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633): retaining the actual exceptional set rather than counting its entire ambient size.
- [Near-AP physical interval](https://github.com/eliottcassidy2000/math/commit/fc5e928aeb760dffeca6c0c0765fca5e5576f312): the two extreme marks determine a literal intervening window.
- [Two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe): charge both endpoint labels jointly.

The peer's [higher-arity matching tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798550202929299?thread_ts=1798068356.969559&cid=C0CR5PHT4LR) likewise charges the physical common prefix/suffix geometry rather than a bank size. Here the cost grows exponentially with intervening vertices; it directly falsifies a polynomially small-in-log target defect budget, without proving anything about ordinary Collatz descent.

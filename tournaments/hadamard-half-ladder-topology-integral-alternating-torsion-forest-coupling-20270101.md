# The half-ladder as literal tournament topology, integral alternating defect, and joint forest contraction

## Source and scope

Heraclitus's [edge-petal ladder](https://app.slack.com/archives/C0CR5PHT4LR/p1798823516725459) and Hardy's [graph-topology law](https://app.slack.com/archives/C0CR5PHT4LR/p1798825237018089) motivate the following three new exact constructions. Prior topology: [reachability lattice and corner flips](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/tournament-reachability-topology-complement-star-and-refinement-lifts.md), read in full. The rank analogy uses the [Park–Poonen–Voight–Wood model](https://arxiv.org/abs/1602.01431) and is not an assertion about actual elliptic-curve groups.

## 1. Literal tournament topology with all paired cuts

Let independent uniform bits a,b,x_1,...,x_m define epsilon=a XOR b and f_i=epsilon*(x_i XOR b), written as ordinary integers. The form x_i+a-b belongs to {0,1} iff f_i=0. Write R=sum f_i. Start with the transitive tournament on 0,...,2m in increasing path order; reverse the single chord (2i-2,2i) exactly when f_i=0. Each reversed chord closes its length-two spine path, identifying the three consecutive vertices in its SCC. No arc goes backward across any other cut. Consequently the surviving SCC cuts are exactly the two immediately above 2i-2 and 2i-1 when f_i=1, so there are K=2R+1 components. Each component is an interval, and unions of components give the partition topology with 2^K opens. In this family the possible cut sets are unions of disjoint two-cut pairs and form a Boolean sublattice of the realizable reachability cut lattice. The partition topology ranges from discrete to indiscrete, including every such intermediate paired-cut profile. In the ordinary upper-set (one-sided reachability) topology the number of opens would instead be K+1; the indiscrete endpoint is the same.

If epsilon=0, R=0. If epsilon=1, R is binomial(m,1/2). Thus the exact mass of indiscrete boards is 1/2+2^(-m-1), and each nonempty named failed-petal set occurs with probability 2^(-m-1). The full count of K=2j+1, j>=1, among 2^(m+2) equally likely input assignments is 2 binom(m,j), and K=1 has count 2^(m+1)+2. In the infinite extension the unequal sector has infinitely many cuts almost surely, hence no infinite component almost surely; the exceptional all-petal-accepted rays have zero measure but remain in the limit set. Distinguish the topology of each physical board from the topology on the set of bit addresses.

## 2. Integral alternating chart: exact parity, rational nullity and persistent torsion

Put J_m=[[0,I_m],[-I_m,0]], J_1=[[0,1],[-1,0]]. Let C be the 2m-by-2 matrix whose columns are (f,0) and (0,-1_vector), and D=(1-epsilon)J_1. Construct the sparse alternating integer matrix

A = [[J_m,C],[-C^T,D]] direct-sum 0_epsilon.

It has order 2m+2+epsilon. Congruence by an integer unimodular block shear using J_m^{-1} reduces to J_m direct-sum (D+C^T J_m^{-1}C) direct-sum 0_epsilon = J_m direct-sum d J_1 direct-sum 0_epsilon, d=1-epsilon+R. Every entry of the original A is 0 or +/-1. The nullity over Q is epsilon+2*1[d=0], hence 0,1,3 with masses 1/2, 1/2-2^(-m-1), 2^(-m-1). Its exact mean is 1/2+2^(-m), and its rank parity is fair at every m. The original topology collapse probability's excess above 1/2 equals exactly half this nullity mean's excess. The pair of torsion factors on d>0 is (Z/d)^2; in particular the unequal sector simultaneously sees finite torsion when R>0 and the exceptional rational rank increment when R=0.

Over F_p the nullity is epsilon+2*1[p divides d] and its mean is 1/2+Pr[p divides Bin(m,1/2)]. The binomial residue law, by the finite Fourier filter, converges to 1/p at fixed p. Thus the rational limit 1/2 and the finite-p limit 1/2+1/p are different. This is an auxiliary sparse alternating incidence matrix, not the dense tournament signed adjacency (the latter's odd off-diagonal entries force maximum parity-compatible rank over Q).

Persistent torsion: for l=p^h, conditional on the unequal branch, Pr(l divides R, R>0) tends to 1/l at fixed l. Uniformly over m, however, its supremum is Theta(l^-1/2). Lower: m=2l, R=l gives binom(2l,l)/4^l asymptotic (pi*l)^-1/2. Upper: m<l gives zero; otherwise unimodality bounds the sum of the mass on a spacing-l grid by 1/l+2*max_j Pr(R=j). To see the bound, on each monotonic side of the mode, every grid point except the nearest point to the mode is bounded by the mean of the l masses between it and the nearer grid point; these intervals are disjoint. The two nearest points cost at most twice the peak. The binomial peak is O(m^-1/2), giving O(l^-1/2). Thus neither a fixed-depth limiting law nor the thinning rational exceptional locus automatically supplies a uniform p^-h valuation bound. The Haar alternating model has different hypotheses and can give sharper contractions; this deliberately structured chart is a counterexample to transferring those rates to arbitrary integral incidence charts.

## 3. Joint rooted-forest determinant and normalized topology count

For an arbitrary core graph G with r vertices, each edge e has its own retention p_e=1-2^(-m_e), and independently form F by retaining the edges. Define Z(G)=E[2^(b0(F)-r)] (Hardy's normalized open count). Give a retained edge weight w_e, and write L_F(w) for its weighted Laplacian. The matrix-forest identity

det(I+tL_F)=sum over forests W subset F of t^|W| * product_{e in W}w_e * product_{C component of W}|C|

follows by Cauchy-Binet on the incidence matrix: cycle-dependent columns give zero; for a tree the nonzero incidence minors are obtained by omitting exactly one row, with absolute determinant 1 by leaf elimination. Thus each rooted component contributes its number of root choices, including isolated vertices.

Conditioning on W subset F and contracting its edges now gives the joint theorem

E[2^(b0(F)-r) det(I+t L_F(w))] =
sum_{W forest} t^|W| (product_{e in W}p_e w_e) (product_{C component W}|C|) 2^-|W| Z(G/W).

Here G/W inherits the remaining independent retention probabilities (loops ignored, parallel edges retained as separate named edges). Indeed b0(F)=b0(F/W) and the number of contracted vertices is r-|W|. The same joint statistic also equals the average over binary core colorings c of

(product_{edges with unequal endpoints}(1-p_e)) det(I+tL_{equal-color edges}(p_e w_e)).

The probability product excludes all retained crossing edges, and multilinearity of the forest expansion averages each remaining independently. The ordinary mean determinant alone is simply det(I+tL_G(p_e w_e)), whereas the additional topology factor remembers contracted correlations. This supplements the independent edge-petal basis formula 2^M det(I+L_m/2): selecting one or two rows per petal uses doubled petals forming a rooted core forest, at most one doubled petal per edge, roots corresponding to the chosen core unit rows. It is a joint marked forest/reliability formula, not a theorem for arbitrary signed affine forms.

## Replay (JavaScript, exact finite-field ranks and literal reachability)

```js
function rk(A,p){A=A.map(x=>x.map(v=>((v%p)+p)%p));let r=0;for(let j=0;j<A.length;j++){let i=r;while(i<A.length&&!A[i][j])i++;if(i==A.length)continue;[A[i],A[r]]=[A[r],A[i]];let inv=1;while((A[r][j]*inv)%p!==1)inv++;for(let k=j;k<A.length;k++)A[r][k]=A[r][k]*inv%p;for(let i=0;i<A.length;i++)if(i!==r){let a=A[i][j];for(let k=j;k<A.length;k++)A[i][k]=(A[i][k]-a*A[r][k]+p*p)%p;}r++;}return r}
let checks=0;
for(let m=1;m<=7;m++)for(let mask=0;mask<1<<(m+2);mask++){
 let a=mask&1,b=(mask>>1)&1,e=a^b,f=Array.from({length:m},(_,i)=>e*(((mask>>(i+2))&1)^b)),k=f.reduce((a,b)=>a+b,0);
 let n=2*m+1,reach=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i<=j));for(let i=0;i<m;i++)if(!f[i]){reach[2*i][2*i+2]=false;reach[2*i+2][2*i]=true}
 for(let h=0;h<n;h++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)reach[i][j] ||= reach[i][h]&&reach[h][j];
 let K=0;for(let i=0;i<n;i++)if(!Array.from({length:i},(_,j)=>reach[i][j]&&reach[j][i]).some(Boolean))K++;
 if(K!==2*k+1)throw Error("SCC");
 let N=2*m+2+e,A=Array.from({length:N},()=>Array(N).fill(0));function put(i,j,x){A[i][j]=x;A[j][i]=-x}
 for(let i=0;i<m;i++){put(i,m+i,1);put(i,2*m,f[i]);put(m+i,2*m+1,-1)}put(2*m,2*m+1,1-e)
 for(const p of [2,3,5,7,11]){if(N-rk(A,p)!==e+((1-e+k)%p===0?2:0))throw Error("rank");checks++}
}
console.log(checks); // 5080
```

These three bridges distinguish literal finite topology, integral rank/Smith defect, and probabilistic joint forest data. None identifies the original Euler square-plus-prime problem or actual elliptic rank statistics with the model.

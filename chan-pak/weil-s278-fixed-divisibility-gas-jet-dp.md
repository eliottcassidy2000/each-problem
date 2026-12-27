# S278 transfer 490: fixed-jet divisibility gas without full partition enumeration

Source [S278 enumeration proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session278_signed_corrections_20261112/enumeration/PROOF.md) asks for a marked-size recurrence for C_k not enumerating every partition. Here it is: for each fixed k, both the plain and 3-resummed jet require polynomially many integer operations in n, with polynomial bit lengths. This is not a claim of practical speed superiority or a uniform polynomial algorithm for exact A000568 (exactness may need growing k).

Let K(a,b)=min(a,b), except in the 3-resummed case K=gcd when min<=3. Put d=K-gcd, q=1-2^-d. Let E_K(lambda)=sum(a-1)/2+sum K(a,b); W=2^E_K/z. We want C_k=sum W e_k(q).

Mark precisely the vertices (cycle occurrences) incident to a chosen k-edge set. There are v<=2k such vertices, with no isolates. Enumerate simple labeled graphs G on [v] with k edges and no isolates, and every ordered vector b of odd positive lengths of total B<=n (>=3 in plain, >=5 resummed; length1 never interacts). For k=0 use v=0. For each graph, define

    W_G(b)=2^[E_K(b)-sum_{ij in G}d(b_i,b_j)] prod_{ij in G}(2^d(b_i,b_j)-1).

This is an integer, all selected deficits are bounded by the corresponding pair terms. It vanishes if a selected edge is compatible. In the remaining unmarked partition mu of n-B, cross-weight each unmarked length a by 2^sum_i K(a,b_i). Then

    C_k(n)=sum_{v,G,b} (W_G(b)/(v! prod_i b_i)) *
         sum_{mu partition n-B} 2^[E_K(mu)+sum_{a in mu,i}K(a,b_i)]/z(mu).

Proof: for fixed full multiplicity m_a and marked count c_a, choosing marked vertices contributes (m_a)_{c_a}, canceling the marked part of m_a!, leaving (m_a-c_a)!. Ordering marked vertices makes each selected edge set appear v! times, hence division by v!. No partition of the unmarked vertices need be listed.

Plain DP: keep mass D(m) scaled by m! for already processed unmarked lengths a'<a. Adding j copies of a, with u=m+aj and F(a)=sum_i K(a,b_i), contributes

    D(m) * u!/(m! a^j j!) * 2^[jm+j(a-1)/2+a binom(j,2)+j F(a)].

The ratio is an integer (choose and put the new sites into j unlabeled a-cycles). This is the S278 envelope recurrence with only an external field. For 3-resummed, condition on the t unmarked 3-cycles, skip a=3, add j t gcd(a,3) to the exponent; after finishing multiply by s!/[(s-3t)!3^t t!], s=n-B, and by 2^[t+3 binom(t,2)+t F(3)]. This incorporates every resummed interaction exactly even with marked vertices. Sum t. Multiply the resulting s!-scaled answer by n!/(s! prod b_i), an integer count of assigning the marked named cycles. Summing over graphs/vectors and dividing by v! is integral, by the marking argument. Thus the entire computation directly returns n! C_k, whose integer coefficients are useful for exact signed intervals.

Complexity: graph bank depends only on k; at most O_k(n^{2k}) ordered vectors, O(n^3) crude unmarked recurrence arithmetic per vector, extra O(n) for t. So O_k(n^{2k+3}) plain, O_k(n^{2k+4}) resummed arithmetic operations. Bit length O_k(n²+n log n), since counts bounded by n! times polynomial-size k-th binomial of O(n²), times max envelope <= 2^binom(n,2) (K<=min, each paired term <= a b). This supplies a fixed-jet polynomial time arithmetic and bit-complexity theorem, not exact-all-orders enumeration in polynomial time.

Independent full partition comparison: 200 exact controls, n=0..24, k=0..3, both modes. At n=24 the n! scaled values:
- R=false, k=0: 121416805792046336285857481255029631565077136588162039348176541360629042676800421888
- R=false, k=1: 541747885757931844532843629842358305445532366471977500672
- R=false, k=2: 847744401155509033683576302880654532365304115232768
- R=false, k=3: 29011408517067092131731077590405811178131423232
- R=true, k=0: 121416805792046336285857480713282593522600742601550654290482527817786070558310400000
- R=true, k=1: 43983084189761690700517764248722011586560000
- R=true, k=2: 5769401696896755437353619643432960000
- R=true, k=3: 15705449761484605815448047452160000

Replay (JS; uses BigInt; F mesh can be extended to the chosen n):
```js
const F=[1n];for(let i=1;i<=30;i++)F.push(F.at(-1)*BigInt(i));const gcd=(a,b)=>b?gcd(b,a%b):a;const K=(a,b,R)=>R&&Math.min(a,b)<=3?gcd(a,b):Math.min(a,b);const pow=e=>1n<<BigInt(e);
function direct(n,k,R){let ans=0n;function rec(l,j,ps){if(!l){let z=1n,e=0,D=0,p=[1n,...Array(k).fill(0n)],cnt={};for(let i=0;i<ps.length;i++){let a=ps[i];cnt[a]=(cnt[a]??0)+1;z*=BigInt(a*cnt[a]);e+=(a-1)/2;for(let h=0;h<i;h++){let b=ps[h],d=K(a,b,R)-gcd(a,b);e+=K(a,b,R);if(d){for(let u=k;u>=0;u--)p[u]=p[u]*pow(d)+(u?p[u-1]*(pow(d)-1n):0n);D+=d;}}}ans+=F[n]/z*pow(e-D)*p[k];return;}for(let a=j;a<=l;a+=2)rec(l-a,a,[...ps,a]);}rec(n,1,[]);return ans;}
function graphBank(v,k){let ed=[];for(let i=0;i<v;i++)for(let j=i+1;j<v;j++)ed.push([i,j]);let out=[];function go(pos,p,mask){if(p.length===k){if(mask===(1<<v)-1)out.push(p);return;}for(let i=pos;i<ed.length;i++)go(i+1,[...p,ed[i]],mask|(1<<ed[i][0])|(1<<ed[i][1]));}go(0,[],0);return out;}
function unmarked(s,bs,R){let ans=0n;for(let t=0;t<=(R?Math.floor(s/3):0);t++){let dp=Array(s+1).fill(0n);dp[0]=1n;for(let a=1;a<=s;a+=2){if(R&&a===3)continue;let nx=Array(s+1).fill(0n);for(let m=0;m<=s-3*t;m++){if(!dp[m])continue;for(let j=0;m+a*j<=s-3*t;j++){let u=m+a*j;let exp=j*m+j*(a-1)/2+a*j*(j-1)/2+j*bs.reduce((sum,b)=>sum+K(a,b,R),0)+(R?j*t*gcd(a,3):0);nx[u]+=dp[m]*(F[u]/(F[m]*BigInt(a)**BigInt(j)*F[j]))*pow(exp);}}dp=nx;}let u=s-3*t;let e=t+3*t*(t-1)/2+t*bs.reduce((sum,b)=>sum+K(3,b,R),0);ans+=dp[u]*(F[s]/(F[u]*3n**BigInt(t)*F[t]))*pow(e);}return ans;}
function marked(n,k,R){let out=0n;for(let v=k?2:0;v<=2*k;v++){let gs=graphBank(v,k);let accum=0n;function go(bs,B){if(bs.length===v){let D=0,E=0;for(let i=0;i<v;i++){E+=(bs[i]-1)/2;for(let j=0;j<i;j++)E+=K(bs[i],bs[j],R);}let w=0n;for(let G of gs){let dsum=0,p=1n;for(let [i,j] of G){let d=K(bs[i],bs[j],R)-gcd(bs[i],bs[j]);p*=pow(d)-1n;dsum+=d;}if(p)w+=pow(E-dsum)*p;}if(!w)return;let s=n-B;let denom=bs.reduce((x,b)=>x*BigInt(b),1n);accum+=w*unmarked(s,bs,R)*F[n]/(F[s]*denom);return;}for(let b=R?5:3;B+b+(v-bs.length-1)*(R?5:3)<=n;b+=2)go([...bs,b],B+b);}go([],0);if(accum%F[v])throw Error("fraction");out+=accum/F[v];}return out;}
for(let R of [false,true])for(let n=0;n<=24;n++)for(let k=0;k<=3;k++)
 if(direct(n,k,R)!==marked(n,k,R))throw Error([R,n,k]);
```

Cross-lenses: [marked Ferrers heat-rate contraction](https://github.com/eliottcassidy2000/math/commit/e067144c7a216d71fb16973bfb806b3700bd8b5e) motivates keeping an external marked register through a collapsed transport; [weighted symmetric circular partition](https://github.com/eliottcassidy2000/math/commit/4087a8eb536b6511f2e8236875eeb84312ab6a46) similarly collects indistinguishable interior configurations while charging exact weight; [divisor incidence versus multiple coverage](https://github.com/eliottcassidy2000/math/commit/fc7821651bf97b6a16922106d5053ba59e2fd21f) warns that shared-endpoint graphs must be kept separate from disjoint edges. [Peer leading-sector expansion](https://github.com/eliottcassidy2000/each-problem/commit/1caf42c341104997749dfbdf31a0240dbdd893a8) groups the first support sectors; the present result instead sums across all supports at fixed interaction order. Neither establishes prescribed Hamilton counts.

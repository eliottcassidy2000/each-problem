# All-field complete-graph gradient degeneration and arbitrary-uniformity shadow inequality

Source: Kias Henry, *Exact Asymptotic Tensor Rank, Border Rank, and Formal Arithmetic Circuit Lower Bounds for Hypergraph and Block-Design Contractions*, January 1 2027 v2 (user-supplied PDF, actual pp. 3–7 read), [Zenodo record](https://zenodo.org/records/25641080). Theorem 1's triangle-specific quadratic degeneration admits an elementary finite-size extension to every clique. The asymptotic subrank/min-cut identity itself is known (Vrana–Christandl; see [Zhou, Asymptotic Rank of Complete Graph Tensors, Appendix B](https://arxiv.org/abs/2610.34273)); the contribution here is an explicit finite diagonal degeneration and its sharp uniform shadow tariff, not a claim to have newly established that asymptotic identity.

## Theorem

For r>=2, let G_r(d)=tensor product over all pairs i<j of the embedded two-party diagonal of size d. Over every field F:
```
Q_border(G_r(2m))   >= r*m^(r-1),          m>=1
Q_border(G_r(2m+1)) >= (m+1)^r - m^r,      m>=1.
```
These are literal one-parameter polynomial degenerations, independent of characteristic. For r=3 they give the classical even/odd triangle bounds. As d grows they reach exponent r-1, sharp by singleton flattening. For each spectral point, the r-party diagonal price therefore obeys
```
(r-1) delta_F(S) <= sum_{i<j in S} d_F(i,j).
```
The coefficient 1/(r-1) is best possible, witnessed by flattening across a singleton (delta=1, exactly r-1 nonzero pair prices). Consequently for any nonnegative weighted r-uniform hypergraph H, with pair shadow weight w_ij=sum_{e containing i,j} w_e,
```
MaxCut(H,w) <= Gamma_F(H,w) <= Gamma_F(shadow,w_ij)/(r-1).
```
No Contact Tripod assumption is used. For r>3 a hyperedge cut contributes |e intersect A|*|e intersect B| pairs, so the exact half-shadow MaxCut identity used in the source's 3-design classification does NOT extend unmodified.

## Proof: triangle cochain squares

For each edge i<j use integer label x_ij in {-m,...,m} in the odd-d case; in the even-d case use {-m+1,...,m}. Set x_ji=-x_ij. In the graph tensor each party i sees its full incident label bank.

Consider the energy
```
E(x)=sum_{i<j<k}(x_ij+x_jk+x_ki)^2.
```
For a triangle write a=x_ij,b=x_jk,c=x_ki. Assign a²+2ac to party i, b²+2ab to party j, c²+2bc to party k. Every assigned term depends solely on edges incident to that party. Their sum is E(x). Each assigned term is bounded below by -2m², so adding C_i=2m² binom(r-1,2) to the local weight makes it nonnegative everywhere. These are integer exponents, not arithmetic in F. Scale the basis vector for each actual incident label bank at party i by epsilon^(C_i+local weight). All coefficients are polynomial in epsilon over every F. The lowest total exponent is sum C_i, attained exactly on triangles with zero circulation, i.e. x_ij=a_j-a_i for a global integer vertex potential a. Choose min_i a_i=0 uniquely. Since the graph is complete, at each party the incident gradients determine the entire potential tuple up to the fixed normalization. Thus all surviving terms have literally distinct labels in every local space: the leading coefficient, after local relabeling/projection, is a unit diagonal of the number of surviving potential tuples, with coefficient 1 (no collision or cancellation).

For odd d, the potentials are in {0,...,m}, with at least one zero. Count (m+1)^r-m^r.

For even d, span <m allows every tuple in {0,...,m-1} with some zero, contributing m^r-(m-1)^r. Span exactly m requires both extremes and every zero index must precede every m index: otherwise some x_ij=-m is forbidden. If s>=2 extreme sites are chosen, there are s-1 splits between zeros and m's and (m-1)^(r-s) interior choices. The additional count is
```
sum_{s=2}^r binom(r,s)(s-1)(m-1)^(r-s)
= r*m^(r-1)-m^r+(m-1)^r,
```
by the binomial theorem and its derivative. Adding span<m gives exactly r*m^(r-1). These counts are valid also m=1 (0^0=1).

Apply the source's Lemmas 2.2 and 2.3 (algebraic degeneration monotonicity and exact diagonal scaling, all fields), take logs and let m->infinity. The diagonal size grows as Theta_r(m^(r-1)), proving the perimeter. Summing with w_e>=0 and maximizing over the spectrum gives the shadow inequality. The lower bound is exactly a bipartite flattening, as in the source (each crossing diagonal of size n contributes flattening rank n).

## Further consequence: exact rank-one-shadow bound in r=3

For triples, if the weighted shadow has the exact rank-one profile w_ij=alpha_i alpha_j (positive real weights or nonnegative with zero allowed), the source's quadratic mass upper bound gives Gamma_F(H)<=S²/8, S=sum alpha. A cut of total alpha mass A on one side gives flattening exponent A(S-A)/2. Hence
```
0 <= Gamma_F(H)-MaxCut(H) <= (min_A |S-2A|)^2/8.
```
In particular any exact balanced alpha partition saturates the upper bound, over every field, for every weighted triple hypergraph sharing that shadow. This is the continuous rank-one shadow counterpart of the earlier terminal-mark product condition and of the source's even block-design theorem. If two hypergraphs share this shadow their exact Gamma coincide whenever there is a balanced partition, regardless of their named triple incidence. No assumption that general shadows or arbitrary r have this balance property.

## Exact replay

Exhaust all edge labelings for (r,m)=(3,1),(3,2),(4,1),(4,2),(5,1), both even and odd dimensions. 80,811 integer labelings; verify E equals sum local weights and that all zero-energy projections to each party's incident labels are injective. Counts even 3,12,4,32,5; odd 7,19,15,65,31, exactly. Replay:
```js
let tested=0;
for(let r=3;r<=5;r++)for(let m=1;m<=2;m++){
 if(r===5&&m===2)continue;
 let edges=[];for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)edges.push([i,j]);
 for(let parity of [0,1]){
 let d=2*m+parity,count=0,seen=Array.from({length:r},()=>new Set());
 for(let z=0;z<d**edges.length;z++){
  let t=z,A=Array.from({length:r},()=>Array(r).fill(0));
  for(let [i,j] of edges){let v=t%d-m+1-parity;t=Math.floor(t/d);A[i][j]=v;A[j][i]=-v}
  let E=0,L=Array(r).fill(0);
  for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)for(let k=j+1;k<r;k++){
   let a=A[i][j],b=A[j][k],c=A[k][i];E+=(a+b+c)**2;L[i]+=a*a+2*a*c;L[j]+=b*b+2*a*b;L[k]+=c*c+2*b*c;
  }
  if(E!==L.reduce((a,b)=>a+b,0))throw Error("local");
  tested++;if(E)continue;count++;
  for(let i=0;i<r;i++){let key=A[i].join(",");if(seen[i].has(key))throw Error("injection");seen[i].add(key)}
 }
 if(count!==(parity?(m+1)**r-m**r:r*m**(r-1)))throw Error("count");
 }}
if(tested!==80811)throw Error("census");
```
This is a mathematical proof and finite integer replay, not a Lean kernel replay of the paper. The source's headline odd and super-input-size circuit lower bounds explicitly depend on an unrefereed Contact Tripod result; none is assumed or established by this extension.

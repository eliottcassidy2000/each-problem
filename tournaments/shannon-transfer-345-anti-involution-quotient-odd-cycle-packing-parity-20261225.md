# Transfer 345 (KPS S18c): canonical half-order tournament reads all odd-pack parity

[Archived S18c](https://github.com/eliottcassidy2000/math/commit/0481e8ca7bc8f44f3e8899a18d441435ab1ee21d) sought the self-converse maximizer mechanism through paired odd cycles. The pairing has an exact quotient, stronger than merely even-order H ≡1 mod4. This is a parity identity for the **whole odd-cycle packing polynomial**, not a maximization theorem.

## The literal half-order tournament

A self-converse tournament T has an involutory anti-automorphism σ, since anti-automorphisms together with automorphisms form a group of even order and Aut(T) is odd (an automorphism involution would swap endpoints of one oriented arc). Thus the involution is an anti-automorphism. σ fixes at most one vertex. Write its paired orbits as i+,i−. For each pair of orbits i,j, the matrix of allowed edges i→j in the two sign coordinates is
```
M_ij = [[a,b],[1−b,1−a]], a,b ∈{0,1}.
```
If a=b it is a row-selection matrix: **one source sign is forced**, target free. Otherwise it is column-selection: **one target sign forced**, source free. Against the direction j→i the situation reverses. Hence define a tournament Q on the paired orbits by i→j iff M_ij fixes the source sign. This is a literal half-order tournament, not a weighted contraction. Flipping sign labels in a pair leaves the orientation of Q invariant.

Q's isomorphism class is independent of the chosen anti-involution. Indeed two such involutions α,β have g=βα an automorphism of odd order m. Since αgα=g^(-1), conjugate α by g^((m+1)/2) to obtain β. Also every Q occurs by choosing the edge matrices' type according to Q and then arbitrary forced-sign bits and pair arc directions.

## Even-order parity theorem

Let P_T(z) count vertex-disjoint odd directed cycle packs, each cycle weight z. The anti-involution maps a directed cycle to the reverse of its image under σ. Nonfixed packs cancel in pairs mod2. An odd cycle invariant under this operation must contain a fixed vertex, because the corresponding reflection on an odd polygon fixes one vertex. At even order no such fixed vertex exists, so fixed packs are paired cycles C,σ(C)^reverse.

In a disjoint pair, C uses at most one site per paired orbit. On a named cyclic order of k distinct orbit labels the lift signs are constrained independently by the edge matrices: each edge fixes exactly one sign, either its tail or its head. The number of lifts is zero if conflicting, otherwise 2^(number unconstrained). Its parity is one precisely when all k signs are fixed once. That is exactly when the entire cyclic order is made of source-fixing edges, or entirely of target-fixing edges. Indeed a tail followed by a head leaves their common vertex uncovered; a cyclic sequence avoiding that transition must be constant. Opposite cyclic orientations exchange the two cases and give the same paired cycle. Thus each directed odd cycle of Q gives one paired object mod2; every other order gives zero. Products on disjoint orbit supports yield
```
P_T(z) ≡ P_Q(z²)  (mod 2),   |T| even.
```
In particular for any k the even coefficient α_(2k)(T) mod2 is α_k(Q) mod2, and every odd coefficient of T is even. Every Q is realizable, so the set of possible parity pack polynomials at even self-converse order 2m is exactly the doubled-variable image of order-m tournament pack polynomials. When Q is itself an even self-converse tournament the read recursively doubles again. This provides an exact recursive symmetry detector, not a formula for the integer H or A000568 itself.

## Odd-order parity theorem: just a rooted triangle mark

When there is one σ-fixed root r, let E be the set of paired orbits i for which {r,i+,i−} forms a directed triangle. For each U⊆V(Q), U≠empty, let h_E(U) count directed spanning paths of Q[U] whose first orbit lies in E. Then
```
P_T(z) ≡ P_Q(z²)
      + z Σ_(∅≠U⊆V(Q)) h_E(U) P_(Q−U)(z²)  (mod 2).
```
A fixed pack either uses no individually fixed cycle (the previous proof), or has exactly one odd cycle fixed by σ/reversal through r. Write its first half as r→x₁→...→x_k→σ(x_k); the remaining half is forced. The chosen orbit sequence is distinct and uses one site per pair. First and last signs are constrained by the root edge and within-pair edge. Interior constraints must leave no orbit sign unconstrained to count oddly. That means the sequence of edge types is head-fixing followed by tail-fixing, with a single pivot where two constraints meet (possibly at an endpoint).

When the pivot is interior, interchange the two arms: the head-prefix reverses into a tail-suffix and vice versa. The compatibility condition at the pivot is that its two outgoing Q-arc labels prescribe opposite physical signs (one is complemented in the reverse prefix); that condition is invariant under the arm swap. The two distinct orders cancel mod2. At an endpoint, the remaining cases correspond to an actual directed spanning path of Q on its support, oriented away from the pivot. Its all-tail and reversed all-head lifts have combined parity one precisely when the root-edge sign and the within-pair sign at the initial orbit agree, regardless of the edge-label sign of the first path arc. That agreement is exactly the cyclic-triangle flag E. For a path of one orbit this is simply the root triangle itself. Multiply by the disjoint paired pack on the complement to obtain the displayed formula.

Consequently in both parities the residue polynomial forgets every forced-sign bit beyond Q and, at odd order, E. The full integer packing polynomial can retain those bits. This is a marked recursion, not a generic identification of tournaments with quotient graphs.

## Reproducible checks

Exhaust all 4,694 paired anti-involution models for m≤3 (even and odd orders) and sample 2,000 models m=4: 6,694 comparisons of entire mod-2 polynomials all pass. Replays use smallest vertex first to count each cycle once, then a vertex-subset packing DP. The following generator checks the formula independently on the full tournament:
```js
function pack(A){let n=A.length,N=1<<n,C=new Uint8Array(N),P=Array.from({length:N},()=>new Uint8Array(Math.floor(n/3)+1));P[0][0]=1;
 for(let s=1;s<N;s++){let l=0;while(!(s>>l&1))l++;let k=s.toString(2).replace(/0/g,"").length;if(k<3||k%2===0)continue;function f(rem,last){if(!rem)return A[last][l];let z=0;for(let i=l+1;i<n;i++)if(rem>>i&1&&A[last][i])z^=f(rem^(1<<i),i);return z}C[s]=f(s^(1<<l),l)}
 for(let s=1;s<N;s++){let v=s&-s;P[s].set(P[s^v]);for(let u=s;u;u=(u-1)&s)if((u&v)&&C[u])for(let j=1;j<P[s].length;j++)P[s][j]^=P[s^u][j-1]}return P}
function make(m,mask,odd){let n=2*m+odd,A=Array.from({length:n},()=>Array(n).fill(0)),Q=Array.from({length:m},()=>Array(m).fill(0)),E=[],k=0;
 function arc(i,j,b){A[i][j]=b;A[j][i]=1-b}let p=[];for(let i=0;i<m;i++){p[i]=mask>>k++&1;arc(2*i,2*i+1,p[i])}
 for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){let a=mask>>k++&1,b=mask>>k++&1;arc(2*i,2*j,a);arc(2*i,2*j+1,b);arc(2*i+1,2*j,1-b);arc(2*i+1,2*j+1,1-a);Q[i][j]=+(a===b);Q[j][i]=1-Q[i][j]}
 if(odd)for(let i=0;i<m;i++){let r=mask>>k++&1;arc(2*m,2*i,r);arc(2*m,2*i+1,1-r);E[i]=+(r===p[i])}return{A,Q,E}}
for(let m=1;m<=4;m++)for(let odd=0;odd<2;odd++){
 let cases=m<=3?2**(m*m+m*odd):1000,N=1<<m;
 for(let i=0;i<cases;i++){let x=make(m,m<=3?i:Math.floor(Math.random()*2**(m*m+m*odd)),odd),P=pack(x.A).at(-1),p=pack(x.Q),pred=new Uint8Array(P.length);
  for(let j=0;2*j<pred.length;j++)pred[2*j]=p[N-1][j]??0;
  if(odd)for(let U=1;U<N;U++){function f(rem,last){if(!rem)return 1;let z=0;for(let i=0;i<m;i++)if(rem>>i&1&&x.Q[last][i])z^=f(rem^(1<<i),i);return z}
   let c=0;for(let i=0;i<m;i++)if(U>>i&1&&x.E[i])c^=f(U^(1<<i),i);if(c)for(let j=0;2*j+1<pred.length;j++)pred[2*j+1]^=p[(N-1)^U][j]??0}
  if(P.some((a,j)=>a!==pred[j]))throw Error("parity");
 }
}
```
Three archive lenses: [S18g empty pack +1](https://github.com/eliottcassidy2000/math/commit/5ceb7ff8d2d9b44b9e7131cff88b3aa94fcbcc88), [June S16 dyadic-1 tower and named clamping bits](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1164-from-kind-pasteur-2026-06-19-kps-s16-the-dyadic-1-tower-1.md), and [S302 independent covering routes' common witness](https://github.com/eliottcassidy2000/math/commit/d501b9933590188e919f39df69e0a4c328565148) (historical restricted reduction only). Here the empty term survives, dyadic variable doubling marks free paired cycles, and the orbit-level read reunites paired cycles and rooted paths. [Cauchy's local Cayley additive-coordinate split](https://github.com/eliottcassidy2000/each-problem/commit/ae3c9a29e7dbb941534d2fe54520e574038ff3dc) is another literal mod2 reduction with information loss in characteristic zero; no global shtuka construction follows.

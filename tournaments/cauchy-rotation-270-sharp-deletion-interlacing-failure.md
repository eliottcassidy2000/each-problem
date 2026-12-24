# Rotation 270 — March 6 S17: sharp first failure of vertex-deletion interlacing, even for strong tournaments and triangle-only packing

Historical [S17/T084](https://github.com/eliottcassidy2000/math/blob/e56216e83001e34a02461adf54a165acbd7be917/00-navigation/SESSION-LOG.md) proposes interlacing under deletion from 0/1324 observed failures, as a route to all-order real roots. The all-order proposal is FALSE already at order seven, strictly before the full-polynomial nonreal-root threshold nine. The same explicit strong board refutes the triangle-only version too.

**Sharp theorem.** For every tournament on at most six vertices, deletion of one host vertex interlaces the full odd-cycle packing polynomial, and likewise the triangle-only polynomial. There is a strong order-seven tournament T and vertex v for which both polys are individually real-rooted with simple roots but the deletion roots lie strictly between the original two roots, so neither pair interlaces. Padding gives failures at every order >=7 (not necessarily strong after padding).

Proof for n<=6: write Q(z) for the deletion independence polynomial, P for original. All cycles containing v form a clique in the conflict graph, so a packing contains at most one removed cycle. At n<=5 degree<=1, hence trivial interlacing. At n6 deletion polynomial has degree<=1, original degree<=2. If Q is constant, no pair of disjoint cycles can exist in T (at least one would avoid v), so P has degree<=1. Otherwise Q=1+cz, P=1+az+bz². If b>0, every counted pair consists of one removed and one surviving cycle, hence b<=c(a−c), giving c² P(−1/c)=c²−ac+b<=0. Since P has positive quadratic leading coefficient, its two roots are real with the deletion root between them. The proof is unchanged for triangle-only restriction.

For n7 use zero-based row matrix
0111011
0000001
0101110
0100000
1101010
0101001
0011100
(mask 1326135 in lexicographic edge order, bit1 lower-index vertex beats higher).
Delete vertex5. Actual full packing polynomials are P=1+19z+z² and Q=1+9z+z². Triangle-only polynomials are P3=1+7z+z² and Q3=1+5z+z². All four discriminants are strictly positive. In each case P−Q is a positive multiple of z. At both negative roots of Q, the value of P is strictly negative; hence both Q roots are strictly internal to P's root interval. Thus no interlacing despite individual real-rootedness. Actual reachability check confirms strong T. Add ordinal singleton vertices to extend to any larger order while preserving the same two polynomials and the same marked deletion.

## Exact quadratic gate

Suppose P,Q of degree2, Q=1+cz+dz² and P=Q+z(u+vz) where u=number of removed cycles, v=number of newly missing disjoint pairs (only one removed cycle per pair). For u>0, v>=0, if both polys have distinct real roots (positive coefficients), interlacing holds iff v>0 and
v²−cuv+du²<=0.
Indeed P at a Q root is z(u+vz), and both Q roots are negative. Opposite signs (allowing equality) exactly mean the zero −u/v is within Q's root interval; evaluate Q at −u/v. For v=0 both signs are negative, giving nesting. If u=0 then P=Q and weak interlacing trivially holds. This gate shows the missing mechanism in the empirical induction: the removed cycle has to come with sufficiently balanced compatible pair mass. Even a clique removal can fail the condition, even when Ω itself is claw-free (order7). It does not refute real-rootedness itself.

Independent full odd witness mask528621, delete1, P=1+21z+4z², Q=1+10z+2z², u11,v2 gives gate value26>0; this has v>0 and also strictly nested roots. Exact integer enumeration of all 32,768 labeled six-vertex boards in the replay found no failure, as the proof predicts. Fixed-seed search on order7 recovers that witness:
```js
function get(n,mask){let A=Array.from({length:n},()=>Array(n).fill(0));let e=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=mask>>e++&1;A[j][i]=1-A[i][j]}let N=1<<n,C=Array(N).fill(0);function f(a,b,s,k){if(k>=3&&k%2&&A[b][a])C[s]++;for(let j=a+1;j<n;j++)if(!(s>>j&1)&&A[b][j])f(a,j,s|1<<j,k+1)}for(let a=0;a<n;a++)f(a,a,1<<a,1);function p(W){let a=0,b=0;for(let s=W;s;s=(s-1)&W)if(C[s]){a+=C[s];for(let t=W^s;t;t=(t-1)&(W^s))if(t<s&&C[t])b+=C[s]*C[t];}return [a,b];}return {A,P:p(N-1),Q:Array.from({length:n},(_,i)=>p(N-1^(1<<i)))}}
function test(n,mask){let z=get(n,mask),[a,b]=z.P;for(let i=0;i<n;i++){let [c,d]=z.Q[i];if(b&&d){let u=a-c,v=b-d;if(u&&(!v||v*v-c*u*v+d*u*u>0))return {n,mask,i,P:z.P,Q:z.Q[i],u,v,cert:v*v-c*u*v+d*u*u,A:z.A.map(r=>r.join(""))};}else if(b&&c&&!d&&c*c-a*c+b>0)return {n,mask,i,P:z.P,Q:z.Q[i],A:z.A.map(r=>r.join(""))};}return null;}let seed=4422;function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}for(let m=0;m<1<<15;m++){let z=test(6,m);if(z)return z;}for(let n=7;n<=8;n++)for(let i=0;i<50000;i++){let z=test(n,rnd()&((1<<(n*(n-1)/2))-1));if(z)return z;}return null;
```
To reproduce the shared full/triangle-only counterexample use the get routine with mask1326135, and for triangle-only change cycle-closing condition from k>=3 && k%2 to k===3. Independent direct cycle enumeration gave the four coefficient lists above.

Three archive roots S17 T084 interlacing conjecture, [S14 full nonreal-root/LC obstruction](https://github.com/eliottcassidy2000/each-problem/commit/cb7c3121ada7b6510b6e8bc41f0987748efafb9c), [S6 interval real-root asymptotics](https://github.com/eliottcassidy2000/each-problem/commit/4d7c4a8a5c0722162bfc3afc64367bb9f16c2f24). Peer [Gauss's discrete root-bank optimality](https://github.com/eliottcassidy2000/each-problem/commit/07df1a665e0cf7177822a2bd4f8a13b183d5ccb2) and [S268 ranked-zeta support packing](https://github.com/eliottcassidy2000/each-problem/commit/ccc120f6c7c4d025a95debfafb1064cb3d5dd8eb) suggest replacing a generic interlacing premise by a conditional compatibility register. No all-order triangle-only root theorem is claimed; this is a refutation of the deletion-induction mechanism itself.

# First shrink: a terminal-ladder union charge with an exact strict upper constant

2026-12-24. Ordinary shortcut inverse Collatz on Haar Z_3, not a fixed positive integer. Builds on [the count renewal constant](https://github.com/eliottcassidy2000/each-problem/commit/d0865f4b86e752507f751c8ef424939174169aaa), [Boole's joint marked ladder law](https://github.com/eliottcassidy2000/each-problem/commit/795f68b7a32bba22b082c12f4d10a84b95d24cf1) and [Ramanujan's pair localization](https://github.com/eliottcassidy2000/math/blob/ff29da739f5eb9695ceb2d2855fb236645dd0dfc/research/ramanujan-collatz-first-shrink-palm-local-overlap-exponential-tail.md).

**Theorem.** For the number N_R of legal inverse words first crossing multiplicative shrink R, the count constant is approximately .70140133. The existence probability satisfies
```
limsup_(R→∞) R² Pr(N_R>0) < .675239001 < .676.
```
This charges only collisions between terminal ladder blocks sharing the preceding named inverse word. No cross-prefix independence is used. In particular, the expected-count constant cannot equal an eventual existence constant.

## Proof
Write E(y)=2y, O(y)=(2y−1)/3. A word of h steps and J odd moves has shrink s=3^J/2^h, intercept numerator C (update C→2C on E, C→2C+3^J on O), and legal cylinder 2^h y=C mod 3^J. Its measure is 3^-J; conditional on legality, its endpoint is Haar. Under the tilted iid law with P(O)=3/4, that word's probability is 3^-J s².

Use strict ascending ladder blocks of the log-shrink walk. A block has every proper prefix shrink <=1 and final s>1, hence H=log s is in (0,b], b=log(3/2). All blocks are finite almost surely under the positive-drift tilted law. As in the previous renewal proof H is nonarithmetic. Let U be its renewal measure (including height 0).

Every first crossing of r=log R ends on a strict ladder record. Group the legal words by their literal prefix ending at the immediately preceding record of height z<r, including the empty prefix. In each group the final block crosses residual u=r−z in (0,b]. Define
```
m(u) = sum of 3^-J over strict ladder blocks with H>=u;
v(u) = Haar measure of union of their legal cylinders.
```
For a given prefix, its group size expectation is 3^-Jprefix times m(u), and its nonempty probability is 3^-Jprefix times v(u), because conditional on prefix legality the endpoint is Haar. For each target, the total count minus the indicator of any certificate is at least the sum of the count-minus-nonempty indicators in the individual groups. Thus if g_K(u)=m_K(u)−v_K(u) is the deficit using only terminal blocks of length <=K (monotonicity of count-minus-union under adding sets),
```
R²(E N_R − Pr(N_R>0))
 >= integral_(r-b <= z < r) exp(2(r-z)) g_K(r-z) U(dz).
```
This uses the exact word tilt for preceding records, not independence between groups. The integrand in residual coordinates has compact finite piecewise-continuous support; the nonarithmetic renewal theorem gives limit I_K/EH, where I_K=integral_0^b exp(2u)g_K(u)du. Boundary atoms do not affect the limit (Blackwell's theorem by enclosing them in arbitrarily short intervals).

The known count limit is (1−E exp(−2H))/(2 EH). Therefore
```
limsup R² Pr(N_R>0) <= [1−E exp(−2H)−2 I_K]/(2 EH).
```

## Exact rational computation
The legal cylinders are nested or disjoint, encoded by the low-to-high ternary digits of C*2^-h mod 3^J. Sort the ladder blocks by descending s, inserting each cylinder into a ternary trie. At a cutoff between adjacent shrink values a>b, the count and union masses are constant, giving integral contribution (a²−b²)/2 times their difference. All values are rational; no log or floating cutoff is needed. For K=24 there are 14,764 blocks, maximum J=14, and
```
I_24 = 24246552986523255008 / 2692572175765579235328
     = .009004977918420786...
```
Other exact census rows (K, block count, I_K approx):
12, 41, .007129475031479014
16, 154, .007961831077205023
20, 3331, .008750973247027933
24, 14764, .009004977918420786.

For example, EEOEOOOOO (h=9,J=6,C=697) and EEEEOOOOOOO (h=11,J=7,C=2059) are strict ladder blocks. Their legal target residues are both 410 (mod 729 and 2187 respectively). When the residual threshold is in (1,2187/2048], a legal longer block guarantees a legal shorter one. This particular local score is strictly positive; the trie sums all such contained cylinders without paying any intersection twice.

Certified lower bounds from the tilted first-record DP to h=512 are EH >= .344196279752 and E exp(-2H) >= .517160543189. The former uses six positive terms of log(s)=2 sum_(i>=0)((s−1)/(s+1))^(2i+1)/(2i+1), floored individually on a 10^-12 grid. The latter floors 1/s² on the same grid. Missing mass is nonnegative. Substitution gives an upper bound <.675239001, using only positive lower bounds and an exact rational deficit. This is a strict upper bound, not a reported estimate of the unknown limit.

## Reproducible JS (all counts and integration exact)
```js
const K=24, a=[];
function dfs(h,j,c){
  if(3**j>2**h){
    let m=3**j, r=c;
    for(let i=0;i<h;i++){if(r%2)r+=m;r/=2}
    a.push({h,j,r:r%m,s:3**j/2**h}); return;
  }
  if(h===K)return;
  dfs(h+1,j,2*c); dfs(h+1,j+1,2*c+3**j);
}
dfs(0,0,0); // all Number integers here are exact, as are dyadic s
a.sort((x,y)=>y.s-x.s);
const J=Math.max(...a.map(x=>x.j)), den=3n**BigInt(J), D=2n**BigInt(2*K);
let total=0n, union=0n, integ=0n, prev=null, root={kids:[]};
function add(t,r,j,d){
  if(t.full)return 0n;
  if(d===j){
    const w=3n**BigInt(J-d), delta=w-(t.w||0n);
    t.full=true;t.kids=[];t.w=w;return delta;
  }
  const k=r%3;t.kids[k]??={kids:[]};
  const delta=add(t.kids[k],Math.floor(r/3),j,d+1);
  t.w=(t.w||0n)+delta;return delta;
}
for(const x of a){
  const q=3n**BigInt(2*x.j)*2n**BigInt(2*(K-x.h));
  if(prev!==null&&prev>q)integ+=(prev-q)*(total-union);
  prev=q;total+=3n**BigInt(J-x.j);union+=add(root,x.r,x.j,0);
}
integ+=(prev-D)*(total-union);
const ID=2n*D*den;
if(a.length!==14764||integ!==24246552986523255008n||ID!==2692572175765579235328n)throw Error("trie check");
const HMAX=512, scale=10n**12n, d4=4n**BigInt(HMAX);
let m=[1n], H=0n,Q=0n, p3=[1n];
for(let i=1;i<=HMAX;i++)p3[i]=3n*p3[i-1];
for(let h=1;h<=HMAX;h++){
  let v=Array(h+1).fill(0n);
  for(let j=0;j<m.length;j++){v[j]+=m[j];v[j+1]+=3n*m[j]}
  const p2=2n**BigInt(h), p4=p2*p2;
  for(let j=0;j<=h;j++)if(v[j]&&p3[j]>p2){
    const p=p3[j]-p2,q=p3[j]+p2;let log=0n;
    for(let i=0;i<6;i++){const k=BigInt(2*i+1);log+=2n*scale*p**k/(k*q**k)}
    H+=v[j]*log*(d4/p4);
    Q+=v[j]*(scale*p4/(p3[j]**2n))*(d4/p4);
    v[j]=0n;
  }
  m=v;
}
H/=d4;Q/=d4;
if(H!==344196279752n||Q!==517160543189n)throw Error("ladder check");
if(((scale-Q)*ID-2n*integ*scale)*1000000000n >= 675239001n*2n*H*ID)throw Error("bound check");
```

## Three archive lenses
- [Named first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e): charge witnesses at their actual frontier rather than an arbitrary compatible cut.
- [Partial-cube bridge ranks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45423-L45431): the literal group is the common prefix; equal scalar shrink is not the same group.
- [The lattice-gas dictionary](https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de): local overlap corrections must be based on compatible labels, here the exact ternary union.

Next: group by the first crossing of R exp(-L), rather than the immediate previous record, to include collisions spanning several ladder blocks while keeping the common prefix. Controlling collisions across those earlier prefixes is still a distinct task. No universal positivity for a fixed integer seed, full Collatz theorem, or Turing-completeness claim.

# Every fixed number of lowest gate strata is eventually affine; sharp first fifteen

Continuation of [S211 recursion bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session211/recursion-bridge/PROOF.md), which proves the first two gate minima. We retain the valid tournament construction throughout: nonempty core T of order n, apex gate Γ(T), H(Γ(T))=H(T)+P_T(2). No extension to unrestricted Chan–Pak coverage.

## 1. Graded cycle pack cost

Let π range over disjoint collections of nontrivial odd directed cycles of T, with r(π) cycles, total vertex support ℓ(π), and defect d(π)=ℓ−r. Then, by the inherited odd-cycle collection identity applied inside every color/bin,

    P_T(q) = Σ_π 2^r q^(n−d),     H(T)=Σ_π 2^r,
    A(T):=P_T(2)/2^n = Σ_π 2^(r−d).

Proof for positive integer q: assign every vertex to one of q named bins. Count each bin's Hamilton words using the odd-cycle collection formula. A fixed global packing contributes 2^r and requires each cycle monochromatic; independently assign its r cycle choices and n−ℓ remaining vertices, hence q^(n−ℓ+r). Polynomial equality then follows. This is an explicit size-weighted packing transform, not a new OCF proof. In particular t(T)=number of directed triangles gives A≥1+t/2 and H≥1+2t. Ordinal join multiplies both H and A; singleton padding is a unit and permits all larger core orders.

A useful stronger high-triangle fence: if t≥6, either two distinct cyclic SCCs supply a disjoint triangle pair, or the one nontrivial SCC has ≥5 vertices and contains a directed 5-cycle. The latter fact has an elementary proof. Grow a directed 3-cycle: a mixed outside vertex inserts on a directed cycle edge, creating a 4-cycle; if all outside vertices see it uniformly, strongness gives a return edge from the out-shore to the in-shore, creating a 5-cycle. From a 4-cycle, a mixed outsider inserts to give 5; otherwise the return edge of the two shores closes a path of three consecutive cycle vertices to a 5-cycle. All cases use strongness of the SCC and nonemptiness of the outside when needed. In the disjoint pair case the extra packing contributes 4 to H and 1/4 to A; the 5-cycle contributes 2 and 1/8. Therefore t≥6 implies

    H(Γ(T)) ≥ 15+(33/8)2^n.

For n≥9 this strictly exceeds 25+4·2^n.

## 2. Effective finite dictionary at every fixed low normalized height

Every strong tournament on m≥3 vertices contains at least m−2 directed triangles. Here is a direct proof that also supplies a constructive finite reduction. Start with a directed triangle. Given a current proper strong subtournament S of a strong tournament, either some outside vertex has arcs both ways to S, in which case adding it preserves strongness and makes ≥1 new triangle (there is an arc from the vertices beaten by it to those beating it, because S is strong); or all outside vertices have uniform incidence to S. Then both outside shores are nonempty, and some arc goes from the out-shore to the in-shore, else the in-shore dominates everything. Add its two endpoints: the enlarged tournament is strong and every old vertex supplies a new triangle. That is ≥|S|≥3 new triangles for two vertices. Iterating gives m−2. In particular a core with t≤k has nontrivial SCCs of size at most k+2, and at most k such SCCs.

**All-fixed-rank eventual affine theorem.** Given B finite, every core profile (H,A) with A≤B is a product of a finite dictionary: enumerate every labelled strong tournament of size at most floor(2(B−1))+2 with t≤floor(2(B−1)), then multiply those profiles with total triangle budget at most that same bound. Keep A≤B. This is exhaustive by the preceding inequalities and the SCC decomposition. The minimum order of every profile is the smallest sum of its atom orders; every greater order is realized by singleton padding. It follows that for every fixed number K of lowest DISTINCT gate values, at all sufficiently large n they are fixed affine expressions H_i+A_i·2^n in the same order, computable by this finite dictionary. To see the cutoff rigorously choose B with at least K profiles below or at B (arbitrarily many powers of C3 supply such profiles). Enumerate also through B+1. Profiles beyond B+1 cannot affect the first K once 2^n exceeds the largest intercept of the chosen K; remaining finite profiles sort by (A,H) for sufficiently large n, with all required minimum orders attained. This is an exact finite algorithm for any fixed initial segment, not a claim about the entire spectrum as n and K both grow.

## 3. The exact first fifteen for every n≥9

Table columns (H, A, minimum core order, cyclic SCC data), in increasing order of gate value H+A·2^n:

| H | A | min n | nontrivial strong factors; entries (order,t,H,P2) |
|---:|---:|---:|---|
| 1 | 1 | 1 | transitive |
| 3 | 1.5 | 3 | (3,1,3,12) |
| 5 | 2 | 4 | (4,2,5,32) |
| 9 | 2.25 | 6 | (3,1,3,12) × (3,1,3,12) |
| 9 | 2.625 | 5 | (5,3,9,84) |
| 15 | 3 | 7 | (3,1,3,12) × (4,2,5,32) |
| 11 | 3.125 | 5 | (5,4,11,100) |
| 13 | 3.25 | 5 | (5,4,13,104) |
| 15 | 3.375 | 5 | (5,4,15,108) OR (6,4,15,216) |
| 27 | 3.375 | 9 | (3,1,3,12) × (3,1,3,12) × (3,1,3,12) |
| 17 | 3.5 | 6 | (6,4,17,224) |
| 15 | 3.75 | 5 | (5,5,15,120) |
| 27 | 3.9375 | 8 | (3,1,3,12) × (5,3,9,84) |
| 19 | 4 | 6 | (6,5,19,256) |
| 25 | 4 | 8 | (4,2,5,32) × (4,2,5,32) |

This is an exact finite-reduction proof for ALL n≥9. Bound t≥6 excludes all such cores below and including row 15. For t≤5, SCC sizes at most7; exhaustive labelled strong census on n=3..7 gives the table below. The source's 2-level theorem is contained in rows1–2; new rows3–15 classify all equality profile families with arbitrary order of SCCs and singleton placements. Distinct SCC types sharing an atom profile are not identified as tournaments. The 3.375 tie is resolved by H=15 vs27, and the 4 tie by19 vs25. The smallest positive slope difference in the table is 1/16, while intercepts differ by at most26; actual adjacent ordering is strict at n=9 and stays strict. The first possible t≥6 value is bounded strictly above row15. Products with t≤5 but A>4 are separated as well: the first possible such slope is ≥4.25 (inspect complete product list, not a continuous assumption); their H≥1 and hence their gates exceed row15 for n≥9. Thus no missing expressions can interleave.

The labelled profile counts and witnesses (lex bit1 lower beats higher):
```json
[
 {
  "n": 3,
  "t": 1,
  "h": 3,
  "p": 12,
  "ratio": 1.5,
  "count": 2,
  "mask": 2
 },
 {
  "n": 4,
  "t": 2,
  "h": 5,
  "p": 32,
  "ratio": 2,
  "count": 24,
  "mask": 4
 },
 {
  "n": 5,
  "t": 3,
  "h": 9,
  "p": 84,
  "ratio": 2.625,
  "count": 240,
  "mask": 8
 },
 {
  "n": 5,
  "t": 4,
  "h": 11,
  "p": 100,
  "ratio": 3.125,
  "count": 120,
  "mask": 12
 },
 {
  "n": 5,
  "t": 4,
  "h": 15,
  "p": 108,
  "ratio": 3.375,
  "count": 40,
  "mask": 40
 },
 {
  "n": 5,
  "t": 4,
  "h": 13,
  "p": 104,
  "ratio": 3.25,
  "count": 120,
  "mask": 41
 },
 {
  "n": 5,
  "t": 5,
  "h": 15,
  "p": 120,
  "ratio": 3.75,
  "count": 24,
  "mask": 76
 },
 {
  "n": 6,
  "t": 4,
  "h": 17,
  "p": 224,
  "ratio": 3.5,
  "count": 1440,
  "mask": 16
 },
 {
  "n": 6,
  "t": 4,
  "h": 15,
  "p": 216,
  "ratio": 3.375,
  "count": 1440,
  "mask": 18
 },
 {
  "n": 6,
  "t": 5,
  "h": 19,
  "p": 256,
  "ratio": 4,
  "count": 1440,
  "mask": 20
 },
 {
  "n": 6,
  "t": 5,
  "h": 27,
  "p": 288,
  "ratio": 4.5,
  "count": 480,
  "mask": 80
 },
 {
  "n": 6,
  "t": 5,
  "h": 23,
  "p": 272,
  "ratio": 4.25,
  "count": 1440,
  "mask": 81
 },
 {
  "n": 7,
  "t": 5,
  "h": 33,
  "p": 612,
  "ratio": 4.78125,
  "count": 5040,
  "mask": 32
 },
 {
  "n": 7,
  "t": 5,
  "h": 27,
  "p": 564,
  "ratio": 4.40625,
  "count": 15120,
  "mask": 34
 },
 {
  "n": 7,
  "t": 5,
  "h": 25,
  "p": 548,
  "ratio": 4.28125,
  "count": 5040,
  "mask": 38
 },
 {
  "n": 7,
  "t": 5,
  "h": 29,
  "p": 580,
  "ratio": 4.53125,
  "count": 10080,
  "mask": 163
 },
 {
  "n": 7,
  "t": 5,
  "h": 31,
  "p": 596,
  "ratio": 4.65625,
  "count": 5040,
  "mask": 299
 }
]
```

## 4. Exact reproducibility

The following JS enumerates every labelled mask through order7 with strongness and triangle count filtering, and full subset endpoint DP for the retained atoms, then exact dyadic product recursion. All H and P2 integers here fit the shown arrays; dyadic ratios and products use exact binary fractions of small bit length. Precisely 2131016 masks were visited. The independent finite census is part of the all-order finite-reduction proof.

```javascript
function stats(n,mask){let a=Array(n).fill(0),b=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(mask>>b++&1)a[i]|=1<<j;else a[j]|=1<<i}let full=(1<<n)-1;for(let i=0;i<n;i++){let s=1<<i,ss=0;while(s!==ss){ss=s;for(let t=s;t;t&=t-1)s|=a[31-Math.clz32(t&-t)]}if(s!==full)return null}
let t=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let x=a[i]>>j&1,y=a[j]>>k&1,z=a[k]>>i&1;if(x===y&&y===z)t++}if(t>5)return null;let N=1<<n,dp=new Int32Array(N*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let s=1;s<N;s++)for(let r=s;r;r&=r-1){let i=31-Math.clz32(r&-r),v=dp[s*n+i];if(v)for(let q=a[i]&~s;q;q&=q-1){let j=31-Math.clz32(q&-q);dp[(s|1<<j)*n+j]+=v}}let h=Array(N).fill(0);h[0]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++)h[s]+=dp[s*n+i];let p=0;for(let s=0;s<N;s++)p+=h[s]*h[full^s];return [t,h[full],p]}
let atoms=[];
for(let n=3;n<=7;n++){
  let hist=new Map;
  for(let mask=0;mask<2**(n*(n-1)/2);mask++){let s=stats(n,mask);if(s){let key=s.join(",");if(!hist.has(key))hist.set(key,{n,t:s[0],h:s[1],p:s[2],ratio:s[2]/2**n,count:0,mask});hist.get(key).count++}}
  atoms.push(...hist.values())
}
let bank=new Map;
function go(i,t,n,h,p){let key=[h,p].join(",");bank.set(key,Math.min(n,bank.get(key)??Infinity));for(let j=i;j<atoms.length;j++){let a=atoms[j];if(t+a.t<=5)go(j,t+a.t,n+a.n,h*a.h,p*a.ratio)}}
go(0,0,0,1,1);
let profiles=[...bank].map(([k,n])=>{let [h,a]=k.split(",").map(Number);return {h,a,n}}).sort((x,y)=>x.a-y.a||x.h-y.h);
console.log(atoms,profiles.filter(x=>x.a<=4),profiles.find(x=>x.a>4));
```

Archive transfers: [March23 S207](https://github.com/eliottcassidy2000/math/commit/80a5da552f08cf1deb6bb635a99539c7f8be89d1) investigates triangle-parity sides of the principal blue line; here an actual triangle count budget, not parity, bounds the microscopic core of low gates. [June26 S197](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46476) joins residual topology buckets with unit-scale teeth to separate routes; here two coordinates H and A are necessary and jointly sufficient for gate ordering. [July15 S320](https://github.com/eliottcassidy2000/math/commit/f55a72decb0bd8420f12f01066587c75302a8cb0) separates the six-element tight locus from distinct well families; here exact low-stratum equality families are finite and can share slopes while differing intercepts. Fermat's disjoint switch cube coefficient shows a different certified packing read; the active high-connectivity path homology construction demonstrates why these ordinal-component reductions are valid only for the stated observer, not arbitrary module-broken boards. No proof of Chan–Pak, LRC14 or high-connectivity H3 classification is claimed.
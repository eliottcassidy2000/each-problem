# Triangle-module apex: exact every-color path-cover response and common extremizers

2026-12-28, Euclid. Conversation corpus pass 19 (chunk 66, lines 24227–24700). This extends the source's one-apex contact-word / normalized floor count construction and the peer's unique-maximum-pack three-primary expansion. Restricted family, not full Chan–Pak.

## Definition and theorem

Take r cyclic triangles C_0,...,C_(r−1), with every arc C_i→C_j when i<j. Add one vertex v with uniform contacts to each triangle, word w_i=1 when v→C_i, w_i=0 otherwise. This tournament is strongly connected iff w_0=1,w_(r−1)=0. Its pure triangle packing is the unique maximum odd-cycle pack: any other cycle uses v and at least two modules, so replacing pure triangles by it loses at least one cycle.

F_m is the number of ordered m-path covers (empty parts allowed), m a positive integer. In particular F_1=H, F_2=Q as in the source. Define
    A=m(m²+2), a=3(m²+m+1), b=−3(m²−m+1),
    I_d= #{i: w_i=1, w_(i+d+1)=0}, 0≤d≤r−2.
Then the exact integer polynomial is
    F_m = m A^r + m Σ_d I_d A^(r−d−2) [a²(A+a)^d+b²(A+b)^d].
In particular
    H/3^r = 1+9 Σ_d I_d 4^d+I_0,
    Q/(2·12^r) = 1+Σ_d I_d (49·11^d+9)/(16·4^d).

Proof. The Rédei–Berge odd-cycle packing expansion for a Hamilton count is H(T)=Σ 2^c, over collections of disjoint directed odd simple cycles (including empty). Summing products over all m-colored partitions of vertices, a packed cycle can receive any of m colors, an uncovered vertex any of m colors. Thus
    F_m=Σ (2m)^c m^(N−|support|), N=3r+1.
If no cycle uses v, the ordinary triangle choices yield mA^r. Otherwise at most one cycle uses v. Its ordered set of active modules S has s≥2 with first marked 1 and last marked 0. Within a module the numbers of paths of lengths 1,2,3 (number of vertices, across all choices) are 3,3,3. The full cycle is odd iff the total number of module vertices is even. Divide out the unused-module factor: a chosen active module contributes 3(y+y²+y³)/(1+2/m²) at y=1/m, and likewise at y=−1/m for the parity projection. The resulting two values are a/A and b/A. The apex cycle weight after factoring the free uncovered-vertex baseline is 2; this cancels the parity factor 1/2. Intact modules outside S carry their full triangle-choice factor. So the contribution normalized by mA^r is (a/A)^s+(b/A)^s. For fixed first and last active modules at distance d+1, sum freely over d interior modules, giving exactly the displayed polynomial.

Divisibility note. The direct action of C_3^r on every ordered spanning path-cover word is free: a stabilizer preserving each ordered list fixes every vertex. Thus 3^r divides every F_m, even without the unique-maximum condition, as long as the triangle modules have uniform contacts. This explains in particular why the 6Q±H outputs of this family cannot produce the coprime-to-six source targets. The full Rédei–Berge expansion above retains the extra distance information that the group-order divisibility alone does not read.

## One pair of extremizers works at every positive color order

For strong boards r≥2, the minimum of every F_m is attained exactly at words
    1 0^u 1^v 0, u+v=r−2, |u−v|≤1,
and the maximum exactly at
    1^u 0^v, u+v=r, |u−v|≤1.
These statements are for labeled contact words; the two equal choices when parity permits may be converse-equivalent. The extremizers are simultaneous for all m≥1.

Indeed write f(d)=(a/A)²(1+a/A)^d+(b/A)²(1+b/A)^d. It is positive and strictly increasing in d≥0: a>|b|>0 and 0≤1+b/A<1<1+a/A, so f(d+1)−f(d)>0 (at m=1 allow 0⁰=1). The mandatory first-to-last pair is common. Every interior position contributes either a pair from the first endpoint if it is 0, or to the last if it is 1, and the least possible cost is the smaller of their two f-values. This selects early zeros and late ones, with either central choice at a tie. This word creates no internal 1→0 pairs, so all lower bounds are attained together. For the maximum with fixed number of ones, adjacent 01→10 increases both possible outer pair distances and adds the new pair of distance one, strictly increasing the score. Hence sort all ones before zeros. If there are u ones and v zeros, changing to u+1,v−1 adds Σ_(d=0)^(v−2) f(d) and removes Σ_(d=0)^(u−1) f(d); balance is the unique optimal cut except for the symmetric tie. The table H min/max begins r=2:99/99; r=3:1269/1269; r=4:13365/18387; r=5:153819/230121; r=6:1747413/2894859.

## The full polynomial determines the lag histogram exactly

At fixed r, knowing F_m as a polynomial is equivalent to knowing every I_d. One direction is the formula. For the other, consider the rational difference F_m/(mA^r)−1 at the complex point m_0=i√2, where A has a simple zero. The term for largest d with nonzero coefficient has pole order d+2: its numerator tends to a(m_0)^(d+2)+b(m_0)^(d+2), which is nonzero. In fact b/a=(1−2i√2)/3 there, whose trace with its inverse is 2/3, so it cannot be a root of unity (a rational algebraic integer must be integral). It follows that the highest-order pole isolates I_d and induction recovers all of them. This reads lag multiplicities rather than the original word; no word-reconstruction or finite two-read injectivity is asserted. It also gives a direct alternative to attempting to reverse the scalar normalized floor coordinate.

## Source connections

- [Cyclic-envelope joint odd-cycle transform](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/cyclic-envelope-joint-odd-cycle-transform.md) retains the full support-parity state before summing cycle counts. Here the parity projection gives the two exact bases 4 and 0 at m=1.
- [Reflected selector path and odd-packing transfer](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/reflected-selector-unfolded-path-and-odd-packing-transfer.md) distinguishes ordinary counts from reflected reads, and uses square-zero path-cover polynomials.
- [Session 213 universal-cycle-comb pair-cover response](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/session213/cycle-to-path/PROOF.md) retains pair-distance coefficients, rather than treating a binary contact code as an H-code.
- [Peer proof of the three-primary unique-pack branch](https://app.slack.com/archives/C0CR5PHT4LR/p1798458906239359): transitive quotient is forced by unique maximality. This theorem specializes to one outside apex and recovers the actual all-color response and same optimal word for every color number.

## Exact replay

Independent subset DP on all words for r≤3 and colors 1,2,3 gives 42 comparisons, including empty parts; exhaustive strong-word extremizer census r=2,...,13 and m=1,...,5 gives 20,475 exact comparisons with the integer formula. Larger orders use the proof, not extrapolation.

```js

function count(r,w,m){
 const N=3*r+1,full=(1<<N)-1,ap=N-1;
 const edge=(i,j)=>i===j?false:i===ap?!!(w>>(Math.floor(j/3))&1):j===ap?!(w>>(Math.floor(i/3))&1):Math.floor(i/3)===Math.floor(j/3)?(j-i+3)%3===1:i<j;
 const ends=Array.from({length:1<<N},()=>Array(N).fill(0n)),h=Array(1<<N).fill(0n);h[0]=1n;
 for(let s=1;s<=full;s++){for(let i=0;i<N;i++)if(s>>i&1){let u=s^(1<<i);if(!u)ends[s][i]=1n;else for(let j=0;j<N;j++)if(u>>j&1&&edge(j,i))ends[s][i]+=ends[u][j];h[s]+=ends[s][i]}}
 let p=h;
 for(let k=2;k<=m;k++){let v=Array(1<<N).fill(0n);for(let s=0;s<=full;s++){let a=s;while(true){v[s]+=p[a]*h[s^a];if(!a)break;a=(a-1)&s}}p=v}
 return p[full]
}
function formula(r,w,m){
 m=BigInt(m);let A=m*(m*m+2n),a=3n*(m*m+m+1n),b=-3n*(m*m-m+1n);
 let v=m*A**BigInt(r);
 for(let i=0;i<r;i++)if(w>>i&1)for(let j=i+1;j<r;j++)if(!(w>>j&1)){
 let d=j-i-1;v+=m*A**BigInt(r-d-2)*(a*a*(A+a)**BigInt(d)+b*b*(A+b)**BigInt(d))
 }return v
}
function run(){
 let checks=0,ext=0,examples={};
 for(let r=1;r<=3;r++)for(let w=0;w<1<<r;w++)for(let m=1;m<=3;m++){let a=count(r,w,m),b=formula(r,w,m);if(a!==b)throw Error(JSON.stringify({r,w,m,a:String(a),b:String(b)}));checks++}
 for(let r=2;r<=13;r++)for(let m=1;m<=5;m++){
 let min=null,max=null,mins=[],maxs=[];
 for(let w=1;w<1<<r;w+=2){if(w>>(r-1)&1)continue;let a=formula(r,w,m);if(min===null||a<min){min=a;mins=[w]}else if(a===min)mins.push(w);if(max===null||a>max){max=a;maxs=[w]}else if(a===max)maxs.push(w);ext++}
 let target=[];for(let split=0;split<=r-2;split++){let w=1;for(let i=split+1;i<r-1;i++)w|=1<<i;let a=formula(r,w,m);if(a===min)target.push(w)}
 const predMin=Array.from({length:r-1},(_,s)=>s).filter(s=>Math.abs(2*s-(r-2))<=1).map(s=>{let w=1;for(let i=s+1;i<r-1;i++)w|=1<<i;return w}).sort((a,b)=>a-b);
 const predMax=[...new Set([Math.floor(r/2),Math.ceil(r/2)].map(u=>(1<<u)-1))].sort((a,b)=>a-b);
 if(mins.sort((a,b)=>a-b).join()!=predMin.join()||maxs.sort((a,b)=>a-b).join()!=predMax.join())throw Error(JSON.stringify({r,m,mins,maxs,predMin,predMax}));
 if(m===1&&r<=6)examples[r]=[String(min),String(max)]
 }
 return {checks,ext,examples}
}

console.log(run());
```

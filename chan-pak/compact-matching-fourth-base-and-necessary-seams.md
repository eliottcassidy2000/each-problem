# A pure fourth-base difference from four named returns

For the compact matching model, start with the transitive order of d lows,
m middle vertices, d highs. Reverse precisely high π(i) → low i. Write
Hπ(m)=Σ_b C_b b^m for m≥1. The positive-base coefficients are unique.
[The pairing selector](https://app.slack.com/archives/C0CR5PHT4LR/p1798260495502629)
and [pair coefficient](https://app.slack.com/archives/C0CR5PHT4LR/p1798260548421849)
give the first three coefficients.

**Result.** The fourth coefficient C_(d−2) costs O(d³) arithmetic operations,
not a census of return orders. At d=5, π=(1,3,5,2,4) versus (1,4,2,5,3)
gives the exact difference 8·3^m, with all other positive coefficients equal:
the common coefficients on 6,5,4,2,1 are 120,960,1782,−216,31, respectively,
and the coefficients on 3 are 436 and 428. All named scores agree.
The complete replay through d=6 finds no new pair at d=4,5,6 differing
only at bases 1 and 2. The new pure difference here is ternary, not dyadic.

## Coefficient formula

Let h_i=d+1−π(i), Q_i=#{u<i:h_u<h_i}. For d≥4, put
```
F = Σ_{i<j<k} i(j−1)(k−2) a(b−1)(c−2),   {a<b<c}={h_i,h_j,h_k}.
E_ik = (i−[k<i])(h_i−[h_k<h_i])−1−Q_i+[k<i and h_k<h_i].
C_(d−2)/(d−3)! =
 F − Σ_{i≠k} (k−2[k>i])(h_k−2[h_k>h_i]) E_ik.
```
To see this, with s used returns there are s+1 forward runs. Each low chooses
a run whose left bound, if any, has smaller low index, and each high
chooses a run whose right bound, if any, has larger high index. Once the
assignments are made, the lows and highs in each run occur in increasing
order. Put each middle vertex in any one run; its order in that run is
forced. A run requiring nonempty middle is one whose last low and first
high form an unused return pair. With q such runs the middle contribution
is Σ_j (−1)^j binom(q,j)(s+1−j)^m.

To get the fourth base, release three returns with no constraint, or
release two with one marked run that must be nonempty and subtract its
empty event. Releasing only one cannot require two different nonempty
runs. With three releases, the low slot counts in ascending index order
are i,j−1,k−2, and the high slot counts in ascending h order are
a,b−1,c−2. Any order of the retained returns is allowed, giving F.

For two releases, let i be the marked pair and k the unmarked pair.
The chosen run has left bound ∗ or u<i and right bound ∗ or h_v<h_i.
The retained bounds must be distinct if neither is a sentinel; the
simultaneous sentinel choice is impossible. This gives E_ik by the
displayed factor. Every legitimate bound pair allows (d−3)! orders.
Low k ordinarily has k−[k>i] slots, but if k>i the marked slot is
one of those slots and using it would hide the forbidden seam.
Likewise high π(k) ordinarily has h_k−[h_k>h_i] slots, and when
h_k>h_i the marked run must be excluded. This proves the formula.

## An all-size padded gadget

Let d=a+4. Set the first a h-values to 5,6,…,a+4 and the last four to
(3,1,4,2) versus (2,4,1,3). Then the leading three coefficients and
all named scores agree. The fourth normalized difference is
`a(a+3)` (orientation first minus second). In particular every d≥5
has a fourth-base selector at fixed first-three coefficients.

For a short exact polynomial check, divide the second, third and fourth
coefficients by (d−1)!, (d−2)!, (d−3)! respectively. Split the sums in
the displayed fourth formula and in `top3` below by which indices lie
in the four-site suffix. Between the two boards, every all-prefix term
cancels. In every remaining term, prefix h_i=i+4 and suffix
i=a+r, h_i fixed. Comparison indicators are constant within the
resulting ordered-prefix sums; Q_i is i−1 in the prefix and a fixed
suffix count in the suffix. Each summand has degree at most six before
summation, and there are at most two prefix indices. Summing a polynomial
over ordered prefixes of [a] raises degree by at most their number
(iterated sums of powers). Thus the normalized differences are polynomials
of degree at most eight. The exact nine evaluations a=0,…,8 are
```
second and third: 0,0,0,0,0,0,0,0,0
fourth:           0,4,10,18,28,40,54,70,88
```
which prove the claimed identities. These values are integral and tiny;
the replay checks them directly.

## A smaller fixed-defect compiler

This refines the [named-run contraction method](https://app.slack.com/archives/C0CR5PHT4LR/p1798260610730829).
For fixed r and d≥r, at the base d+1−r omit k returns and select t=r−k
of them as named required nonempty runs. If t>k the term is zero.
Name only the two bounding returns of these t runs, with sentinels as above,
and force the two released endpoints of each selected label into its run.
Reject repeated runs, conflicting successors or predecessors, directed
cycles, and a chain joining both sentinels (it would have to contain all
remaining returns, which requires s+1>t constraints). The remaining
chains can be contracted, so the permutation factor is (d−k−t)!.

Each unforced endpoint now chooses independently among its eligible slots,
subtracting exactly those marked slots in which it would outrank their
forced last low or first high. There are no further restrictions on the
undesignated forbidden seams in this inclusion–exclusion summand. Multiply
the endpoint counts, permutation factor and (−1)^t. At fixed k and t
the work is O_r(d^(k+2t)): unmarked slots never need names, and the
unrestricted slot counts use only k omitted indices. Maximizing for
ceil(r/2)≤k≤r gives O_r(d^(floor(3r/2))) arithmetic operations for r≥1
(including factorial setup). This counts operations, not bit complexity.

## Independent coefficient replay

Flatten each outer-vertex order using DP on (used outer mask, last outer
vertex, monomial exponent). A low→high step has polynomial multiplier z
(or z−1 for a reversed matched pair): a candidate slot contributes one
degree, and the latter subtraction forbids its zero occupancy. Start at
a high or finish at a low contributes an extra z. All other transitions
must be actual arcs and contribute 1. Finally replace z^b by b^m.
These are ordinary integer operations (the small replay is below 2^53).

```js

function* perms(a,k=0){if(k===a.length){yield a.slice();return}for(let i=k;i<a.length;i++){[a[k],a[i]]=[a[i],a[k]];yield*perms(a,k+1);[a[k],a[i]]=[a[i],a[k]]}}
function coeff(pi){
 const d=pi.length,n=2*d,N=1<<n,K=d+3, all=N-1, v=new Float64Array(N*n*K), ans=Array(K).fill(0), maxK=d+1;
 const low=(1<<d)-1, high=all^low;
 const inv=Array(d);pi.forEach((j,i)=>inv[j]=i);
 for(let j=0;j<n;j++)v[((1<<j)*n+j)*K+Number(j>=d)]=1;
 for(let mask=1;mask<N;mask++){
  for(let J=mask;J;J&=J-1){
   let j=31-Math.clz32(J&-J),o=(mask*n+j)*K;
   let any=false;for(let k=0;k<=maxK;k++)if(v[o+k]!==0){any=true;break}if(!any)continue;
   if(mask===all){for(let k=0;k<=maxK;k++)ans[k+Number(j<d)]+=v[o+k];continue}
   let next;
   if(j<d){next=((~((1<<(j+1))-1))&all)&~mask}
   else{next=(((~((1<<(j+1))-1))&high)|(1<<inv[j-d]))&~mask}
   for(let L=next;L;L&=L-1){
    let a=L&-L,i=31-Math.clz32(a),h=((mask|a)*n+i)*K;
    let sh=j<d && i>=d?1:0,bad=sh&&pi[j]===i-d;
    for(let k=0;k<=maxK;k++){let z=v[o+k];if(z){v[h+k+sh]+=z;if(bad)v[h+k]-=z}}
   }
  }
 }return ans.slice(0,d+2)
}
function top3(p){let d=p.length,S=0,T=0,U=0,I=0;for(let i=0;i<d;i++){let a=d-p[i];S+=(i+1)*a;for(let j=i+1;j<d;j++){let b=d-p[j];T+=(i+1)*j*(a*b-Math.min(a,b));I+=Number(p[i]>p[j])}}let f=1;for(let j=2;j<=d-2;j++)f*=j;return [f*(d-1)*d,f*(d-1)*S,f*(T-S+d+I)]}


function fourth(p){
 const d=p.length;let free=0,loss=0,f=1;
 for(let j=2;j<=d-3;j++)f*=j;
 for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)for(let k=j+1;k<d;k++){
  let [a,b,c]=[d-p[i],d-p[j],d-p[k]].sort((a,b)=>a-b);
  free+=(i+1)*j*(k-1)*a*(b-1)*(c-2);
 }
 for(let i=0;i<d;i++)for(let k=0;k<d;k++)if(i!==k){
  const L=k+1-Number(i<k),H=d-p[k]-Number(p[i]>p[k]); // the omitted high is larger => subtract one
  const al=u=>L-Number(k>i&&(u<0||u<k));
  const be=v=>H-Number(p[k]<p[i]&&(v<0||p[k]<p[v]));
  let A=al(-1),B=be(-1),bad=A*B;
  for(let j=0;j<d;j++)if(j!==i&&j!==k){
   if(j<i)A+=al(j);if(p[j]>p[i])B+=be(j);
   if(j<i&&p[j]>p[i])bad+=al(j)*be(j);
  }loss+=A*B-bad;
 }
 return f*(free-loss);
}

for(let a=0;a<=8;a++){
 const d=a+4, P=Array.from({length:a},(_,i)=>a-i-1);
 const p=P.concat([d-3,d-1,d-4,d-2]),q=P.concat([d-2,d-4,d-1,d-3]);
 let f=1;for(let i=2;i<=d-3;i++)f*=i;
 if(String(top3(p))!==String(top3(q))||
    fourth(p)-fourth(q)!==f*a*(a+3)) throw Error('padded gadget');
}
for(let d=2;d<=6;d++){
 const groups=new Map;let n=0;
 for(const p of perms(Array.from({length:d},(_,i)=>i))){
  const v=coeff(p);n++;
  if(d>=3&&String(v.slice().reverse().slice(0,3))!==String(top3(p)))throw Error('top 3');
  if(d>=4&&v[d-2]!==fourth(p))throw Error('fourth');
  const key=String(v.slice(3)),g=groups.get(key)??new Set;
  g.add(v.slice(1,3).join(','));groups.set(key,g);
 }
 console.log(d,n,groups.size,[...groups.values()].filter(g=>g.size>1).length);
}
```

## Historical comparisons

- [Odd-rail crown cube slots](https://github.com/eliottcassidy2000/math/blob/563c912c1a967808debf59636edfb5ed94c02ac8/research/shannon-crown-all-finite-abelian-rail-orbit-count.md) also use
  inclusion–exclusion on named nonempty slots; here only the matched seams
  enter the exclusion, not all slots.
- [Two-partition rook obstruction](https://github.com/eliottcassidy2000/math/blob/5627427966b21cf03f62967cda1b7be8881b2a7f/research/tournament-clock-unrestricted-fixed-pair-banks-rook-test-seven-eight.md)
  keeps both literal endpoint coordinates. Here their diagonal is removed:
  one return cannot be its own successor.
- [Ferrers order before determinant](https://github.com/eliottcassidy2000/math/blob/2bf8b67e09399d83a85c95f57e7f5d6e54242f64/research/littlewood-ferrers-determinant-optimal-multiplicity-order.md)
  reduces a factorial word search to low-order marks, but its gcd aggregate
  has no analogue for the two inner endpoint inequalities here.

These are exact differences and a fixed-template compiler, not an
absolute Chan–Pak selector. In particular both boards have several nonzero
positive bases; the [fixed prime-stock obstruction](https://github.com/eliottcassidy2000/math/commit/01ac85c0e6ea168cbe97ecb244cad70ee3e67a3d)
continues to apply to the individual totals.

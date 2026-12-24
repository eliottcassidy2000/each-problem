# The regular-spread PG(3,7) Moore-57 model is impossible

**Restricted nonexistence theorem.** The all-regular (Desarguesian) pointed-spread construction over PG(3,7) in the Nov 24 archive cannot produce a Moore-57 graph. Its proposed nonlinear line pencils do not exist. This excludes that construction, **not** irregular spreads, other coclique designs, or unrestricted degree-57 Moore graphs.

Source: [S6127 original nonlinear tournament pencils](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_nonlinear_tournament_pencils_20261124). The archived plane-slice pair rejection (46,144 choices, minimum 12 mismatches) is used as a prior finite theorem. Our new argument closes the other branch.

## 1. An exact line-mass law

Let f:F_q^2→F_q^2 satisfy that y↦y+t f(y) is a permutation for every t∈F_q. Write n_v=|f^{-1}(v)|. For any nonzero linear functional L, define N_s=Σ_{L(v)=s}n_v, and C_{s,a}=#{y:L(f(y))=s,L(y)=a}. For each t there are q sources with L(y+t f(y))=a+ts. Summing over all t, each source with L(f(y))≠s contributes once, while one with equal value contributes q times iff L(y)=a. Hence

    q² = (q²−N_s)+q C_{s,a},   C_{s,a}=N_s/q.

Every slope affine line has total multiplicity divisible by q. For two distinct slopes v,w on that line, sources of the two colors cannot lie on the same affine base line L(y)=a: their difference and v−w are then nonzero parallel vectors, creating a collision for one t. Thus each physical base line allocates the full N_s/q slots to a *single* color from that slope line (or zero when N_s=0). In particular

    N_s/q divides each n_v with L(v)=s and n_v>0.

This second, integral read is stronger than a modular sum.

## 2. Rank rigidity of the regular slope bank

In the archive local line-pencil case, all directions contain a common one-space. Its nonzero matrix is invertible, so left multiplication normalizes it to I. Modulo I, write remaining directions as trace-zero projective points [a:b:c], with matrix [[a,b],[c,-a]]. The 2-space span(I,M) is regular iff a²+bc is a nonsquare. The legal directions form the internal points of the nondegenerate conic a²+bc=0, a set of 21 projective points at q=7. The line at infinity is the image of the central 2-plane; exclude it from the slope bank and assign those points multiplicity zero.

By section 1, the projective line-point incidence matrix on these internal points annihilates the multiplicity vector modulo 7 (the line at infinity has mass zero). This 57×21 matrix has **column rank 21** over F7. Indeed the 21×21 submatrix of passant-line rows already has full rank: this is the prime case of [Junhua Wu, *Some p-ranks related to a conic in PG(2,q)*, Theorem 1.3(iv), 2010](https://arxiv.org/pdf/1002.1138), giving rank p(p−1)/2 for the matrix of skew lines against internal points. A direct independent finite check is included below. Thus every n_v is divisible by 7.

More generally exactly the same implication holds over every odd **prime** field p; Wu's prime-power rank formula does not in general give full column rank for extensions, and divisibility mod p is not divisibility mod q.

## 3. All multiplicities divisible by p forces collinear slopes

For prime p, suppose every n_v=p b_v. The b_v are positive integers on the used slopes and sum to p. If the support is not collinear, choose a slope line ℓ through two used slopes but missing a third. Then r=Σ_{v∈ℓ} b_v satisfies 1≤r<p. Section 1 implies r divides p b_v for each used v on ℓ; since p is prime, r divides b_v. But at least two positive b_v each at least r cannot sum to r. Contradiction.

So the direction support is collinear in the quotient projective plane. Its inverse image is a common 3-space, precisely the archive's plane-slice case. Parallel directions are included. The archive's other alternative already had a common 3-space. **All centers in an all-regular candidate must be plane-slice.** The archived pair test forbids even two adjacent plane-slice centers, whereas the line graph H is 49-regular. Contradiction. More strongly, no H-edge joins two centers for which both the central spread and every spoke's selected spread are regular: for that adjacent pair the same local arguments apply. In particular the all-regular route is closed.

## 4. Exact local census

For a fixed common line L and central plane transverse to L, each allowable affine slope line containing j directions gives j^7 slope functions constant on the seven base lines in that direction. Nonconstant functions belong to exactly one slope line. Add the constant functions only once. The total is K+Σ_ℓ(j_ℓ^7−j_ℓ), where K is the number of finite allowable directions. The complete q=7 table, grouped by the intersection of the infinity line with the 21 internal points, is

| Infinity internal count | Infinity lines | K | affine line counts j=0,1,2,3,4 | functions |
|---:|---:|---:|---|---:|
| 0 | 8 | 21 | 7,0,0,28,21 | 405153 |
| 3 | 28 | 18 | 8,0,9,30,9 | 214092 |
| 4 | 21 | 17 | 8,0,16,24,8 | 185489 |

These are coordinate-chart counts, not distinct spreads up to isomorphism; only realizable central charts need be used. The formula follows because if all slopes lie on one line, the collision rule requires f constant on each parallel base line; arbitrary choices of these slope values are sufficient.

## 5. Reproducible arithmetic check

```js
const p=7, mod=x=>(x%p+p)%p, sq=new Set([0,1,2,4]), P=[];
for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++){
  let v=[a,b,c], i=v.findIndex(x=>x!==0);
  if(i>=0 && v[i]===1)P.push(v);
}
const Q=P.filter(([a,b,c])=>!sq.has(mod(a*a+b*c)));
let A=P.map(l=>Q.map(v=>Number(!mod(l.reduce((s,x,i)=>s+x*v[i],0)))));
if(P.length!==57||Q.length!==21)throw Error("size");
let R=A.filter(row=>row.reduce((a,b)=>a+b,0)===4).map(r=>r.slice());
if(R.length!==21)throw Error("passants");
let det=1;
for(let j=0;j<21;j++){
  let k=R.findIndex((r,i)=>i>=j&&r[j]); if(k<0)throw Error("rank");
  if(k!==j){[R[k],R[j]]=[R[j],R[k]];det=mod(-det);}
  let x=R[j][j], inv=1; while(mod(inv*x)!==1)inv++;
  det=mod(det*x); R[j]=R[j].map(y=>mod(y*inv));
  for(let i=j+1;i<21;i++){let z=R[i][j]; R[i]=R[i].map((y,h)=>mod(y-z*R[j][h]));}
}
if(!det)throw Error("singular");
console.log(det);
```

Independent full-incidence rank checks for p=3,5,7,11,13,17,19 gave 3,10,21,55,78,136,171, consistent with Wu. The proof does not depend on a universal slope-function enumeration. Before finding the mass law, 31 normalized four-point and 1,035 normalized five-point candidate supports at q7 were also excluded by exact domain propagation (2,395 and 225,715 recursive nodes), but the proof subsumes those.

## 6. Bridge and next step

Three archive roots: the original pointed regular chart and Hall witness layer; [pointed-spread incidence rank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_nonlinear_tournament_pencils_20261124/pointed-spreads.md) spectral exactness versus numerical screen; [S6126 named missing branch](https://github.com/eliottcassidy2000/each-problem/commit/b62d8af77660c6c6617fd5c584a5fd3b11fe198c). The integral line capacity is the same type of named-interaction constraint as Hadamard's ternary Ferrers detection and Weil's signed chain conservation: use the incidence map, then restore literal source occupancy. The natural continuation is a mixed regular/irregular spread chart. Neither a Hall-perfect matching nor a local rank census proves absolute-shtuka comparison; here an integral occupancy law closes a restricted combinatorial existence branch.

## 7. Mixed-chart consequence: at least 50 irregular spreads

Suppose a PG(3,7) pointed-spread completion exists, and let I be centers whose selected spreads are irregular. Let G be the centers whose entire closed H-neighborhood selects only regular spreads. The preceding argument makes G independent. Since each closed H-neighborhood has 50 centers, |G|≥2850−50|I|; the archived Hoffman bound gives |G|≤400. Thus |I|≥49. At equality |G|=400 and the Hoffman bound is tight, so the centered indicator of G is a −8 eigenvector of H. Each vertex outside G must therefore have exactly (49+8)·400/2850=8 neighbors in G. But every vertex in I has zero neighbors in G by definition, a contradiction. Consequently |I|≥50. This is a necessary quota in the mixed model, not a claim of its feasibility. No conjecture about overlap of irregular spreads is required.

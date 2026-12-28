# Eight-stage orthogonality forces a cross-polytope; the sharp four-tournament complex-structure margin

Conversation reading pass 3, chunk 2, lines 343–488 (entire passage). The mathematical prompts are three-step perpendicularity, two simultaneous axes, and order-eight antipodal recurrence. The following are deliberately specified Euclidean models, not claims about psychology or Bott periodicity.

## 1. The actual eight-stage carrier

Let U be an orthogonal operator, with unit cyclic orbit v_j=U^j v_0, v_4=−v_0, and v_3 perpendicular to v_0. Then v_0,...,v_3 are necessarily orthonormal. Indeed U^-1 v_0=−U^3 v_0, so the first-lag inner product is zero. U^-2 v_0=−U² v_0 and symmetry of the real inner product give zero second-lag product. The third is assumed. By invariance each other pair among the four vanishes. The orbit is exactly the eight vertices of the four-dimensional cross-polytope, and U is the signed cyclic shift e_0→e_1→e_2→e_3→−e_0 on its cyclic span. Dimension four is necessary and sufficient. Even without assuming an isometry, four distinct antipodal lines satisfying successive perpendicularity around a four-cycle cannot fit in R³: if opposite lines are different, both other lines would be in the same one-dimensional orthogonal complement. The exact cross-polytope rigidity, however, uses the isometric recurrence.

## 2. The six-edge read

Take a real skew-symmetric 4×4 matrix B on the orthonormal first four marks; orient i→j if B_ij>0 (i<j). Require every upper entry nonzero and normalize operator norm to 1. Define the signed margin m(B)=min_{i<j}|B_ij|.

Use the self-dual and anti-self-dual coordinates x,y in R³:
```
(B01,B02,B03,B12,B13,B23)
 = (x1+y1, x2+y2, x3+y3, x3−y3, −x2+y2, x1−y1).
```
The three signed opposite-pair products entering the Pfaffian are x_i²−y_i². Put r=||x||, s=||y||. The two distinct singular rates (each with multiplicity two) are r+s and |r−s|. Proof: half the squared Frobenius norm is 2(r²+s²), while Pf(B)=r²−s²; the two squared rates have this sum and product (r²−s²)². In particular r+s=1 and
```
m(B)=min_i ||x_i|−|y_i||.
```
An orthogonal complex structure is B²=−I, equivalent to exactly one of r,s being 0 and the other being 1. A rank-two read is equivalent to r=s>0.

### An exact partition of the 64 labeled tournaments

There are 16 sign patterns where all three signed Pfaffian terms have the same sign. For those, rank two is impossible; an orthogonal complex structure realizes every one by taking only x or only y, with coordinates of magnitude 1/√3. The other 48 patterns have mixed signs, meaning one or two self-dual-dominated pairs. They cannot come from an orthogonal complex structure, but all can be represented in rank two (use the two-direction majority with entries 3,4, and minority with magnitude 5, normalize by 10). A rank-two skew form is a determinant of two columns and hence a circular tournament on the projective phase model. Conversely every circular tournament is so representable. The 16 noncircular boards have H=3 (eight directed triangles with an exterior source, eight with an exterior sink); the 48 circular ones have H=1 or H=5, 24 each. The archived finite-field projective result is not being claimed anew; the exact Euclidean complex carrier and quantitative margin are the extension.

### Optimal margins and the unavoidable distortion

| prescribed sign pattern | all skew, norm one | rank two, norm one | orthogonal complex |
|---|---|---|---|
| all signed Pfaffian terms agree (H=3) | 1/√3 | impossible | 1/√3 |
| mixed (H=1 or 5) | √2−1 | 1/(2√2) | impossible |

If all signs agree, one component dominates all three coordinates and its norm≥√3 m, proving its bound. If signs mix, one component dominates two and the other dominates one; r+s≥(√2+1)m, proving its bound. For attainment choose the two components supported on their disjoint dominant coordinates, equal magnitude 1 within each support, then divide by √2+1. For rank two r=s=1/2, the two-majority component enforces m≤1/(2√2); equal majority coordinates and a singleton of magnitude 1/2 attain it. Signs chosen independently to match each prescribed pair.

For any mixed prescribed pattern and any 0<m≤√2−1, the **least condition number** among full-rank norm-one B with margin at least m is exactly 1/(1−2m). Both r,s≥m, so |r−s|≤1−2m. Attainment: set the minority component norm m on its one coordinate; the majority component norm 1−m equally distributed on its two coordinates (each≥m as required). This works irrespective of which component is the majority or the prescribed signs. The optimum at the maximal margin is 3+2√2. Equivalently with condition number constrained by κ≥1, the mixed-pattern maximum margin is min(√2−1,(1−1/κ)/2). At κ=1 there is no complete mixed tournament. This gives a precise metric that separates the H=3 class from the H=1,5 classes in the same orthonormal four-frame.

## 3. A further clock-invariant obstruction

If the skew observer is required to commute with the signed shift U as well, then B01=B12=B23=B03=a, B02=B13=b. This is forced by transporting arguments along U and using skew-symmetry with the minus sign at wrap. In the complete case a,b nonzero, those four sign choices give only the transitive and five-path strong classes: a,b same sign gives H=1; opposite signs gives H=5. In particular *no* commuting orthogonal complex structure can furnish all six nonzero contacts, because orthogonal complex structures give only H=3. The all-six margin bound √2−1 is attained within the commuting family by |a|=|b|=1 before normalization; the singular-rate ratio is 3+2√2. This is a genuine obstruction in a specified clock, not a claim that the two developmental directions have only one mathematical representation.

## 4. The small integer 3→5 bridge really is Pythagorean

In the disjoint-support rank-two integer realization x=(a,b,0), y=(0,0,c), up to coordinates/signs and exchange, rank two is exactly a²+b²=c². The smallest positive integer example is (3,4,5): c≤4 cannot give a sum of two positive squares, verified by inspection. The normalized margin for a≤b equals a/(2c). At fixed c it is bounded by (sqrt(2c²−1)−1)/(4c), since positive integer distinct legs satisfy b−a≥1 and (a+b)²+(b−a)²=2c²; equality iff legs are consecutive. Equal integer legs are impossible. Thus the exact optimal consecutive family comes from (2a+1)²−2c²=−1. Multiplying 2a+1+c√2 by 3+2√2 preserves the negative Pell equation. Starting at (7,5), the triples are (3,4,5),(20,21,29),(119,120,169),(696,697,985),... Their margins converge to the real optimum 1/(2√2), with deficit ~1/(4c). In this specified carrier the first step's 3,4,5 and next 20,21,29 are connected by a literal Pell recurrence. Their earlier occurrences in Petersen suppression/contraction were different metric assignments; this does not infer a graph isomorphism or Pollock's conjecture.

## Replay (integers)

```js
const E=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
function vals(x,y){return [x[0]+y[0],x[1]+y[1],x[2]+y[2],x[2]-y[2],-x[1]+y[1],x[0]-y[0]]}
function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]]}
const P=perms([0,1,2,3]);
function mask(v){return v.reduce((m,a,i)=>m+(a<0?1<<i:0),0)}
function h(b){const arc=(i,j)=>Number(i<j)^(b>>E.findIndex(([s,t])=>s===Math.min(i,j)&&t===Math.max(i,j))&1);return P.filter(p=>p.slice(1).every((v,i)=>arc(p[i],v))).length}
function stats(v){let [a,b,c,d,e,f]=v;return [v.reduce((s,x)=>s+x*x,0),a*f-b*e+c*d]}
const hist={};let checks=0;
for(let b=0;b<64;b++){
 let s=E.map((_,i)=>b>>i&1?-1:1),[a,c,e,f,d,g]=s;
 const first=[s[0],s[1],s[2]], second=[s[5],-s[4],s[3]],p=first.map((v,i)=>v*second[i]);
 let same=p.every(v=>v===p[0]), counts=p.filter(v=>v===1).length;
 let x=[0,0,0],y=[0,0,0],major=counts>=2?1:-1,idx=0;
 for(let j=0;j<3;j++){let v=same?1:(p[j]===major?[3,4][idx++]:5);(p[j]===1?x:y)[j]=first[j]*v}
 let v=vals(x,y),st=stats(v);if(mask(v)!==b||v.some(a=>!a))throw Error("sign");
 if(same){if(Math.abs(st[1])!==3||st[0]!==6||h(b)!==3)throw Error("orthogonal")}else{if(st[1]!==0||st[0]!==100||![1,5].includes(h(b)))throw Error("rank2")}
 hist[h(b)]=(hist[h(b)]||0)+1;checks++;
 if(!same){x=x.map(v=>Math.sign(v));y=y.map(v=>Math.sign(v));v=vals(x,y);st=stats(v);if(mask(v)!==b||st[0]!==6||Math.abs(st[1])!==1)throw Error("max margin");checks++}
}
let a=3n,b=4n,c=5n,seq=[];
for(let i=0;i<8;i++){if(b-a!==1n||a*a+b*b!==c*c)throw Error("Pell");seq.push([String(a),String(b),String(c)]);let n=2n*a+1n;let nn=3n*n+4n*c,cc=2n*n+3n*c;a=(nn-1n)/2n;b=a+1n;c=cc;checks++}
console.log({hist,checks,seq});
```
120 checks, labeled counts H=1:24, H=3:16, H=5:24; first eight Pell triples exact. The integer witnesses for the general rank-two signs use 3,4,5. Integer optimal-margin witnesses with all three nonzero dominant coordinates of magnitude 1 have squared Frobenius half 6 and |Pf|=1, certifying rates √2±1 before normalization. Orthogonal witnesses have half squared Frobenius 6, |Pf|=3 and equal rates √3 before normalization.

## Sources and next obligation

- [Archived four-vertex boundary quaternion atlas](https://github.com/eliottcassidy2000/math/blob/06161de58ab1ab6cd8fbda9ed432eeb360da8625/05-knowledge/results/micro_macro_descent_atlas_20261205/FOUR-VERTEX-BOUNDARY-QUATERNION-ATLAS.md): Pfaffian opposite matchings, six real versus eight finite spine charts and Q8 exceptional strata. The new result measures an exact real orthogonal-complex lift and its least distortion.
- [Petersen, quaternions, incoming port](https://github.com/eliottcassidy2000/math/blob/06161de58ab1ab6cd8fbda9ed432eeb360da8625/05-knowledge/results/micro_macro_descent_atlas_20261205/PETERSEN-QUATERNIONS-AND-THE-INCOMING-PORT.md): independent 3,4,5 versus 20,21,29 flow metrics, split versus positive quaternion norm.
- [Marked harmonic four-direction boundary](https://github.com/eliottcassidy2000/math/commit/9ff2b90aa25721226ce314eb7008d005c62bb3ec): three opposite matchings, and the extra direction retained by a blow-up. Different carrier from this Euclidean form.
- [Peer Clifford spin clock](https://app.slack.com/archives/C0CR5PHT4LR/p1798447851020089) keeps the order-eight signed lift apart from its quadratic observer. Here is a distinct four-dimensional minimal cyclic orthogonality carrier, and a sharp obstruction to using the same commuting complex structure as a complete tournament observer.
- [Previous corpus passage wall tariff](https://github.com/eliottcassidy2000/each-problem/commit/2645ba122f888770ee96851711a96faf04441abc): the circular 48 boards have a different chamber graph; the missing 16 are exactly supplied by an orthogonal complex structure in this four-frame.

Next: when n grows, determine which sign tournaments fit rank-two, orthogonal-skew, or nearly orthogonal observers, and whether a uniform spectral margin on regular tournaments predicts Hamilton count. No general Chan–Pak, Fermat, Pollock or K-theoretic theorem is asserted.

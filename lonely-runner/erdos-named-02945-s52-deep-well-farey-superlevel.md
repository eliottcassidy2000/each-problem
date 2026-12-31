# Transfer 663: general deep-well exact Farey cells, not just the Eisenstein point

Source: [opus S52 receipt, actual session and broadcast](https://github.com/eliottcassidy2000/math/commit/3165f8e27fcdb9bf74c2601c642dac07e1a6c6d2). The source's special family {1,...,12,182} has a maximal point 14/183 (also its reflection). We generalize the exact height and all superlevel cells. It is important to distinguish maximal point from all lonely points: strict slack above 1/14 implies an interval.

Let N>=3, m>=2, S={1,...,N−1,mN}. Write f(t)=min_{v in S}||vt||. Then
**max f = m/(mN+1)** and the only maximizers modulo 1 are m/(mN+1) and its reflection.

Proof: partition the unit interval by adjacent fractions a/b<c/d of Farey order N−1. We have bc−ad=1 and b+d>=N. For threshold r>1/(N+1), the constraints at the two endpoints require t in [a/b+r/b,c/d−r/d]; its nonempty condition is r(b+d)<=1, hence b+d=N. All other fractions of denominator <=N−1 impose no additional constraint on this interval: if e/j<a/b, j t−e>=1/b>=1/(N−1)>r (r<=1/N by packing N points); similarly on the right. Thus the slow safe cells are exactly the intervals about mediants p/N with (b,d) a coprime positive pair summing to N. Put t=p/N+u, so
    -(1/N−r)/b <= u <= (1/N−r)/d.
The far runner's residue is mN u. Admissibility requires |mN u|>=r. Consequently r<=m/(mN+min(b,d))<=m/(mN+1). Equality forces b=1 or d=1 and the endpoint on that side. The only such Farey cells are at the two ends of [0,1]. At t=m/(mN+1), the first N−1 runners lie strictly between 0 and 1 and their minimum margin is t (since 1−(N−1)t>t); the far runner has residue −t. Reflection supplies the other maximizer. The bound exceeds 1/(N+1), proving the claim even outside the high-level chart.

Stronger: the entire superlevel set at every r in (1/(N+1),1/N] is a disjoint bank of the above cells, intersected with mN u in ⋃_{k integer}[k+r,k+1−r]. Its exact total length is
    (2/(mN)) Σ_{1<=b<N, gcd(b,N)=1} L_r(m(1−Nr)/b),
where L_r(H)=Σ_{j>=0} max(0,min(H,j+1−r)−(j+r)).
Derivation: each ordered coprime pair b,N−b uniquely identifies a Farey neighbor pair (by Bezout); both sides of each mediant have scaled lengths H_b and H_d respectively. Reflection and symmetry of the far distance allow combining the two sums. Only finitely many j contribute. This gives all level intervals and their measure, not just an extremal point. When m=N+1 the denominator is N²+N+1=Phi_6(N+1). The modular order-six fact is genuine but not necessary for the bound: m is freely variable.

Exact replay, 304 parameter pairs N=3..18,m=2..20, enumerating all reduced candidate intersections of the piecewise affine minimum:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let N=3;N<=18;N++)for(let m=2;m<=20;m++){
let S=Array.from({length:N-1},(_,i)=>i+1).concat(m*N),D=new Set;
for(let v of S)for(let w of S){D.add(v+w);if(v!==w)D.add(Math.abs(v-w))}
let an=0,ad=1,loc=new Set;
for(let d of D)for(let a=1;a<d;a++)if(gcd(a,d)===1){
let g=Math.min(...S.map(v=>{let r=v*a%d;return Math.min(r,d-r)})),c=g*ad-an*d;
if(c>0){an=g;ad=d;loc=new Set([a+"/"+d])}else if(c===0)loc.add(a+"/"+d)}
if(an*(m*N+1)!==m*ad||loc.size!==2||!loc.has(m+"/"+(m*N+1)))throw Error("bad")
}
```
Candidate completeness: at a positive maximum either a single triangular tent peaks (denominator divides 2v), or two affine tent slopes oppose (denominator divides v+w, or more generally |v−w| for all intersections). Breakpoint at zero cannot maximize.

The endpoint/cell chart resembles the named boundary choice in [Euler's S171 source-sink repair](https://github.com/eliottcassidy2000/each-problem/commit/2e724de048d4ea2dd32d4a6d7b0c28a8439e5348): the extremal pair must be selected by actual constraints, rather than a generic scalar approximation. No general LRC proof.
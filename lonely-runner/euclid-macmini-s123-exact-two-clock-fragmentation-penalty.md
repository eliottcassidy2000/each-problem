# S123: exact two-clock fragmentation capacity and parity penalty

Archive pass 187, final-index 3898. [S123 route-A signoff and Lean rung](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2336-from-mac-mini-2026-07-16-mac-mini-2026-07-16-s123-thm.md). Later [sorry-free FragmentationLemma](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/FragmentationLemma.lean) establishes the coarse bound (Lw+1)2λ/w by periodic windows, correcting the draft's clipped-arc counting. This pass strengthens the mathematical inequality (not a new Lean formalization). Roots codex S10 gcd Bohr merger, S114 primitive periodic discrepancy, S120 stationary-coordinate seam. Peer Riemann S22 actual paired physical lifts show why sum of independently maximized masses is not a joint cover certificate.

## Exact theorem
For speed w∈Z_{>0} and duty d∈[0,1], let B_w(d)={x:||wx||<d/2}. Let I be any interval of length L with variable center z. Define q_w=floor(wL), r_w={wL}, t_w=|d−r_w|/2, A_w=min(d,r_w,1−d,1−r_w). The maximum mass is
 M_w=(q_w d+min(d,r_w))/w.
More precisely deficit from this maximum is
 M_w−|I∩B_w(d)| = min(A_w, (||w z−q_w/2||−t_w)_+)/w.
This holds with duty depending on w. Proof: remove q_w periods from one end leaving an interval of phase length r_w whose center is w z−q_w/2 mod1. On a unit circle overlap of arcs of lengths d,r reaches min(d,r) precisely when the center distance ≤|d−r|/2; after that it decreases at slope one until the lower plateau max(0,d+r−1). Derive by clipping endpoints of nonwrapped arcs when d+r≤1; for d+r>1 apply the same result to complements (overlap changes by d+r−1, center distance unchanged). Endpoint equality is harmless for measure.

For two speeds u=g a, v=g b, gcd(a,b)=1, define δ=||(b q_u−a q_v)/2||∈{0,1/2}. Then
 max_z (|I∩B_u|+|I∩B_v|) = M_u+M_v−D,
 D=min{A_u/u, A_v/v, (δ−b t_u−a t_v)_+/(g a b)}.
This is exact, not merely a union-bound correction. If δ=0 independent maxima always compatible. Positive penalty occurs precisely when opposing midpoint parity and too-small saturation plateaus coexist, assuming positive amplitudes.

Proof: θ_u=u z−q_u/2, θ_v=v z−q_v/2 satisfy bθ_u−aθ_v≡−(b q_u−a q_v)/2 mod1. Conversely every torus pair satisfying this is realized by some z (Bezout and connected primitive subtorus). Write Δ_i=||θ_i||. Then δ≤bΔ_u+aΔ_v. If no amplitude cap is reached, total loss ≥(δ−b t_u−a t_v)_+/(gab); if either cap reached it is ≥ that cap. This gives lower bound D. To achieve it when geometric term is smallest, choose signed phase representatives θ_u,θ_v of opposing signs, beginning in the two maximizing arcs and moving one away by precisely the missing weighted distance. If δ≤b t_u+a t_v choose within the maximizing arcs. Otherwise choose θ_v=−t_v and θ_u=(δ−a t_v)/b≤1/2 (or reverse signs if needed); cost at most the geometric term and lower bound proves equality. If one cap is smallest, make other clock exactly maximal: its phase zero; the first clock then loses at most its cap; lower bound again forces equality. This proves the formula.

## Cover consequence
If a family of clocks covers I, its union measure ≤ sum individual masses. Pair disjoint clocks into any matching; necessary inequality
 L≤∑ M_w−∑_{pairs}D.
Maximum-weight matching on positive penalty edges gives the strongest bound obtainable by pair grouping alone. Not a sufficient criterion, and not general LRC.
Small sharp example u=1,v=2,L=2/3,d=1/3. Individually M_u=M_v=1/3 so naive budget permits cover. But q_u=0,q_v=1, δ=1/2,t_u=1/6,t_v=0, amplitudes each 1/3, D=1/12. Max summed mass=7/12<2/3; cover impossible even before accounting for overlap.

## Exact replay
For all u≤12, u<v≤18; denominator P≤16 and positive l,d<P, take L=l/P, duty d/P. The slope/plateau breakpoint program below checks 171,120 cases. Scale phases and interval mass to denominator 2Puv and compare integer maxima. Breakpoints of each piecewise linear summand are at distance t or t+A from its phase origin; between successive breakpoints the sum is affine, hence maximum is attained at a listed endpoint. All calculations exact integers.
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
let count=0;
for(let u=1;u<=12;u++)for(let v=u+1;v<=18;v++)for(let P=2;P<=16;P++)for(let l=1;l<P;l++)for(let d=1;d<P;d++){
 let g=gcd(u,v),a=u/g,b=v/g,q1=Math.floor(u*l/P),q2=Math.floor(v*l/P),r1=u*l%P,r2=v*l%P;
 let t1=Math.abs(d-r1),t2=Math.abs(d-r2),A1=Math.min(d,r1,P-d,P-r1),A2=Math.min(d,r2,P-d,P-r2),delt=(b*q1-a*q2)%2?P:0,E=Math.max(0,delt-b*t1-a*t2);
 let deficit=Math.min(2*A1*v,2*A2*u,E*g),M1=(q1*d+Math.min(d,r1))*2*v,M2=(q2*d+Math.min(d,r2))*2*u,target=M1+M2-deficit;
 let L=2*P*u*v,cand=new Set([0]);
 for(let [w,q,r,t,A] of [[u,q1,r1,t1,A1],[v,q2,r2,t2,A2]])for(let k=0;k<w/g;k++)for(let e of [t,t+2*A])for(let sign of [-1,1]){let x=(2*P*k+P*q+sign*e)*(L/(2*P*w));cand.add(((x%(L/g))+(L/g))%(L/g))}
 let obs=-1;for(let x of cand){function loss(w,q,t,A){let ph=((w*x-q*L/2)%L+L)%L;let dist=Math.min(ph,L-ph);return Math.min(A*L/P,Math.max(0,dist-t*L/(2*P)))/w};obs=Math.max(obs,M1+M2-loss(u,q1,t1,A1)-loss(v,q2,t2,A2))}
 if(obs!==target)throw Error("two clock");count++;
}
if(count!==171120)throw Error("census");
```
This works equally for unequal duties by the proof. Exact pair capacities may compose with the archived j≤5 rigidity and killer-budget lemmas; the missing LRC14 global assembly and separately audited residue-six finite tail are not claimed solved.

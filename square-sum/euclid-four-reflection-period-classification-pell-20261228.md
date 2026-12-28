# Four-reflection square-sum paths: even drift closes at 15 and 16

Corpus pass 76, frozen chunk 103, lines 39758–40059. The corpus proves that the consecutive-square four-rail stencil 9,16,25,16 translates by -2 and forces b=4 under a particular endpoint convention. We remove the consecutive-square assumption and all endpoint conventions. For N≥12, a Hamilton path on [1,N] whose successive square sums repeat with period four and whose four-step translation has **even** drift exists exactly at N=15,16, with one path up to reversal at each. The odd drift branch has a finite Diophantine reduction, not a completed enumeration.

## Exact rail geometry

For square sums A,B,C,D, the four-fold composition x↦S−x translates by δ=D−C+B−A. The four subsequences of vertices at positions 0,1,2,3 mod4 are arithmetic rails with steps δ,−δ,δ,−δ. For N≥12, δ=0 repeats a vertex, and |δ|≥5 cannot cover the ≥5 residues occupied by [1,N] modulo |δ|. Thus 1≤|δ|≤4.

For |δ|=3 the four rails cover three residue classes, so one class has two rail pieces. Each has length at least q=floor(N/4); but 2q>ceil(N/3) for N≥12. Impossible. For |δ|=4 every rail must have a different residue class. The squares are 0 or1 mod4. If A=B mod4 the first and third rails coincide mod4. Otherwise A+C=B+D mod4 forces B=C and A=D mod4 (the sum of two 0/1 residues is an actual integer 0,1,2). The second and fourth rails then coincide mod4. Thus |δ|=4 is impossible too.

Let N=4q+r, 0≤r≤3, q≥3. Rail i has length L_i=q+[i<r]. For |δ|=1, all rails partition one consecutive chain into four intervals: choose their order along that chain (24 permutations). For |δ|=2, each residue class must receive two rails, since one or three pieces cannot cover its size (q≥3), and each class consists of consecutive step-2 intervals ordered by their least physical sites. Again one permutation of the four named rails specifies the two ordered pairs, first the odd class then the even class. Both signs of δ are retained. Thus 4·4·24 possible residue/order/sign charts suffice; reject those whose lengths do not fit the required residue sizes. This leaves 320 charts. Every chart has uniquely determined start sites s_i, affine in q, and labels
    A=s0+s1, B=s1+s2, C=s2+s3, D=s3+s0+δ.
All four must be squares; the labels are used when q≥3. Conversely the chart and four square conditions give a literal Hamilton path, with distinct vertices by construction. No graph search or assumption about monotone labeling beyond the actual period-four rail is needed.

## Even branch exact classification

Testing squares mod8 leaves six charts for δ=-2 and six for δ=+2. Eight are impossible because two equal-slope square forms differ by 1 or 4 while q≥3 (no such positive square pairs at these heights). Four charts survive:

|r|δ|labels in order|
|--:|--:|---|
|0|−2|2q+1,4q,6q+1,4q|
|0|−2|6q+1,4q,2q+1,4q|
|3|−2|2q+3,4q+4,6q+7,4q+4|
|3|2|4q+4,2q+3,4q+4,6q+7|

Set t²=q for r=0 and t²=q+1 for r=3. The remaining square labels are exactly x²=2t²+1 and z²=6t²+1. Hence each surviving chart is equivalent to the same classical simultaneous Pell equations. The positive integer solution (x,t,z)=(3,2,5) is unique, by [W. S. Anglin, Simultaneous Pell equations, Math. Comp. 65 (1996), 355–359](https://doi.org/10.1090/S0025-5718-96-00687-4) as specifically discussed for R=2,S=6 in [Katayama, Furuya and Nishioka, On Polygonal Square Triangular Numbers (2020), §§2.1–2.3](https://www-math.st.tokushima-u.ac.jp/journal/2020/2020-1.pdf#page=3). That paper also provides an elliptic-curve verification: (12t²+3,12txz) lies on E:y²=x³−x²−9x+9, and its reported integral points leave t=2 as the only positive integer possibility. The proof here invokes that published result, not a new independent solution of the Pell equations.

Therefore N=4t²−1=15 or N=4t²=16. The explicit path is
    8,1,15,10,6,3,13,12,4,5,11,14,2,7,9[,16].
The other chart at each order reverses this path. This strengthens the corpus's constrained consecutive-square statement: no other four-periodic even-drift square labeling works, whether or not its square roots are consecutive.

## Odd drift: a finite remaining search, not an all-order exclusion

For δ=−1 the mod8 screen leaves 34 charts; for δ=+1 it leaves 10. All are at r=0 or3. Each has at least two distinct positive square slopes in {2,3,4,5,6}. Any two distinct slopes a,b have nonsquare product. If x²=aq+c, y²=bq+d then (bx)²−ab y²=b(bc−ad). If RHS=0 there are no positive solutions; if it is nonzero, the generalized Pell equation has finitely many orbits under multiplication by powers of a fundamental integral norm-one unit. To see this, reduce the positive real embedding into [1,ε) using that unit; the other embedding is fixed norm divided by the first, so the bounded integer coefficient pair has only finitely many possibilities. Each orbit contributes O(log X) q≤X. Thus even without solving the remaining charts, the number of four-periodic admissible orders ≤X is O(log X), not positive density. In fact there are at least three inequivalent affine forms in each potentially realizable odd-drift chart: if only two distinct forms occur, either one appears three times and the other once (their difference must be 1, impossible for positive squares at these heights), or both appear twice (δ even or0). Proportional distinct slopes cannot both give positive squares. Choosing three nonproportional forms and multiplying gives a nonsingular cubic elliptic integral-point equation; Siegel implies finitely many q for each chart. We have not computed those integral points.

A finite exact scan through q≤1,000,000 (only testing candidate q obtained from first square root) gives no odd-drift path. It is not a proof of their nonexistence. All four even witnesses are as above. Finite replay: 320 physical charts, 42,665 first-square candidate checks:

```js
function perms(a){return a.length===0?[[]]:a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(y=>[x,...y]))}
function chart(N,delta,P){let d=Math.abs(delta),q=Math.floor(N/4),r=N%4,L=[0,1,2,3].map(i=>q+(i<r?1:0)),s=[],pos=0;
 for(let res=1;res<=d;res++){let x=res;for(let j=0;j<4/d;j++){let i=P[pos++],asc=delta*(i%2?-1:1)>0;s[i]=asc?x:x+d*(L[i]-1);x+=d*L[i]}if(x-d>N||x<=N)return null}
 return {s,L,A:[s[0]+s[1],s[1]+s[2],s[2]+s[3],s[3]+s[0]+delta]}}
let n=0,counts={},even=[],odd=[],sols=[],scans=0;
for(let r=0;r<4;r++)for(let delta of [-2,-1,1,2])for(let P of perms([0,1,2,3])){
 let a=chart(400+r,delta,P),b=chart(404+r,delta,P);if(!a||!b)continue;
 n++;let m=b.A.map((x,i)=>x-a.A[i]),c=a.A.map((x,i)=>x-100*m[i]);let ok=Array.from({length:8},(_,q)=>q).some(q=>m.every((x,i)=>[0,1,4].includes(((x*q+c[i])%8+8)%8)));if(!ok)continue;
 counts[delta]=(counts[delta]||0)+1;let p={r,delta,P,m,c};
 if(Math.abs(delta)===2){if(m.some((x,i)=>m.some((y,j)=>i<j&&x===y&&[1,4].includes(Math.abs(c[i]-c[j])))))continue;even.push(p)}else{if(m.every(x=>x===m[0]))throw Error("odd slope");odd.push(p)}
 for(let z=1;z*z<=m[0]*1e6+c[0];z++){if((z*z-c[0])%m[0])continue;let q=(z*z-c[0])/m[0];if(q<3)continue;scans++;if(m.every((x,i)=>Number.isInteger(Math.sqrt(x*q+c[i])))){let N=4*q+r,ch=chart(N,delta,P),w=Array.from({length:N},(_,i)=>ch.s[i%4]+delta*(i%2?-1:1)*Math.floor(i/4));if(new Set(w).size!==N||w.some(x=>x<1||x>N)||w.some((x,i)=>i>0&&!Number.isInteger(Math.sqrt(x+w[i-1]))))throw Error("path");sols.push([N,w])}}
}
console.log({n,counts,even,odd:odd.length,scans,sols})
```

## Connections

- [Henriksson weighted Pythagorean square-sum rotation](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/henriksson-weighted-pythagorean-square-sum-rotation.md) distinguishes the cyclicly completed 16-slot rotation from actual vertices at ports; N=15,16 are now exact in a different even-drift four-word grammar.
- [Session131 sharp residuewise seam bounds](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/session131_reflection_numeration_moonshine_20261031/square_sum/PROOFS.md) distinguishes endpoint incidences from graph connectivity; here ordering all four actual residue segments removes ambiguity.
- [Ternary CRT rail selector](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/chanpak_ternary_square_rails_crt_selector_20261209.md) keeps separate three quotient crossings and four physical rails. In this new grammar the number of rails bounds the drift, not the number of possible square labels.
- [Peer octal connector lower bound](https://github.com/eliottcassidy2000/each-problem/commit/26e16cb976ea0dd957f4d02ab4edab5ca5835cda) keeps actual nonprimitive ports; our even-drift classification is much narrower, not a general Hamilton path or cycle obstruction.

Next: solve the 44 odd-drift affine square charts via exact simultaneous Pell/elliptic integral point routines, retaining the actual path orientation and not just a common root. No unrestricted square-sum Hamilton theorem, Chan–Pak, Legendre, or Collatz conclusion is asserted.

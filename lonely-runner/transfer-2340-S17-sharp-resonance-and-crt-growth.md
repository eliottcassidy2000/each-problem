# S17 transfer: exact resonance constants and CRT separation for the two-cluster discrepancy

Sources: [session S17](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53624), [actual script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_ck_resonance-direct_kps-S17-wf.py), [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_ck_resonance-direct_kps-S17-wf.out), [HYP-2675](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-2675-lrc14-wide-branch-sector-ridge.md). The source's search of finitely many candidate w suggested a normalized coefficient near .05; it did not prove a supremum over all heights, and the part-D scan even includes w not exceeding the base maximum. We now distinguish admissible fixed rays from unrestricted integer w and determine a sharp asymptotic.

Let B_M={0,1,2,M,M+1,M+2}, M>2, and use the source seven-sector distribution p_t. Put Delta_M(w)=p0(B_M union {w})−p1(B_M)/7; p0(B_M)=0 because only five nonzero speeds are available for six inner colours. Require w>M+2.

## Results

1. For w=2M, Delta_M(2M) -> 6/343, and w Delta_M(w)/M -> 12/343. Thus sup w|Delta| is rigorously unbounded already at this fixed base size, with a genuinely admissible new maximum.
2. For each fixed integer ray w=aM+b, a>=1, where w is admissible eventually, its limit coefficient is given by an exact 14-by-14 residue table and three rational denominators b,b−a,b−2a. The sharp absolute supremum over all such FIXED-RAY limits is **5/98**, unattained. It is approached by b=2a and a -> infinity, a=1 mod14.
3. The unrestricted-w limsup is strictly larger:
   
   **limsup_(M -> infinity) sup_(w>M+2) w |Delta_M(w)| / M = 131/1372 = .0954810495... .**
   
   At fixed odd M mod7, the signed maximum and minimum divided by M have the exact limits in the table below. In particular along odd multiples of seven the negative limit −131/1372 is reached asymptotically by CRT-matching three distinct local clock residues. So the old approximately .05 coefficient is not the true asymptotic unrestricted supremum.

No wide-branch sector cap or general LRC claim follows merely from this discrepancy result.

## Exact seam and vertical compiler

For y modulo one define G(z) = integral_0^z (1_[0,1/7)(s)−1/7) ds, periodically continued. Its tent peak is 6/49 and mean is 3/49. At a physical scalar wall x let the missed colour immediately before it be s_- and immediately afterwards s_+, with absence of a single missed colour denoted by no term. Integrating the one-far indicator on each single-miss interval and telescoping gives
w Delta_M(w)=sum_wall [G(wx−s_-/7)−G(wx−s_+/7)].
The endpoints 0 and 1 have no contribution (all colours coalesce near them). This is the source exact signed primitive formula.

Use the two-variable base forms 0,x,2x,y,y+x,y+2x. On x slabs (l/14,(l+1)/14), l=0,...,13, the vertical y wall lines y=j/7−i x, i=0,1,2, plus the endpoints are in fixed order. Every crossing is at a multiple of 1/14; x-only colour walls are as well. Each single-miss interval has two seam entries (l,i,j,s,sign) with sign − lower, + upper. Exact midpoints (x=(2l+1)/28, vertical walls numerator 4j−i(2l+1) over28) give 68 entries, grouped 24,18,26 with signed totals −8,−2,+10. The integral of the single-miss vertical length on each slab equals length at midpoint times slab width because that length is affine. Summing gives Haar p1=25/196. The actual base distribution converges to Haar: freeze x on each 1/M interval, integrate fast coordinate y={Mx}; for each fixed linear form the changing slow part moves a sector boundary on O(1/M) mass, and the finitely many x-only jumps affect O(1/M) intervals. This proves the desired limit without assuming independence at finite height.

Physical seam grouping: let e_i=M+i. A wall with speed e_i has x=(m+j/7)/e_i, where j modulo7 specifies its wall colour. At that time y_i=e_i x=m+j/7, and the other far speeds e_h have phase y_i+(h−i)x. The adjacent singleton-miss data therefore agree exactly with the vertical seam at the corresponding base line for that x. Different far carriers share only O(1) walls because gcd(e_i,e_h)<=2; slow carriers also have only O(1) walls. Equivalently all coincidences occur on the finitely many x slab endpoints. Assign shared walls to one carrier; the normalized contribution of ambiguities is O(1/M) uniformly in w, since G is bounded. The vertical seam at y=0/1 is periodic, so the two endpoint entries for colour 0 combine into the one physical wall. For each seam and its slab, the remaining physical walls comprise a grid of step 1/e_i with the given colour residue. This is the key difference between a fixed global ray and three independently choosable carrier residues.

## Fixed rays: three reciprocal denominators

At w=aM+b, the phase at the e_i wall is a j/7+(b−ai)x modulo one. Dividing the physical sum by M, each grid sum tends to an integral on its slab (e_i/M ->1). Thus the limit of w Delta/M is the sum of the 68 signed integrals. For brevity subtract the mean of G, whose contributions cancel across all 68 signs.

Write d_i=b−ai and m=d_i l+2a j−2s. On m modulo14 define integer sequences
g(m)=98 G(m/14) = 6m for 0<=m<=2, 14−m for 2<=m<14,
Q(m)=2744 integral_0^(m/14) (G(y)−3/49)dy.
Explicitly Q(0..14)=(0,−6,0,11,20,27,32,35,36,35,32,27,20,11,0), periodically extended. For each i put A_i=sum_seams sign[Q(m+d_i)−Q(m)], Z_i=sum_seams sign 2[g(m)−6]. Then
2744 lim_M w Delta/M = sum_i (A_i/d_i if d_i nonzero; Z_i otherwise).
For a=2,b=0 the three summands are 84,4,8; limit 96/2744=12/343, Delta limit 6/343. Together with the Haar p1=25/196 this gives Haar p0 of the extended set 1/28. The fixed-ray identity can also be seen directly by integrating the one-far colour indicator in y before averaging x; all coefficients depend only on a,b modulo14, while the actual resonance distance remains in the denominators.

Sharp supremum certificate. The table has max |A_i|=(480,208,252). If all |d_i|>=7, the absolute unscaled coefficient is at most 940/7<140. For a>=200, at most one |d_i|<=6. If that denominator is nonzero its summand has absolute value <=83 (finite table), and the others at most 940/(a−6). If d_i=0, for i=0,1 the largest absolute Z is respectively 116,136, and the remaining terms are bounded by 460/a or 732/a, so each total is below 140. For i=2 all |Z|<=72 except a=1 or8 mod14, where Z_2=−140, A_0=56, A_1=62 or160. The exact total is −140+90/a or −140+188/a, strictly between −140 and 140 in this range. For 1<=a<200 and b within six of any of 0,a,2a, the finite test contains 7,605 pairs, all absolute values <140, maximum 27490/197 (a=197,b=394). These cases also harmlessly include a few inadmissible rays. This proves the fixed-ray supremum 140/2744=5/98, by taking a=1 mod14 ->infinity and b=2a.

## Full asymptotic: rational rotation denominator and compatible CRT phases

The particular finite base admits *arbitrary* w, potentially much larger than a fixed multiple of M. It is not sufficient to optimize a,b globally as a single ray. The wall group e_i has a separate residue W_i=w mod 7e_i. For each physical seam of this group the phase is W_i x−s/7 mod1. The whole sum is periodic in w with period 7 lcm(e_0,e_1,e_2); any residue admits arbitrarily large admissible w. For odd M the e_i are pairwise coprime and the moduli 7e_i have pairwise gcd7, so the three residues can be chosen independently subject to their common residue r mod7. This gives an exact finite algorithm for the true maximum at each odd M: assign shared walls once, calculate each group sum as a function of its residue W_i, take the group extrema with residue r mod7, then sum and optimize r. Unlike the source search of near-multiples, it does not miss huge CRT clocks.

We now prove a full asymptotic upper bound on these independent group extrema, including any possible rational resonance. Along an arbitrary sequence M -> infinity take subsequences with fixed M mod7, common r=w mod7, and W_i/e_i -> alpha_i in [0,7]. Consider any one carrier and a slab of its physical grid m. If alpha is irrational, averaging each nonzero Fourier mode of G gives a geometric sum bounded uniformly in grid length (for each fixed frequency). Normalized by M these modes vanish. If alpha=a/q is rational reduced, write b_e=q W−a e. This integer is o(e). When |b_e| -> infinity, the frequencies divisible by q have geometric-sum denominator of order |b_e|/e, so their normalized average also tends to zero; other frequencies have nonzero limiting denominators. The shift of phase from the fractional wall residue only multiplies each mode by a unit scalar. The use of Fourier mode approximation is justified because G is continuous with piecewise linear derivative and absolutely summable Fourier coefficients (integration by parts on its two linear pieces gives O(1/n^2)). Thus in either regime only the mean survives. Otherwise take a further subsequence with b_e=b fixed. Split the grid index m into its q residue classes, then the q Riemann sums converge to the average of G at q equally spaced phases. The compatibility condition is
b = q r−a(M+i) mod7.
The q equally spaced average has centered part
q^(-2)[ G_l(q theta)−mean(G_l) ], l=q mod7,
where G_l is the periodic primitive of 1_[0,l/7)−l/7, mean l(7−l)/98. Indeed differentiation shows the number of equally spaced points in [0,1/7) is floor(q/7) plus 1 when {q theta}<l/7; matching derivatives and subtracting the mean proves the identity. The centered term vanishes when l=0. Inserting the actual phase theta=a(m+j/7)/q+b x/q−s/7 gives the argument a j/7+b x−q s/7 (the a m term is integral).

For each carrier the same finite seam compiler now yields the centered normalized numerator
N_i(q,a,b)=q^(-2)(A_i/b if b!=0; Z_i otherwise),
on scale 2744. Use g_l(m)=98 G_l(m/14), equal to (7−l)m up to 2l, or l(14−m) thereafter; its mean numerator is l(7−l). Build Q_l by the increments g_l(m)+g_l(m+1)−2l(7−l) from Q_l(0)=0. The phase at a slab's left end is m=b*l_slab+2a*j−2*l*s (indices mod14). This retains the named rational denominator and actual offset. Again A_i is the signed Q_l difference and Z_i twice the signed centered g_l. The (uncentered) mean contributions sum to zero by the signed totals of the three groups.

### Complete finite range: no hidden unbounded candidates

The finite upper scan uses q=1,...,6, a modulo14 and |b|<=40 satisfying b=a(−M−i)+q r mod7. It intentionally relaxes any additional gcd/divisibility conditions on a,b,q, thus supplies an upper and lower envelope for all actual subsequential limits. For q=7 the centered part is zero. For q>=8 the individual absolute numerator is at most 24 times the group seam count divided by q^2, i.e. (576,432,624)/q^2, since |G_l−mean|<=12/98 and each slab length is 1/14. For q<=6 and |b|>40 the table gives max|A_i|/q^2 <=(480,208,252), so divide by41. For every choice of M mod7 and common r, the finite scan already supplies positive extrema at least (34,20,64/5) and negative magnitudes at least (29,25,45/2), respectively by carrier. Both tail bounds are strictly smaller componentwise. The uniform limit (zero centered value) cannot improve an extremum either. Hence this finite table suffices for the full upper/lower bound.

The extrema of the summed numerators over r are:

| M mod7 | maximum | minimum |
|---:|---:|---:|
|0|194|−262|
|1|166|−234|
|2|194|−640/3|
|3|198|−667/3|
|4|196|−236|
|5|214|−248|
|6|213|−233|

Divide by2744. Each of these 14 extrema is already attained in the finite relaxed table by q=1 for all three groups, as the replay verifies. With q=1 and odd M, set w = a_i e_i+b_i mod 7e_i for the corresponding named choices. The mod7 compatibility condition holds by construction, and generalized CRT supplies an actual integer w without any upper bound. Each group converges to the prescribed integral. Thus for every odd-M residue class these are the exact respective limits of the signed maximum and minimum over all admissible w. (For even M the same table is a valid upper/lower envelope; extra parity compatibility may tighten it, not enlarge it.)

The biggest absolute table value is 262. In particular for M=7 mod14, choose
w = 4M+8 mod 7M,
w = M+1 mod 7(M+1),
w = 5(M+2)−2 mod 7(M+2).
All are 1 mod7, so choose an admissible CRT representative. These contribute centered numerators −60,−136,−66, hence limit −262/2744=−131/1372. The relaxed upper envelope applies to even M as well, which proves the claimed unrestricted limsup over all integer M. Another simple CRT family, M=5 mod14, residues 4M+8,6(M+1)−1,M+2 all 0 mod7, attains −31/343; it already exceeds the whole fixed-ray envelope. Exact finite seam replay examples for the first family: M=21 w=1562 gives normalized −1065482/(520674·21); M=203 w=125868 gives −8108622396/(415983540·203); M=1995 w=11962028 gives −74262422927164/(389652603060·1995). These are convergence illustrations, not the proof of the asymptotic.

## Finite exact replay

The following V8/Node JavaScript generates the literal vertical seams, validates the fixed-ray denominator bounds and small-a exceptions, and computes the entire rational rotation envelope using exact integer numerator-denominator arithmetic. 7,605 fixed-ray comparisons and 142,884 compatible rational-candidate checks. The proof gives the rigorous tail and actual CRT realizations, so neither search is an extrapolation.

```js
console.log((()=>{

const assert=x=>{if(!x)throw Error("certificate failed")};
const mod=(a,m)=>(a%m+m)%m, pc=n=>{let k=0;while(n){n&=n-1;k++}return k};
const gcd=(a,b)=>{a=Math.abs(a);while(b)[a,b]=[b,a%b];return a};
const rat=(n,d=1)=>{if(d<0){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]};
const add=(x,y)=>rat(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);
const cmp=(x,y)=>x[0]*y[1]-y[0]*x[1];
const abs=x=>[Math.abs(x[0]),x[1]];
const F=[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]],S=[];
for(let l=0;l<14;l++){
 const x=2*l+1;let lines=[];
 for(let i=0;i<=2;i++)for(let j=0;j<=7*(i+1);j++){
  let y=4*j-i*x;if(y>=0&&y<=28)lines.push({i,j,y});
 }
 lines.sort((a,b)=>a.y-b.y);lines=lines.filter((a,i)=>i===0||a.y!==lines[i-1].y);
 for(let z=1;z<lines.length;z++){
  let lo=lines[z-1],hi=lines[z],mask=1;
  for(let [a,b] of F)mask|=1<<(Math.floor(7*(2*a*x+b*(lo.y+hi.y))/56)%7);
  let R=126&~mask;if(pc(R)!==1)continue;
  let s=Math.log2(R);S.push({l,i:lo.i,j:lo.j,s,sg:-1},{l,i:hi.i,j:hi.j,s,sg:1});
 }
}
assert(S.length===68);
const counts=[0,0,0],signed=[0,0,0];for(let s of S){counts[s.i]++;signed[s.i]+=s.sg}
assert(counts.join()==="24,18,26"&&signed.join()==="-8,-2,10");
function table(l,ray){
 const G=m=>{m=mod(m,14);return m<=2*l?(7-l)*m:l*(14-m)},mu=l*(7-l),Q=[0];
 for(let m=0;m<14;m++)Q.push(Q[m]+G(m)+G(m+1)-2*mu);
 assert(Q[14]===0);
 return Array.from({length:14},(_,a)=>Array.from({length:14},(_,b)=>{
  let A=[0,0,0],Z=[0,0,0];
  for(let {i,j,l:x,s,sg} of S){let d=ray?b-a*i:b,m=d*x+2*a*j-2*l*s;
   A[i]+=sg*(Q[mod(m+d,14)]-Q[mod(m,14)]);Z[i]+=sg*2*(G(m)-mu);
  }return {A,Z}
 }));
}
const ray=table(1,true);
function fixed(a,b){let {A,Z}=ray[mod(a,14)][mod(b,14)],s=rat(0);for(let i=0;i<3;i++){let d=b-a*i;s=add(s,d?rat(A[i],d):rat(Z[i]))}return s}
let Amax=[0,0,0],Z0max=[0,0,0],near=rat(0);
for(let a=0;a<14;a++)for(let b=0;b<14;b++)for(let i=0;i<3;i++)Amax[i]=Math.max(Amax[i],Math.abs(ray[a][b].A[i]));
for(let i=0;i<3;i++)for(let a=0;a<14;a++)for(let d=-6;d<=6;d++){let t=ray[a][mod(a*i+d,14)];if(!d)Z0max[i]=Math.max(Z0max[i],Math.abs(t.Z[i]));else{let v=abs(rat(t.A[i],d));if(cmp(v,near)>0)near=v}}
assert(Amax.join()==="480,208,252"&&Z0max.join()==="116,136,140"&&cmp(near,rat(83))===0);
for(let a=0;a<14;a++){let {A,Z}=ray[a][mod(2*a,14)];if(a===1||a===8){assert(Z[2]===-140&&A[0]===56&&A[1]===(a===1?62:160))}else assert(Math.abs(Z[2])<=72)}
let checks=0,maximum=rat(0);
for(let a=1;a<200;a++){
 const bs=new Set();for(let i=0;i<3;i++)for(let d=-6;d<=6;d++)bs.add(a*i+d);
 for(let b of bs){let x=abs(fixed(a,b));assert(cmp(x,rat(140))<0);if(cmp(x,maximum)>0)maximum=x;checks++}
}
assert(checks===7605&&cmp(maximum,rat(27490,197))===0&&cmp(fixed(2,0),rat(96))===0);
const tabs=Array.from({length:7},(_,l)=>table(l,false));
const Aover=[0,0,0];
for(let q=1;q<=6;q++)for(let row of tabs[q])for(let {A} of row)for(let i=0;i<3;i++)Aover[i]=Math.max(Aover[i],Math.abs(A[i])/(q*q));
assert(Aover.join()==="480,208,252");
function val(i,q,a,b){let t=tabs[q%7][a][mod(b,14)];return b?rat(t.A[i],b*q*q):rat(t.Z[i],q*q)}
let minHi=[null,null,null],minNeg=[null,null,null],rows=[],nscan=0;
for(let M=0;M<7;M++){let H=null,L=null,Hw,Lw;
 for(let r=0;r<7;r++){let hi=rat(0),lo=rat(0),hw=[],lw=[];
  for(let i=0;i<3;i++){let p=null,n=null,pa,na;
   for(let q=1;q<=6;q++)for(let a=0;a<14;a++)for(let b=-40;b<=40;b++){
    if(mod(a*(M+i)+b-q*r,7)!==0)continue;
    let v=val(i,q,a,b);nscan++;
    if(p===null||cmp(v,p)>0){p=v;pa=[a,b,q]}
    if(n===null||cmp(v,n)<0){n=v;na=[a,b,q]}
   }
   if(minHi[i]===null||cmp(p,minHi[i])<0)minHi[i]=p;
   if(minNeg[i]===null||cmp(abs(n),minNeg[i])<0)minNeg[i]=abs(n);
   hi=add(hi,p);lo=add(lo,n);hw.push(pa);lw.push(na);
  }
  if(H===null||cmp(hi,H)>0){H=hi;Hw={r,choices:hw}}
  if(L===null||cmp(lo,L)<0){L=lo;Lw={r,choices:lw}}
 }
 assert(Hw.choices.every(z=>z[2]===1)&&Lw.choices.every(z=>z[2]===1));
 rows.push({M,H,L,Hw,Lw})
}
const hi=[194,166,194,198,196,214,213],lo=[rat(-262),rat(-234),rat(-640,3),rat(-667,3),rat(-236),rat(-248),rat(-233)];
for(let m=0;m<7;m++){assert(cmp(rows[m].H,rat(hi[m]))===0&&cmp(rows[m].L,lo[m])===0)}
for(let i=0;i<3;i++){assert(cmp(minHi[i],rat(24*counts[i],64))>0&&cmp(minNeg[i],rat(24*counts[i],64))>0);
 assert(cmp(minHi[i],rat(Aover[i],41))>0&&cmp(minNeg[i],rat(Aover[i],41))>0)}
return {checks,maximum,nscan,counts,signed,minHi,minNeg,rows};

})());
```

## Scope and archive correction

The source's global plateau-max and direct wide bounds were based on finite bounded scans plus samples (the source's own final status notes the missing analytic passage), not proofs over all primitive 8-sets or all wide sets. Our normalized discrepancy theorem proves exactly the source's obstruction with an admissible new maximum and explains why optimizing only a single common scale ray underestimates the true supremum. The preceding [all-height two-far floor proof](https://github.com/eliottcassidy2000/each-problem/commit/2e0ccc5fd814a0daa42cf62926544b8e52097e8f) illustrates why a bounded-core direct cap can be established without such a scalar discrepancy constant. Neither result proves the unrestricted wide inequality.

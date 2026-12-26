# Exact Farey coverings and all-height seven consecutive external runners

Archive transfer 555, frozen index 4266 mac-mini July 19 S126. [Gap-level multi-peel and one-far source](https://github.com/eliottcassidy2000/math/commit/627b31a988f08f8cb7f6f0c37695f57b4c8ba7cb), [three-far window and journal](https://github.com/eliottcassidy2000/math/commit/38eacde2db39898be755a00fc2b97198fe338fa2), [mixed strip reflection](https://github.com/eliottcassidy2000/math/commit/af57618a65b1b4223fb701de6d30aa32f871c19c). The archived 569M raw / 51.5M filtered triple-census remains a source report, not independently rerun here. Its multi-peel leading duty term fails at k=7 at clearance 3/41. We explain that failure by exact Farey geometry and close an infinite seven-external subfamily without claiming arbitrary seven external speeds.

## 1. Exact cover windows for consecutive offsets

Take r≥2, duty β∈[1/r,1/(r−1)), offset points {0,t,...,(r−1)t} mod1. The equal centered closed arcs of length β around these points cover the circle iff the largest circular gap is ≤β.

For Farey neighbors A/s < B/v of order r−1, sv determinant one in the sense Bs−Av=1, put α=st−A, γ=B−vt. On the interior of the chamber the gaps are α, γ, α+γ with multiplicities r−s, r−v, s+v−r. Here is a direct proof of the version needed: from index i, the candidate clockwise successor has index i+s when i+s<r; otherwise i−v when i≥v; otherwise i+s−v. The first two conditions cannot both hold because s+v≥r. The three image intervals partition [0,r−1], and the forward circular distances are α,γ,α+γ respectively (each strictly positive). Their sum is vα+sγ=1. The true clockwise successor distances are each no larger and sum to one too, so all candidate gaps are exact. At Farey endpoints there are at most r−1 distinct points, hence coverage is impossible for β<1/(r−1).

If s+v>r the largest gap is α+γ, affine with endpoint values 1/s and 1/v, hence ≥1/(r−1). If s+v=r, the third gap is absent; the largest gap is max(α,γ), minimized at t₀=a/r=(A+B)/r with α=γ=1/r. Here s is the inverse of a modulo r, v=r−s. For Δ=β−1/r, the entire cover window in that chamber is exactly

[a/r − Δ/(r−s), a/r + Δ/s].

Since β<1/(r−1), these closed intervals stay inside the chambers. Thus the disjoint union over reduced a/r is the whole cover set. Its measure equals 2Δ ∑_{1≤s<r,gcd(s,r)=1} 1/s. For prime r the sum is the harmonic number H_(r−1). At β=1/r the windows collapse to precisely φ(r) rational points; β<1/r gives empty.

This means for every integer N and every t in a strict interior cover window, the seven (or r) translated speeds N,...,N+r−1 necessarily include one runner with ||(N+j)t||<β/2. Outside the windows some common fast phase exists, but the actual Nt need not be that phase at a fixed time. Do not confuse the closed cover calculation with strict safety at its endpoints.

For r=7, β=6/41, Δ=1/287. The six windows are exactly
[35/246,6/41], [35/123,47/164], [35/82,88/205], [117/205,47/82], [117/164,88/123], [35/41,211/246].
Total measure is 2(1/287)H₆=7/410 (H₆=49/20). On [0,1/2] the measure is 7/820. At λ=1/14 (β=1/7) they are just the six reduced phases a/7. At λ=3/41 (β=6/41), even arbitrarily high consecutive speeds cover each strict window, e.g. (35/246,6/41). This is a literal obstruction to extending any arbitrary-interval critical seven-fast refund at the larger duty.

## 2. Exact core widths improve the multi-peel constants without small-runner assumptions

At λ=3/41, find the widest strict good interval in [0,1/2] of each S⊂[1,13], |S|=13−k. Over all such cores, the smallest of those widths is in the table. Two independent algorithms (intersection of exact closed rational intervals, and event-cell sorting with midpoint sign check) agree on every minimum. There are 5,811 core cards.

|k|cores|min widest interval|all-big threshold (every external speed ≥B)|
|--:|--:|--:|--:|
|1|13|13/5412|61|
|2|78|22/3731|60|
|3|286|25/3608|97|
|4|715|31/2952|115|
|5|1287|17/1230|169|
|6|1716|92/5863|392|
|7|1716|11/533|critical obstruction|

For k≤6, one forbidden train at speed x loses at most βL+β(1−β)/x on an interval of length L: the primitive of the centered rectangular pulse has range β(1−β), scaled by 1/x. Summing gives strictly positive safe mass for all k added speeds ≥ B = floor(kβ(1−β)/[(1−kβ)L])+1. This derives the table directly without assuming the source's small-runner floors; it improves 297,265,287,343,468,903 to 61,60,97,115,169,392 for the stated cores. It does not replace prior exact all-height classifications for k≤6. The sole minimum k=7 core is {1,6,7,8,10,13} with width 11/533.

## 3. Every six-core plus seven consecutive external speeds clears strictly above 3/41

**Theorem.** For every six-element S⊂[1,13] and integer N≥14, M(S∪{N,N+1,...,N+6})>3/41. This is an all-height restricted seven-far result (not general LRC).

Proof for N≥23800. Take the core's strict interval I⊂[0,1/2] of length at least 11/533. By section 1, its part outside the three half-circle cover windows has length ≥D=11/533−7/820=129/10660. Put ε=D/12=43/42640. Enlarge each of the three closed windows by ε on each side. Removing them from I leaves length ≥D−6ε=D/2 in at most four components. Choose a surviving interval J of length ≥D/8. At each t in J, the largest gap among {0,t,...,6t} exceeds β by at least ε: in chambers with mediant denominator 7, the two linear gap slopes have absolute value ≥1, so distance ε from the window yields excess ≥ε. In other chambers the gap is ≥1/6, which exceeds β+ε. Thus the common fast phase has a safe arc of length ≥ε.

Partition J into complete periods of length 1/N of Nt, dropping the at most two incomplete ends. In each complete period freeze t at its left endpoint; all seven forbidden arc centers move by at most 6/N on that period. Trim the frozen safe arc by 6/N at each end. The remaining arc has length ≥ε−12/N≥ε/2 and is safe throughout the period. Nt traverses the entire circle once per period, so contributes at least ε/(2N) strictly safe time. Because N≥23800≥24/ε and N≥4/|J|, complete periods cover ≥|J|/2. Consequently safe measure on J is at least ε|J|/4≥D²/384, positive. All widths are rational; 24/ε=1023360/43<23800.

Finite part N=14,...,23799. Exact reduced rational phase scan encoded all 1,716 cores simultaneously as a bitset. For a phase a/q, remove every core containing a speed with 41||va||_q≤3q (strict safety). Precompute for each N mod q whether the seven consecutive far residues all satisfy that strict inequality. Union compatible core masks over q≤47. This verifies all 23,786 N values, i.e. 40,816,776 boards; no failures. The maximum least strict-witness denominator is 47: exactly one board requires it, S={1,2,3,5,8,11}, N=8395, witness 5/47 with clearance 4/47. The weak ≥3/41 version has maximum least denominator 45, exactly one board S={1,2,3,5,11,13}, N=11550, witness 17/45 clearance4/45. No filter or conjectural floor was used.

For the finite part, a strict rational witness q≤47 has margin ≥1/(41·47); max speed ≤23805, so the unit-circle safe mass is ≥2/(41·47·23805). This and the large N bound prove uniform positive safe mass for this infinite subclass.

### Phase-bank consequence

The least fixed phase-bank cardinality for all consecutive-seven boards up to height H is Θ(log H). The uniform safe-mass lemma yields upper order by the greedy averaging from [transfer 554](https://github.com/eliottcassidy2000/each-problem/commit/1e6ea99a4420314c2f34b3441958eabc7ad9fd9f). The lower order follows by keeping S=[1,6], shifting the seven consecutive missing AP values 7..13 by the common shift 360360 n from that proof. Any K prescribed real phases have a simultaneous return n≤575^K, rendering them below λ, while the board remains consecutive. Thus fixed small denominator lists still cannot prove the infinite family. This is not a lower bound for a speed-aware witness algorithm.

## 4. Replay

First algorithm (Farey event sorting independent of the claimed gap formula) verified r=2..60 and eight β values per r, β=[8(r−1)+b]/[8r(r−1)], b=0..7. All 472 cases, 175,112 Farey chambers and 8,808 cover intervals matched. Independent core widths and finite consecutive scan follow.

```js
let gcd=(a,b)=>b?gcd(b,a%b):a,rat=(a,b)=>{if(b<0){a=-a;b=-b}let c=gcd(Math.abs(a),b);return[a/c,b/c]},cmp=(a,b)=>a[0]*b[1]-a[1]*b[0],min=(a,b)=>cmp(a,b)<0?a:b,max=(a,b)=>cmp(a,b)>0?a:b;
let counts=0,windows=0,chambers=0;
function cover(r,p,q){
 let br=[...new Map(Array.from({length:r-1},(_,i)=>i+1).flatMap(d=>Array.from({length:d+1},(_,a)=>[rat(a,d).join("/"),rat(a,d)]))).values()].sort(cmp),out=[];
 for(let i=0;i<br.length-1;i++){
  chambers++;
  let L=br[i],R=br[i+1],M=rat(L[0]*R[1]+R[0]*L[1],2*L[1]*R[1]),v=Array.from({length:r},(_,k)=>[k,Math.floor(k*M[0]/M[1]),(k*M[0])%M[1]]).sort((a,b)=>a[2]-b[2]);
  for(let j=0;j<r;j++){
   let a=v[j],b=v[(j+1)%r],m=b[0]-a[0],c=a[1]-b[1]+(j===r-1?1:0);
   if(m>0)R=min(R,rat(p-c*q,m*q));
   else if(m<0)L=max(L,rat(p-c*q,m*q));
   else if(c*q>p)L=[2,1];
  }
  if(cmp(L,R)<=0)out.push([L,R]);
 }
 return out;
}
function formula(r,p,q){
 let out=[];
 for(let a=1;a<r;a++)if(gcd(a,r)===1){
  let s=1;while(a*s%r!==1)s++;let t=r-s;
  out.push([rat(a*q*t-(p*r-q),r*q*t),rat(a*q*s+(p*r-q),r*q*s)]);
 }
 return out;
}
for(let r=2;r<=60;r++)for(let b=0;b<8;b++){
 let p=8*(r-1)+b,q=8*r*(r-1),a=cover(r,p,q),z=formula(r,p,q);
 if(JSON.stringify(a)!==JSON.stringify(z))throw Error([r,p,q]);counts++;windows+=a.length;
}
if(counts!==472||windows!==8808||chambers!==175112)throw Error([counts,windows,chambers]);

let mins=Array(8).fill(null),cnt=Array(8).fill(0);
for(let mask=0;mask<8192;mask++){
 let S=[];for(let v=1;v<=13;v++)if(mask>>(v-1)&1)S.push(v);let k=13-S.length;if(k<1||k>7)continue;
 let U=[[0,1],[1,2]];
 for(let v of S)for(let c=0;c<=v/2+1;c++)for(let s of [-1,1]){
  let a=c*41+s*3,b=41*v;if(a>=0&&2*a<=b)U.push([a,b]);
 }
 U.sort(cmp);let w=[0,1];
 for(let i=1;i<U.length;i++){
  let l=U[i-1],r=U[i],d=cmp(r,l);if(d<=0)continue;
  let P=l[0]*r[1]+r[0]*l[1],Q=2*l[1]*r[1];
  if(S.every(v=>{let z=v*P%Q;return Math.min(z,Q-z)*41>=3*Q})){
   let z=[d,l[1]*r[1]];if(cmp(z,w)>0)w=z;
  }
 }
 if(!mins[k]||cmp(w,mins[k])<0)mins[k]=w;cnt[k]++;
}
mins=mins.map(x=>x?x.map(y=>y/gcd(...x)):null);
if(JSON.stringify(mins)!=='[null,[13,5412],[22,3731],[25,3608],[31,2952],[17,1230],[92,5863],[11,533]]')throw Error(mins);

let cores=[],co=Array(14).fill(0n);
for(let mask=0;mask<8192;mask++){
 let S=[];for(let j=0;j<13;j++)if(mask>>j&1)S.push(j+1);if(S.length!==6)continue;
 let i=cores.length;cores.push(S);for(let v of S)co[v]|=1n<<BigInt(i);
}
let F=(1n<<BigInt(cores.length))-1n;
function finite(strict,Q){
 let tab=[[],[]],accept=(v,q)=>strict?41*v>3*q:41*v>=3*q;
 for(let q=2;q<=Q;q++){
  let t=Array(q).fill(0n);
  for(let h=1;h<=q/2;h++)if(gcd(h,q)===1){
   let cm=F;
   for(let v=1;v<=13;v++){let r=v*h%q;if(!accept(Math.min(r,q-r),q))cm&=~co[v];}
   if(!cm)continue;
   let good=Array.from({length:q},(_,x)=>{let r=x*h%q;return accept(Math.min(r,q-r),q)?1:0});
   let cnt=0;for(let x=0;x<7;x++)cnt+=good[x%q];
   for(let x=0;x<q;x++){if(cnt===7)t[x]|=cm;cnt+=good[(x+7)%q]-good[x];}
  }
  tab[q]=t;
 }
 let last=[];
 for(let N=14;N<23800;N++){
  let m=F;for(let q=2;q<=Q-1;q++)m&=~tab[q][N%q];
  if(m){
   if(m&~tab[Q][N%Q])throw Error([strict,N]);
   for(let j=0;j<cores.length;j++)if(m&(1n<<BigInt(j)))last.push([N,cores[j]]);
  }
 }
 return last;
}
if(JSON.stringify(finite(false,45))!=='[[11550,[1,2,3,5,11,13]]]')throw Error("weak");
if(JSON.stringify(finite(true,47))!=='[[8395,[1,2,3,5,8,11]]]')throw Error("strict");
```

Archive lenses: [original simultaneous multi-peel](https://github.com/eliottcassidy2000/math/commit/175f1f41b2b79baac66f3e3708fb4897d0426518), [shared-phase unequal-gap line](https://github.com/eliottcassidy2000/math/commit/74606fab00f2ce548401f638646cee4239b2de83), [LRC60 plateau constant](https://github.com/eliottcassidy2000/math/commit/c04df88c36fde5b2a7ff88e013dc152112e09267). The [peer weighted Fibonacci strip](https://github.com/eliottcassidy2000/each-problem/commit/dfe50b9afe840504ad2ba738212760a7252cd4c7) is another literal local decomposition (monominoes+1), not the same as the Farey gap partition. The [peer seven-killer refund at 1/14](https://app.slack.com/archives/C0CR5PHT4LR/p1798314187387069) is complementary: the present construction exhibits the exact obstruction when the duty increases to 6/41, then escapes it using the six-core geometry. Next: offsets with one hole or a bounded integer offset bank, where the common fast phase can have other exact cover windows.

# S84: shifted-sector probes recover the dense event with explicit error

Source [codex S84](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50740), actual [LRCWitnessBonferroni.lean](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCWitnessBonferroni.lean) and [KPS reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/witness-floor-is-the-p0-wide-bound.md). The Lean glue is conditional and the reflection asks for the quantitative difference p0-D. Its suggested interpretation as a boundary-equality locus is false.

Let X be a nonempty finite phase set on the unit circle, q>=2, delta=1/q, and g_1,...,g_r its circular gap lengths. A shifted sector grid has q half-open bins of length delta, starting at theta+j delta; shifts theta are taken modulo delta. Let C_theta denote all q bins occupied. Let D denote max gap <=delta. Obviously D implies C_theta for every theta (including exact equal-gap boundaries). Conversely if some gap >delta, a sector can be placed strictly inside it. Thus

    D = intersection_{theta mod delta} C_theta.

More precisely if the gap is (a_i,b_i) in a chosen lift, its empty-bin shifts are, up to endpoints, the projection of (a_i,b_i-delta) modulo delta, empty when g_i<=delta. The normalized continuous shift-failure probability is exactly the length of the UNION of these marked projected arcs divided by delta. Each arc has length min(delta,(g_i-delta)_+), so the maximum of these lengths lower-bounds the union and their sum upper-bounds it. The named projected positions matter: equal gap lengths alone do not give the union unless their projected starts are also known. This is distinct from the anchored C_0 event.

## Finite deterministic shifted probes

For L>=1, test theta_j=j delta/L, 0<=j<L. If every C_theta_j holds, max gap <= delta+delta/L: a gap longer than this would project an interval of empty-bin shifts of length >delta/L and necessarily hit one probe. Conversely dense implies all probes. For integer phase offsets E, define the slow-time events D(E) and D_L(E) = intersection of these L shifted cover events. Let B be the number of distinct signed nonzero differences of E. Then

    0 <= mu(D_L(E))-mu(D(E)) <= B/(qL).

Proof: an x in the difference has gap in (delta,delta+delta/L]. Except for the one-point phase set, the gap has two distinct endpoints, so frac((b-a)x) lies in that interval for some nonzero signed offset difference b-a. Each such event has measure <=delta/L, by Haar preservation. Union bound over distinct differences. If the phases all coincide, q>=2 makes all-cover impossible, so no omitted exception. The same bound holds after intersecting both events with an arbitrary measurable marked safe bank G. This provides a finite deterministic approximation to the global dense event with uniform error independent of the numeric offset span. It does not prove the desired global cover bound or Part A.

## Literal counterexample to boundary-only difference

For E=0,1,...,6, t in (1/7,1/6), every anchored bin [j/7,(j+1)/7) is occupied by jt, but gap t>1/7. Thus p0-D contains an OPEN interval of positive measure, not just a gap-equality locus. For k=8..13 the same phenomenon occurs; the exact rational census below includes every binding consecutive shape (p0 anchored because 0 is present).

- k=7: p0=31/210, D=0/1, p0-D=31/210.
- k=8: p0=481/1470, D=44/735, p0-D=131/490.
- k=9: p0=2447/5880, D=47/294, p0-D=1507/5880.
- k=10: p0=8899/17640, D=11/49, p0-D=4939/17640.
- k=11: p0=3419/5880, D=824/2205, p0-D=733/3528.
- k=12: p0=121103/194040, D=10432/24255, p0-D=4183/21560.
- k=13: p0=14573/21560, D=601/1078, p0-D=2553/21560.

The exact scan used 407 breakpoints with denominator 2522520, zero dense-but-not-cover cases. The source's pure nuConsec values match 1-D for these rows. The following replay is elementary exact integer arithmetic.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const D=7*Array.from({length:13},(_,i)=>i+1).reduce((a,b)=>a/gcd(a,b)*b,1);
let cuts=new Set([0,D]);
for(let d=1;d<=13;d++)for(let j=0;j<=7*d;j++)cuts.add(j*D/(7*d));
let a=[...cuts].sort((a,b)=>a-b);
for(let k=7;k<=13;k++){
 let p0=0,dense=0,extra=0;
 for(let i=1;i<a.length;i++){
  let t=a[i-1]+a[i];
  let phases=Array.from({length:k},(_,e)=>e*t%(2*D)).sort((a,b)=>a-b);
  let b=0;
  for(let p of phases)b|=1<<Math.floor(7*p/(2*D));
  let g=2*D-phases.at(-1)+phases[0];
  for(let j=1;j<phases.length;j++)g=Math.max(g,phases[j]-phases[j-1]);
  let cover=b===127,den=7*g<=2*D;
  if(den&&!cover)throw Error("inclusion");
  let w=a[i]-a[i-1];
  if(cover)p0+=w;
  if(den)dense+=w;
  if(cover&&!den)extra+=w;
 }
 let frac=x=>{let g=gcd(x,D);return x/g+"/"+D/g};
 console.log(k,frac(p0),frac(dense),frac(extra));
}
```

Three archive lenses: [empty window vs family](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L14967-L14975), [geometric obstruction avatars](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L36593-L36601), [cover polynomial and lost interactions](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68111-L68119). Related [compactness and exit atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/compactness-vs-construction/README.md). This is a uniform finite observation error, not a proof of LRC.

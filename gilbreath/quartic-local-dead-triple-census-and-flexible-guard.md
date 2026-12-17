# Exact waived-handoff budget on the full quartic wheel

Extend the [three-checkpoint obstruction at intercept 135](https://github.com/eliottcassidy2000/math/blob/b2e6febefd73c9ab843ae9c0a78ce5e80c066b6a/research/gilbreath-quartic-no-universal-overlap-period-three-phase-obstruction.md). With arbitrary palette changes, 14,895 of the 15,015 intercepts admit a periodically repeated schedule under the two-checkpoint handoff guard. At 80 intercepts one waived handoff per lap is necessary and sufficient; at the remaining 40 exactly two are necessary and sufficient. These counts do not assume single-bit changes, and make no claim about actual consecutive prime gaps.

## The exact local criterion

Write A_j for the palettes safe at checkpoint j, and let a waiver be a boundary at which changing palette requires only the two ordinary safety checks (old at j, new at j+1). With the previous+current guard, every unwaived boundary j→j+1 requires both palettes in A_j∩A_{j+1}. A hold automatically satisfies that condition. Consequently a schedule exists iff each checkpoint j has a palette safe there and at each adjacent checkpoint whose incident boundary is not waived. Necessity is immediate; for sufficiency choose one such palette independently at each checkpoint. The endpoint choices simultaneously satisfy the constraints on each unwaived boundary. This argument works cyclically and gives a schedule with a full-wheel period.

There are no empty single or adjacent-pair sets anywhere on this wheel. Therefore the only remaining constraints are triples with empty intersection: a waiver must meet at least one of their two inside boundaries. There are 160 such triples distributed among 120 intercepts. Forty intercepts have two, and their two starts are always 2,730 apart in cyclic distance. Thus their two-boundary sets are disjoint, giving the exact zero/one/two waiver law.

## Allowing either side at each switch does not help

For three checkpoints with no common safe palette, no schedule using adaptive left-versus-right guard choice can cross them. If the palette holds across the first boundary, it must be safe at the final checkpoint too: the second boundary either holds or requires the old palette safe at the new checkpoint. If it switches at the first boundary and checks previous+current, the middle palette must be safe at the first checkpoint and must still be safe at the final checkpoint. If it instead checks current+next, the original palette is safe at all three. A contradiction in every case. Thus adaptive guard direction cannot lower either waiver count: each dead triple needs a waiver by the same local argument, and the fixed previous+current rule attains the count. The no-waiver criterion is unchanged for fixed current+next on a cyclic schedule, since it checks the same pairs of checkpoints shifted one index along the palette sequence.

## Replay

The eight owner offsets and contradictory pairs are those in the linked peer replay. Safety can differ from the all-safe state only at 120 shift residues. The sparse census marks all quartic preimages of those residues for each intercept. First check disjoint adjacent pairs starting at a marked checkpoint; a skipped pair starts with the full palette set and cannot be empty (all safety sets here are nonempty, which follows directly from the computed T masks). Then only triples starting at a marked checkpoint can have empty intersection, since a skipped triple is just the intersection of its final pair.

Archive draws: [local blocker certificates](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-1239-two-blocker-curvature-erasure-guardrail.md), [two charts on an overlap](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/absolute_shtuka_quaternion_uniformizer_exact_overlap_20261210.md), [integer CRT enumeration](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/a000568_crt_v2.c). The transfer is the local blocker versus multi-lap distinction; no comparison to actual primes is inferred.
```js

const P=[3,5,7,11,13],D=[0,2,6,8,30,32,36,38],N=[60,62,66,68,-30,-28,-24,-22],Q=15015;
const E=Array.from({length:256},(_,e)=>e).filter(e=>!(e&(e>>4)&15));
const T=[], J=Array.from({length:Q},()=>[]), K=[];
for(let s=0;s<Q;s++){
 const k=(d,ps)=>ps.some(p=>(s+d)%p===0);
 let bv=0,fv=0,nv=0;
 for(let i=0;i<8;i++){if(k(D[i],P.slice(0,4)))bv|=1<<i;if(k(D[i],P))fv|=1<<i;if(k(N[i],P))nv|=1<<i;}
 const z=[0,0,0]; E.forEach((e,i)=>{if(((bv & (255^e))|((fv&nv)&e))!==255)z[i>>5]|=1<<(i&31);});
 if(!(z[0]|z[1]|z[2]))throw Error('empty checkpoint');
 T.push(z);if(z[0]!==-1||z[1]!==-1||z[2]!==131071)K.push(s);
}
for(let j=0;j<Q;j++)J[((j*j%Q)**2+3*j)%Q].push(j);
const t=new Int32Array(Q), mark=new Int32Array(Q);let hist={},ph={}, minj=Q, example, first=[], ntot=0,ptot=0, cluster={};
for(let b=0;b<Q;b++){
 const seq=[];for(const s of K)for(const j of J[(s-b+Q)%Q]){t[j]=s;mark[j]=b+1;seq.push(j);}
 let np=0,nt=0, dead=[];
 for(const j of seq){
  const k=(j+1)%Q,l=(j+2)%Q, z=T[t[j]];
  let a=z[0],c=z[1],d=z[2];
  if(mark[k]===b+1){const A=T[t[k]];a&=A[0];c&=A[1];d&=A[2];}
  if(!(a|c|d))np++;
  if(mark[l]===b+1){const A=T[t[l]];a&=A[0];c&=A[1];d&=A[2];}
  if(!(a|c|d)){nt++;dead.push(j);if(!example)example=[b,j];minj=Math.min(minj,j);}
 }
 if(dead.length===2){const d=Math.abs(dead[0]-dead[1]),h=Math.min(d,Q-d);cluster[h]=(cluster[h]||0)+1;} hist[nt]=(hist[nt]||0)+1;ph[np]=(ph[np]||0)+1;ntot+=nt;ptot+=np;
 if(b===135){first=seq.filter(j=>{const k=(j+1)%Q,l=(j+2)%Q, V=[j,k,l].map(w=>mark[w]===b+1?T[t[w]]:[-1,-1,131071]);return [0,1,2].every(i=>!(V[0][i]&V[1][i]&V[2][i]));}).sort((a,b)=>a-b);}
}
const out=[K.length,hist,ph,ntot,ptot,example,minj,first,cluster];
if(JSON.stringify(out)!=='[120,{"0":14895,"1":80,"2":40},{"0":15015},160,0,[135,12503],803,[12503],{"2730":40}]')throw Error("handoff census");
console.log(out);
```

# S6023 — complete marked-time sampling law for the golden conductor

Source [one isothermal stress, two golden transports, one pentagon](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/nemenyi_mac_lane_conductor_pentagon_20261209/README.md); adjacent [golden ramified transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/golden_quintic_ramified_transport_20261209/README.md) and one-sided arithmetic reads. The old pentagon uses proper subblocks to avoid a singular complete Dirichlet interval. Here all marked sample schedules and every adversarial row-noise budget have an exact answer.

## Model

Let l be an odd prime, f_l the real cyclotomic polynomial, B=Z[x]/((x-2) f_l), R=B/l^k B. Put d=(l+1)/2, A=[[x,-1],[1,0]], C_0=0, C_1=1, C_(t+1)=x C_t-C_(t-1). A^l=I+f_l J with J=[[1,-1],[1,-1]], J^2=0. The source proves this by both normalized branches and injectivity over Z. Observe the sequence u_t satisfying u_(t+1)=xu_t-u_(t-1) with two arbitrary samples u_0,u_1 in R. In the elastic example these are physically motivated pressure/deviator samples, but the present noise law applies to this full algebraic register, not arbitrary stress fields.

The ring R has size l^(kd) and x-2 is nilpotent modulo l. For t not divisible by l, C_t(2)=t so C_t is a unit in R. For t=l a, exact A^(la)=I+a f_l J implies C_t=a f_l. Multiplication by f_l sends g to g(2) f_l. In the free polynomial basis f_l is primitive (monic), so its multiplication has one nonzero Smith slot, equal to 1 over Z; evaluation g(2) is surjective. For a nonzero integer t divisible by l and j=v_l(t), the image of C_t multiplication therefore has size l^max(0,k-j+1).

## Arbitrary marked sample reconstruction

Select distinct physical times t_i (can repeat residues), and let t_0 be any anchor among them. Since A is invertible, the unknown state can be taken as (u_t0,u_(t0+1)). The observation map has a fixed first coordinate and the remaining readings differ from known anchor terms by C_(t_i-t0) times the second coordinate.

If any two sample times have different residues mod l, their readings uniquely recover the full state. Otherwise all differences are multiples of l. Let j be the minimum valuation of the nonzero differences, or infinity if there are no others. The stack has exactly one possible nonzero Smith slot l^(j-1) after subtracting known anchor values; each remaining difference is a multiple of the minimum-valuation slot by an element of Z_l. Accordingly every admitted transcript has exactly

    l^(kd-max(0,k-j+1))

possible initial states, with max(0,k-infinity+1)=0. When the observations remain on one phase, retaining all depths of successive laps still cannot recover d-1 freely varying coefficient directions. The case l=5 has d=3; e.g. observing times 0,5,10 at depth k leaves 5^(2k) states, while 0,25,50 leaves 5^(2k+1) for k>=1.

## Exact error and erasure code

For a schedule of n samples let m_r count samples with residue r mod l. Equip transcripts with Hamming distance in whole R-valued samples. The minimum distance between transcripts of distinct initial states (zero allowed for failure of injectivity) is exactly

    D=n-max_r m_r.

Proof: by linearity compare with the zero state. A nonzero state cannot give two zero readings at different residues, since their difference gives a unit C_t. Conversely choose a time of a most frequent residue r, prescribe u_r=0 and u_(r+1)=x-2. The latter is nonzero in R and is killed by f_l, so the entire state is invariant under the l-step lap even in the glued ring, and u_t=0 for all times in residue r. No other residue can vanish. This witnesses the minimum exactly at every depth. The proof is intrinsic to actual named times, not an asymptotic spectral surrogate.

For e wrong samples and f erased samples, deterministic unique recovery of the state for all allowed corruptions is possible iff n-max m_r>=2e+f+1. Necessity follows by splitting the support of a minimum-distance pair into f erased and at most e changes on either side; sufficiency is the standard disjoint-ball argument. With unrestricted distinct integer times one can balance all l residues, giving max m_r=ceil(n/l) and **minimum n=ceil(l(2e+f+1)/(l-1))**. At l=5: one error needs 4 samples on distinct residues; one error plus one erasure needs 5; two errors need 7; repeated 5-step readings never suffice. Counting whole coefficient-ring samples (not individual bits) is essential.

## Finite replay

Use delta=x-2; for l=3, f=delta+3; for 5, f=delta^2+5delta+5. With coefficient vector a in basis 1,delta,..., multiplication x a is 2a plus shifted a minus the top coefficient times the relation delta f=0. Exhaust every nonzero (u0,u1):

```js
for(let [l,k,f] of [[3,1,[3,1]],[3,2,[3,1]],[5,1,[5,5,1]]]){
 let M=l**k,d=f.length,N=M**d;
 let mod=a=>(a%M+M)%M;
 function coeff(n){let a=[];for(let i=0;i<d;i++){a.push(n%M);n=Math.floor(n/M)}return a}
 function mulx(a){let b=a.map(x=>2*x);for(let i=1;i<d;i++)b[i]+=a[i-1];for(let i=1;i<d;i++)b[i]-=a[d-1]*f[i-1];return b.map(mod)}
 let P=[[0,1,2,3,4,5,6,7,8],[0,l,2*l,3*l],[0,1,l,l+1,2*l,2*l+1],[0,l+1,2*l+2,3*l+3]],mins=P.map(()=>Infinity);
 for(let z=0;z<N;z++)for(let w=0;w<N;w++){
  if(!z&&!w)continue;let a=coeff(z),b=coeff(w),seq=[a,b];
  for(let t=2;t<=Math.max(...P.flat());t++){let c=mulx(b).map((e,i)=>mod(e-a[i]));seq.push(c);a=b;b=c}
  for(let i=0;i<P.length;i++)mins[i]=Math.min(mins[i],P[i].filter(t=>seq[t].some(Boolean)).length)
 }
 console.log(l,k,N*N-1,mins)
}
```

22,264 nonzero states, 89,056 schedule-distance controls: (3,1) 80 and distances (6,0,3,2); (3,2) 6560 and same distances; (5,1) 15624 and (7,0,3,3).

## Connections

S6020's contracted graph girth gives exact distance for terrace degree read; the conductor uses the corresponding physical support of residue classes. S6018's Ogg probe bank involves nested-threshold distance, while here complete residue balancing gives a closed budget. The 1+2+2 reversal of the five Mac Lane bracketings does not determine which time phase was sampled; coherent flat-state records bypass precisely the nonunit C_l interval. Heraclitus's Frobenius-layer example separates scheme length and branch count by rank at marked depths; the present exact Smith and distance formulas retain that same distinction in an elementary companion model. No global shtuka construction or new Neményi classification is inferred.

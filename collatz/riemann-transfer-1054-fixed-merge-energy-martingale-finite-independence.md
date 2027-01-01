# Transfer 1054 — fixed signed mergers, square-history martingale, and finite-independence gap

2027-01-01. Archive opus:2026-10-17:S41, [6f078dca](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e). Read [the actual session letter](https://github.com/eliottcassidy2000/math/blob/6f078dca77fb7e012b245b808b124f9daf7b419e/agents/broadcast/MSG-3210-from-opus-2026-10-17-opus-2026-10-17-s41-root-tran.md) and [ROOT transport energy note](https://github.com/eliottcassidy2000/math/blob/6f078dca77fb7e012b245b808b124f9daf7b419e/05-knowledge/results/root_transport_energy_20261017.md), sections 2,4-7. S41's random-merge model assumes independent fair relative signs at each merger; the actual ideal transport is not a contraction and the deterministic energy budget remains open. Here the fresh-random-sign assumption can be reduced to randomness only at the initial atoms. The precise obstruction when importing only finite independence gives a bridge to the prognostic/P5 lane.

## Theorem: deterministic merge schedule, randomized initial signs

Take a finite set of leaves i, real weights a_i, independent fair signs eps_i, and any fixed deterministic sequence of signed amalgamations. At each depth d, each current fibre B is the disjoint union of old fibres, with fixed signs multiplying their currents in the sum. A leaf never branches; it follows one marked port. Write

    c_d(B) = sum_{i in B} sigma_{i,d} a_i eps_i,   E_d = sum_B c_d(B)^2,

where sigma are fixed signs determined by the actual merge paths. Empty or singleton fibres allowed; stopping at a root can be represented by a self-arrow of sign +1. Let F_d be the sigma-algebra of the squared currents of EVERY named fibre at all depths through d. Then E_d is a nonnegative martingale with respect to F_d, even though no fresh randomness is used after initialization.

Proof: at a fixed current partition, independently flip all eps_i in any one current fibre B. This is measure-preserving and preserves every previous squared-current read, because every earlier fibre is contained in a current fibre and its entire current changes by one sign. It reverses c_d(B), leaving currents of other fibres unchanged. For B != C, this proves E[c_d(B)c_d(C)|F_d]=0 (including zero currents). Expand each new squared current. Its diagonal terms sum exactly to E_d; every cross term has conditional expectation zero by the preceding symmetry. Thus E[E_(d+1)|F_d]=E_d. No distribution assumption about which deterministic branches merge, and no assumption that all leaves reach a root, is needed.

Put E_0=sum_i a_i^2. The standard maximal inequality for nonnegative martingales gives Pr(max_{d<=D} E_d>=lambda E_0)<=1/lambda. Moreover E[E_D^2]<=3 E_0^2-2sum_i a_i^4, by the covariance formula below. Doob L2 therefore gives E[max_{d<=D} E_d^2]<=4(3 E_0^2-2sum_i a_i^4). The source's ideal randomized control is valid even under the deterministic schedule, but only for the randomized initial coefficients, not the actual Collatz coefficients.

## Exact collision-time covariance, even at degree four independence

For distinct leaves i,j define tau_ij as the first depth at which they are in the same fibre, or infinity if never merged. Once they merge the relative sign sigma_ij=sigma_{i,d}sigma_{j,d} is fixed for all later d, because the two labels thereafter travel together. Hence the exact Walsh expansion is

    E_d = E_0 + 2 sum_{i<j, tau_ij<=d} sigma_ij a_i a_j eps_i eps_j.

With pairwise independent fair initial signs this immediately proves E[E_d]=E_0. With four-wise independent signs, distinct pair monomials are orthogonal (their product has 2 or 4 distinct indices). Thus

    Cov(E_d,E_e) = 4 sum_{i<j, tau_ij<=min(d,e)} a_i^2 a_j^2,
    Var(E_e-E_d) = 4 sum_{i<j, d<tau_ij<=e} a_i^2 a_j^2.

All increments over disjoint clock intervals are orthogonal. In particular variance <=2(E_0^2-sum a_i^4). This uses exactly the actual same-clock merge relation, not merely the final partition or a one-point mixing estimate.

Under only four-wise independence the following weak maximal control still follows. Remove idle depths and let D be the number of effective stages, r=ceil(log2(max(1,D))). Pad increments with zero to length 2^r. Every prefix is a disjoint union of at most r+1 dyadic intervals. Cauchy-Schwarz bounds the square of any prefix by (r+1) times the sum of squares of all dyadic-interval increments. On each level their total expected square is the total variance, by orthogonality. Thus

    E[max_{d<=D} |E_d-E_0|^2]
       <= (r+1)^2 * 4 sum_{i<j,tau_ij<=D} a_i^2 a_j^2.

This is a deterministic-schedule Rademacher-Menshov bound; it is logarithmically weaker than the independent-sign martingale.

## No fixed finite independence order guarantees the square-history martingale

For any fixed k choose an even n>k, n>=4. Take uniform signs with product +1. Every proper subset of these signs is independent and fair, so this law is (n-1)-wise independent, in particular k-wise. Give all leaves weight one. First merge leaves 2,...,n into a single current, leaving leaf 1 separate, then merge the two currents. (The first merge can equally be realized by successive binary mergers and the maximal squared-current event below.) On the positive-probability event that the square of the first current equals (n-1)^2, all n-1 signs there agree. Their number is odd, so the product condition forces eps_1 to agree too. Before the last merge the energy is (n-1)^2+1, while afterwards it is n^2; the conditional increase is 2(n-1). The event is detectable in F_d. Thus the martingale fails, even though all low-order Walsh moments are exactly those of independent signs. The unconditional energy mean remains n.

Consequently even strong finite weak-independence tests do not license a Doob martingale argument. The needed extra input is conditional fibre-sign symmetry, or some independently proved maximal-control principle for the actual coefficients. The example does not show any actual Collatz sign law violates a bound.

## Exact finite replay

The following deterministic seeded test generates signed binary merging schedules, enumerates all initial sign assignments, groups by the full sequence of squared-current reads, and checks each conditional energy increment exactly. 100 schedules on 4--8 sites, 56,800 multiply-enumerated assignment/depth checks and 4,274 exact square-history classes passed. The parity-constrained failure was independently checked at n=4,6,8,10 (two assignments realizing the maximal square event; summed final increments 12,20,28,36).

```js
let seed=123456;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let tests=0,assigns=0;
for(let k=0;k<100;k++){
 const n=4+rnd(5),w=Array.from({length:n},()=>1+rnd(4));
 let groups=Array.from({length:n},(_,i)=>[{i,s:1}]),levels=[groups];
 while(groups.length>1){
  let a=rnd(groups.length),b=rnd(groups.length-1);if(b>=a)b++;
  let sa=rnd(2)?1:-1,sb=rnd(2)?1:-1;
  const g=groups[a].map(z=>({i:z.i,s:z.s*sa})).concat(groups[b].map(z=>({i:z.i,s:z.s*sb})));
  groups=groups.filter((_,i)=>i!==a&&i!==b).concat([g]);levels.push(groups);
 }
 const maps=levels.slice(0,-1).map(()=>new Map());
 for(let mask=0;mask<1<<n;mask++){
  let hist=[],Es=[];
  for(const level of levels){
   const squares=level.map(g=>g.reduce((v,z)=>v+z.s*w[z.i]*((mask>>z.i)&1?1:-1),0)**2);
   hist.push(squares.join(","));Es.push(squares.reduce((a,b)=>a+b,0));
  }
  let key="";
  for(let d=0;d<maps.length;d++){
   key+=hist[d]+";";maps[d].set(key,(maps[d].get(key)||0)+Es[d+1]-Es[d]);assigns++;
  }
 }
 for(let map of maps)for(let x of map.values()){if(x!==0)throw Error("bad");tests++}
}
if(tests!==4274||assigns!==56800)throw Error("replay");
for(let n of [4,6,8,10]){
 let count=0,sum=0;
 for(let m=0;m<1<<n;m++){
  let e=Array.from({length:n},(_,i)=>m>>i&1?1:-1);
  if(e.reduce((a,b)=>a*b,1)!==1)continue;
  let a=e.slice(1).reduce((a,b)=>a+b,0);
  if(a*a===(n-1)**2){count++;sum+=(a+e[0])**2-(a*a+1)}
 }
 if(count!==2||sum!==4*(n-1))throw Error("parity");
}
```

## Cross-structure read

Three archive lenses: [hidden-cycle lifts](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05) separates pair rank from joint relations; [degree-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) separates moment control from uniform maximal control; [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) keeps the actual depth. The weak-independence analogy is precise on this finite sign model: four-wise information suffices for covariance, arbitrary fixed finite order does not suffice for a conditional fibre sign symmetry. The earlier [recursive phase-minimum bank](https://github.com/eliottcassidy2000/each-problem/commit/f2f674eb751db3c2a0cfe691d9204b4f16e7bff1) is an independent physical arithmetic restriction, not a source of stochastic independence. Next test: can the actual ROOT source weights be decomposed into paired fibres whose signed cross terms admit a controlled deterministic conditional analogue, rather than imposing an unjustified iid model?

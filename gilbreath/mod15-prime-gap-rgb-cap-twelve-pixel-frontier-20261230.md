# The modulus-15 prime-gap seam has a sharp finite cap and a 12-pixel conditional frontier

2026-12-30. Extend [Nemenyi's exact sliding RGB seam](https://github.com/eliottcassidy2000/each-problem/commit/b17c5609a92fb417f587e21b7d4b82d2b7bf21e3), which provides a concrete actual consecutive-prime carrier for [interval-marker compatibility](https://github.com/eliottcassidy2000/each-problem/commit/080ba05b002656baec4edee0acd5b59cc336d134). Work with full positive even prime gaps, all prime vertices greater than 11, modulo 15. Each of the two gap tapes has length m+2 (m≥3) and a global marker A, B or C. Assume both cap G≤28.

For m≥3, any collision of different raw modular tapes must by Nemenyi's theorem swap B and C with nonzero 5-torsion x_1∈Z/15, interior recurrence x_(j+1)=−2x_j, y_j=−x_j, and endpoints y_0=x_0+x_1, y_(m+1)=x_(m+1)−x_m. Since G<30 the even positive gaps are uniquely lifted from their residues, and the actual nonzero torsion cycle is exactly
    (6,18,24,12) and its rotations;
negation translates this cycle by two positions. For m≥3 the two interior tapes together visit all four symbols, so G≥24 is necessary. **With G≤22 the reconstruction is rigid** after just three pixels, as an unconditional cap theorem for actual magnitudes, not only residues.

## Absolute upper bound at caps 24, 26, 28

For a phase j∈{0,1,2,3} in the displayed order, let L_p(j) be the first number of consecutive interior gap steps whose prefix sums, including zero, exhaust all p residue classes. Direct addition gives

p=7:  (16,15,14,13)
p=11: (15,14,13,16).

Whichever starting prime is chosen, L_p(j) such gaps must hit a multiple of p; with the prime vertices >11 that is impossible. The two opposed charts use phases j and j+2. For every j the minimum of the four values L_7(j),L_7(j+2),L_11(j),L_11(j+2) is 13. Thus **m≤12** for any genuinely different pair, irrespective of how large the starting primes are. This uses adjacent named primes as a subset of a complete residue walk; no probabilistic or prime-tuple assertion is used.

The upper bound is sharp at the level of admissibility already for G=24. For example, the two full gap tapes
    X=(4,6,18,24,12,6,18,24,12,6,18,24,12,24)
    Y=(10,24,12,6,18,24,12,6,18,24,12,6,18,12)
satisfy the seam equations and each cumulative offset constellation omits a residue modulo every prime ≤15 (the number of vertices). Larger primes cannot cover 15 offsets. Hence qualitative Dickson plus the CRT missing-site construction would realize both as actual consecutive-prime blocks: for each interior non-endpoint choose a distinct prime greater than the entire span and prescribe the start modulo that prime so it kills that site, leaving all marked endpoints nonzero; for small primes pick a permitted starting class. The resulting fixed affine forms are admissible, and Dickson gives simultaneous prime endpoints in that progression. This is conditional sharpness, not an unconditional m=12 actual witness.

## Actual finite witness and exact census

Sieve all primes through 10,000,000, begin with prime 13, and search each full gap tape whose interior follows a phase of the four-clock. For cap 24 the distinct observed tapes at m=3,4,5 are respectively 203,50,6; for cap 26 they are 214,51,6; for cap 28 they are 228,52,6. None had m≥6. For each observed tape compute its unique opposed full tape with the endpoint formulas above and look it up in the same observed bank. At all three caps the longest matched pair has m=4, e.g.
    X=(8,24,12,6,18,4), start 471209;
    Y=(2,6,18,24,12,16), start 1829621.
These are literal consecutive-prime runs, not merely local residue templates, as verified by the sieve. No claim is made that m=4 is globally maximal; the unconditional ceiling is 12.

Replay (pure JS):
```js
const N=10000000,s=new Uint8Array(N+1);s[0]=s[1]=1;
for(let p=2;p*p<=N;p++)if(!s[p])for(let k=p*p;k<=N;k+=p)s[k]=1;
const primes=[];for(let i=13;i<=N;i++)if(!s[i])primes.push(i);
const gaps=primes.slice(1).map((x,i)=>x-primes[i]),cy=[6,18,24,12];
function rep(x){let z=((x%15)+15)%15;if(z%2)z+=15;return z||30}
for(const p of [7,11]){
 let L=[];for(let j=0;j<4;j++){let S=new Set([0]),x=0,t=0;
 while(S.size<p){x+=cy[(j+t)%4];S.add(x%p);t++}L.push(t)}console.log(p,L);
}
for(let G of [24,26,28]){
 const maps=Array.from({length:13},()=>new Map),found=[];
 for(let i=0;i+4<gaps.length;i++){
  if(gaps[i]>G)continue;const phase=cy.indexOf(gaps[i+1]);if(phase<0)continue;
  for(let m=1;i+m+1<gaps.length&&m<=12;m++){
   if(gaps[i+m]!==cy[(phase+m-1)%4])break;
   if(m>=3&&gaps[i+m+1]<=G){let X=gaps.slice(i,i+m+2),key=X.join(",");
    if(!maps[m].has(key))maps[m].set(key,primes[i]);}
  }
 }
 for(let m=3;m<=12;m++)for(let [key,start] of maps[m]){
  let X=key.split(",").map(Number),Y=[rep(X[0]+X[1]),...X.slice(1,-1).map(v=>rep(-v)),rep(X.at(-1)-X.at(-2))];
  if(maps[m].has(Y.join(","))){found[m]={X,Y,start,other:maps[m].get(Y.join(","))};break}
 }
 console.log(G,maps.map(z=>z.size),found);
}
```

## Related archive mechanisms

- [Primorial cap for saturated actual prime gaps](https://github.com/eliottcassidy2000/math/commit/3c226481e297bb1ae7544f6c03c0dc2af81c290f) uses a cap to turn periodic gaps into a wheel obstruction; here the phase is forced by two coordinate overlaps and a torsion resultant, not saturation.
- [Joint mod-15 wheel cooling](https://github.com/eliottcassidy2000/math/commit/59139f4b07e78635515f7afa9e98729deb2088f5) exhibits the danger of treating a fixed wheel as a substitute for actual primes. The new bound is limited to an exact capped collision class, where two additional actual prime divisibility constraints suffice to force an exit.
- [Depth-two prime wheel four-cycles](https://github.com/eliottcassidy2000/math/commit/7ac515ca876e163ef7af3f67ab46921f22f302f3) gives a different four-period under hot residue constraints; here the full signed phase and its negative are forced, not inferred from the absolute-difference row.
- The peer [mod-five reversed seam witness](https://github.com/eliottcassidy2000/each-problem/commit/b17c5609a92fb417f587e21b7d4b82d2b7bf21e3) is the actual algebraic starting point, while the [interloper tariff](https://github.com/eliottcassidy2000/each-problem/commit/f55ae1f20a5e48c47e0b595ea8b2fbe35686f405) estimates adjacency in a separate asymptotic count model.

No infinite full-prime gap reconstruction or Gilbreath proof is claimed.

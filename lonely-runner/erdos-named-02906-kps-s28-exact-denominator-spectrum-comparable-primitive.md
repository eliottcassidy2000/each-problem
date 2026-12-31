# Transfer 624 — kps S28 the exact minimum denominator spectrum inside comparable primitive banks (logical 2906)

Read [actual S28 reflection](https://github.com/eliottcassidy2000/math/commit/3c640e30ea7be55c851430ba8c0ff777fe87c0aa) and [LRCSpread13.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCSpread13.lean). The explicit comparable-ratio witness at 1/(a+b) is correct; universal bound q≤35 was empirical and the same archive's HYP-4040 already has an LCM blocker disproving every fixed denominator cap. Here we strengthen the blocker to a prescribed EXACT minimum denominator, even on arbitrarily narrowly comparable primitive and distinct 13-speed banks, rather than claiming the original counterexample as new.

## Exact denominator theorem
For every integer Q≥2 with at most 12 distinct prime factors and every ε>0, there exists a primitive set S of 13 distinct positive integers with max/min<1+ε such that:
- no rational t with reduced denominator d<Q clears the 1/14 band;
- t=1/Q clears STRICTLY.
In particular one cannot save a uniform denominator theorem by restricting to ratio 13 or even ratio 1+ε. The minimum denominator can be any prime or prime power, and every Q with up to twelve distinct prime factors.

**Construction and proof.** Let L=lcm(1,...,Q−1), Q=∏p_j^{e_j}. Let
 B_j=L/p_j^{v_{p_j}(L)−e_j+1}.
The exponent removed is nonnegative since p_j^(e_j−1)<Q. The gcd of B_j and Q is Q/p_j, as L carries every required power of every other prime of Q. Choose u_j modulo p_j so x_j=B_j u_j ≡(Q/p_j)floor(p_j/2) mod Q, possible because B_j/(Q/p_j) is invertible mod p_j. Then x_j/Q lands with folded distance floor(p_j/2)/p_j≥1/3, strictly safe. Every d<Q misses some full prime-power factor of Q, hence d|B_j|x_j for that j. Add a common positive translate T divisible by QL; both the forbidden small denominators and the safe residues are unchanged. For distinct j the residue gcds Q/p_j are distinct, marking distinct speeds.

Fill to 13 with speeds congruent to a unit residue r mod Q and having ||r/Q||>1/14. Such a unit exists by the nearest-to-half elementary choices (Q−1)/2 for Q odd, Q/2−1 for Q divisible by4, Q/2−2 for Q≡2 mod4 (handle Q=2 separately). If there are at most eleven blockers, choose two filler offsets differing by Q and with that same unit residue, large enough to exceed all x_j. They stay coprime after the common translate, and all fillers can be distinct. If there are exactly twelve blockers, let D=gcd_{j>1}|x_j−x_1|>0; take T a multiple of QLD. By CRT choose the one filler offset with residue r mod Q and residue 1 at every prime dividing D but not Q. Any common prime of all thirteen translated speeds would divide D, and cannot divide the filler (if it divides Q the filler is a unit; otherwise T is divisible by D and the filler is 1 there). The residue of the filler also differs from every blocker in this case. Thus gcd=1. Taking T arbitrarily large gives ratio arbitrarily close to one, with every residue and small-denominator block preserved. This is a uniform construction in Q in its stated range, not a statement about all possible denominators with >12 prime factors.

### Consecutive prime version
For any prime Q≥17, take a multiple w of L satisfying w≡ceil(Q/14) mod Q, and S={w,w+1,...,w+12}. Such w exists by CRT. All 13 consecutive residues are strictly in the safe band (Q/14,13Q/14), since floor(13Q/14)−ceil(Q/14)≥12 and Q is not 14-divisible. All smaller denominators divide w. This has primitive gcd 1 and fixed absolute spread 12, demonstrating exact prescribed prime cutoff even in a near-equal cluster. Choose w<QL unless a larger translation is desired. Thus no bounded-denominator theorem can hold even in the all-comparable near-equal regime; a different arithmetic witness or a physical height-dependent bound is necessary.

## Exact replay
Checked the multiblocker construction for all Q=2,...,90 (all have ≤11 prime factors). The test uses BigInt and directly verifies divisibility blocking at each smaller denominator and strict clearance at Q, not sampled numerators:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
const lcm=(a,b)=>a/gcd(a,b)*b;
let count=0;
for(let q=2;q<=90;q++){
 let Q=BigInt(q),L=1n;
 for(let d=2n;d<Q;d++)L=lcm(L,d);
 let ps=[],z=q;
 for(let p=2;p<=z;p++)if(z%p===0){let e=0;while(z%p===0){z/=p;e++}ps.push([p,e])}
 let S=[];
 for(const [p,e] of ps){
   let P=BigInt(p),b=L;
   while(b%(P**BigInt(e))===0n)b/=P;
   let desired=Q/P*BigInt(Math.floor(p/2)),u=1n;
   while((b*u)%Q!==desired)u++;
   S.push(b*u)
 }
 let r=1n;
 while(gcd(r,Q)!==1n||14n*(r<Q-r?r:Q-r)<=Q)r++;
 let M=S.reduce((a,b)=>a>b?a:b,0n);
 if(r<=M)r+=((M-r)/Q+1n)*Q;
 while(S.length<13){S.push(r);r+=Q}
 let T=Q*L*10000n;S=S.map(s=>s+T);
 if(S.reduce(gcd,0n)!==1n)throw Error("gcd");
 for(let d=1n;d<Q;d++)if(!S.some(v=>v%d===0n))throw Error("coverage");
 for(let v of S){let z=v%Q;if(14n*(z<Q-z?z:Q-z)<=Q)throw Error("fail strict")}
 if(new Set(S.map(String)).size!==13)throw Error("dupe");
 count++
}
console.log(count)
```

Three archive lenses: [half-value voltage lift](https://github.com/eliottcassidy2000/math/commit/46f5149fa829be01217757fcb4c4e83414681e58) preserves named forbidden residue owners; [multiway saturation](https://github.com/eliottcassidy2000/math/commit/b64a61b876f8142fdd1f422f2efa3d78442fa713) distinguishes an exact finite ideal test from a uniform bound; [radial constant-term compression](https://github.com/eliottcassidy2000/math/commit/d0699173eca5b209c13e21bba20474b8e3286983) suggests retaining only actual obstructions. [Gauss's 26/52 lift law](https://github.com/eliottcassidy2000/each-problem/commit/bf7707cf153ae3f20b909bb4bbed93c01d874ba1) counts which finite lifts acquire witnesses. Here the named omitted prime-power exponent creates an exact witness threshold rather than a sampled success. No new Lean replay and no unrestricted LRC claim.

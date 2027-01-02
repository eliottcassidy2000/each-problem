# Transfer 805: flat roots do not identify the speeds, but marked peak jets do

Source session kind-pasteur 2026-07-06 S29, logical 3087: [actual reflection](https://github.com/eliottcassidy2000/math/blob/ae973e9c9888d777773b7ac3f187add3ca72f898/07-reflections/the-density-floor-is-the-paley-spectral-flatness-principle-kps-S29.md) and [actual computation](https://github.com/eliottcassidy2000/math/blob/ae973e9c9888d777773b7ac3f187add3ca72f898/04-computation/lrc_spectral_flatness_paley_kps_S29.py). The source compares flat maximum-witness gaps to flat Paley spectra; its code samples single lifts only. At p=13 the quadratic-residue Cayley graph is undirected (not a tournament) and has two eigenvalue magnitudes, as its own computation shows. The analogous tournament Gauss-sum statement needs p=3 mod 4. Neither the sampled near-AP gap nor a three-gap argument proves the unrestricted density floor.

## Exact classification and derivative decoder
Let m>=3, V consist of m-1 distinct positive integers with gcd 1, and F_V(t)=min_{v in V} ||vt||. Consider the circular multiset {0} union {vt mod 1:v in V}. Its m gaps are equal exactly when the multiset is the full m-root grid. In this case m v t is integral for every v, so Bezout gives mt integral. Writing t=a/m, the residues av mod m are precisely 1,...,m-1. This forces gcd(a,m)=1 and the v themselves give a complete nonzero residue transversal mod m. Conversely these conditions suffice. Thus either there are no flat times or there are exactly phi(m) on [0,1), independently of the integer lifts.

For a transversal write v_j for the speed congruent to j mod m. At each flat time a/m, let j=a^{-1} mod m. Exactly the two sites j and -j are at distance 1/m; all others are strictly farther (the m=3 case has only the two). In a sufficiently short neighborhood neither contact crosses a kink, and the other sites stay strictly farther by continuity. Therefore the left slope of F is +v_j and right slope is -v_{m-j}. In particular ALL flat times are strict local maxima even for arbitrarily non-AP lifts.

For prime m, the phi(m)/2 unordered antipodal pairs of flat times give a complete exact decoder of the marked integer lifts by the two one-sided slopes. This many queries are necessary even for an adaptive exact algorithm restricted to these jets: any unqueried opposite residue pair can change one lift by a positive multiple of m, preserving every prior response; to ensure primitivity for a worst-case input, retain residue 1 speed equal to 1 (or change the other member of that pair). For composite m, all and only unit residue speeds can be recovered by these jets, even if every flat time is queried. The nonunit speeds can be lifted independently. Example m=4: {1,2,3} and {1,6,3} agree on all flat times, values and one-sided slopes, but the latter has clearance 1/3 at 4/9, above the former global 1/4. The AP global bound follows from pigeonholing 0,t,2t,3t in four circular gaps (difference is a speed); t=1/4 attains it.

## Finite banks of full phase observations cannot cure the ambiguity
Given ANY finite rational time bank, choose L arbitrarily large divisible by m and all denominators. The primitive consecutive bank W={L+1,...,L+m-1} agrees site-by-site with {1,...,m-1} at every queried time, not only on gap lengths. But at t=1/(2L) its clearance is 1/2-(m-1)/(2L), approaching 1/2. Thus even exact full residues at finitely many prescribed rational probes cannot infer a global LRC gap or distinguish near-half clearance from the AP minimum. This is a failure of time coverage, not a counterexample to the source's conjecture about GLOBAL maximizing witnesses.

The peer's [cyclotomic hidden-period calculation](https://github.com/eliottcassidy2000/each-problem/commit/eaf13961e3aa80c99a1cd316142997cd25710f63) distinguishes essential indicator periods from gcd of the speed bank. Here even the COMPLETE flat-time set is a quotient read, whereas signed local slopes retain the physically named residues. Related archive mechanisms: [exact observation versus noisy trace](https://github.com/eliottcassidy2000/math/commit/b4eabcb81636b4a3ef35f1556ec076a2a61be1b1), [clock versus cokernel](https://github.com/eliottcassidy2000/math/commit/eed957ff3c94dde33acc5c89646b84591598d1fc), and the actual S29 spectral source above.

## Exact replay
The following integer checks implement the two slope identities without rounded positions. 1,100 roots checked for m=3..60 (550 opposite pairs); 6,734 rational probes and 466 flat roots checked on the translated AP banks for m=3..10, multiples L<=100 and denominators dividing L up to 30.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
let n=0,pairs=0;
for(let m=3;m<=60;m++){
 const v=Array.from({length:m-1},(_,i)=>i+1+m*((i*7+3)%5));
 for(let a=1;a<m;a++)if(gcd(a,m)===1){
  let l=v.find(x=>a*x%m===1),r=v.find(x=>a*x%m===m-1);
  let D=BigInt(m*10000*Math.max(...v)),t=BigInt(a)*D/BigInt(m);
  const val=t=>v.reduce((min,x)=>{let y=BigInt(x)*t%D;
    let d=y<D-y?y:D-y;return d<min?d:min},D);
  let c=D/BigInt(m);
  if(val(t)!==c||val(t-1n)!==c-BigInt(l)||val(t+1n)!==c-BigInt(r))throw Error("jet");
  n++;if(a<m-a)pairs++;
 }
}
console.log(n,pairs);
let count=0,local=0;
for(let m=3;m<=10;m++){
 let v=Array.from({length:m-1},(_,i)=>i+1);
 for(let L=m;L<=100;L+=m){
  let w=v.map(x=>x+L);
  for(let q=2;q<=Math.min(L,30);q++)if(L%q===0)for(let a=0;a<q;a++){
   if(w.some((x,i)=>(a*x)%q!==(a*v[i])%q))throw Error("probe");count++;
  }
  for(let a=1;a<m;a++)if(gcd(a,m)===1){
   let r=w.map(x=>x*a%m).sort((x,y)=>x-y);
   if(r.some((x,i)=>x!==i+1))throw Error("flat");local++;
  }
 }
}
console.log(count,local);
```
Next: can signed jets of NON-flat rational phases certify global clearance using substantially fewer queries than the full breakpoint bank? This is an exact decoder on specified inputs, not an unrestricted LRC proof.

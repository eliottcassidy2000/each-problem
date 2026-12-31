# S49: all-height detuned double-tail free-rider theorem and sharp half-clock tariff

Actual [S49 / THM-620](https://github.com/eliottcassidy2000/math/blob/5e14bd9d43e3d2622adeac7a09da120dfb749362/01-canon/theorems/THM-620-loosebase-sweep-two-pin-lemma.md) sweeps structured bases for a compressed 13-runner bound; its only reported band survivor is 2·[1,11] with odd 13 and a final 24. The following closes the entire dilated-base/two-extra-speed family without a height cutoff, explains that survivor, and obtains a sharp many-tail counterboundary. The source's structured census is not by itself a global compressed theorem.

**Theorem.** Let m≥8 and g≥2. Take C=g·[1,m−1], and append two distinct positive speeds a,b not in C, with at least one not divisible by g. Then:
* If both a,b are nonmultiples of g, M(C∪{a,b})=1/m.
* If exactly one is a multiple of g, say a=gX, then
  M(C∪{a,b})=M([1,m−1]∪{X})=1/m if m∤X, and X/[m(X+1)] if m|X. In this case X≥m.

Thus every such family clears 1/(m+1), with equality exactly when one of the two tails is gm and the other is detuned. This includes all primitive families of the stated two-extra-speed form for arbitrary g; if both tails were multiples of g the total gcd could not be one. In particular for m=12 the exact lower 1/13 and the source's 24 survivor are explained with no compression assumption.

**Proof.** The AP core reaches its maximum 1/m precisely at scaled phases x=k/m with gcd(k,m)=1. The circle pigeonhole on the m points 0,x,...,(m−1)x bounds their spacing by 1/m; equality forces them to form the uniform m-grid and x to generate it. Dilation gives physical times t=(x+j)/g, j modulo g. For nonmultiple a, q=g/gcd(g,a)≥2, and the a-phases form a q-grid coset (each point repeated g/q times). At strict bad radius 1/m the number of bad q-grid points is at most ceil(2q/m). This is the count in an open interval of length 2/m, not an independence hypothesis.

For m≥8, the bad fraction is at most ceil(q/4)/q; this is 1/2 at q=2 and strictly less than 1/2 at every q≥3. Indeed q≥5 has ceil(q/4)<q/2, and q=3,4 are direct. Therefore two detunings with at least one q≥3 cannot cover the g branches even at one core optimum. If both q=2, both tails are odd multiples of g/2, so divide every speed by g/2 (does not change M) and reduce to g=2. At t=k/(2m) with gcd(k,2m)=1, each odd tail can be bad only when ak≡±1 mod2m, because the residue is odd, and strict bad means distance in residue units <2. Thus at most two unit k per tail are blocked (none if a is not a unit mod 2m). Since φ(2m)>4 for m≥8, at least one unit mark survives both. The small totient assertion follows by observing a prime p≥7 contributes p−1≥6; if only 2,3,5 divide the modulus, the condition φ≤4 restricts it to 1,2,3,4,5,6,8,10,12. This proves the two-detuned assertion without primitivity.

If a=gX and b is detuned, the scaled core is [1,m−1]∪{X}. Here X≥m. Its radius is exactly 1/m when m∤X (the peak 1/m survives), and X/[m(X+1)] when m|X: Farey cells of order m−1 with denominator sum≥m+1 have peak≤1/(m+1); in a sum-m cell the tail vanishes at its mediant, and moving δ decreases a binder by at least |δ| while the tail is ≤X|δ|. The resulting bound X/[m(X+1)] is attained at t=X/[m(X+1)] itself, inside [1/(m+1),1/m], with tail X t congruent to minus the attained value. This is the earlier single-tail AP law. This scaled maximum is ≤1/4; along its g-branch lifts, the detuned runner sees q≥2 equally spaced phases, some of which have norm at least (q−1)/(2q)≥1/4. Thus it is exactly neutral, proving the second assertion.

## Sharp arbitrary-number detuned tariff for g=2

Take arbitrary distinct positive odd tails appended to 2·[1,m−1], m≥8. Exactly the following minimum numbers of tails can destroy **all** original 1/m maximum marks, hence strictly lower the radius:
* m even: φ(2m)/2 tails;
* m odd: φ(2m)/2+1 tails.

Proof: for m even all k coprime m are odd units mod2m; the bad unit pairs are exactly ±a^{-1} for a unit tail, so at least φ(2m)/2 are required and choosing one tail representative for each inverse pair is sufficient. Nonunit odd tails block none of these. For m odd, there are also even k=2k' with gcd(k',m)=1; any odd tail not divisible by m has norm at least 1/m there. An odd multiple of m kills all even marks but is safe at every odd unit mark, so it is necessary and independent from the φ(2m)/2 tails above. These counts are tight by explicit selection. Compactness and the exact core maximum set imply a strict drop once every maximum is destroyed, not merely disappearance of the particular chosen witness. For m=12, precisely four odd runners can kill the core's 1/12 peak; up to three are free riders. No assertion of how far the radius then falls.

More generally if there are k detuned tails at fixed dilation g, with named q_i=g/gcd(g,a_i), sufficiency for preserving 1/m is Σ_i ceil(2q_i/m)/q_i<1; individual q_i alone do not specify the intersection when this sum is ≥1. This relates directly to the source pin/band mechanism: one needs a shared physical phase, not merely each margin.

## Exact corroboration

281,736 pairs of detuned residues over m=8..20, g=2..9, were checked against **all** physical core maxima, including identical residue labels (distinct physical speeds may share them). All passed. Replay:

```js
function gcd(a,b){return b?gcd(b,a%b):a}
let cnt=0;
for(let m=8;m<=20;m++)for(let g=2;g<=9;g++){
 let N=m*g,K=Array.from({length:N},(_,k)=>k).filter(k=>gcd(k,m)===1),L=[];
 for(let a=0;a<N;a++)if(a%g){let z=0n;
  for(let i=0;i<K.length;i++){let r=a*K[i]%N;
   if(m*Math.min(r,N-r)>=N)z|=1n<<BigInt(i);}
  L.push([a,z]);
 }
 for(let i=0;i<L.length;i++)for(let j=i;j<L.length;j++){
  if((L[i][1]&L[j][1])===0n)throw Error("no common peak");
  cnt++;
 }
}
if(cnt!==281736)throw Error("count");
```

Archive connections: [S46 dilation/offset correction](https://github.com/eliottcassidy2000/math/blob/0184c1b687c31f15b1e1a687b1f79826aab9319f/agents/broadcast/MSG-1681-from-mac-mini-2026-07-04-mac-mini-2026-07-04-s46-corre.md) was single-tail only; [S48 alignment band](https://github.com/eliottcassidy2000/math/blob/05b1b1785b6289e26588c9b5b4656419e1a3e83c/01-canon/theorems/THM-619-alignment-band-confinement.md) retained exact named phase; [S49 two-pin lemma](https://github.com/eliottcassidy2000/math/blob/5e14bd9d43e3d2622adeac7a09da120dfb749362/01-canon/theorems/THM-620-loosebase-sweep-two-pin-lemma.md) pruned the tail window. The peer's [linearly growing-core theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/74bd1d56b9bc66243a210225a26d725975be51f9) instead retains a missing unit hole; this theorem gives a complementary shared unit peak for a large detuned family. No unrestricted LRC.

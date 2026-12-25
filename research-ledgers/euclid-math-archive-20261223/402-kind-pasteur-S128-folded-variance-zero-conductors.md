# Archive transfer 402 — exact folded variance, cancellation conductors, and sharp residue tails
Source: final-order-index 4113, Kind-pasteur July18 session S128 (underlying S128 theorem dated July13): [THM-732/733](https://github.com/eliottcassidy2000/math/commit/0d575427b5402e54ed9f700c34489d23938d6e42). Atlas: [cover-gap/triangle-compatibility](https://github.com/eliottcassidy2000/abstract-structures/blob/5faf94dcdb8da62a2672fe6b2c6f315a5cd0daeb/abstract-concepts/rational-cover-gap-horn-and-triangle-compatibility-stability.md). Independently extend the archived Bernoulli certificate with a literal integer folding observer. No general LRC result asserted.

## General theorem
Let G be a union of r disjoint half-open intervals [a_i,b_i) of the unit circle, and let N_v(x)=sum_{j=0}^{v-1} 1_G((x+j)/v). Fourier coefficients of N_v/v are ghat(mv). Hence
v² disc_v(G)=Var(N_v).
A single interval contributes floor(v(b_i-a_i)) plus an indicator of the clockwise arc from {va_i} to {vb_i}, empty if endpoints coincide. Thus N_v differs from the sum of these r indicators by a constant. Its range is at most r; taking variance about the midpoint of the range proves the sharp universal bound r²/4, improving the archived r²/3. Sharpness: v=r, G consists of the first half of each of v equal cells, giving N_v=0 or r equally often. This is a worst-case bound over general interval unions, not a claim about runner cores.
For rational endpoints of common denominator D, v² disc_v depends only on v mod D. The exact zeros are determined by the multiset equality of the folded positive and negative endpoints: N_v is constant iff every endpoint jump cancels. Equality is unchanged under multiplication by units mod D, so the zero classes depend only on gcd(v,D). Equivalently classify divisors g|D by equality of left/right endpoint multisets modulo D/g, then take the minimal such g in divisibility order. In particular zero at v implies zero at every multiple of v, and not necessarily at arbitrary arithmetic neighbors.
For a residue v, sweep folded arcs on the integer D-grid and record S1=sum(length*count), S2=sum(length*count²). Exact D²v²disc_v=D S2-S1². Endpoints retain their actual signed identity; variance alone does not certify where they cancel.

## Full residue census on four original cores
L=D|G|, W=max_{v mod D} D²v²disc_v. A uniform strict positive certificate for adding speed v follows whenever 6 L²v²>W, by the archived Cauchy-Schwarz peel. 
| Core | D | r | L | W | maximizing residues | minimal zero divisor | first uniform integer v |
|---|---:|---:|---:|---:|---|---|---:|
| 1,2,3,4,5,6,7,8,9,10,11,12 | 388080 | 12 | 13234 | 2566062166016 | 70768,317312 | 194040 | 50 |
| 1,2,3,4,5,6,7,8,9,10,11,13 | 70070 | 4 | 852 | 16847127176 | 17281,17754,52316,52789 | 35035 | 63 |
| 2,3,4,5,6,7,8,9,10,11,12,13 | 28 | 2 | 2 | 628 | 9,19 | 14 | 6 |
| 1,3,4,5,6,7,8,9,10,11,12,13 | 728 | 2 | 22 | 518860 | 295,433 | 364 | 14 |
Every displayed maximum is exact, not a floating fit. Previous crude uniform cutoffs 83,78,7,16 improve to 50,63,6,14; in particular the fourth core's first covering v=14 now needs no exceptional exact check. The zero law for all four is precisely multiples of D/2. The total checked residue slots are 458906. (388080+70070+28+728=458906.) This is a certificate-tail improvement; the original four rays were already closed.
For the third core, D=28, interval endpoints 1,2,26,27. Folding v=14 sends signed edges to 0 and 14 with balanced jumps; v=7 does not. This is a concrete 7→14→28 doubling distinction, not an inference from the number itself.

## Reproducible exact JavaScript (all integer products below 2^53 in these cases)
```js
function gcd(a,b){return b?gcd(b,a%b):a}
function lcm(a,b){return a/gcd(a,b)*b}
function intervals(V){let D=14*V.reduce(lcm,1),bad=[];for(let w of V){let u=D/(14*w);for(let k=0;k<w;k++){let a=14*u*k-u,b=14*u*k+u;if(a<0)bad.push([a+D,D],[0,b]);else bad.push([a,b])}}bad.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let hi=0,G=[];for(let [a,b] of bad){if(a>hi)G.push([hi,a]);hi=Math.max(hi,b)}if(hi<D)G.push([hi,D]);let d=G.flat().reduce(gcd,D);return {D:D/d,G:G.map(([a,b])=>[a/d,b/d])}}
function varNum(G,D,v){let events=[],s=0;for(let [a,b] of G){let x=(v*a)%D,y=(v*b)%D;if(x===y)continue;events.push([x,1],[y,-1]);if(x>y)s++}events.sort((a,b)=>a[0]-b[0]);let p=0,m=0,q=0;for(let [x,d] of events){m+=(x-p)*s;q+=(x-p)*s*s;s+=d;p=x}m+=(D-p)*s;q+=(D-p)*s*s;return D*q-m*m}
for(let V of [[1,2,3,4,5,6,7,8,9,10,11,12],[1,2,3,4,5,6,7,8,9,10,11,13],[2,3,4,5,6,7,8,9,10,11,12,13],[1,3,4,5,6,7,8,9,10,11,12,13]]){
 let {D,G}=intervals(V),W=-1,where=[],zero=[],L=G.reduce((t,[a,b])=>t+b-a,0)
 for(let v=0;v<D;v++){let z=varNum(G,D,v);if(z===0)zero.push(v);if(z>W){W=z;where=[v]}else if(z===W)where.push(v)}
 if(zero.length!==2||zero[0]!==0||zero[1]!==D/2)throw Error("zero class")
 let t=1;while(6*L*L*t*t<=W)t++
 console.log(D,G,L,W,where,zero,t)
}
```

## Cross-project meaning
- [Signed comb gain and carrier phase deck](https://github.com/eliottcassidy2000/each-problem/commit/c16b4eeaed772ca4e5d475b3cf0748e0004bffe5): the folded endpoint measure is the same named carrier principle, but this time with a rank-one variance read.
- [Named squarefree cycle entropy and repeats](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61): keeping actual endpoint coincidences prevents spurious cancellation, as keeping support prevents repeated closed-walk terms. Not an equality between the theories.
- [Norm defect and cyclic projection](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09): a divisor-class observer preserves exact kernel cancellation but unit permutations can change the nonzero variance; keep the full residue for the latter.
- Peer [marked n-primary decoder](https://app.slack.com/archives/C0CR5PHT4LR/p1798241205136759): its named relation kernel keeps global converse as the only ambiguity; here the exact zero test likewise needs a named signed relation, whereas the scalar variance loses the geometry. The analogies do not imply tournament reconstruction.
- [Adjacent Mersenne quantizer](https://github.com/eliottcassidy2000/each-problem/commit/a8c030759bfece0078f448742dc231c4ce24c57f): the finite arc sweep is also a two-grid carry register; discrepancies at each joint cut are literal bits, not independent noise. Next: classify when multiple different fold moduli have common zero patterns on a named cell.

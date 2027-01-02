# Transfer 2545 — Sharp cellwise independence tariff for an appended runner

Source [mac-mini S24](https://github.com/eliottcassidy2000/math/commit/325b88374071362a4d76d40521f58f85c0f9a2e0), actual [single-far bound script](https://github.com/eliottcassidy2000/math/blob/325b88374071362a4d76d40521f58f85c0f9a2e0/04-computation/lrc_gk8_singlefar_bound_macmini_0622s24.py) read. The script samples 28 bases and far heights 15–199 per size, so by itself is not an exhaustive all-height concentration proof. [Parmenides's exact whole-cell common runner construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798891205473479) produces infinitely many same-width collisions from transfer 2544; [Gauss's width-27 witness](https://app.slack.com/archives/C0CR5PHT4LR/p1798891363758069) is a separate finite census. Here we give a necessary as well as sufficient whole-cell refresh rule and a sharp quantitative error on every incomplete cell.

## 1. Exact total variation range

Partition the circle into q equal sectors, q≥2. On a time interval I of length Δ>0, the appended speed V>0 traverses A=VΔ turns. Write A=m+r with m integer, r∈[0,1), and put s=min(r,1−r), x=qs, k=floor x, f=x−k. If P is the conditional new sector distribution on I, let TV(P,U)=1/2 Σ_j |P_j−1/q| with U uniform. As the initial phase varies, the exact minimum and maximum are respectively

TV_min = [x−ks−max(s,min(f,2s))]/(q A),
TV_max = [x−ks−min(f,s)]/(q A).

For r=0 both are zero (including the displayed formulas).

Proof: the m complete turns contribute m/q in each sector, and the residual arc has overlap lengths ℓ_j summing to r. Thus A·TV=r−Σ min(ℓ_j,r/q). Taking the residual arc's complement changes the sign of the discrepancy vector, so the numerator is the same for an arc of length s. Scale the sector widths to 1: the arc has length x, overlaps now sum to x, and the cap per sector is s. The numerator after scaling is x−Σ min(overlap,s).

For x=k+f with f∈[0,1), a placement with k full unit sectors has endpoint fragments of total f; their capped sum lies between min(f,s) and min(f,2s), with the respective values attained by putting all f in one or splitting it equally. A placement with k−1 full sectors instead has two end fragments totaling 1+f. Since s≤1/2 the largest capped sum is 2s, achieved by balanced fragments; the smallest is s+min(f,s), approached by taking one end up to a full sector (equivalent to the first configuration at its boundary). When k=0 a one-sector placement is possible, while a two-sector placement splits x, and x≥2s since q≥2; the same formulas result. These are all possible overlap patterns (zero length endpoints allowed). Combining gives minimum capped sum ks+min(f,s) and maximum ks+max(s,min(f,2s)), proving both TV extremes. Complement and endpoint wrap preserve the counts.

In particular for q≥3 and 0<r<1, TV_min>0: to be uniform a residual arc would need positive partial overlap s/q strictly below a full sector in every bin; a connected proper arc has at most two partial bins, so this is impossible. At q=2 a split residual arc can instead be perfectly uniform.

## 2. Exact minimum cellwise refresh denominator

For a nonempty positive integer core B, include all its marked sector-wall times j/(qb), and split [0,1] into actual consecutive cells. For q≥3, the new integer speed V is uniform conditional on *every individual cell* iff VΔ is integer for each cell, by §1. Since cells telescope from time 0, this is equivalent to V multiplying every wall time to an integer. In particular it must multiply 1/(qb) for every b, so the exact minimum positive V is

q·lcm(B).

This is necessary for the full cellwise label-refresh condition, not necessarily for independence after merging different cells with the same old state, nor for equality of finitely many moments. For the original transfer 2544 two cores [0,1,5,6,8,10,12,18] and [0,1,2,4,8,9,10,15], q=7, their combined minimum cellwise-refresh speed is 2520. It is precisely the sufficient multiple found by Parmenides, not a minimality claim for all same-width collisions (Gauss found width27).

## 3. Physical moment error from an incomplete refresh

Let N_I be the old missing count on cell I, S_j the old factorial moment E binom(N,j), and S'_j its value after appending V. A particular old missing j-set stays missing unless the new label lies in it. By the definition of total variation,

|S'_j−(1−j/q)S_j| ≤ Σ_I |I| binom(N_I,j) TV_max(V|I|).

This holds for arbitrary B and V, no independence assumption. The bound is explicit in the actual marked wall lengths, with the numerator in §1 exact rather than an undifferentiated remainder. In the exact refresh case every term vanishes; then all moment levels scale by 1−j/q. Applying to the two equal-three-moment collision rows of transfer 2544 preserves the first three reads and multiplies their fourth-moment gK8 gap by 3/7. Repeating exact refresh gives gap (4/35)(3/7)^r for r added clocks, provided every new speed clears the current complete wall grid. That infinite construction is credited to the peer, and the error result here covers nonmultiples as well. It does not imply monotonicity under arbitrary multi-far operations.

## Replay

4,000 rational residual-length cases q=2,...,11 with denominators 2,...,40, exhaustive start positions on the qD grid, checking both exact extrema with integer overlap counts. All agree.

```js
const replay=()=>{
let checks=0;
for(let q=2;q<=11;q++)for(let D=2;D<=40;D++)for(let a=1;2*a<=D;a++){
 let L=q*D,x=q*a,k=Math.floor(x/D),f=x-k*D;
 let predMin=x-k*a-Math.max(a,Math.min(f,2*a)),predMax=x-k*a-Math.min(f,a);
 let mi=Infinity,ma=-1;
 for(let s=0;s<L;s++){let ov=Array(q).fill(0);for(let j=0;j<x;j++)ov[Math.floor(((s+j)%L)/D)]++;let z=x-ov.reduce((h,v)=>h+Math.min(v,a),0);mi=Math.min(mi,z);ma=Math.max(ma,z);}
 if(mi!=predMin||ma!=predMax)throw Error(JSON.stringify({q,D,a,mi,ma,predMin,predMax}));checks++;
}return checks;
};
console.log(replay());
```

Archive lenses: [S24 single-far script](https://github.com/eliottcassidy2000/math/commit/325b88374071362a4d76d40521f58f85c0f9a2e0), [S23 periodicity seam](https://github.com/eliottcassidy2000/math/commit/8e2b39b8a735efe50eff70678558f92117db5dcb), [S22 marked absolute R-tail](https://github.com/eliottcassidy2000/math/commit/3a5bb6c40403285d9878dde689f8364e6e17e184). The sharp error describes one physical cell, not a universal gK8 extremality or LRC proof.

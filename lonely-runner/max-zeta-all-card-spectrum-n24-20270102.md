# Transfer 2539 — All-card lonely-runner spectrum by max-zeta transform

Source: [KPS June 22 S39](https://github.com/eliottcassidy2000/math/commit/b09f238553f6f0ab5a8fbea5fd468241cb67fb19), which reports the bounded AP13/GW census and leaves unrestricted multi-swap and unbounded cases open. Earlier [peer all-height single-swap collar](https://github.com/eliottcassidy2000/each-problem/commit/83bc89433b070e2debe18c8ed68e76864b204da9) proves the single-swap strictness independently. Here the entire bounded subset lattice is computed in one pass, not just the tight 13-cards.

## Exact transform

Let N be a positive integer, and for any nonempty S⊆[N] write M(S)=max_t min_(v∈S)||vt||. Every maximum occurs at a rational t=a/d with 0<t≤1/2 and d≤2N. Indeed each distance is piecewise affine of slope ±v. A local maximum of their lower envelope has either a tent peak (denominator 2v) or opposite slopes from two active affine pieces (denominator v+w); both cases have numerator integer. The endpoints 0 and 1/2 add nothing beyond this bank (0 has zero value, 1/2 is in the bank).

At each such t, the positive superlevel masks B(t,r)={v≤N: ||vt||≥r}, with r running through the distinct positive distances, suffice. Put A(B)=maximum r of all occurrences of mask B (zero if absent). Then exactly

M(S)=max_{B⊇S} A(B).

For ≤2N denominators the bank has O(N²) times and O(N³) marked rows. Sort reduced r into integer ranks. An in-place maximum zeta transform on the Boolean lattice, for every bit b and mask m lacking it, updates A[m]←max(A[m],A[m|b]). Inductively it allows any subset of the already processed bits to be added. Thus after N sweeps it gives all M(S) simultaneously, in O(N2^N+N³ log N) elementary operations and O(2^N+N³) storage. No independent optimization per card or floating point comparisons are required (choose integer width sufficient for all ranks). This identity does not depend on LRC.

## N=24 full spectrum

356 reduced candidate times; 5,624 positive mask occurrences; 356 distinct positive distance ranks. The transform evaluated all 16,777,215 nonempty cards. Columns below are cardinality, number of distinct maxima, minimum and count, next distinct value and count, maximum and count.

|k|levels|min|count|next|count|max|count|
|---:|---:|---:|---:|---:|---:|---:|---:|
|1|1|1/2|24|—|—|1/2|24|
|2|24|1/3|12|2/5|14|1/2|85|
|3|91|1/4|8|2/7|18|1/2|241|
|4|156|1/5|9|2/9|13|1/2|510|
|5|171|1/6|6|2/11|14|1/2|798|
|6|184|1/7|4|5/33|1|1/2|925|
|7|186|1/8|6|3/23|2|1/2|792|
|8|182|1/9|3|2/17|8|1/2|495|
|9|178|1/10|2|2/19|4|1/2|220|
|10|173|1/11|2|2/21|1|1/2|66|
|11|164|1/12|2|2/23|3|1/2|12|
|12|152|1/13|2|2/25|2|1/2|1|
|13|142|1/14|2|2/27|2|1/3|561|
|14|132|1/15|1|2/29|1|1/3|120|
|15|121|1/16|1|1/15|11|1/3|16|
|16|108|1/17|1|1/16|8|1/3|1|
|17|94|1/18|1|1/17|7|1/4|19|
|18|82|1/19|1|1/18|6|1/4|1|
|19|70|1/20|1|1/19|5|1/5|21|
|20|60|1/21|1|1/20|4|1/5|1|
|21|44|1/22|1|1/21|3|1/7|2|
|22|26|1/23|1|1/22|2|1/9|2|
|23|17|1/24|1|1/23|1|1/13|2|
|24|1|1/25|1|—|—|1/25|1|

In particular 2,496,144 thirteen-cards have 142 distinct maxima. Two have M=1/14 (AP and GW). The next value is 2/27, attained exactly on {1,2,3,4,5,6,7,8,9,11,13,20,24} and {1,2,3,4,5,6,7,8,9,11,12,13,20}. The latter includes the peer's single-swap counterpoint; the former is a genuine two-swap. This proves a sharp bounded non-tight margin 2/27−1/14=1/378.

An independent descending-threshold subset enumeration (without the max-zeta transform) used 1,213 distinct 13-or-larger masks, stopped after all cards were reached, and visited 57,180,017 subset incidences. It reproduced every one of the 142 counts exactly:

```json
{"1/14":2,"2/27":2,"1/13":33,"2/25":57,"3/37":11,"1/12":407,"3/35":80,"2/23":1142,"3/34":73,"4/45":14,"1/11":3394,"4/43":157,"3/32":943,"2/21":4503,"3/31":4109,"4/41":1796,"1/10":20152,"4/39":1894,"3/29":16141,"2/19":36879,"5/47":843,"3/28":13824,"4/37":14963,"1/9":128678,"5/44":5681,"4/35":15169,"3/26":35785,"5/43":4071,"2/17":117624,"5/42":6776,"3/25":81370,"4/33":31827,"5/41":17261,"1/8":190298,"5/39":9021,"4/31":80241,"3/23":62925,"5/38":6711,"2/15":115038,"5/37":34384,"3/22":33661,"4/29":70154,"5/36":10252,"6/43":12421,"1/7":344549,"6/41":9928,"5/34":17914,"4/27":50519,"7/47":2964,"3/20":30608,"5/33":31255,"2/13":186809,"7/45":3501,"5/32":11790,"3/19":50090,"4/25":39557,"5/31":30263,"6/37":15654,"7/43":9237,"1/6":102104,"7/41":3550,"6/35":17290,"5/29":46388,"4/23":13015,"7/40":2573,"3/17":25756,"8/45":1345,"5/28":15784,"7/39":1718,"2/11":42015,"7/38":1686,"5/27":12228,"8/43":1075,"3/16":10220,"7/37":5630,"4/21":4614,"9/47":350,"5/26":3796,"6/31":3669,"7/36":715,"8/41":1160,"1/5":107550,"9/44":78,"8/39":1795,"7/34":520,"6/29":5627,"5/24":312,"9/43":519,"4/19":2480,"7/33":596,"10/47":78,"3/14":3945,"8/37":687,"5/23":684,"7/32":180,"9/41":585,"2/9":6504,"9/40":90,"7/31":4662,"5/22":193,"8/35":181,"3/13":1834,"10/43":91,"7/30":1388,"11/47":12,"4/17":360,"9/38":13,"5/21":140,"6/25":120,"7/29":505,"8/33":26,"9/37":27,"10/41":92,"11/45":11,"1/4":10384,"12/47":1,"11/43":3,"10/39":3,"9/35":14,"8/31":381,"7/27":28,"6/23":7,"11/42":1,"5/19":22,"9/34":2,"4/15":95,"7/26":3,"10/37":3,"3/11":398,"11/40":1,"8/29":12,"5/18":2,"9/32":78,"2/7":57,"9/31":12,"5/17":78,"3/10":1,"10/33":12,"5/16":1,"11/35":12,"11/34":1,"1/3":561}
```

## Reproducer (JavaScript, integer-exact)

```js
const solve = () => {
const N=24,gcd=(a,b)=>b?gcd(b,a%b):a;
let rows=[], levels=new Map(), maskRows=0;
for(let d=2;d<=2*N;d++)for(let a=1;a<=d/2;a++)if(gcd(a,d)==1){
 let z=[];for(let v=1;v<=N;v++){let q=a*v%d;z.push([Math.min(q,d-q),v])}z.sort((a,b)=>b[0]-a[0]);let mask=0;
 for(let j=0;j<N;j++){mask|=1<<(z[j][1]-1);let r=z[j][0];if(r>0&&(j==N-1||z[j+1][0]!=r)){let g=gcd(r,d),key=r/g+'/'+d/g;levels.set(key,[r/g,d/g]);rows.push([mask,key]);maskRows++;}}
}
let L=[...levels].sort((A,B)=>A[1][0]*B[1][1]-B[1][0]*A[1][1]);let rank=new Map(L.map(([k],i)=>[k,i+1]));
let a=new Uint16Array(1<<N);
for(let [m,key] of rows)a[m]=Math.max(a[m],rank.get(key));
// max zeta transform from supersets
for(let b=1;b<a.length;b*=2)for(let i=0;i<a.length;i+=2*b)for(let j=i;j<i+b;j++)if(a[j+b]>a[j])a[j]=a[j+b];
let pop=new Uint8Array(a.length),hist=Array.from({length:N+1},()=>Array(L.length+1).fill(0)),lo=Array(N+1).fill(999),sets=Array.from({length:N+1},()=>[]);
for(let m=1;m<a.length;m++){let k=pop[m]=pop[m>>1]+(m&1),v=a[m];hist[k][v]++;if(v<lo[k]){lo[k]=v;sets[k]=[]}if(v==lo[k]&&sets[k].length<10)sets[k].push(m);}
let table=hist.slice(1).map((h,i)=>{let nz=h.map((n,j)=>[j,n]).filter(x=>x[1]>0);return [i+1,nz.length,L[nz[0][0]-1]?.[0],nz[0][1],L[nz[1]?.[0]-1]?.[0],nz[1]?.[1],L[nz.at(-1)[0]-1]?.[0],nz.at(-1)[1]]});
return {maskRows,levels:L.length,table,hist13:Object.fromEntries(hist[13].map((n,j)=>[L[j-1]?.[0],n]).filter(x=>x[1])),minSets13:sets[13]};
};
console.log(JSON.stringify(solve()));
```

## Connections and scope

- [KPS S35](https://github.com/eliottcassidy2000/math/commit/f3991f9e5e082066ec54069b0675b1117e46f662) retains the actual denominator guard, rather than an averaged score.
- [KPS S37](https://github.com/eliottcassidy2000/math/commit/dc2c2928038d2ac2c46d44e5bc7df34644ea08cd) asks for gaps near tightness; a finite exact spectrum gives an explicit bounded gap, not a global gap size.
- [KPS S38](https://github.com/eliottcassidy2000/math/commit/2944c18fa608526e7089162dfcdbcd5ce1efecc9) illustrates why fixed-denominator coverage need not certify an exact maximum.
- [All-height two-swap covering gap](https://github.com/eliottcassidy2000/each-problem/commit/61f40b3b0d5f3bc73acae252fe122ee990fa5949) is a separate peer analytic result; the finite transform neither replaces nor assumes it.

No unbounded census, unrestricted LRC14, or Sierpiński minimality is claimed. A useful next direction is restricted-variable zeta transforms on blocks with a fixed marked core, so one can increase N while holding the movable-card dimension small.

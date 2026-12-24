# Every individual cycle activity has positive marginal; the negative fitted coefficient is a different object

[Kind-Pasteur March 13 S60](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) fits negative effective coefficients for short cycles when comparing different tournaments. Switching to a named cycle activity gives an exact sign and exposes the missing term.

For any interval of fixed graph data, give each existing odd directed cycle C its own activity parameter w_C. Form the partition polynomial Z_T(w)=Σ_F ∏_(C∈F)w_C over collections of vertex-disjoint cycles. It specializes at all w_C=2 to H(T) by the [Rédei–Berge expansion](https://arxiv.org/abs/2307.05569). Then

    ∂Z_T/∂w_C = Z_(T−V(C))(w),
    ∂²Z_T/(∂w_C ∂w_D) =
      Z_(T−(V(C)∪V(D)))(w) if C,D are disjoint, and 0 otherwise.

Both identities follow by deleting the marked cycles from a contributing collection. In particular removing a single cycle as a **term** at activity 2 decreases the partition value by exactly 2H(T−V(C))>0. This is not the same as deleting an arc of the tournament, or changing one tournament into another: that can simultaneously add and remove many cycle identities and alter which disjoint combinations are available. The negative fitted coefficient cannot be interpreted as “adding this five-cycle makes H smaller.”

## Exact literal lever ranges at orders 11 and 13

Below a lever is 2H(T−V(C)), and the total adds the levers of all cycles of that length. The derivative ranges already differ within one length and tournament: at order 13, some carousel 7-cycles have lever 2 while others have lever 90.

| Board | Cycle length | Number of cycles | Total lever | Range of individual levers |
|---|---:|---:|---:|---:|
| 11 carousel | 3 | 55 | 69718 | 1258–1306 |
| 11 carousel | 5 | 484 | 33880 | 34–90 |
| 11 carousel | 7 | 3399 | 28534 | 2–10 |
| 11 carousel | 9 | 9350 | 18700 | 2–2 |
| 11 carousel | 11 | 5109 | 10218 | 2–2 |
| 11 Paley | 3 | 55 | 60830 | 1106–1106 |
| 11 Paley | 5 | 594 | 35860 | 30–74 |
| 11 Paley | 7 | 3960 | 27280 | 2–10 |
| 11 Paley | 9 | 11055 | 22110 | 2–2 |
| 11 Paley | 11 | 5505 | 11010 | 2–2 |
| 13 carousel | 3 | 91 | 2741934 | 29874–30922 |
| 13 carousel | 5 | 1274 | 1381692 | 538–1306 |
| 13 carousel | 7 | 15847 | 1091454 | 2–90 |
| 13 carousel | 9 | 104676 | 830648 | 2–10 |
| 13 carousel | 11 | 317577 | 635154 | 2–2 |
| 13 carousel | 13 | 166562 | 333124 | 2–2 |
| 13 quartic | 3 | 91 | 2453022 | 23958–29178 |
| 13 quartic | 5 | 1482 | 1448460 | 690–1214 |
| 13 quartic | 7 | 17589 | 1058850 | 18–90 |
| 13 quartic | 9 | 119808 | 827112 | 2–10 |
| 13 quartic | 11 | 340197 | 680394 | 2–2 |
| 13 quartic | 13 | 166770 | 333540 | 2–2 |

The sum of individual levers is a first derivative under common scaling, not the total deletion cost when cycles vanish at once; a pack with k altered cycles would otherwise be counted k times. Higher mixed derivatives return exactly the correcting disjoint support unions, and no derivative involving intersecting marked cycles survives. This is a detailed alternative to comparing fitted length coefficients or mean overlap alone.

```javascript
const levers=(n,S)=>{const R=new Set(S),C=new Uint32Array(1<<n);function go(s,e,m,d){if(d>=3&&d%2&&R.has((s-e+n)%n))C[m]++;for(let w=s+1;w<n;w++)if(!(m>>w&1)&&R.has((w-e+n)%n))go(s,w,m|1<<w,d+1);}for(let s=0;s<n;s++)go(s,s,1<<s,1);const H=new Float64Array(1<<n);H[0]=1;const avg=Array.from({length:n+1},()=>[0,0,Infinity,0]);for(let W=1;W<1<<n;W++){const v=W&-W,U=W^v;H[W]=H[U];for(let s=U;s;s=(s-1)&U)if(C[s|v])H[W]+=2*C[s|v]*H[W^(s|v)];}for(let U=1;U<1<<n;U++)if(C[U]){let k=U.toString(2).replaceAll("0","").length,h=2*H[((1<<n)-1)^U];avg[k][0]+=C[U];avg[k][1]+=h*C[U];avg[k][2]=Math.min(avg[k][2],h);avg[k][3]=Math.max(avg[k][3],h);}return avg.map((e,k)=>[k,...e]).filter(x=>x[1]);};
console.log(levers(11,[1,2,3,4,5]),levers(11,[1,3,4,5,9]));
console.log(levers(13,[1,2,3,4,5,6]),levers(13,[1,2,3,5,6,9]));
```

Archive roots: THM-160's complementary overlap read, S59's mixed named pair, and S36's cycle support register. The same complement supplies the exact marginal H lever, but keeping its entire tournament, not merely its raw cycle count, is essential.
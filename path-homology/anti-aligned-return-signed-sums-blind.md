# The five signed ABAB return-label sums can all vanish on a primitive cycle

Following [the exact support-mask report](https://github.com/eliottcassidy2000/each-problem/commit/4116b6170c1a839825bb5b4603c164d41afc9342), use A_i=i and B_j=5+j, with both shores oriented by steps +1,+2 and return B_{−i}→A_i. Delete A_0,B_j. For a cycle z, sum its signed ABAB coefficients separately by the five possible middle returns. This entire five-vector is zero for some primitive H3 representative on **each** of the five rotation classes, even with all BABA paths forbidden. Thus no linear combination, or other function of just the five signed totals, can distinguish the zero cycle from every primitive generator.

In the three classes where ABAB is forced, the witness's actual ABAB words exhibit the missing contrast:

| j | ABAB terms |
|---|---|
| 0 | −4917 +2917 −1736 +4736 |
| 2 | +2916 −2918 |
| 3 | −4735 +1735 |

On j=0 and j=3, retaining the *first* endpoint distinguishes the two terms of a cancelling pair. On j=2, their first endpoints agree and the *last* endpoint distinguishes them. Thus either one-sided refinement can discard still-necessary data. This does not assert that an observer retaining both endpoints descends to integral homology, only that each coarse signed total fails.

## Replay

Keep all raw regular faces in the boundary matrix, including forbidden shortcuts. The following replay verifies every literal cycle and evaluates a primitive signed coordinate by reduction against the parent raw D4 column lattice. The prior [integral parent rank and saturation certificate](https://github.com/eliottcassidy2000/each-problem/commit/88403f743ce97f3ebf1eafbd101082dba1500331) identifies its surviving rank-one homology. Here every elimination pivot in the chosen row order is ±1, and each witness has first nonzero residual ±1; this makes it primitive. The exact boundary closure is also independently checkable from the words without elimination.

```js
const witnesses=[[["4967",1],["4167",-1],["4917",-1],["2967",-1],["1267",-1],["2917",1],["2417",-1],["4136",-1],["1296",-1],["2491",-1],["1796",1],["1736",-1],["4736",1],["4173",-1],["4796",-1],["2479",-1],["1279",-1]],[["4185",1],["2478",1],["1278",1],["2485",1],["2385",-1],["1238",-1],["1235",1],["2457",1],["1257",1],["1385",1],["4157",1],["4178",1]],[["9168",1],["2916",1],["2416",-1],["2456",1],["1256",1],["2968",1],["1268",1],["2918",-1],["2418",1],["4185",1],["4156",1],["2485",1],["2385",-1],["1238",-1],["1235",1],["1385",1]],[["4795",1],["4735",-1],["4135",1],["2495",1],["1295",1],["1795",-1],["1735",1],["4173",1],["4157",1],["2457",1],["1257",1],["2479",1],["1279",1]],[["4185",1],["2457",1],["1257",1],["4157",1],["4178",1],["2478",1],["1278",1],["2485",1],["2385",-1],["1238",-1],["1235",1],["1385",1]]];
const E=(i,j)=>i!==j&&((i<5)===(j<5)?[1,2].includes((j-i+5)%5):i<5?(i+j-5)%5!==0:(i+j-5)%5===0);
const enc=w=>w.reduce((x,y)=>16*x+y,1);
const put=(m,k,a)=>{const t=(m.get(k)||0)+a;if(t)m.set(k,t);else m.delete(k)};
const D=(w,m,c=1)=>{for(let i=0;i<w.length;i++){
 const u=w.filter((_,j)=>i!==j);
 if(!u.some((v,j)=>j&&v===u[j-1]))put(m,enc(u),i%2?-c:c);
}};
const bank=new Map();
function red(m,set){
 while(m.size){
  const k=Math.min(...m.keys()),a=m.get(k),c=bank.get(k);
  if(c){for(const [q,b] of c)put(m,q,-a*b);continue;}
  if(set){if(Math.abs(a)!==1)throw Error("nonunit");bank.set(k,new Map([...m].map(([q,b])=>[q,a*b])));}
  return a;
 }return 0;
}
let paths=Array.from({length:10},(_,i)=>[i]);
for(let k=0;k<4;k++)paths=paths.flatMap(w=>Array.from({length:10},(_,i)=>i).filter(i=>E(w.at(-1),i)).map(i=>[...w,i]));
for(const w of paths){const m=new Map();D(w,m);red(m,true);}
for(const [j,Z] of witnesses.entries()){
 const m=new Map(),z=new Map(),s=[0,0,0,0,0];
 for(const [t,c] of Z){const w=[...t].map(Number);
  if(w.includes(0)||w.includes(5+j)||w.some((v,k)=>k&&!E(w[k-1],v)))throw Error("bad path");
  D(w,m,c);put(z,enc(w),c);
  const [a,b,d,e]=w;
  if(a>=5&&b<5&&d>=5&&e<5)throw Error("BABA");
  if(a<5&&b>=5&&d<5&&e>=5)s[d]+=c;
 }
 if(m.size||s.some(Boolean)||Math.abs(red(z,false))!==1)throw Error("bad witness "+j);
 console.log(j,Z.length,s);
}
```

Roots S51f failure of projection on hidden cycle lifts, S51g mandatory triangle support, and the literal boundary subspace in transfer 167–169. The [explicit mixed-cycle proof](https://github.com/eliottcassidy2000/each-problem/commit/e4a693e58107c1c29eb54009dca404dbbd6bf513) detects the primitive class; the new examples show that return-label sums lose it despite retaining the support requirement.

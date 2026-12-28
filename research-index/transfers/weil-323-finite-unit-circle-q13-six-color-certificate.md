# Six-color upper certificate for the q=13 unit circle graph

Chronological receipt 323/5415; manifest index 4968. [Source session](https://github.com/eliottcassidy2000/math/commit/3d3771210081f8b9216e9037167213fd0b727347).

The archival S24 timeout left kappa(13)>=5 with no upper bound recorded. Here is a literal six-coloring, found by local conflict descent and verified against every unordered edge. It narrows the archived interval to {5,6} (taking the archived four-color UNSAT as the lower bound). Five-color searches remain undecided; neither a failed heuristic nor a time cap is a lower certificate.

Represent F_169=F_13[t]/(t²+2). Since -2=11 is a nonsquare mod13, the norm is N(x+ty)=x²+2y². The graph is the Cayley graph with norm-one differences. Rows x=0,...,12, columns y=0,...,12, colors 0,...,5:
```
1300231525134
2052305030511
1521252312350
3413414525244
4020141140521
2315434415235
4152102121404
3303251055313
1225534513052
5330305231530
4425232005414
3050404120351
4143143041400
```
Color sizes 27,31,26,29,27,29. All 1183 edges distinct-color, i.e. 169*14/2. Independent replay:
```js
const rows=["1300231525134","2052305030511","1521252312350","3413414525244","4020141140521","2315434415235","4152102121404","3303251055313","1225534513052","5330305231530","4425232005414","3050404120351","4143143041400"];
let c=rows.join(""),edges=0;
for(let i=0;i<169;i++)for(let j=i+1;j<169;j++){
let dx=Math.floor(i/13)-Math.floor(j/13),dy=i%13-j%13;
if((dx*dx+2*dy*dy)%13===1){edges++;if(c[i]===c[j])throw Error("conflict")}
}
if(edges!==1183)throw Error("missing edges");
```
For q=17 there is also a small six-color construction constant on y, using norm x²+3y² and row colors 01234234234015015; the allowed x differences are 1,2,5,7,8,9,10,12,15,16. This is an independent upper bound, not a five-color impossibility theorem. No claim on the real-plane embedding question.

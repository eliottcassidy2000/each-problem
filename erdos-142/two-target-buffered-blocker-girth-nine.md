# Two buffered targets: exact first blocker cycle and its rigidity

Let A be an integer 3-AP-free old set and x,x+d two exterior targets to its right, d>0. Suppose x−max A≥d (strict >d is enough also to exclude all two-new-one-old progressions). In the old offsets Q=x−A, the blocker graph joins q to 2q or 2q+d when both are present. Unlike the [opposite-parity forest](https://github.com/eliottcassidy2000/each-problem/commit/57bed84a3e59243ed1be29188291e1cdfeaa8d30), the two-target graph can contain cycles. Its exact first possible cycle length is **nine**. For fixed targets, at most one nine-cycle occurs, it is induced, and it requires 8 dividing d. There are exactly six possible normalized vertex sets:
    
```
(8/d) Q_cycle
9  18 26 30 36 60 68 72 144
9  14 18 26 28 36 52 56 112
11 18 22 30 36 44 68 72 144
9  18 26 32 36 60 64 72 128
9  14 18 26 28 36 56 60 120
9  14 18 26 28 36 60 64 128
```

This sharpens the [general buffered odd-cycle threshold](https://github.com/eliottcassidy2000/each-problem/commit/89188376e65de19c5db9638ddbc8af9b375a06a8) at exactly two labels; the multi-target construction there already achieves a seven-cycle.

## Finite exact proof over all integer locations

Normalize q by d. Directed traversal of an edge is one of four affine maps, w/2, (w−1)/2, 2w, 2w+1; pairs 0↔2 and 1↔3 are inverse. A simple cycle gives a cyclically reduced word. The composition either fixes no value, fixes one rational value (the only candidate), or is the identity. In the last case retain the affine prefixes symbolically: any identical sites or identically forced 3-AP rule out the entire parametric branch. The following exact finite replay excludes all lengths 3–8. At 9 the 108 oriented words fall into six classes by rotation and reversal; the listed normalized sets are obtained by taking their unique fixed values. The numbers in the table have least common denominator 8 after division by 8, so integer q requires 8|d. For each of the fifteen pairs of distinct sets in the table, their union contains a 3-AP (the replay also checks this). This proves uniqueness within one old set. Any chord in a nine-cycle would make a shorter cycle, so none exists.

```js
const sizes=[], table=[], inv=[2,3,0,1];
const isAP=a=>a.some((u,i)=>a.some((v,j)=>j>i&&a.includes(2*v-u)));
for(let n=3;n<=9;n++){
  const D=2**n, classes=new Map();
  let count=0;
  function visit(w,V){
    const [a,b]=V.at(-1);
    if(w.length===n){
      if(inv[w[0]]===w.at(-1))return;
      let c=D-a,p=b,X=V.slice(0,-1);
      if(c<0){c=-c;p=-p;}
      if(c===0&&p!==0)return;
      if(c){
        X=X.map(([u,z])=>[0,u*p+z*c]);
        if(X.some(([,z])=>z<D*c))return;
      }
      for(let i=0;i<n;i++)for(let j=0;j<i;j++){
        if(X[i][0]===X[j][0]&&X[i][1]===X[j][1])return;
        for(let k=0;k<n;k++)if(k!==i&&k!==j&&
          X[i][0]+X[j][0]===2*X[k][0]&&X[i][1]+X[j][1]===2*X[k][1])return;
      }
      if(n!==9||!c)throw Error("unexpected word");
      count++;
      const d=w.join(""),e=w.slice().reverse().map(i=>inv[i]).join("");
      const key=Array.from({length:n},(_,i)=>[d.slice(i)+d.slice(0,i),e.slice(i)+e.slice(0,i)]).flat().sort()[0];
      const Q=X.map(([,z])=>8*z/(D*c)).sort((a,b)=>a-b);
      if(Q.some(x=>!Number.isInteger(x))||!Q.some(x=>x%2)||isAP(Q))throw Error("wrong normalization");
      if(classes.has(key)&&classes.get(key).join()!==Q.join())throw Error("orbit");
      classes.set(key,Q);return;
    }
    for(let i=0;i<4;i++)if(!w.length||inv[i]!==w.at(-1)){
      const z=i<2?[a/2,(b-i*D)/2]:[2*a,2*b+(i-2)*D];
      visit([...w,i],[...V,z]);
    }
  }
  visit([],[[D,0]]);
  sizes.push(count);
  if(n===9)table.push(...classes.values());
}
if(sizes.join()!=="0,0,0,0,0,0,108"||table.length!==6)throw Error("census");
for(let i=0;i<6;i++)for(let j=0;j<i;j++)
  if(!isAP([...new Set([...table[i],...table[j]])].sort((a,b)=>a-b)))throw Error("compatibility");
```

## Literal insertion cost

Take the third line, d=8, x=144, y=152 and A=144−Q. The old set lies in [0,134), with max A=133 and two marks in the outer half of the extension [134,153). Its blocker graph is C9: the cyclic offset sequence is 144,72,36,18,44,22,11,30,68,144. So a maximum matching charges only four deletions, while the exact minimum vertex cover costs five. There is no additional two-new obstruction since x−d=136>133. This is a prescribed finite parent, not an actual extremizer assertion. Longer odd cycles and overlap at the cover level remain possible. No bound on either signed mean or the fixed-length asymptotic follows.

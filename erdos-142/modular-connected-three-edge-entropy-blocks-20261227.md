# Three-edge connected blocks improve modular lane entropy

In the setting of the [modular matching bound](https://github.com/eliottcassidy2000/each-problem/commit/d309400e5782f417272140ee0e3016c11ef56e25), let H be the distinct-triple modular AP hypergraph on S, and alpha its independence number. Write tau=s-alpha. For three lanes at odd M,
**p <= (1415/2187)^(tau/7)**.
This is stronger than the single-edge matching bound (23/27)^(tau/3). In particular alpha<=min(r_3(M),floor(r_3(3M)/2)). On the nearby-scale good shells where r_3(M)=(1/3+o(1))r_3(3M) and s=(1-o(1))r_3(3M), loss is at least (.0598239-o(1)) bits/site, improving the .05140 bits/site single-match constant. For s>=12R/13 without the nearby-scale premise, use tau>=s-floor(R/2).

Proof: In H greedily choose three distinct edges connected in their intersection graph, remove their entire vertex union (n in {4,5,6,7}), and repeat. On the terminal residual every connected edge component has one or two edges. Its vertex-cover number is exactly one (two connected edges meet); a single named edge already restricts lane assignments. If the deleted connected blocks have sizes n_i and the terminal edge components number c, then tau<=sum n_i+c: remove the whole block bank, then one vertex in each remaining component. All the selected local banks have disjoint vertex sets.

For each three-edge connected block, keep one midpoint and carry b in {-1,0,1} per edge. There are exactly nine possible local forbidden constraints per edge (three centers times three carries). Over ALL connected 3-edge shapes (not only realizable modular APs) and these choices, the maximum allowed lane counts are:
n=4:57/81; n=5:167/243; n=6:481/729; n=7:1415/2187.
All obey (allowed/3^n)^7 <= (1415/2187)^n by exact power comparisons. A terminal component has allowed probability <=23/27, which is also <=(1415/2187)^(1/7). Independence across disjoint vertex blocks yields theorem. This count does not infer a size penalty from one extant assignment.

The finite local calculation is a proof by complete enumeration, not a test on random supports. Relabel the first two adjacent edges as {0,1,2} and either {0,3,4} or {0,1,3}; connectedness lets the third meet their union and introduce at most two new names. No repeated edges; no gaps in new labels. There are 35 resulting shape representatives (with harmless repetitions), 25515 center/carry configurations. Exact BigInt bit-masks of the 3^n assignments enumerate all possibilities:
```js
function comb(n){let a=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)a.push([i,j,k]);return a}
function pop(x){let t=0;while(x){x&=x-1n;t++}return t}
const a=[0,1,2],maxima={};let configs=0,types=0;
for(const b of [[0,3,4],[0,1,3]]){
 let n0=Math.max(...b)+1;
 for(let c of comb(n0+2)){
  if(c.join()==a.join()||c.join()==b.join()||!c.some(x=>x<n0))continue;
  let n=Math.max(n0,Math.max(...c)+1);
  if(new Set([...a,...b,...c]).size!==n)continue;
  let masks=[a,b,c].map(e=>{
   let v=[];for(let mid of e)for(let t=-1;t<=1;t++){
    let bits=0n;for(let q=0;q<3**n;q++){
     let x=e.map(i=>Math.floor(q/3**i)%3);
     if(x.reduce((s,y)=>s+y,0)-3*x[e.indexOf(mid)]===t)bits|=1n<<BigInt(q);
    }v.push(bits);
   }return v;
  });
  for(let i=0;i<9;i++)for(let j=0;j<9;j++)for(let k=0;k<9;k++){
   let good=3**n-pop(masks[0][i]|masks[1][j]|masks[2][k]);
   maxima[n]=Math.max(maxima[n]||0,good);configs++;
  }types++;
 }
}
for(let [n,a] of Object.entries(maxima)){
 if(BigInt(a)**7n *2187n**BigInt(n)>3n**(7n*BigInt(n))*1415n**BigInt(n))throw Error("rate");
}
console.log({types,configs,maxima});
// types 35, configs 25515, maxima {4:57,5:167,6:481,7:1415}
```

Archive lenses: [mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179) retains local sign/carry; [zero-loss flip census](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95) separates feasible switch banks; [primitive Bonferroni failures](https://github.com/eliottcassidy2000/math/commit/04c3f085591d54c6fc6cb6ebd8751024757b02df) motivates exact joint event counting instead of multiplying within a block. Here only disjoint banks are independent. The [nearby-scale sandwich](https://github.com/eliottcassidy2000/each-problem/commit/79da22e28aff8d69513162c87d147251a088d2b2) is an additional input for the asymptotic coefficient; the finite tau inequality is unconditional.

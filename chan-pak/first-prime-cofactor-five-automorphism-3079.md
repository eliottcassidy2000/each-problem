# The first prime cofactor above 3 for an order-five automorphism is 3079

In the [orbit-module program](https://github.com/eliottcassidy2000/each-problem/commit/700677338974a574828274348b0ce8e7be67fce2), suppose a tournament has exactly 5p directed Hamilton paths, p>3 prime, and an order-five automorphism. Then p>=3079, attained by a strong ten-site board. The cyclic five-tournament itself attains the excluded base p=3.

An order-five element has only singleton and five-vertex orbits. Each five-orbit is the regular cyclic five-tournament up to relabeling. If one five-orbit is a module, collapse its maximal visits on a Hamilton path to separated marked slots. For each legal exterior order and placement of r slots, any filling by ordered nonempty directed paths covering the five sites is valid. Their counts for r=1,...,5 are (15,90,210,240,120): enumerate the 5! site orders and choose a subset of gaps containing each backward edge. Thus 15 divides H at arbitrary quotient size.

If no five-orbit is a module, some pair of five-orbits has nonuniform cross contacts; contacts to fixed vertices are uniform on each five-orbit. Label this pair A_i,B_i, with the automorphism adding 1 mod 5. Internal masks choose one step from each ± pair (bit d−1 for step d); the four choices are 3,5,10,12. A cross mask has bit d when A_i→B_(i+d). Exact endpoint DP over 512 assignments gives H=225 for uniform contacts and mixed counts
```
8175,8245,8265,15395,15465,15505,15565,15745.
```
The mixed core is strong and costs at least 8175. Its first prime cofactor is 3079, on masks (3,5;3). The preceding cofactors 1635,1649,1653 are composite; trial division verifies 3079.

For global minimality, fixed directed paths on disjoint vertex sets can be merged preserving both subsequences: choose the head that dominates the other head, delete it, and repeat. It also dominates its own successor, so either choice next extends the path. Distinct internal paths give distinct merged paths by restriction. This yields the induced product lower bound. A third five-orbit consequently gives at least 8175*15. With only two five-orbits, if a fixed vertex has opposite contacts to them the induced eleven-site board costs at least 30035, by the exact 960-choice bank below. If no fixed vertex has opposite contacts, the whole mixed core is a module. Every Hamilton order of its contracted quotient lifts with at least H(core) choices by using one contiguous block. A nontransitive quotient has at least three Hamilton orders, obtained by rotating a cycle through a nontrivial strongly connected component and concatenating the rest. That costs at least 24525. A transitive quotient forces one block and H=H(core). This proves the threshold at arbitrary order.

Three archive comparisons: [walk generating function](https://github.com/eliottcassidy2000/math/commit/f054e53104ce65bc0969c70af0e0039e79d766d3) suggests keeping the number of visits; [two-step clone square](https://github.com/eliottcassidy2000/math/commit/c3bce3fcf373a7c92b526af8b0e8a17ccb8179a9) distinguishes an object from its routes; [reverse-triangle witness layer](https://github.com/eliottcassidy2000/math/commit/292b5a4cdf5b1952589832a85f92cc7842bc944c) separates a numerical bound from its attaining witness.

Exact replay:
```js
function hp(rows){let n=rows.length,full=(1<<n)-1,dp=new Float64Array((1<<n)*n);for(let j=0;j<n;j++)dp[(1<<j)*n+j]=1;for(let s=1;s<=full;s++)for(let a=s;a;a&=a-1){let j=31-Math.clz32(a&-a),u=dp[s*n+j];if(u)for(let b=rows[j]&~s;b;b&=b-1){let k=31-Math.clz32(b&-b);dp[(s|1<<k)*n+k]+=u}}let z=0;for(let j=0;j<n;j++)z+=dp[full*n+j];return z}


function bank(extra){
 const out=new Map, steps=[3,5,10,12];
 for(const u of steps)for(const v of steps)for(let m=extra?1:0;m<(extra?31:32);m++)for(let z=0;z<(extra?2:1);z++){
 const R=Array(extra?11:10).fill(0);
 for(let i=0;i<5;i++)for(let j=0;j<5;j++){const d=(j-i+5)%5;
 if(d&&(u>>(d-1)&1))R[i]|=1<<j;if(d&&(v>>(d-1)&1))R[i+5]|=1<<(j+5);
 if(m>>d&1)R[i]|=1<<(j+5);else R[j+5]|=1<<i;}
 if(extra)for(let i=0;i<10;i++){if((i<5)===Boolean(z))R[i]|=1<<10;else R[10]|=1<<i;}
 const H=hp(R);if(!out.has(H))out.set(H,[0,[u,v,m,z]]);out.get(H)[0]++;
 }return [...out].sort((a,b)=>a[0]-b[0]);}
const ten=bank(false), eleven=bank(true);
const orders=Array(5).fill(0);
function f(L){if(L.length===5){let b=0;for(let j=1;j<5;j++)if((L[j]-L[j-1]+5)%5>2)b|=1<<(j-1);for(let s=0;s<16;s++)if((s&b)===b){let c=0;for(let k=s;k;k&=k-1)c++;orders[c]++;}return;}for(let i=0;i<5;i++)if(!L.includes(i))f([...L,i]);}
f([]);
const prime=n=>{if(!Number.isInteger(n)||n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;};
if(orders.join()!=="15,90,210,240,120"||ten.reduce((s,r)=>s+r[1][0],0)!==512||eleven.reduce((s,r)=>s+r[1][0],0)!==960||eleven[0][0]!==30035||ten.find(r=>prime(r[0]/5))?.[0]!==15395)throw Error("banks");

console.log({orders,ten,min11:eleven[0]});
```
